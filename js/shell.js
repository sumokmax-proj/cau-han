/* v3 화면 껍데기: 아래 탭 5개, 해시 주소, 오늘·코스·연습·사전·나 화면, 레슨 화면, 진도 옮기기.
   화면 문구는 모두 초안이다(NIGHT_LOG 검수 목록). KO는 개발 확인용. */
Object.assign(T.vi,{
tagline:'Học tiếng Hàn từ đầu, bắc cầu qua âm Hán Việt',sample:'Bản thử nghiệm',voiceNote:'Giọng đọc máy',
tHome:'Hôm nay',tCourse:'Lộ trình',tPractice:'Luyện tập',tDict:'Từ điển',tMe:'Tôi',
lv0:'Bảng chữ cái',lv1:'Bước đầu',lv2:'Cơ bản',lv3:'Sơ cấp',lv4:'Trung cấp đầu',lv5:'Trung cấp',level:'Cấp {n}',
soon:'Sắp có',soonN:'{n} bài sắp có',w1Title:'Từ Hán Hàn: công việc',
chooseQ:'Bạn muốn bắt đầu từ đâu?',chH:'Từ bảng chữ cái',chHs:'Chưa đọc được chữ Hàn',chA:'Tôi đọc được chữ Hàn',chAs:'Bắt đầu từ các bài cơ bản',
chW:'Từ Hán Hàn',chWs:'Học từ vựng qua âm Hán Việt (20 từ)',chNote:'Có thể chọn lại trong mục Tôi.',
nextL:'Bài tiếp theo',go:'Học bài này',prep:'Các bài ở cấp này đang được chuẩn bị.',prepDev:'Bản xem trước: bật “Xem bản nháp” trong mục Tôi.',
revL:'Ôn chữ và từ',revN:'{n} mục đến hạn ôn',revGo:'Ôn ngay',nothingDue:'Chưa có gì cần ôn.',wordsSec:'Từ Hán Hàn',
qListen:'Nghe và chọn chữ đúng',qPair:'Bạn nghe thấy âm nào?',qRead:'Từ này nghĩa là gì?',qBuild:'Ghép chữ cho âm bạn nghe',
cons:'Phụ âm',vow:'Nguyên âm',play:'Nghe',letterHint:'Âm gần giống',noVoiceQ:'Thiết bị chưa có giọng đọc. Gợi ý âm: “{h}”',
bat:'Đọc gần giống {v} trong tiếng Việt',brT:'Từ Hán Hàn cũng vậy: âm Hán Việt kết thúc bằng {v}',
madeOk:'Đúng rồi! {x}',madeNo:'Bạn ghép được {m}. Âm đúng là {x}.',
lDone:'Xong bài!',lSum:'Đúng {ok}/{n}',revDone:'Ôn xong!',uStamp:'Con dấu hoàn thành bài',nextGo:'Bài tiếp',
draftBanner:'BẢN NHÁP · chưa kiểm duyệt',draftT:'Xem bản nháp (chỉ trang /dev/)',on:'Bật',off:'Tắt',
me:'Tôi',lessonsDone:'Bài học đã xong',unitsDone:'Bài lớn đã xong',unitStamps:'Con dấu bài học',
exportT:'Chuyển tiến độ sang máy khác',expHint:'Sao chép đoạn mã này, mở {app} ở máy khác rồi dán vào ô “Nhập tiến độ”.',
copyCode:'Sao chép mã',imp:'Nhập tiến độ',impGo:'Nhập',impSure:'Chạm lần nữa: tiến độ hiện tại sẽ bị thay thế',impOk:'Đã nhập tiến độ.',impBad:'Mã không hợp lệ.',
restart:'Chọn lại điểm bắt đầu',hanjaT:'Hán tự',dictWords:'Từ Hán Hàn',learnedT:'Đã học',learnedNone:'Chưa học chữ hay từ nào trong lộ trình.',
prWords:'Ôn từ Hán Hàn',prSoon:'Sắp có: Nghe · Đọc · Ngữ pháp · Hội thoại · Viết'
});
Object.assign(T.ko,{
tagline:'베트남어 한자음을 다리 삼아 처음부터 배우는 한국어',sample:'시험판',voiceNote:'기계 음성',
tHome:'오늘',tCourse:'코스',tPractice:'연습',tDict:'사전',tMe:'나',
lv0:'한글',lv1:'첫걸음',lv2:'기초',lv3:'초급',lv4:'중급 앞',lv5:'중급',level:'{n}단계',
soon:'준비 중',soonN:'{n}과 준비 중',w1Title:'한자어: 일과 직업',
chooseQ:'어디서 시작할까요?',chH:'한글부터',chHs:'한글을 아직 못 읽어요',chA:'한글은 읽어요',chAs:'기초 과부터',
chW:'한자어',chWs:'Hán Việt로 어휘 배우기(20단어)',chNote:'나 탭에서 다시 고를 수 있어요.',
nextL:'다음 레슨',go:'이 레슨 하기',prep:'이 단계의 레슨은 준비 중이에요.',prepDev:'미리보기: 나 탭에서 "초안 보기"를 켜세요.',
revL:'글자·단어 복습',revN:'복습할 항목 {n}개',revGo:'복습하기',nothingDue:'복습할 것이 없어요.',wordsSec:'한자어',
qListen:'듣고 맞는 글자를 고르세요',qPair:'어느 소리가 들렸나요?',qRead:'이 단어의 뜻은?',qBuild:'들은 소리를 글자로 조합하세요',
cons:'자음',vow:'모음',play:'듣기',letterHint:'비슷한 소리',noVoiceQ:'이 기기에는 음성이 없어요. 소리 힌트: “{h}”',
bat:'베트남어 {v}와 비슷하게 읽어요',brT:'한자어도 그래요: Hán Việt 음이 {v}로 끝나요',
madeOk:'정답! {x}',madeNo:'만든 글자는 {m}. 정답은 {x}.',
lDone:'레슨 완료!',lSum:'정답 {ok}/{n}',revDone:'복습 완료!',uStamp:'과 완료 도장',nextGo:'다음 레슨',
draftBanner:'초안 · 검수 전',draftT:'초안 보기 (/dev/ 전용)',on:'켜짐',off:'꺼짐',
me:'나',lessonsDone:'끝낸 레슨',unitsDone:'끝낸 과',unitStamps:'과 도장',
exportT:'다른 기기로 진도 옮기기',expHint:'이 코드를 복사해 다른 기기의 {app}에서 "진도 가져오기" 칸에 붙여 넣으세요.',
copyCode:'코드 복사',imp:'진도 가져오기',impGo:'가져오기',impSure:'한 번 더 누르면 지금 진도를 바꿔요',impOk:'진도를 가져왔어요.',impBad:'올바른 코드가 아니에요.',
restart:'시작점 다시 고르기',hanjaT:'한자',dictWords:'한자어',learnedT:'배운 것',learnedNone:'코스에서 배운 글자·단어가 아직 없어요.',
prWords:'한자어 복습',prSoon:'준비 중: 듣기 · 읽기 · 문법 · 대화 · 쓰기'
});

