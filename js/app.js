/* Cầu Hàn — 단어 엔진과 화면. 여러 classic script가 전역 렉시컬 범위(const/let)를 공유한다. 빌드 없음. 순서: app.js → (v3 파일들) → boot.js */
/* ---------- content: 단어는 content/words.json에서 읽는다. t: A same / B said differently / C false friend. reviewed:true만 보인다 ---------- */
const D=[];
/* 앱 이름(가제, Max 2026-12-11). 화면 머리, 탭 라벨, 진도 옮기기 안내에 쓴다. 저장 키(cauhan-*)는 이름과 상관없이 그대로 둔다 */
const APP='한국어 공부앱';
/* v3 화면·동작 등록부: shell.js가 채운다. POST는 화면을 그린 뒤 실행할 함수들 */
const SCREENS={},ACTS={},POST=[];

const RULES=[
['ㄱ','-c, -ch',[['확','確','xác'],['책','責','trách'],['목','目','mục'],['약','約','ước']]],
['ㄹ','-t',[['출','出','xuất'],['필','必','tất'],['일','日','nhật']]],
['ㅂ','-p',[['법','法','pháp'],['업','業','nghiệp']]],
['ㅁ','-m',[['담','擔','đảm'],['임','任','nhiệm'],['검','檢','kiểm']]],
['ㄴ','-n',[['진','進','tiến'],['인','認','nhận'],['산','産','sản'],['관','管','quản']]],
['ㅇ','-ng, -nh',[['생','生','sinh'],['행','行','hành'],['정','情','tình'],['장','張','trương']]]
];
const SIM=[['확인','검사','검토']];
const T={vi:{
tagline:'Từ Hán Hàn cho người làm ở công ty Hàn Quốc',start:'Bắt đầu hôm nay',startSub:'{n} từ mới · {r} từ cần ôn · khoảng 3 phút',
learned:'Đã học',due:'Cần ôn',hanja:'Chữ Hán đã gặp',traps:'Bẫy đã gỡ',book:'Sổ từ',rules:'Quy tắc âm cuối',feedback:'Góp ý',
guessQ:'Âm Hán Việt của từ này là gì?',know:'Từ này tôi biết rồi',knownOk:'Đã đánh dấu là từ bạn biết. Xem lại cây cầu nhé:',
typeA:'Giống tiếng Việt',typeB:'Âm giống, người Việt nói khác',typeC:'Bẫy! Nghĩa khác hẳn',meaning:'Nghĩa',hvSays:'âm Hán Việt',
real:'Câu dùng thực tế',more:'Thêm câu ví dụ',next:'Tiếp',listen:'Nghe',qMean:'Từ tô vàng nghĩa là gì?',qCloze:'Chọn từ đúng cho chỗ trống',
correct:'Đúng rồi!',wrong:'Chưa đúng.',trapHit:'Dính bẫy rồi!',resOk:'Chính xác! {k} = {hv}',resNo:'Chưa đúng. {k} đọc là “{hv}”.',review:'Ôn tập',
done:'Xong rồi!',doneSum:'{n} từ mới · {r} từ ôn · đúng {ok}/{all} câu',trapsToday:'Bẫy hôm nay',howToday:'Hôm nay thấy thế nào?',
r1:'Chán',r2:'Bình thường',r3:'Hay, có ích',fbPh:'Muốn góp ý gì thêm? (không bắt buộc)',saveFb:'Lưu góp ý',thanks:'Cảm ơn! Đã lưu.',
home:'Về trang chính',learnMore:'Học thêm 5 từ',nothing:'Hôm nay xong hết rồi. Mai quay lại ôn nhé!',
voiceNote:'Giọng đọc máy (tạm thời), sẽ thay bằng giọng người Hàn thật',noVoice:'Thiết bị này chưa có giọng đọc tiếng Hàn',
sample:'Bản thử nghiệm · 20 từ',sameRoot:'Cùng gốc',fall:'Tất cả',fA:'Giống',fB:'Nói khác',fC:'Bẫy',
teaseA:'Âm là “{hv}”. Bạn đoán được nghĩa không?',teaseB:'Âm là “{hv}”, nhưng người Hàn dùng nó thế nào?',teaseC:'Nghe như “{hv}”… nhưng có đúng nghĩa đó không?',
rulesIntro:'Phụ âm cuối (받침) của từ Hán Hàn khớp khá đều với âm cuối Hán Việt. Nắm 6 quy tắc này, bạn đoán được rất nhiều từ mới.',
rulesEx:'Có ngoại lệ, ví dụ 승 承 → thừa. Chạm vào ví dụ để nghe.',fbAsk:'Điều gì hay, điều gì chán? Cứ nói thẳng.',
report:'Báo cáo cho Max',reportHint:'Sao chép đoạn này rồi gửi qua Zalo.',copy:'Sao chép báo cáo',copied:'Đã sao chép!',
testTools:'Công cụ thử nghiệm',testDue:'Ôn ngay tất cả từ đã học',testDone:'Tất cả từ đã học đều đến hạn ôn.',
sealToday:'Con dấu hôm nay',seal1:'Dấu mới',seal2:'Dấu đậm hơn',seal3:'Dấu hoàn chỉnh',
sealCount:'{n} con dấu',
sealHint:'Nhớ càng lâu, con dấu càng đậm.',
reset:'Xóa tiến độ',resetSure:'Chạm lần nữa để xóa',resetDone:'Đã xóa tiến độ.',close:'Đóng',back:'Quay lại'
},ko:{
tagline:'한국 회사에 다니는 베트남인을 위한 한자어',start:'오늘 학습 시작',startSub:'새 단어 {n} · 복습 {r} · 약 3분',
learned:'학습',due:'복습 대기',hanja:'만난 한자',traps:'피한 함정',book:'단어장',rules:'받침 규칙',feedback:'피드백',
guessQ:'이 단어의 베트남 한자음(Hán Việt)은?',know:'이미 아는 단어예요',knownOk:'아는 단어로 표시했어요. 연결만 다시 보세요:',
typeA:'베트남어와 같음',typeB:'음은 같지만 다른 말을 씀',typeC:'함정! 뜻이 다름',meaning:'뜻(베트남어)',hvSays:'베트남 한자음',
real:'실생활 문장',more:'예문 더 보기',next:'다음',listen:'듣기',qMean:'노란색 단어의 뜻은?',qCloze:'빈칸에 맞는 단어는?',
correct:'정답!',wrong:'오답.',trapHit:'함정에 걸렸어요!',resOk:'정답! {k} = {hv}',resNo:'오답. {k}의 음은 “{hv}”.',review:'복습',
done:'완료!',doneSum:'새 단어 {n} · 복습 {r} · 정답 {ok}/{all}',trapsToday:'오늘의 함정',howToday:'오늘 어땠어요?',
r1:'지루함',r2:'보통',r3:'유익함',fbPh:'추가 의견 (선택)',saveFb:'의견 저장',thanks:'저장했어요. 고마워요!',
home:'홈으로',learnMore:'5단어 더 학습',nothing:'오늘 학습을 모두 마쳤어요. 내일 복습하러 오세요!',
voiceNote:'기계 음성(임시), 실제 한국인 녹음으로 교체 예정',noVoice:'이 기기에는 한국어 음성이 없어요',
sample:'시험판 · 20단어',sameRoot:'같은 한자',fall:'전체',fA:'같음',fB:'다른 말',fC:'함정',
teaseA:'음은 “{hv}”. 뜻을 맞힐 수 있을까요?',teaseB:'음은 “{hv}”. 한국인은 어떻게 쓸까요?',teaseC:'“{hv}”처럼 들리지만… 정말 그 뜻일까요?',
rulesIntro:'한자어 받침은 베트남 한자음의 끝소리와 규칙적으로 대응해요. 이 6개 규칙을 알면 처음 보는 단어도 짐작할 수 있어요.',
rulesEx:'예외도 있어요. 예: 승 承 → thừa. 예시를 누르면 들을 수 있어요.',fbAsk:'좋았던 점, 지루했던 점을 솔직하게 적어 주세요.',
report:'Max에게 보낼 리포트',reportHint:'복사해서 Zalo로 보내면 돼요.',copy:'리포트 복사',copied:'복사됨!',
testTools:'테스트 도구',testDue:'학습한 단어 지금 복습하기',testDone:'학습한 단어를 모두 복습 대상으로 바꿨어요.',
sealToday:'오늘 찍은 도장',seal1:'첫 도장',seal2:'진해진 도장',seal3:'완성 도장',
sealCount:'도장 {n}개',
sealHint:'오래 기억할수록 도장이 진해져요.',
reset:'진도 초기화',resetSure:'한 번 더 누르면 초기화',resetDone:'진도를 초기화했어요.',close:'닫기',back:'뒤로'
}};
const INT=[0,1,3,7,14,30],DAY=864e5,KEY='cauhan-poc-v1';
const SPK='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7M18.5 6a8 8 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';

