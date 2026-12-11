// v3 테스트: 시작점 고르기, 탭, 저장 키 분리(v1 모양 보존), 한글 레슨(초안 보기), 과 도장, 복습, 진도 옮기기
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { openApp } = require('./helpers/app');

const clickOf = (el) => el.dispatchEvent(new el.ownerDocument.defaultView.MouseEvent('click', { bubbles: true }));
const q = (app, sel) => app.querySelector(sel);
const ls = (app, k) => JSON.parse(app.ownerDocument.defaultView.localStorage.getItem(k));

// 레슨 하나를 끝까지: 보기는 정답을 고르고(opts에서 ans), 조합은 정답 자모를 누른다
function playLesson(app, window, wrongFirst = false) {
  let wrongDone = !wrongFirst;
  for (let i = 0; i < 300 && !q(app, '.done'); i++) {
    const s = window.eval('step()');
    if (s && (s.t === 'listen' || s.t === 'read' || s.t === 'pair') && s.pick < 0) {
      let idx = s.opts.indexOf(s.ans);
      if (!wrongDone) { idx = (idx + 1) % s.opts.length; wrongDone = true; }
      clickOf(app.querySelectorAll('[data-act=lpick]')[idx]);
    } else if (s && s.t === 'build' && !(s.c && s.v)) {
      const code = s.target.charCodeAt(0) - 0xAC00;
      const c = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor(code / 588)];
      const v = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'[Math.floor((code % 588) / 28)];
      clickOf(q(app, `[data-act=lbc][data-c="${c}"]`));
      clickOf(q(app, `[data-act=lbv][data-c="${v}"]`));
    } else {
      clickOf(q(app, '[data-act=lnext]'));
    }
  }
}

test('첫 방문: 시작점 고르기가 보이고, v1 저장값은 만들지 않는다', async () => {
  const { app, window, errors } = await openApp({ v3: null });
  assert.equal(app.querySelectorAll('.choice').length, 3);
  assert.ok(!q(app, 'button.btn.big[data-act=start]'), '고르기 전에는 단어 세션 버튼이 없다');
  clickOf(q(app, '.choice[data-s=H]'));
  assert.equal(ls(app, 'cauhan-v3').start, 'H');
  assert.equal(window.localStorage.getItem('cauhan-poc-v1'), null, 'v3 선택은 v1 키를 건드리지 않는다');
  // 한글 과는 아직 검수 전이라 초안 보기를 끄면 레슨이 없고 준비 중 안내가 보인다
  assert.match(app.textContent, /đang được chuẩn bị/);
  assert.deepEqual(errors, []);
});

test('기존 사용자(v1에 배운 단어가 있음)는 시작점 질문 없이 기존 홈', async () => {
  const cards = { 정보: { seen: true, stage: 1, due: Date.now() + 864e5, ok: 1, no: 0, known: false } };
  const { app, errors } = await openApp({ v3: null, beforeParse: (w) => w.localStorage.setItem('cauhan-poc-v1', JSON.stringify({ ui: 'vi', rate: 0.9, cards, log: [], fb: [] })) });
  assert.equal(app.querySelectorAll('.choice').length, 0);
  assert.ok(q(app, 'button.btn.big[data-act=start]'));
  assert.deepEqual(errors, []);
});

test('탭 5개로 오늘·코스·연습·사전·나를 오가고 주소(#/)가 바뀐다', async () => {
  const { app, window, errors } = await openApp();
  const tabs = app.querySelectorAll('.tabs button');
  assert.equal(tabs.length, 5);
  clickOf(q(app, '.tabs [data-act=course]'));
  assert.equal(window.location.hash, '#/course');
  assert.ok(q(app, '.urow[data-u=W1]'), '코스에 한자어 묶음(W1)이 보인다');
  assert.ok(!q(app, '.urow[data-u=H1]'), '검수 전 한글 과는 초안 보기를 끄면 안 보인다');
  clickOf(q(app, '.tabs [data-act=practice]'));
  assert.ok(app.querySelectorAll('.tile').length >= 4);
  clickOf(q(app, '.tabs [data-act=book]'));
  clickOf(q(app, '.chips [data-act=hanja]'));
  assert.ok(app.textContent.includes('xác'), '한자 목록에 words.json의 Hán Việt가 보인다');
  clickOf(q(app, '.tabs [data-act=fb]'));
  assert.ok(q(app, '#rep').value.includes('v3: 시작 W'));
  assert.deepEqual(errors, []);
});