/* ---------- 탭과 주소 ---------- */
const IC={
home:'<path d="M4 11l8-6 8 6v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>',
course:'<path d="M3 17c3-6 15-6 18 0"/><path d="M7 14v5M12 12.5V19M17 14v5"/>',
practice:'<path d="M5 19l4-1L19 8l-3-3L6 15z"/><path d="M14 7l3 3"/>',
book:'<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h9"/>',
fb:'<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/>'};
const TABS=[['home','tHome'],['course','tCourse'],['practice','tPractice'],['book','tDict'],['fb','tMe']];
const TABOF={home:'home',course:'course',unit:'course',practice:'practice',book:'book',detail:'book',rules:'book',hanja:'book',learned:'book',fb:'fb',export:'fb'};
const NOTAB=['ses','done','lesson','ldone'];
const tabbar=()=>`<nav class="tabs" aria-label="${APP}">${TABS.map(([a,k])=>{const on=TABOF[scr]===a;
return `<button data-act="${a}"${on?' class="on" aria-current="page"':''}><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${IC[a]}</svg><span>${t(k)}</span></button>`;}).join('')}</nav>`;
let openU=null;
const ROUTES=['home','course','practice','book','fb','rules','hanja','learned','export','unit'];
const routeOf=()=>scr==='unit'&&openU?'#/unit/'+openU:'#/'+scr;
const fromHash=()=>{const m=(location.hash||'').match(/^#\/([a-z]+)(?:\/([A-Z]\d+))?$/);if(!m||!ROUTES.includes(m[1]))return;
if(m[1]==='unit'){if(!m[2]||!unitVisible(m[2]))return;openU=m[2];}scr=m[1];};
const syncHash=()=>{if(!ROUTES.includes(scr))return;const h=routeOf();if(location.hash!==h){try{history.pushState(null,'',h);}catch(e){}}};
window.addEventListener('popstate',()=>{if(NOTAB.includes(scr))return;fromHash();render();});

/* ---------- 공통 조각 ---------- */
const draftBar=()=>draftOn()?`<p class="draftb">${t('draftBanner')}</p>`:'';
const bigSay=x=>synth?`<button class="play" data-act="lsay" data-t="${esc(x)}">${SPK}<span>${t('play')}</span></button>`:'';
const lvName=n=>t('level',{n})+' · '+t('lv'+n);
const unitStamp=(id,anim)=>{const u=UNITS[id];const ch=u&&u.stamp?u.stamp:id;return `<span class="stp s3${anim?' press':''}" role="img" aria-label="${t('uStamp')} ${esc(unitTitle(id))}">${esc(ch)}</span>`;};

/* ---------- 오늘 ---------- */
const needChooser=()=>!!COURSE&&!s3.start&&!D.some(d=>seen(d.k));
const showWords=()=>!COURSE||s3.start==='W'||D.some(d=>seen(d.k));
const chooser=()=>`${draftBar()}<h2 class="ch-q">${t('chooseQ')}</h2><div class="choices">${[['H','chH','chHs'],['A','chA','chAs'],['W','chW','chWs']].map(([k,a,b])=>
`<button class="choice" data-act="setstart" data-s="${k}"><b>${t(a)}</b><span>${t(b)}</span></button>`).join('')}</div><p class="sub">${t('chNote')}</p>`;
const todayV3=()=>{if(!COURSE)return '';let h=draftBar();const due=dueItems().length;
if(s3.start&&s3.start!=='W'){const nx=nextLesson();
h+=nx?`<div class="paper"><span class="lab">${t('nextL')} · ${esc(unitTitle(nx.uid))}</span><p class="ltitle">${esc(lessonTitle(nx.l))}</p><button class="btn" data-act="lgo" data-u="${nx.uid}" data-l="${nx.l.id}">${t('go')}</button></div>`
:`<div class="paper"><p>${t('prep')}</p>${DEVSITE&&!s3.draft?`<p class="mut">${t('prepDev')}</p>`:''}</div>`;}
if(due)h+=`<div class="paper"><span class="lab">${t('revL')}</span><p>${t('revN',{n:due})}</p><button class="btn2" data-act="lreview">${t('revGo')}</button></div>`;
if(h&&showWords()&&s3.start!=='W')h+=`<h3>${t('wordsSec')}</h3>`;return h;};

/* ---------- 코스 ---------- */
const rCourse=()=>{if(!COURSE)return `${sub(t('tCourse'))}<p>${t('prep')}</p>`;const nx=nextLesson();
return `${sub(t('tCourse'))}${draftBar()}${levels().map(lv=>{const ids=(lv.units||[]).filter(unitVisible);const hidden=(lv.units||[]).length-ids.length+(lv.count||0);
return `<h3>${lvName(lv.n)}</h3><ul class="path">${ids.map(id=>{const done=unitDone(id),curU=nx&&nx.uid===id;
const prog=id==='W1'?D.filter(d=>seen(d.k)).length+'/'+D.length:UNITS[id].lessons.filter(l=>lessonDone(l.id)).length+'/'+UNITS[id].lessons.length;
return `<li><button class="urow${curU?' cur':''}" data-act="unit" data-u="${id}">${done?unitStamp(id):'<span class="stp s0" aria-hidden="true"></span>'}<span class="ut">${curU?'<mark>':''}${esc(unitTitle(id))}${curU?'</mark>':''}</span><span class="up">${prog}</span></button></li>`;}).join('')}
${hidden?`<li class="soon">${t('soonN',{n:hidden})}</li>`:''}</ul>`;}).join('')}`;};
const rUnit=()=>{const id=openU;if(id==='W1'){const c=counts();return `${sub(unitTitle(id),'course')}<p class="tag">${t('chWs')}</p>
<div class="stats">${stat(c.learned+'/'+D.length,t('learned'))}${stat(c.due,t('due'))}</div>${c.due+c.fresh>0?`<button class="btn big" data-act="start">${t('start')}</button>`:`<p class="none">${t('nothing')}</p>`}<button class="btn2" data-act="book">${t('book')}</button>`;}
const u=UNITS[id];return `${sub(unitTitle(id),'course')}${draftBar()}${u.can?`<p class="tag">${esc(u.can[st.ui]||u.can.vi)}</p>`:''}
<ul class="path">${u.lessons.map((l,i)=>`<li><button class="urow" data-act="lgo" data-u="${id}" data-l="${l.id}"><span class="lnum${lessonDone(l.id)?' ok':''}">${lessonDone(l.id)?'✓':i+1}</span><span class="ut">${esc(lessonTitle(l))}</span></button></li>`).join('')}</ul>
${unitDone(id)?`<p class="sub">${unitStamp(id)} ${t('uStamp')}</p>`:''}`;};

/* ---------- 연습 ---------- */
const rPractice=()=>{const due=COURSE?dueItems().length:0;const c=counts();
return `${sub(t('tPractice'))}<div class="tiles">
<button class="tile" data-act="lreview"${due?'':' disabled'}><b>${t('revL')}</b><span>${due?t('revN',{n:due}):t('nothingDue')}</span></button>
<button class="tile" data-act="start"${c.due+c.fresh>0?'':' disabled'}><b>${t('prWords')}</b><span>${t('startSub',{n:c.fresh,r:c.due})}</span></button>
<button class="tile" data-act="rules"><b>${t('rules')}</b><span>ㄱ→-c · ㄴ→-n · ㅁ→-m …</span></button>
<button class="tile" data-act="hanja"><b>${t('hanjaT')}</b><span>${new Set(D.flatMap(d=>d.s.map(x=>x[1]))).size}</span></button></div>
<p class="sub">${t('prSoon')}</p>`;};

/* ---------- 사전 ---------- */
const dictNav=cur=>`<div class="chips">${[['book','dictWords'],['hanja','hanjaT'],['learned','learnedT'],['rules','rules']].map(([a,k])=>`<button class="chip${cur===a?' on':''}" data-act="${a}">${t(k)}</button>`).join('')}</div>`;
const rHanja=()=>{const m=new Map();D.forEach(d=>d.s.forEach(x=>{if(!m.has(x[1]))m.set(x[1],{h:x[1],hv:x[2],ko:x[0],w:[]});const e=m.get(x[1]);if(!e.w.includes(d))e.w.push(d);}));
const list=[...m.values()].sort((a,b)=>b.w.length-a.w.length);
return `${sub(t('tDict'))}${dictNav('hanja')}<ul class="list">${list.map(e=>`<li class="hrow"><span class="stp s2">${e.h}</span><div><b>${e.hv}</b> <span class="kr">${e.ko}</span><div class="exs">${e.w.map(d=>`<button class="ex" data-act="open" data-k="${d.k}"><span class="kr">${d.k}</span> ${esc(d.vi)}</button>`).join('')}</div></div></li>`).join('')}</ul>`;};
const rLearned=()=>{const ids=Object.keys(s3.items).map(id=>({id,f:findItem(id)})).filter(x=>x.f);
return `${sub(t('tDict'))}${dictNav('learned')}${draftBar()}${ids.length?`<ul class="list">${ids.map(({id,f})=>`<li class="lrow2"><button class="ex" data-act="lsay" data-t="${esc(id[0]==='L'?f.x.say:f.x.k)}"><span class="kr">${esc(id[0]==='L'?f.x.ch:f.x.k)}</span></button><span>${esc(id[0]==='L'?f.x.hint:f.x.vi)}</span></li>`).join('')}</ul>`:`<p class="mut">${t('learnedNone')}</p>`}`;};

/* ---------- 나 ---------- */
const meTop=()=>{const us=Object.keys(s3.units).filter(id=>UNITS[id]);
return `<div class="stats">${stat(Object.keys(s3.lessons).length,t('lessonsDone'))}${stat(Object.keys(s3.units).length,t('unitsDone'))}${stat(D.filter(d=>sealOf(d.k)).length,t('sealCount',{n:''}).trim())}${stat(Object.keys(s3.items).length,t('learnedT'))}</div>
${us.length?`<h3>${t('unitStamps')}</h3><ul class="stamps">${us.map(id=>`<li>${unitStamp(id)}<small>${esc(unitTitle(id))}</small></li>`).join('')}</ul>`:''}
<div class="row2"><button class="btn2" data-act="export">${t('exportT')}</button><button class="btn2" data-act="restart">${t('restart')}</button></div>
${DEVSITE?`<div class="row2"><button class="btn2" data-act="draft" aria-pressed="${!!s3.draft}">${t('draftT')}: <b>${s3.draft?t('on'):t('off')}</b></button></div>`:''}`;};
let impArm=false,impMsg='';
const exportCode=()=>{let v1=null;try{v1=JSON.parse(localStorage.getItem(KEY));}catch(e){}return JSON.stringify({app:'cauhan',v:3,at:new Date().toISOString().slice(0,10),v1:v1||st,v3:s3});};
const rExport=()=>`${sub(t('exportT'),'fb')}<p class="mut">${t('expHint',{app:APP})}</p><textarea id="exp" rows="4" readonly></textarea><button class="btn2" data-act="expcopy">${t('copyCode')}</button>
<h3>${t('imp')}</h3><textarea id="imp" rows="4"></textarea><button class="btn2 danger" data-act="import">${impArm?t('impSure'):t('impGo')}</button>${impMsg?`<p class="okmsg">${impMsg}</p>`:''}`;
/* 가져오기: v1은 지금과 같은 모양으로만 쓴다(main 코드도 읽을 수 있게). 모양이 틀리면 아무것도 쓰지 않는다. */
const importCode=txt=>{let o;try{o=JSON.parse(txt);}catch(e){return false;}
if(!o||o.app!=='cauhan'||!o.v1||typeof o.v1.cards!=='object'||!Array.isArray(o.v1.log||[]))return false;
try{localStorage.setItem(KEY,JSON.stringify(o.v1));}catch(e){return false;}
st=Object.assign({ui:'vi',rate:0.9,cards:{},log:[],fb:[]},o.v1);s3=Object.assign(S3DEF(),o.v3||{});save3();syncSeals();return true;};

/* ---------- 레슨 화면 ---------- */
const optCls=(s,o,i)=>{if(s.pick<0)return '';if(o===s.ans)return ' ok';return i===s.pick?' no':'';};
const optsHtml=(s,kr)=>`<div class="grid2">${s.opts.map((o,i)=>`<button class="opt${kr?' kro':''}${optCls(s,o,i)}" data-act="lpick" data-i="${i}"${s.pick>=0?' disabled':''}>${esc(o)}</button>`).join('')}</div>`;
const fbHtml=s=>{if(!answered(s))return '';const ok=s.t==='build'?s.ok:s.opts[s.pick]===s.ans;
let m=ok?t('correct'):t('wrong');if(s.t==='build')m=ok?t('madeOk',{x:s.target}):t('madeNo',{m:s.made,x:s.target});
else if(s.t==='listen')m+=` <span class="kr">${s.ans}</span> = “${esc(s.hint)}”`;else if(s.t==='read')m+=` <span class="kr">${esc(s.k)}</span> = ${esc(s.ans)}`;else m+=` <span class="kr">${esc(s.ans)}</span>`;
return `<div class="fb ${ok?'good':'bad'}">${m}</div><button class="btn" data-act="lnext">${t('next')}</button>`;};
const rStep=s=>{const nx=`<button class="btn" data-act="lnext">${t('next')}</button>`;
switch(s.t){
case 'intro':return `<p class="lintro">${esc(s[st.ui]||s.vi)}</p>${nx}`;
case 'letter':return `<div class="bigl kr">${s.L.ch}</div><div class="center">${bigSay(s.L.say)}</div><p class="lintro center"><span class="lab">${t('letterHint')}</span><b>${esc(s.L.hint)}</b> · <span class="kr">${s.L.say}</span></p>${nx}`;
case 'listen':return `<p class="q">${t('qListen')}</p><div class="center">${synth?bigSay(s.say):`<p class="mut">${t('noVoiceQ',{h:s.hint})}</p>`}</div>${optsHtml(s,true)}${fbHtml(s)}`;
case 'pair':return `<p class="q">${t('qPair')}</p><div class="center">${synth?bigSay(s.say):`<p class="mut">${t('noVoiceQ',{h:s.say})}</p>`}</div>${optsHtml(s,true)}${fbHtml(s)}`;
case 'read':return `<div class="word"><span class="kw">${esc(s.k)}</span>${spk(s.k)}</div><p class="q">${t('qRead')}</p>${optsHtml(s,false)}${fbHtml(s)}`;
case 'build':{const done=answered(s),pv=s.c&&s.v?compose(s.c,s.v):(s.c||'')+(s.v||'');
return `<p class="q">${t('qBuild')}</p><div class="center">${synth?bigSay(s.target):`<p class="mut">${t('noVoiceQ',{h:s.target})}</p>`}</div><div class="bigl kr pv">${pv||'?'}</div>
<span class="lab">${t('cons')}</span><div class="grid3">${s.cons.map(c=>`<button class="opt kro${s.c===c?' sel':''}" data-act="lbc" data-c="${c}"${done?' disabled':''}>${c}</button>`).join('')}</div>
<span class="lab">${t('vow')}</span><div class="grid3">${s.vows.map(v=>`<button class="opt kro${s.v===v?' sel':''}" data-act="lbv" data-c="${v}"${done?' disabled':''}>${v}</button>`).join('')}</div>${fbHtml(s)}`;}
case 'batchim':return `<div class="eq kr"><button class="ex" data-act="lsay" data-t="${s.base}">${s.base}</button> + ${s.fin} = <button class="ex big" data-act="lsay" data-t="${s.res}">${s.res}</button></div><p class="lintro center">${s.note?esc(s.note[st.ui]||s.note.vi):t('bat',{v:`<b>${esc(s.vi)}</b>`})}</p>${nx}`;
case 'bridge':return `<p class="lintro">${t('brT',{v:`<b>${esc(s.vi)}</b>`})}</p>${s.note?`<p class="mut">${esc(s.note[st.ui]||s.note.vi)}</p>`:''}<ul class="list">${s.ex.map(e=>`<li class="hrow"><span class="stp s2">${e.h}</span><div><span class="kr kbig">${e.ko}</span> → <b>${e.hv}</b><div class="mut">${e.w}</div></div></li>`).join('')}</ul>${nx}`;
case 'word':return `${s.note?`<p class="lintro">${esc(s.note[st.ui]||s.note.vi)}</p>`:''}<div class="word"><span class="kw">${esc(s.d.k)}</span>${spk(s.d.k)}</div>
<ul class="list">${s.d.s.map(x=>`<li class="hrow"><span class="stp s2">${x[1]}</span><div><span class="kr kbig">${x[0]}</span> → <b>${x[2]}</b></div></li>`).join('')}</ul><p class="lintro center"><b>${esc(s.d.vi)}</b></p>${nx}`;
}return nx;};
const rLesson=()=>{const s=step(),pct=Math.round(ls.i/ls.q.length*100);
return `<div class="sbar"><button class="x" data-act="lquit" aria-label="${t('close')}">×</button><div class="prog"><i style="width:${pct}%"></i></div><span class="cnt">${ls.i+1}/${ls.q.length}</span></div>${draftBar()}${s.retry||s.rev?`<span class="tagr">${t('review')}</span>`:''}<div class="lstep">${rStep(s)}</div>`;};
const rLdone=()=>{const nx=!ls.review&&nextLesson();
return `<div class="done"><h2>${ls.review?t('revDone'):t('lDone')}</h2><p>${t('lSum',{ok:ls.ok,n:ls.n})}</p>
${ls.stampNew?`<h3>${t('uStamp')}</h3><ul class="stamps"><li>${unitStamp(ls.uid,!ls.stampShown)}<small>${esc(unitTitle(ls.uid))}</small></li></ul>`:''}
${nx?`<button class="btn" data-act="lgo" data-u="${nx.uid}" data-l="${nx.l.id}">${t('nextGo')}: ${esc(lessonTitle(nx.l))}</button>`:''}<button class="btn2" data-act="home">${t('home')}</button></div>`;};

/* ---------- 등록 ---------- */
Object.assign(SCREENS,{course:rCourse,unit:()=>openU&&unitVisible(openU)?rUnit():rCourse(),practice:rPractice,hanja:rHanja,learned:rLearned,export:rExport,
lesson:()=>ls&&step()?rLesson():rHome(),ldone:()=>{if(!ls)return rHome();const h=rLdone();ls.stampShown=true;return h;}});
const go=s=>()=>{scr=s;};
Object.assign(ACTS,{
course:go('course'),practice:go('practice'),hanja:go('hanja'),learned:go('learned'),
export:()=>{scr='export';impArm=false;impMsg='';},
unit:b=>{openU=b.dataset.u;scr='unit';},
setstart:b=>{s3.start=b.dataset.s;log3('start',s3.start);save3();},
restart:()=>{s3.start=null;save3();scr='home';},
draft:()=>{if(DEVSITE){s3.draft=!s3.draft;save3();}},
lgo:b=>{if(!startLesson(b.dataset.u,b.dataset.l))return false;},
lreview:()=>{if(!startReview())return false;},
lpick:b=>{lessonPick(+b.dataset.i);},
lbc:b=>{buildPick('c',b.dataset.c);},lbv:b=>{buildPick('v',b.dataset.c);},
lnext:()=>{lessonNext();},
lquit:()=>{ls=null;scr='home';},
lsay:b=>{say(b.dataset.t);return false;},
expcopy:b=>{const x=document.getElementById('exp');try{navigator.clipboard.writeText(x.value).then(()=>{b.textContent=t('copied');},()=>{x.select();});}catch(e){x.select();}return false;},
import:()=>{const x=document.getElementById('imp');const v=x?x.value.trim():'';if(!v){impMsg=t('impBad');return;}
if(!impArm){impArm=true;impDraft=v;return;}impArm=false;impMsg=importCode(v)?t('impOk'):t('impBad');}
});
for(const k of ['course','practice','hanja','learned','export','unit','lgo','lreview','lnext','restart'])ACTS[k].move=true;
let impDraft='';
POST.push(()=>{const i=document.getElementById('imp');if(i&&impDraft)i.value=impDraft;const e=document.getElementById('exp');if(e)e.value=exportCode();
if(scr!=='export'){impDraft='';}syncHash();});