/* ---------- state ---------- */
let st={ui:'vi',rate:0.9,cards:{},log:[],fb:[]};
try{const raw=localStorage.getItem(KEY);if(raw)st=Object.assign(st,JSON.parse(raw));}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st));}catch(e){}};
const byK={};
const initWords=list=>{list.filter(w=>w.reviewed===true).forEach(d=>{d.i=D.length;d.hv=d.s.map(x=>x[2]).join(' ');d.hj=d.s.map(x=>x[1]).join('');byK[d.k]=d;D.push(d);});};
const t=(key,v)=>{let s=(T[st.ui]&&T[st.ui][key])||T.vi[key]||key;if(v)for(const n in v)s=s.split('{'+n+'}').join(v[n]);return s;};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const card=k=>st.cards[k]||(st.cards[k]={seen:false,stage:0,due:0,ok:0,no:0,known:false});
const seen=k=>!!(st.cards[k]&&st.cards[k].seen);
const logE=(e,k,ok)=>{st.log.push({t:Date.now(),e,k:k||null,ok:ok===undefined?null:ok});if(st.log.length>800)st.log=st.log.slice(-800);};

/* ---------- 도장 ---------- */
/* 단어당 도장 하나, 3단계(0 = 없음). 복습 간격 INT[stage] = 1,3,7,14,30일. stage p인 카드의 복습을 맞히면 INT[p]일 간격을 통과한 것이다.
   1 첫 도장: 퀴즈를 처음 맞힘(같은 세션의 재출제 포함)
   2 둘째 도장: p>=2 (3일 이상 간격) 복습을 맞힘 → stage 3 이상이 됨
   3 완성 도장: p=5 (30일 간격) 복습을 맞힘. stage는 5 → 5로 그대로라 stage만으로는 알 수 없다.
   그래서 지금까지의 최고 단계를 card.sl(선택 필드)에 남긴다. 틀려서 stage가 1로 돌아가도 받은 도장은 옅어지지 않는다(벌주지 않는다).
   "이미 알아요"는 퀴즈 없이 stage 4가 되므로 ok=0인 동안은 도장이 없고, 첫 실제 복습(14일 간격)을 맞히면 2가 된다. */
