(()=>{const q=(s,e=document)=>e.querySelector(s),qq=(s,e=document)=>[...e.querySelectorAll(s)];
let t=q('.toggle'),m=q('.mainlinks');
function close(){m.classList.remove('open');t.setAttribute('aria-expanded','false');t.textContent='☰'}
t.onclick=()=>{if(m.classList.contains('open'))close();else{m.classList.add('open');t.setAttribute('aria-expanded','true');t.textContent='×'}};
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
document.addEventListener('click',e=>{if(!t.contains(e.target))close()});
const dlg=q('dialog'); if(dlg){
function show(el){const a=q('img',el); q('img',dlg).src=a.src;q('img',dlg).alt=a.alt;q('figcaption',dlg).textContent=a.alt;dlg.showModal()}
qq('.photo').forEach(el=>el.onclick=()=>show(el));dlg.onclick=()=>dlg.close()}
const search=q('.search');if(search){const rows=qq('.scroll tbody tr'),out=q('.result');search.oninput=()=>{let n=0;const v=search.value.trim().toLowerCase();for(const r of rows){r.hidden=!r.textContent.toLowerCase().includes(v);if(!r.hidden)n++}out.textContent=n+' 条记录'}}
const f=q('details#editions');function check(){if(f&&location.hash==='#editions')f.open=true}check();window.addEventListener('hashchange',check);
})()