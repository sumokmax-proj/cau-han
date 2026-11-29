/* 시작: 단어를 읽고 첫 화면을 그린다. 모든 스크립트가 정의된 뒤 마지막에 실행되어야 한다. */
const LOADERR='Không tải được danh sách từ vựng. Hãy kiểm tra mạng rồi tải lại trang.';
const loadFail=()=>{app.innerHTML='<div class="done"><p>'+LOADERR+'</p><button class="btn" data-act="reload">Tải lại</button></div>';};
app.addEventListener('click',ev=>{if(ev.target.closest('[data-act=reload]'))location.reload();});
fetch('content/words.json').then(r=>{if(!r.ok)throw new Error(r.status);return r.json();})
.then(list=>{initWords(list);if(!D.length)throw new Error('empty');syncSeals();})
.then(()=>loadCourse()).then(()=>{fromHash();try{history.replaceState(null,'',routeOf());}catch(e){}render();}).catch(loadFail);