const sealOf=k=>(st.cards[k]&&st.cards[k].sl)||0;
const sealEarned=(rev,p)=>!rev?1:p>=5?3:p>=2?2:1;
/* sl이 없던 때의 진도에 도장을 소급한다. 완성 도장은 30일 통과를 증명할 수 없어 소급하지 않는다. 옛 버전과 번갈아 써도 맞도록 열 때마다 올리기만 한다. */
const syncSeals=()=>{let changed=false;const hit=new Set(st.log.filter(l=>l.e==='quiz'&&l.ok).map(l=>l.k));
for(const k in st.cards){const c=st.cards[k];const v=c.ok>0?(c.stage>=3?2:1):hit.has(k)?1:0;if(v>(c.sl||0)){c.sl=v;changed=true;}}
if(changed)save();};

/* ---------- speech ---------- */
const synth=('speechSynthesis' in window)?window.speechSynthesis:null;
let koVoice=null;
const pickVoice=()=>{try{const vs=synth.getVoices();koVoice=vs.find(v=>/^ko/i.test(v.lang))||null;}catch(e){}};
if(synth){pickVoice();try{synth.addEventListener('voiceschanged',pickVoice);}catch(e){}}
const tts=text=>{if(!synth)return;try{synth.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='ko-KR';if(koVoice)u.voice=koVoice;u.rate=st.rate;synth.speak(u);}catch(e){}};
/* 녹음 파일(audio)이 있으면 그것을 재생하고, 파일이 없거나 재생에 실패하면 기계 음성으로 대신한다. 첫 터치 안에서 바로 재생해야 해서 파일 존재를 미리 조회하지 않는다. */
let cur_a=null;
const say=(text,audio)=>{try{if(cur_a){cur_a.pause();cur_a=null;}}catch(e){}
if(!audio||typeof Audio==='undefined'){tts(text);return;}
let fell=false;const fallback=()=>{if(fell)return;fell=true;tts(text);};
try{if(synth)synth.cancel();const a=new Audio(audio);cur_a=a;a.playbackRate=st.rate<0.85?0.8:1;a.addEventListener('error',fallback);
const p=a.play();if(p&&p.catch)p.catch(fallback);}catch(e){fallback();}};
const sayEx=e=>say(e[0],e[2]);

