(()=>{const q=(s,e=document)=>e.querySelector(s),qq=(s,e=document)=>[...e.querySelectorAll(s)];
let t=q('.toggle'),m=q('.mainlinks');
function close(){m.classList.remove('open');t.setAttribute('aria-expanded','false');t.textContent='☰'}
t.onclick=()=>{if(m.classList.contains('open'))close();else{m.classList.add('open');t.setAttribute('aria-expanded','true');t.textContent='×'}};
document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
document.addEventListener('click',e=>{if(!t.contains(e.target))close()});
const dlg=q('body>dialog'); if(dlg){
function show(el){const a=q('img',el); q('img',dlg).src=a.src;q('img',dlg).alt=a.alt;q('figcaption',dlg).textContent=a.alt;dlg.showModal()}
document.addEventListener('click',e=>{const el=e.target.closest('button.photo');if(el)show(el)});dlg.onclick=()=>dlg.close()}
const search=q('.search');if(search){const rows=qq('.scroll tbody tr'),out=q('.result');search.oninput=()=>{let n=0;const v=search.value.trim().toLowerCase();for(const r of rows){r.hidden=!r.textContent.toLowerCase().includes(v);if(!r.hidden)n++}out.textContent=n+' 条记录'}}
const f=q('details#editions');function check(){if(f&&location.hash==='#editions')f.open=true}check();window.addEventListener('hashchange',check);
})();
(() => {
  const $ = (s, e=document) => e.querySelector(s);
  const all = (s,e=document) => [...e.querySelectorAll(s)];
  const set = (buttons,b) => buttons.forEach(t => t.setAttribute('aria-pressed', String(t===b)));
  for (const root of all('[data-sections]')) {
    const buttons=all(':scope > .segments > button',root);
    const panes=all(':scope > [data-choice]',root);
    function pick(b) {
      set(buttons,b);
      panes.forEach(p=>p.hidden=p.dataset.choice!==b.dataset.pick);
    }
    buttons.forEach(b=>b.onclick=()=>pick(b));
    pick(buttons.find(b=>b.getAttribute('aria-pressed')==='true'));
  }
  for (const film of all('.film')) {
    const v=$('video',film),buttons=all('button[data-movie]',film);
    buttons.forEach(b=>b.onclick=()=>{
      if (b.getAttribute('aria-pressed')==='true') return;
      const playing=!v.paused;
      v.pause();
      set(buttons,b);
      v.poster=b.dataset.movie.replace('.mp4','.webp');
      v.src=b.dataset.movie;
      v.setAttribute('aria-label',b.dataset.caption);
      v.load();
      if (playing) v.play().catch(()=>{});
    });
    v.onplay=()=>all('video').forEach(o=>{if(o!==v)o.pause()});
  }
  const pv=$('.pv-load');
  if(pv) pv.onclick=()=>{
    all('video').forEach(v=>v.pause());
    const f=document.createElement('iframe');
    f.src='https://player.bilibili.com/player.html?bvid=BV1vSmmzwEUS&cid=44504256019&p=1&autoplay=1&danmaku=0';
    f.title='永恒凝愿活动预告';
    f.allow='autoplay; fullscreen; picture-in-picture';
    f.allowFullscreen=true;
    f.referrerPolicy='strict-origin-when-cross-origin';
    pv.replaceWith(f);
  };
  const dlg=$('#age-check');
  if (!dlg) return;
  let confirmed=false,then=null;
  function check(yes) {
    if (confirmed) return yes();
    if (!dlg.showModal || dlg.open) return;
    then=yes;
    dlg.showModal();
  }
  $('[data-yes]',dlg).onclick=()=>{
    const callback=then;
    confirmed=true;
    then=null;
    dlg.close();
    callback?.();
  };
  $('[data-no]',dlg).onclick=()=>dlg.close();
  dlg.addEventListener('close',()=>then=null);
  dlg.addEventListener('click',ev=>{if(ev.target===dlg)dlg.close()});
  const unload=b=>{
    const node=document.getElementById(b.getAttribute('aria-controls'));
    node.replaceChildren();
    node.hidden=true;
    b.setAttribute('aria-expanded','false');
    b.textContent='查看蜜话';
  };
  for (const book of all('.book')) {
    const btn=$('.album-open',book);
    btn.onclick=()=>{
      if (btn.getAttribute('aria-expanded')==='true') {
        unload(btn);
        confirmed=!!$('.album-open[aria-expanded=true]');
        return;
      }
      check(()=>{
        const panel=$('.bookcontent',book),fragment=$('template',book).content.cloneNode(true);
        all('img[data-art]',fragment).forEach(i=>i.src=i.dataset.art);
        panel.replaceChildren(fragment);
        panel.hidden=false;
        btn.textContent='隐藏蜜话';
        btn.setAttribute('aria-expanded','true');
        book.scrollIntoView({block:'start'});
      });
    };
  }
  const visit=()=>{
    const x=document.getElementById(location.hash.slice(1));
    if (x?.matches('.book') && !confirmed && !dlg.open) $('.album-open',x).click();
    if (location.hash==='#intimacy' && $('.mc57-sound') && !confirmed) $('[data-mc57-group="5"]').click();
  };
  const voices=$('[data-mc57-group="5"]');
  if(voices) voices.addEventListener('click',ev=>{
    if(confirmed)return;
    ev.stopImmediatePropagation();
    check(()=>{
      all('[data-voice]').forEach(el=>el.href=el.dataset.voice);
      voices.click();
      voices.scrollIntoView({block:'nearest'});
    });
  },true);
  addEventListener('pagehide',()=>{
    confirmed=false;
    if(dlg.open)dlg.close();
    all('.album-open').forEach(unload);
    if(voices) {
      $('.mc57-sound audio').pause();
      all('[data-voice]').forEach(el=>el.removeAttribute('href'));
    }
  });
  addEventListener('pageshow',e=>{ if(e.persisted && voices)location.reload() });
  addEventListener('hashchange',visit);
  if(document.readyState==='complete')visit();else addEventListener('load',visit,{once:true});
})();
