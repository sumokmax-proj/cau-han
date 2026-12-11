// 코스 콘텐츠 검사: course.json이 가리키는 과 파일의 모양, 참조, 검수 표시, 한자 금지 규칙
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { ROOT } = require('./helpers/app');

const read = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const course = read('content/course.json');
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
const WORDS = new Set(read('content/words.json').filter((w) => w.reviewed === true).map((w) => w.k));
const units = Object.entries(course.units).filter(([, u]) => u.file).map(([id, u]) => [id, read(u.file), u.file]);

test('course.json: 모든 과 id는 단계 목록에 한 번씩, 파일 과는 존재한다', () => {
  const listed = course.levels.flatMap((l) => l.units || []);
  assert.equal(new Set(listed).size, listed.length);
  for (const id of Object.keys(course.units)) assert.ok(listed.includes(id), id);
  for (const [, , file] of units) assert.ok(fs.existsSync(path.join(ROOT, file)), file);
});

test('과 파일: id, reviewed, 항목마다 reviewed, 초안은 drafts/ 안에', () => {
  for (const [id, u, file] of units) {
    assert.equal(u.id, id);
    assert.equal(typeof u.reviewed, 'boolean', `${id}.reviewed`);
    if (u.reviewed !== true) assert.match(file, /^content\/drafts\//, `${id}: 검수 전 과는 drafts/에 둔다`);
    for (const x of [...(u.letters || []), ...(u.vocab || [])]) assert.equal(typeof x.reviewed, 'boolean', `${id}: ${x.ch || x.k}`);
  }
});

test('과 파일: 한자·Hán Việt를 새로 적지 않는다(다리 예는 words.json에서만 가져온다)', () => {
  for (const [id, u] of units) {
    const txt = JSON.stringify(u);
    assert.ok(!/[一-鿿]/.test(txt), `${id}: 한자가 들어 있으면 안 된다`);
    for (const v of u.vocab || []) assert.ok(!('s' in v) && !('hanja' in v), `${id}: ${v.k}에 한자 필드`);
  }
});

test('레슨 단계: 참조하는 글자·단어가 있고, 조합 문제는 보기로 만들 수 있다', () => {
  const ids = new Set();
  for (const [id, u] of units) {
    const L = new Set((u.letters || []).map((x) => x.ch));
    const V = new Set((u.vocab || []).map((x) => x.k));
    for (const l of u.lessons) {
      assert.ok(!ids.has(l.id), `레슨 id 중복: ${l.id}`); ids.add(l.id);
      assert.ok(l.title && l.title.vi, `${l.id}: 제목`);
      for (const s of l.steps) {
        if (s.t === 'letter') assert.ok(L.has(s.ch), `${l.id}: ${s.ch}`);
        if (s.t === 'listen') s.pool.forEach((c) => assert.ok(L.has(c), `${l.id}: ${c}`));
        if (s.t === 'read') s.pool.forEach((k) => assert.ok(V.has(k), `${l.id}: ${k}`));
        if (s.t === 'build') {
          const code = s.target.charCodeAt(0) - 0xAC00;
          assert.ok(s.cons.includes(CHO[Math.floor(code / 588)]), `${l.id}: ${s.target} 자음`);
          assert.ok(s.vows.includes(JUNG[Math.floor((code % 588) / 28)]), `${l.id}: ${s.target} 모음`);
        }
        if (s.t === 'intro') assert.ok(s.vi, `${l.id}: intro vi`);
        if (s.t === 'word') assert.ok(WORDS.has(s.k), `${l.id}: ${s.k}는 검수된 words.json 단어여야 한다`);
        assert.ok(['intro', 'letter', 'listen', 'read', 'build', 'pair', 'batchim', 'bridge', 'word', 'check'].includes(s.t), `${l.id}: 모르는 단계 ${s.t}`);
      }
    }
  }
});