/* ---------- question building ---------- */
const simOf=k=>SIM.find(g=>g.includes(k))||[k];
const others=d=>shuf(D.filter(x=>!simOf(d.k).includes(x.k)));
const hvOpts=d=>{const share=shuf(D.filter(x=>x.k!==d.k&&x.s.some(a=>d.s.some(b=>a[2]===b[2]))));let o=share.slice(0,1);shuf(D.filter(x=>x.k!==d.k&&!o.includes(x))).forEach(x=>{if(o.length<3)o.push(x);});return shuf([d.hv].concat(o.map(x=>x.hv)));};
const meanOpts=d=>{const o=[d.vi];if(d.t==='C')o.push(d.hv);others(d).forEach(x=>{if(o.length<4&&!o.includes(x.vi))o.push(x.vi);});return shuf(o);};
const clozeOpts=d=>{const o=[d.k];others(d).forEach(x=>{if(o.length<4)o.push(x.k);});return shuf(o);};
const mkQuiz=(d,rev)=>{const mode=Math.random()<.5?'mean':'cloze';return{type:'quiz',k:d.k,rev,mode,opts:mode==='mean'?meanOpts(d):clozeOpts(d),ans:mode==='mean'?d.vi:d.k,pick:-1};};

/* ---------- session ---------- */
let scr='home',ses=null,bookF='all',openK=null,resetArm=false,fbMsg='',draft='';
const counts=()=>{const now=Date.now();let due=0,fresh=0,learned=0;D.forEach(d=>{if(seen(d.k)){learned++;if(st.cards[d.k].due<=now)due++;}else fresh++;});return{due,fresh:Math.min(fresh,5),freshAll:fresh,learned};};
const newSession=n=>{const now=Date.now();
const due=D.filter(d=>seen(d.k)&&st.cards[d.k].due<=now).sort((a,b)=>st.cards[a.k].due-st.cards[b.k].due).slice(0,15);
const fresh=D.filter(d=>!seen(d.k)).slice(0,n);const q=[];
due.forEach(d=>q.push(mkQuiz(d,true)));
fresh.forEach(d=>q.push({type:'learn',k:d.k,phase:'guess',opts:hvOpts(d),pick:-1,more:0}));
shuf(fresh).forEach(d=>q.push(mkQuiz(d,false)));
ses={q,i:0,ok:0,n:0,stamps:{},stampShown:false,nNew:fresh.length,nRev:due.length,traps:[],rated:0,fbIdx:null};
scr=q.length?'ses':'home';logE('start');save();};
const cur=()=>ses&&ses.q[ses.i];
const speakCur=()=>{const it=cur();if(!it)return;const d=byK[it.k];if(it.type==='learn')say(d.k);else if(it.mode==='mean')sayEx(d.ex[0]);};
const learnPick=i=>{const it=cur();if(!it||it.phase!=='guess')return;const d=byK[it.k];it.pick=i;it.ok=it.opts[i]===d.hv;it.phase='reveal';
const c=card(it.k);c.seen=true;c.stage=0;c.due=Date.now();logE('learn',it.k,it.ok);save();};
const learnKnow=()=>{const it=cur();if(!it||it.phase!=='guess')return;it.known=true;it.phase='reveal';
const c=card(it.k);c.seen=true;c.known=true;c.stage=4;c.due=Date.now()+INT[4]*DAY;
ses.q=ses.q.filter((x,j)=>!(j>ses.i&&x.type==='quiz'&&x.k===it.k&&!x.rev));logE('known',it.k);save();};
const quizPick=i=>{const it=cur();if(!it||it.pick>=0)return;const d=byK[it.k];it.pick=i;const ok=it.opts[i]===it.ans;ses.n++;if(ok)ses.ok++;
const c=card(it.k);
if(ok){const lv=sealEarned(!it.retry&&it.rev,c.stage);if(lv>(c.sl||0)){c.sl=lv;ses.stamps[it.k]=lv;}}
if(!it.retry){if(ok){c.stage=it.rev?Math.min(c.stage+1,5):Math.max(c.stage,1);c.due=Date.now()+INT[c.stage]*DAY;c.ok++;}
else{c.stage=1;c.due=Date.now()+DAY;c.no++;ses.q.push(Object.assign(mkQuiz(d,false),{retry:true}));}}
else if(!ok)c.no++;
if(!ok&&d.t==='C'&&it.opts[i]===d.hv&&!ses.traps.includes(d.k))ses.traps.push(d.k);
logE('quiz',it.k,ok);save();if(it.mode==='cloze')sayEx(d.ex[0]);};

