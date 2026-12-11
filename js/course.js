/* v3 코스 엔진: 별도 저장 키, 코스·과 읽기, 레슨 플레이어, 글자·단어 복습.
   저장 안전: cauhan-poc-v1(단어 진도)은 지금 형식 그대로 app.js가 읽고 쓴다. main 사이트와 /dev/가 같은 브라우저에서
   localStorage를 공유하므로 v1의 모양은 절대 바꾸지 않는다. v3에서 새로 생긴 데이터는 cauhan-v3에만 쓴다. */
const KEY3='cauhan-v3';
const S3DEF=()=>({v:3,start:null,draft:false,units:{},lessons:{},items:{},log:[]});
let s3=S3DEF();
const load3=()=>{try{const r=localStorage.getItem(KEY3);s3=Object.assign(S3DEF(),r?JSON.parse(r):{});}catch(e){s3=S3DEF();}};
load3();
const save3=()=>{try{localStorage.setItem(KEY3,JSON.stringify(s3));}catch(e){}};
const log3=(e,id,ok)=>{s3.log.push({t:Date.now(),e,id:id||null,ok:ok===undefined?null:ok});if(s3.log.length>500)s3.log=s3.log.slice(-500);};
/* 초안 보기: 검수 전(reviewed:false) 콘텐츠를 개발자가 확인하는 모드. /dev/ 미리보기와 로컬에서만 켤 수 있다. main 사이트에서는 항상 꺼져 있다. */
const DEVSITE=/\/dev\//.test(location.pathname)||/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const draftOn=()=>DEVSITE&&!!s3.draft;
const vis=x=>!!x&&(x.reviewed===true||draftOn());

/* ---------- 코스 읽기 ---------- */
let COURSE=null;const UNITS={};
const loadCourse=()=>fetch('content/course.json').then(r=>{if(!r.ok)throw new Error(r.status);return r.json();})
.then(c=>{COURSE=c;return Promise.all(Object.entries(c.units||{}).filter(([,u])=>u.file).map(([id,u])=>
  fetch(u.file).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.id===id)UNITS[id]=j;}).catch(()=>{})));})
.catch(()=>{COURSE=null;});
const START_LV={H:0,A:1,W:5};
const levels=()=>COURSE?COURSE.levels:[];
const unitVisible=id=>id==='W1'?D.length>0:vis(UNITS[id])&&UNITS[id].lessons.length>0;
const unitTitle=id=>id==='W1'?t('w1Title'):(UNITS[id]&&UNITS[id].title?(UNITS[id].title[st.ui]||UNITS[id].title.vi):id);
const lessonTitle=l=>l.title?(l.title[st.ui]||l.title.vi):l.id;
const lessonDone=lid=>!!s3.lessons[lid];
const unitDone=id=>id==='W1'?D.length>0&&D.every(d=>seen(d.k)):!!s3.units[id];
const letterOf=(u,ch)=>(u.letters||[]).find(x=>x.ch===ch&&vis(x));
const vocabOf=(u,k)=>(u.vocab||[]).find(x=>x.k===k&&vis(x));
/* 시작점 단계부터 순서대로, 보이는 과 중 안 끝낸 첫 레슨. 단어 묶음(W1)은 기존 단어 세션이 맡으므로 건너뛴다. */
const nextLesson=()=>{const from=START_LV[s3.start]===undefined?0:START_LV[s3.start];
for(const lv of levels()){if(lv.n<from)continue;for(const id of lv.units||[]){if(id==='W1'||!unitVisible(id))continue;
const l=UNITS[id].lessons.find(x=>!lessonDone(x.id));if(l)return{uid:id,l};}}return null;};

