// 테스트 공통: index.html을 jsdom으로 열고, fetch는 디스크의 파일을 읽어 대신 응답한다.
// opts.fetch로 fetch를 바꿔 끼울 수 있다(읽기 실패 시나리오용). opts.html로 HTML을 바꿀 수 있다.
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM, VirtualConsole } = require('jsdom');

const ROOT = path.join(__dirname, '..', '..');

// 연 jsdom 창은 파일의 테스트가 끝나면 닫는다(리소스 로더가 남아 프로세스가 늦게 끝나는 것 방지)
const opened = [];
try { require('node:test').after(() => opened.splice(0).forEach((d) => { try { d.window.close(); } catch (e) { /* 이미 닫힘 */ } })); } catch (e) { /* node:test 밖(walkthrough) */ }
const HTML = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

const diskFetch = async (url) => {
  const file = path.join(ROOT, String(url).replace(/^\.?\//, '').split('?')[0]);
  if (!fs.existsSync(file)) return { ok: false, status: 404, json: async () => ({}), blob: async () => ({}) };
  const buf = fs.readFileSync(file);
  return { ok: true, status: 200, json: async () => JSON.parse(buf.toString('utf8')), blob: async () => buf };
};

// index.html의 <script src="js/…"> 를 파일 내용으로 바꿔 끼운다(브라우저처럼 순서대로 실행되고 전역 const를 공유한다).
// jsdom의 리소스 로딩을 쓰지 않아 빠르고 네트워크에 나가지 않는다.
const inlineScripts = (html) => html.replace(/<script src="([^"]+)"><\/script>/g, (m, src) =>
  '<script>' + fs.readFileSync(path.join(ROOT, src), 'utf8').replace(/<\/script/gi, '<\/script') + '</script>');

async function openApp(opts = {}) {
  const errors = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on('jsdomError', (e) => errors.push(`jsdomError: ${e.message}`));
  virtualConsole.on('error', (...args) => errors.push(`console.error: ${args.join(' ')}`));
  const dom = new JSDOM(inlineScripts(opts.html || HTML), {
    url: 'http://localhost/',
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    virtualConsole,
    beforeParse(window) {
      window.scrollTo = () => {}; // jsdom이 구현하지 않은 API
      window.fetch = opts.fetch || diskFetch;
      // jsdom의 Audio.play()는 구현되어 있지 않다. 기본은 '파일 없음'처럼 재생 실패로 응답한다(앱이 기계 음성으로 넘어가는 경로)
      window.Audio = function () { this.addEventListener = () => {}; this.pause = () => {}; this.play = () => Promise.reject(new Error('no audio in jsdom')); };
      // v3 저장값(cauhan-v3). 기본은 '한자어부터' 시작한 사용자라 기존 테스트의 홈 화면이 그대로다. opts.v3 = null이면 비워 둔다(첫 방문).
      if (opts.v3 !== null) window.localStorage.setItem('cauhan-v3', JSON.stringify(opts.v3 || { v: 3, start: 'W' }));
      if (opts.beforeParse) opts.beforeParse(window);
      window.addEventListener('error', (ev) => errors.push(`window.error: ${ev.message}`));
      window.addEventListener('unhandledrejection', (ev) => errors.push(`unhandledrejection: ${ev.reason}`));
    },
  });
  opened.push(dom);
  const { window } = dom;
  const app = window.document.getElementById('app');
  // 첫 화면(또는 읽기 실패 안내)이 그려질 때까지 기다린다
  for (let i = 0; i < 200 && app.innerHTML.length === 0; i++) await new Promise((r) => setTimeout(r, 10));
  const click = (el) => el.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  return { dom, window, document: window.document, app, errors, click };
}

module.exports = { openApp, ROOT };