/* ---------- report for Max ---------- */
const report=()=>{const days=new Set(st.log.map(l=>new Date(l.t).toISOString().slice(0,10)));
const q=st.log.filter(l=>l.e==='quiz'),ok=q.filter(l=>l.ok).length;
const sn=D.filter(d=>seen(d.k)),kn=sn.filter(d=>st.cards[d.k].known);
const worst=D.filter(d=>st.cards[d.k]&&st.cards[d.k].no>0).sort((a,b)=>st.cards[b.k].no-st.cards[a.k].no).slice(0,5);
const r={1:0,2:0,3:0};st.fb.forEach(f=>{if(f.r)r[f.r]++;});
/* 세션 길이: 'start'부터 같은 세션의 'end'까지(초). 끝까지 가지 않은 세션은 길이를 알 수 없어 뺀다. 자리를 뜬 경우의 이상값을 줄이려고 중앙값을 쓴다. */
const ss=[];let s0=null;st.log.forEach(l=>{if(l.e==='start')s0=l.t;else if(l.e==='end'&&s0!==null){ss.push(Math.round((l.t-s0)/1000));s0=null;}});
const med=a=>{const b=a.slice().sort((x,y)=>x-y),m=b.length>>1;return b.length%2?b[m]:Math.round((b[m-1]+b[m])/2);};
const durTxt=ss.length?'중앙값 '+med(ss)+' / 마지막 '+ss[ss.length-1]+' (끝까지 한 세션 '+ss.length+'개)':'-';
const knTxt=sn.length?Math.round(kn.length/sn.length*100)+'% ('+kn.length+'/'+sn.length+')':'-';
const L=['Cầu Hàn POC 리포트','사용한 날: '+days.size+'일','학습: '+sn.length+'/'+D.length+' (이미 앎: '+kn.length+')','퀴즈 정답: '+ok+'/'+q.length,'세션 길이(초): '+durTxt,'이미 앎 비율: '+knTxt,
'많이 틀린 단어: '+(worst.map(d=>d.k+' ×'+st.cards[d.k].no).join(', ')||'-'),'세션 평가 – 지루함 '+r[1]+' / 보통 '+r[2]+' / 유익함 '+r[3],v3line(),'의견:'];
st.fb.filter(f=>f.txt).forEach(f=>L.push('- '+new Date(f.t).toISOString().slice(0,10)+(f.r?' ['+['','지루함','보통','유익함'][f.r]+'] ':' ')+f.txt));
L.push('DATA '+JSON.stringify({cards:st.cards,log:st.log.slice(-200)}));return L.join('\n');};

/* ---------- views ---------- */
const spk=(text,audio)=>synth?`<button class="spk" data-act="say" data-t="${esc(text)}"${audio?` data-a="${esc(audio)}"`:''} aria-label="${t('listen')}">${SPK}</button>`:'';
const bridge=(d,o={})=>`<div class="bridge${o.anim?' grow':''}" style="--n:${d.s.length}">${d.s.map(x=>`<div class="col"><div class="kos">${x[0]}</div><i class="cab"></i><div class="seal">${x[1]}</div><i class="cab"></i><div class="hvs">${x[2]}</div></div>`).join('')}</div>`;
const badge=d=>`<span class="badge b${d.t}">${t('type'+d.t)}</span>`;
const hl=(s,k)=>s.replace(k,'<mark>'+k+'</mark>');
const fam=(d,all)=>{const f=D.filter(x=>x.k!==d.k&&(all||seen(x.k))&&x.s.some(a=>d.s.some(b=>a[1]===b[1])));
return f.length?`<p class="fam">${t('sameRoot')}: ${f.map(x=>{const h=x.s.find(a=>d.s.some(b=>a[1]===b[1]));return `<b>${h[1]}</b> ${h[2]} → ${x.k} (${x.vi})`;}).join(' · ')}</p>`:'';};
const meta=(d,all)=>`<div class="meta">${badge(d)}<div class="mean"><span class="lab">${t('meaning')}</span><b>${d.vi}</b>${d.t!=='A'?` <span class="mut">(${t('hvSays')}: “${d.hv}”)</span>`:''}</div><p class="note">${d.n}</p>${fam(d,all)}</div>`;
const sents=(d,more)=>{const sh=d.ex.slice(0,1+more),left=d.ex.length-sh.length;
return `<div class="sents"><span class="lab">${t('real')}</span>${sh.map(e=>`<div class="sent">${spk(e[0],e[2])}<div><div class="kr">${hl(e[0],d.k)}</div><div class="vi">${e[1]}</div></div></div>`).join('')}${left>0?`<button class="btn2" data-act="more">${t('more')} (+${Math.min(2,left)})</button>`:''}</div>`;};
const head=()=>`<div class="head"><h1>${APP}</h1><button class="lang" data-act="ui">${st.ui==='vi'?'KO':'VI'}</button></div>`;
const sub=(title,back)=>`<div class="sbar"><button class="x" data-act="${back||'home'}" aria-label="${t('back')}">‹</button><h2>${title}</h2></div>`;
const stat=(v,l)=>`<div class="st"><b>${v}</b><span>${l}</span></div>`;