test('초안 보기(로컬·/dev/ 전용)를 켜면 H1이 보이고, 레슨을 끝내면 cauhan-v3에만 기록된다', async () => {
  const v1 = { ui: 'vi', rate: 0.9, cards: { 정보: { seen: true, stage: 2, due: 1, ok: 2, no: 0, known: false, sl: 1 } }, log: [], fb: [] };
  const { app, window, errors } = await openApp({ v3: { v: 3, start: 'H', draft: true }, beforeParse: (w) => w.localStorage.setItem('cauhan-poc-v1', JSON.stringify(v1)) });
  const before = window.localStorage.getItem('cauhan-poc-v1');
  assert.match(app.textContent, /BẢN NHÁP/);
  const go = q(app, '[data-act=lgo][data-u=H1]');
  assert.ok(go, '오늘 화면에 H1 첫 레슨 버튼');
  clickOf(go);
  playLesson(app, window, true);
  assert.ok(q(app, '.done'));
  const s3 = ls(app, 'cauhan-v3');
  assert.ok(s3.lessons['H1-1'], 'H1-1 완료 기록');
  assert.ok(Object.keys(s3.items).some((k) => k.startsWith('L:')), '글자 항목이 복습 대상에 들어감');
  assert.equal(window.localStorage.getItem('cauhan-poc-v1'), before, 'v1 저장값은 한 글자도 바뀌지 않는다');
  assert.deepEqual(errors, []);
});

test('H1의 레슨 4개를 끝내면 과 도장이 찍히고 코스에 표시된다', async () => {
  const { app, window, errors } = await openApp({ v3: { v: 3, start: 'H', draft: true } });
  for (const lid of ['H1-1', 'H1-2', 'H1-3', 'H1-4']) {
    clickOf(q(app, '.tabs [data-act=home]') || q(app, '[data-act=home]'));
    const go = q(app, `[data-act=lgo][data-l="${lid}"]`);
    assert.ok(go, `${lid} 버튼`);
    clickOf(go);
    playLesson(app, window);
  }
  assert.ok(q(app, '.done .stamps .stp'), '완료 화면에 과 도장');
  assert.ok(ls(app, 'cauhan-v3').units.H1);
  clickOf(q(app, '[data-act=lgo][data-u=H2]') || q(app, '[data-act=home]'));
  assert.deepEqual(errors, []);
});