/* ---------- 한글 조합 ---------- */
const CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ',
JONG=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
const compose=(c,v,f)=>String.fromCharCode(0xAC00+(CHO.indexOf(c)*21+JUNG.indexOf(v))*28+JONG.indexOf(f||''));
const addFin=(syl,f)=>{const x=syl.charCodeAt(0)-0xAC00;return String.fromCharCode(0xAC00+x-x%28+JONG.indexOf(f));};
const finOf=s=>{const x=s.charCodeAt(0)-0xAC00;return x>=0&&x<11172?JONG[x%28]:'';};
/* 받침 다리 예: words.json(검수된 단어)의 음절 중 그 받침으로 끝나는 것. 한자와 Hán Việt는 words.json 값만 쓴다. */
const bridgeEx=fin=>{const out=[],got=new Set();D.forEach(d=>d.s.forEach(x=>{if(out.length<3&&finOf(x[0])===fin&&!got.has(x[0])){got.add(x[0]);out.push({ko:x[0],h:x[1],hv:x[2],w:d.k});}}));return out;};

/* ---------- 문제 만들기 ---------- */
/* alike: 소리가 거의 같은 글자 묶음(ㅐ/ㅔ, ㅚ/ㅙ/ㅞ). 듣기 문제에서 서로 오답 보기로 내지 않는다 */
const sameSound=(a,b)=>a.say===b.say||(!!a.alike&&a.alike===b.alike);
const qListen=(pool,L)=>{const others=[];shuf(pool.filter(x=>x.ch!==L.ch&&!sameSound(x,L))).forEach(x=>{if(others.length<2&&!others.some(o=>sameSound(o,x)))others.push(x);});
return{t:'listen',id:'L:'+L.ch,say:L.say,hint:L.hint,opts:shuf([L].concat(others)).map(x=>x.ch),ans:L.ch,pick:-1};};
const qRead=(pool,V)=>{const others=shuf(pool.filter(x=>x.k!==V.k)).slice(0,2);
return{t:'read',id:'V:'+V.k,k:V.k,opts:shuf([V].concat(others)).map(x=>x.vi),ans:V.vi,pick:-1};};
const unitPools=u=>({L:(u.letters||[]).filter(vis),V:(u.vocab||[]).filter(vis)});
const checkQs=(u,n)=>{const p=unitPools(u);const qs=[];
const Ls=p.L.filter((x,i,a)=>a.findIndex(y=>y.say===x.say)===i);
shuf(Ls).forEach(L=>qs.push(qListen(Ls,L)));shuf(p.V).forEach(V=>p.V.length>2&&qs.push(qRead(p.V,V)));
return shuf(qs).slice(0,n);};
const expand=(u,steps)=>{const out=[];steps.forEach(s=>{
if(s.t==='intro')out.push({t:'intro',vi:s.vi,ko:s.ko});
else if(s.t==='letter'){const L=letterOf(u,s.ch);if(L)out.push({t:'letter',L});}
else if(s.t==='listen'){const pool=s.pool.map(ch=>letterOf(u,ch)).filter(Boolean);if(pool.length>1)shuf(pool).slice(0,s.n||pool.length).forEach(L=>out.push(qListen(pool,L)));}
else if(s.t==='read'){const pool=s.pool.map(k=>vocabOf(u,k)).filter(Boolean);if(pool.length>2)shuf(pool).slice(0,s.n||pool.length).forEach(V=>out.push(qRead(pool,V)));}
else if(s.t==='build')out.push({t:'build',target:s.target,cons:shuf(s.cons),vows:shuf(s.vows),c:null,v:null});
else if(s.t==='pair'){const ans=Math.random()<.5?s.a:s.b;out.push({t:'pair',opts:shuf([s.a,s.b]),ans,say:ans,pick:-1});}
else if(s.t==='batchim')out.push({t:'batchim',base:s.base,fin:s.fin,vi:s.vi,note:s.note,res:addFin(s.base,s.fin)});
else if(s.t==='bridge'){const ex=bridgeEx(s.fin);if(ex.length)out.push({t:'bridge',fin:s.fin,vi:s.vi,note:s.note,ex});}
else if(s.t==='word'){const d=D.find(x=>x.k===s.k);if(d)out.push({t:'word',d,note:s.note});}
else if(s.t==='check')checkQs(u,s.n||8).forEach(q=>out.push(q));});
return out;};