const rHome=()=>{if(typeof needChooser==='function'&&needChooser())return head()+chooser();
const top=typeof todayV3==='function'?todayV3():'';
if(!showWords())return `${head()}<p class="tag">${t('tagline')}</p>${top}<p class="foot">${t('sample')} · ${synth?t('voiceNote'):t('noVoice')}</p>`;
const c=counts();const nx=D.find(d=>!seen(d.k));const h=nx||D[Math.floor(Math.random()*D.length)];
const hj=new Set();let tr=0;D.forEach(d=>{if(seen(d.k)){d.s.forEach(x=>hj.add(x[1]));if(d.t==='C')tr++;}});
const cap=nx?t('tease'+h.t,{hv:h.hv}):h.vi;const can=c.due+c.fresh>0;
return `${head()}<p class="tag">${t('tagline')}</p>${top}
<button class="hero" data-act="${can?'start':'book'}">${bridge(h)}<p class="cap"><span class="kw2">${h.k}</span>${cap}</p></button>
<div class="stats">${stat(c.learned+'/'+D.length,t('learned'))}${stat(c.due,t('due'))}${stat(hj.size,t('hanja'))}${stat(tr,t('traps'))}<div class="st sstamp"><i aria-hidden="true"></i>${t('sealCount',{n:`<b>${D.filter(d=>sealOf(d.k)).length}</b>`})}</div></div>
${can?`<button class="btn big" data-act="start">${t('start')}</button><p class="sub">${t('startSub',{n:c.fresh,r:c.due})}</p>`:`<p class="none">${t('nothing')}</p>`}
<p class="foot">${t('sample')} · ${synth?t('voiceNote'):t('noVoice')}</p>`;};

const rLearn=(it,d)=>{const top=`<div class="word"><span class="kw">${d.k}</span>${spk(d.k)}</div>`;
if(it.phase==='guess')return top+`<p class="q">${t('guessQ')}</p><div class="grid2">${it.opts.map((o,i)=>`<button class="opt" data-act="pick" data-i="${i}">${o}</button>`).join('')}</div><button class="link" data-act="know">${t('know')}</button>`;
const res=it.known?`<p class="res">${t('knownOk')}</p>`:`<p class="res ${it.ok?'good':'bad'}">${t(it.ok?'resOk':'resNo',{k:d.k,hv:d.hv})}</p>`;
return top+res+bridge(d,{anim:true})+meta(d,false)+sents(d,it.more)+`<button class="btn" data-act="next">${t('next')}</button>`;};

const rQuiz=(it,d)=>{const e=d.ex[0],done=it.pick>=0;
const body=it.mode==='mean'
?`<p class="q">${t('qMean')}</p><div class="sent big">${spk(e[0],e[2])}<div><div class="kr">${hl(e[0],d.k)}</div></div></div>`
:`<p class="q">${t('qCloze')}</p><div class="sent big"><div><div class="kr">${done?hl(e[0],d.k):e[0].replace(d.k,'<span class="blank"></span>')}</div><div class="vi">${e[1]}</div></div></div>`;
const opts=`<div class="grid2">${it.opts.map((o,i)=>{let c='';if(done){if(o===it.ans)c=' ok';else if(i===it.pick)c=' no';}return `<button class="opt${it.mode==='cloze'?' kro':''}${c}" data-act="qpick" data-i="${i}"${done?' disabled':''}>${o}</button>`;}).join('')}</div>`;
let fb='';if(done){const ok=it.opts[it.pick]===it.ans,trap=!ok&&d.t==='C'&&it.opts[it.pick]===d.hv;
fb=`<div class="fb ${ok?'good':'bad'}"><b>${ok?t('correct'):(trap?t('trapHit'):t('wrong'))}</b> ${d.k} = ${d.vi}${d.t!=='A'?`<br>${d.n}`:''}${it.mode==='mean'?`<div class="vi" style="margin-top:6px">${e[1]}</div>`:''}</div><button class="btn" data-act="next">${t('next')}</button>`;}
return (it.rev?`<span class="tagr">${t('review')}</span>`:'')+body+opts+fb;};

const rSes=()=>{const it=cur(),d=byK[it.k],pct=Math.round(ses.i/ses.q.length*100);
return `<div class="sbar"><button class="x" data-act="home" aria-label="${t('close')}">×</button><div class="prog"><i style="width:${pct}%"></i></div><span class="cnt">${ses.i+1}/${ses.q.length}</span><button class="spd" data-act="slow">${st.rate<0.85?'0.7×':'1×'}</button></div>${it.type==='learn'?rLearn(it,d):rQuiz(it,d)}`;};