test('한글 4~6과(초안): 모든 레슨을 끝까지 진행하고, H6 다리 카드는 words.json 값을 보여 준다', async () => {
  const { app, window, errors } = await openApp({ v3: { v: 3, start: 'H', draft: true } });
  const lids = ['H4-1', 'H4-2', 'H4-3', 'H4-4', 'H5-1', 'H5-2', 'H5-3', 'H5-4', 'H6-1', 'H6-2', 'H6-3', 'H6-4', 'H6-5'];
  let sawBridge = false;
  for (const lid of lids) {
    const uid = lid.split('-')[0];
    assert.ok(window.eval(`startLesson('${uid}','${lid}')`), `${lid} 시작`);
    window.eval('render()');
    for (let i = 0; i < 300 && !q(app, '.done'); i++) {
      const s = window.eval('step()');
      if (s && s.t === 'word') { sawBridge = true; assert.match(app.textContent, /xác/); assert.match(app.textContent, /nhận/); }
      if (s && s.t === 'listen') {
        // 소리가 같은 글자(alike)는 같은 문제의 보기로 나오지 않는다
        const al = s.opts.map((ch) => window.eval(`(findItem('L:${ch}')||{x:{}}).x.alike`)).filter(Boolean);
        assert.equal(new Set(al).size, al.length, `${lid}: ${s.opts.join(',')}`);
      }
      if (s && (s.t === 'listen' || s.t === 'read' || s.t === 'pair') && s.pick < 0) clickOf(app.querySelectorAll('[data-act=lpick]')[s.opts.indexOf(s.ans)]);
      else if (s && s.t === 'build' && !(s.c && s.v)) {
        const code = s.target.charCodeAt(0) - 0xAC00;
        clickOf(q(app, `[data-act=lbc][data-c="${'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ'[Math.floor(code / 588)]}"]`));
        clickOf(q(app, `[data-act=lbv][data-c="${'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ'[Math.floor((code % 588) / 28)]}"]`));
      } else clickOf(q(app, '[data-act=lnext]'));
    }
    assert.ok(q(app, '.done'), `${lid} 완료 화면`);
  }
  assert.ok(sawBridge, 'H6 다리 카드가 나왔다');
  const s3 = ls(app, 'cauhan-v3');
  for (const u of ['H4', 'H5', 'H6']) assert.ok(s3.units[u], `${u} 과 도장`);
  assert.deepEqual(errors, []);
});

test('복습: 기한이 된 글자 항목이 오늘 화면에 보이고 복습하면 단계가 오른다', async () => {
  const items = { 'L:ㅏ': { stage: 1, due: 1, ok: 1, no: 0 }, 'L:ㅓ': { stage: 1, due: 1, ok: 1, no: 0 } };
  const { app, window, errors } = await openApp({ v3: { v: 3, start: 'H', draft: true, items } });
  clickOf(q(app, '[data-act=lreview]'));
  playLesson(app, window);
  const s3 = ls(app, 'cauhan-v3');
  assert.equal(s3.items['L:ㅏ'].stage, 2);
  assert.ok(s3.items['L:ㅏ'].due > Date.now());
  assert.deepEqual(errors, []);
});

test('진도 옮기기: 내보낸 코드를 가져오면 v1과 v3가 같은 모양으로 돌아온다', async () => {
  const v1 = { ui: 'vi', rate: 0.9, cards: { 확인: { seen: true, stage: 3, due: 5, ok: 3, no: 1, known: false, sl: 2 } }, log: [], fb: [] };
  const v3 = { v: 3, start: 'W', draft: false, units: {}, lessons: { 'H1-1': { done: 1, ok: 5, n: 5 } }, items: {}, log: [] };
  const a = await openApp({ v3, beforeParse: (w) => w.localStorage.setItem('cauhan-poc-v1', JSON.stringify(v1)) });
  clickOf(q(a.app, '.tabs [data-act=fb]'));
  clickOf(q(a.app, '[data-act=export]'));
  const code = q(a.app, '#exp').value;
  const b = await openApp({ v3: null });
  clickOf(q(b.app, '.choice[data-s=W]'));
  clickOf(q(b.app, '.tabs [data-act=fb]'));
  clickOf(q(b.app, '[data-act=export]'));
  q(b.app, '#imp').value = code;
  clickOf(q(b.app, '[data-act=import]'));
  assert.ok(q(b.app, '#imp').value === code, '확인을 누르는 사이 붙여 넣은 코드가 남는다');
  clickOf(q(b.app, '[data-act=import]'));
  assert.deepEqual(ls(b.app, 'cauhan-poc-v1'), v1);
  assert.deepEqual(ls(b.app, 'cauhan-v3').lessons, v3.lessons);
  // 잘못된 코드는 아무것도 쓰지 않는다
  q(b.app, '#imp').value = '{"app":"other"}';
  clickOf(q(b.app, '[data-act=import]'));
  clickOf(q(b.app, '[data-act=import]'));
  assert.deepEqual(ls(b.app, 'cauhan-poc-v1'), v1);
  assert.deepEqual([...a.errors, ...b.errors], []);
});