/* ---------- 간격 반복 (글자·단어 항목). 간격은 단어와 같은 INT ---------- */
const itemSeen=(id,ok,rev)=>{const c=s3.items[id]||(s3.items[id]={stage:0,due:0,ok:0,no:0});
if(ok){c.stage=rev?Math.min(c.stage+1,5):Math.max(c.stage,1);c.ok++;}else{c.stage=1;c.no++;}
c.due=Date.now()+INT[c.stage]*DAY;};
const findItem=id=>{const k=id.slice(2);for(const uid in UNITS){const u=UNITS[uid];if(!vis(u))continue;
const x=id[0]==='L'?letterOf(u,k):vocabOf(u,k);if(x)return{u,x};}return null;};
const dueItems=()=>{const now=Date.now();return Object.keys(s3.items).filter(id=>s3.items[id].due<=now&&findItem(id));};
const reviewQs=()=>dueItems().slice(0,12).map(id=>{const f=findItem(id),p=unitPools(f.u);
return id[0]==='L'?qListen(p.L,f.x):qRead(p.V.length>2?p.V:p.V.concat(findAllVocab().filter(v=>v.k!==f.x.k).slice(0,2)),f.x);});
const findAllVocab=()=>Object.values(UNITS).filter(vis).flatMap(u=>(u.vocab||[]).filter(vis));

/* ---------- 레슨 플레이어 ---------- */
let ls=null;
const startLesson=(uid,lid)=>{const u=UNITS[uid];if(!u||!vis(u))return false;const l=u.lessons.find(x=>x.id===lid);if(!l)return false;
const q=expand(u,l.steps);if(!q.length)return false;ls={uid,lid,q,i:0,ok:0,n:0,review:false,stampNew:false};scr='lesson';log3('lstart',lid);save3();sayStep();return true;};
const startReview=()=>{const q=reviewQs();if(!q.length)return false;q.forEach(x=>{x.rev=true;});ls={uid:null,lid:null,q,i:0,ok:0,n:0,review:true,stampNew:false};scr='lesson';log3('rstart');save3();sayStep();return true;};
const step=()=>ls&&ls.q[ls.i];
const sayStep=()=>{const s=step();if(!s)return;if(s.t==='listen'||s.t==='pair')say(s.say);else if(s.t==='letter')say(s.L.say);else if(s.t==='read')say(s.k);else if(s.t==='word')say(s.d.k);else if(s.t==='build')say(s.target);};
const answered=s=>s.t==='build'?!!(s.c&&s.v):s.pick>=0;
const lessonPick=i=>{const s=step();if(!s||s.pick>=0)return;s.pick=i;const ok=s.opts[i]===s.ans;ls.n++;if(ok)ls.ok++;
if(s.id&&!s.retry)itemSeen(s.id,ok,!!s.rev);
if(!ok&&!s.retry)ls.q.push(Object.assign({},s,{pick:-1,retry:true,opts:shuf(s.opts)}));
log3('q',s.id||s.t,ok);save3();if(s.t==='pair')say(s.ans);};
const buildPick=(kind,ch)=>{const s=step();if(!s||answered(s))return;s[kind]=ch;
if(s.c&&s.v){s.made=compose(s.c,s.v);s.ok=s.made===s.target;ls.n++;if(s.ok)ls.ok++;log3('q','build',s.ok);save3();say(s.target);}};
const lessonNext=()=>{ls.i++;if(ls.i<ls.q.length){sayStep();return;}
if(!ls.review){s3.lessons[ls.lid]={done:Date.now(),ok:ls.ok,n:ls.n};const u=UNITS[ls.uid];
if(!s3.units[ls.uid]&&u.lessons.every(x=>lessonDone(x.id))){s3.units[ls.uid]={done:Date.now()};ls.stampNew=true;}}
log3('lend',ls.lid);save3();scr='ldone';};
/* 리포트(app.js report)에 붙는 한 줄 */
const v3line=()=>'v3: 시작 '+(s3.start||'-')+' / 끝낸 레슨 '+Object.keys(s3.lessons).length+' / 끝낸 과 '+Object.keys(s3.units).length+' / 글자·단어 항목 '+Object.keys(s3.items).length+(draftOn()?' / 초안 보기 켜짐':'');