const stamp=(d,lv)=>`<span class="stp s${lv}" role="img" aria-label="${t('seal'+lv)} ${d.hj}">${d.hj}</span>`;
/* 이번 세션에서 처음 찍혔거나 진해진 도장. 없으면 영역 자체가 없다. 찍히는 애니메이션은 처음 그릴 때만(평가 버튼을 눌러 다시 그려도 반복하지 않는다). */
const rStamps=()=>{const ks=Object.keys(ses.stamps);if(!ks.length)return '';const anim=!ses.stampShown;ses.stampShown=true;
return `<h3>${t('sealToday')}</h3><ul class="stamps">${ks.map((k,i)=>{const d=byK[k],lv=ses.stamps[k];return `<li><span${anim?` class="press" style="animation-delay:${Math.min(i,8)*70}ms"`:''}>${stamp(d,lv)}</span><span class="kr">${k}</span><small>${t('seal'+lv)}</small></li>`;}).join('')}</ul>`;};

const rDone=()=>{const cs=[...new Set(ses.q.map(x=>x.k))].map(k=>byK[k]).filter(d=>d.t==='C');const left=counts().freshAll;
return `<div class="done"><h2>${t('done')}</h2><p>${t('doneSum',{n:ses.nNew,r:ses.nRev,ok:ses.ok,all:ses.n})}</p>
${rStamps()}
${cs.length?`<h3>${t('trapsToday')}</h3><ul class="trapl">${cs.map(d=>`<li><span class="kr">${d.k}</span> ≠ ${d.hv} → <b>${d.vi}</b></li>`).join('')}</ul>`:''}
<p class="q">${t('howToday')}</p><div class="rate">${[1,2,3].map(r=>`<button class="chip${ses.rated===r?' on':''}" data-act="rate" data-r="${r}">${t('r'+r)}</button>`).join('')}</div>
<textarea id="fbtxt" rows="3" placeholder="${t('fbPh')}"></textarea><button class="btn2" data-act="savefb">${t('saveFb')}</button>${fbMsg?`<p class="okmsg">${fbMsg}</p>`:''}
<button class="btn" data-act="home">${t('home')}</button>${left?`<button class="btn2" data-act="start">${t('learnMore')}</button>`:''}</div>`;};

const rBook=()=>{const list=D.filter(d=>bookF==='all'||d.t===bookF);
return `${sub(t('tDict'))}${dictNav('book')}<div class="chips">${['all','A','B','C'].map(f=>`<button class="chip${bookF===f?' on':''}" data-act="filter" data-f="${f}">${t(f==='all'?'fall':'f'+f)}</button>`).join('')}</div>
<p class="hint">${t('sealHint')}</p>
<ul class="list">${list.map(d=>`<li><button class="row" data-act="open" data-k="${d.k}"><span class="rk">${d.k}</span><span class="rh">${d.hj} · ${d.hv}</span><span class="rv">${d.vi}</span>${sealOf(d.k)?stamp(d,sealOf(d.k)):'<span class="stp s0" aria-hidden="true"></span>'}<span class="dot d${d.t}${seen(d.k)?' on':''}"></span></button></li>`).join('')}</ul>`;};

const rDetail=()=>{const d=byK[openK];return `${sub(d.k,'book')}<div class="word"><span class="kw">${d.k}</span>${spk(d.k)}</div>${bridge(d)}${meta(d,true)}${sents(d,4)}`;};

const rRules=()=>`${sub(t('tDict'))}${dictNav('rules')}<p>${t('rulesIntro')}</p><p class="mut">${t('rulesEx')}</p>
${RULES.map(r=>`<div class="rr"><div class="jamo">${r[0]}</div><div><div class="end">→ ${r[1]}</div><div class="exs">${r[2].map(x=>`<button class="ex" data-act="say" data-t="${x[0]}"><span class="kr">${x[0]}</span><span class="h">${x[1]}</span>${x[2]}</button>`).join('')}</div></div></div>`).join('')}`;

const rFb=()=>{const c=counts();return `${sub(t('me'))}${meTop()}<h3>${t('feedback')}</h3><div class="stats">${stat(c.learned+'/'+D.length,t('learned'))}${stat(c.due,t('due'))}${stat(st.fb.length,t('feedback'))}${stat(new Set(st.log.map(l=>new Date(l.t).toDateString())).size,st.ui==='vi'?'Ngày dùng':'사용일')}</div>
<label for="fbtxt" class="q" style="display:block">${t('fbAsk')}</label><textarea id="fbtxt" rows="4" placeholder="${t('fbPh')}"></textarea>
<button class="btn" data-act="savefb">${t('saveFb')}</button>${fbMsg?`<p class="okmsg">${fbMsg}</p>`:''}
<h3>${t('report')}</h3><p class="mut">${t('reportHint')}</p><textarea id="rep" rows="5" readonly></textarea><button class="btn2" data-act="copy">${t('copy')}</button>
<h3>${t('testTools')}</h3><div class="row2"><button class="btn2" data-act="testdue">${t('testDue')}</button><button class="btn2 danger" data-act="reset">${resetArm?t('resetSure'):t('reset')}</button></div>`;};

const app=document.getElementById('app');
const render=()=>{const ta=document.getElementById('fbtxt');if(ta)draft=ta.value;
let h;if(SCREENS[scr])h=SCREENS[scr]();else if(scr==='ses'&&cur())h=rSes();else if(scr==='done'&&ses)h=rDone();else if(scr==='book')h=rBook();else if(scr==='detail'&&openK)h=rDetail();else if(scr==='rules')h=rRules();else if(scr==='fb')h=rFb();else{scr='home';h=rHome();}
if(!NOTAB.includes(scr))h+=tabbar();
app.innerHTML=h;document.documentElement.lang=st.ui;
const t2=document.getElementById('fbtxt');if(t2)t2.value=draft;const rep=document.getElementById('rep');if(rep)rep.value=report();POST.forEach(f=>f());};

const MOVE=['start','home','book','rules','fb','open','next'];
app.addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(!b||b.disabled)return;const a=b.dataset.act;
switch(a){
case 'say':say(b.dataset.t,b.dataset.a);return;
case 'ui':st.ui=st.ui==='vi'?'ko':'vi';save();break;
case 'start':fbMsg='';draft='';newSession(5);speakCur();break;
case 'home':scr='home';resetArm=false;fbMsg='';break;
case 'book':scr='book';break;
case 'rules':scr='rules';break;
case 'fb':scr='fb';fbMsg='';resetArm=false;break;
case 'filter':bookF=b.dataset.f;break;
case 'open':openK=b.dataset.k;scr='detail';say(openK);break;
case 'slow':st.rate=st.rate<0.85?0.9:0.7;save();break;
case 'pick':learnPick(+b.dataset.i);break;
case 'know':learnKnow();break;
case 'more':{const it=cur();if(it)it.more+=2;break;}
case 'next':ses.i++;if(ses.i>=ses.q.length){scr='done';logE('end');save();}else speakCur();break;
case 'qpick':quizPick(+b.dataset.i);break;
case 'rate':{const r=+b.dataset.r;if(ses.fbIdx!==null&&st.fb[ses.fbIdx])st.fb[ses.fbIdx].r=r;else{st.fb.push({t:Date.now(),r,txt:''});ses.fbIdx=st.fb.length-1;}ses.rated=r;logE('rate',null,r);save();break;}
case 'savefb':{const ta=document.getElementById('fbtxt');const v=ta?ta.value.trim():'';if(!v)return;
if(scr==='done'&&ses&&ses.fbIdx!==null&&st.fb[ses.fbIdx]){const f=st.fb[ses.fbIdx];f.txt=f.txt?f.txt+' / '+v:v;}else st.fb.push({t:Date.now(),r:0,txt:v});
save();ta.value='';draft='';fbMsg=t('thanks');break;}
case 'copy':{const txt=report();const sel=()=>{const r=document.getElementById('rep');if(r){r.focus();r.select();}};
try{navigator.clipboard.writeText(txt).then(()=>{b.textContent=t('copied');},sel);}catch(e){sel();}return;}
case 'testdue':D.forEach(d=>{if(seen(d.k))st.cards[d.k].due=0;});save();fbMsg=t('testDone');break;
case 'reset':if(!resetArm)resetArm=true;else{st.cards={};st.log=[];st.fb=[];resetArm=false;save();const dr=s3.draft;s3=S3DEF();s3.draft=dr;save3();fbMsg=t('resetDone');}break;
default:{const f=ACTS[a];if(!f||f(b)===false)return;}
}
render();if(MOVE.includes(a)||(ACTS[a]&&ACTS[a].move))window.scrollTo(0,0);});
document.addEventListener('keydown',e=>{if(e.target.tagName==='TEXTAREA')return;
if(/^[1-4]$/.test(e.key)){const bs=app.querySelectorAll('.opt:not([disabled])');const b=bs[+e.key-1];if(b)b.click();}
else if(e.key==='Enter'){const n=app.querySelector('[data-act=next],[data-act=lnext]');if(n)n.click();}});
