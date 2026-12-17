(() => {
  const setup = root => {
    if (root.classList.contains('is-ready')) return;
    const get = selector => root.querySelector(selector);
    const all = selector => Array.from(root.querySelectorAll(selector));
    const player = get('audio');
    const controls = all('[data-mc57-group]');
    const groups = all('[data-mc57-panel]');
    const links = all('[data-mc57-track]');
    const waveform = get('.mc57-wave');
    const bars = Array.from({length:96}, () => waveform.appendChild(document.createElement('i')));
    let current = links[0];
    const show = key => {
      groups.forEach(group => {group.hidden = group.dataset.mc57Panel !== key;});
      controls.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.mc57Group === key)));
    };
    function draw() {
      const progress = player.duration ? player.currentTime / player.duration : 0;
      bars.forEach((bar, i) => bar.classList.toggle('is-past', i < progress * bars.length));
    }
    function paint() {
      get('[data-mc57-title]').textContent = current.querySelector('.mc57-text > span').textContent;
      get('[data-mc57-category]').textContent = current.querySelector('small').textContent;
      get('[data-mc57-time]').textContent = current.querySelector('.mc57-duration').textContent;
      current.setAttribute('aria-current','true');
      bars.forEach((bar,i) => {bar.style.height = (4 + parseInt(current.dataset.mc57Bars[i],32)*3)+'%';});
      draw();
    }
    function play(link) {
      if (link !== current) {
        current.removeAttribute('aria-current');
        current.classList.remove('is-playing');
        current = link;
        player.src = current.href;
        paint();
      }
      player.play().catch(error => {
        if (error.name !== 'AbortError') get('[data-mc57-category]').textContent = '请点击播放器重试';
      });
    }
    function shift(step,loop=true) {
      const group = current.closest('[data-mc57-panel]');
      const queue = Array.from(group.querySelectorAll('[data-mc57-track]'));
      const next = queue.indexOf(current) + step;
      if (!loop && next === queue.length) return;
      show(group.dataset.mc57Panel);
      play(queue[(next + queue.length) % queue.length]);
    }
    controls.forEach(btn => btn.addEventListener('click',() => show(btn.dataset.mc57Group)));
    links.forEach(link => link.addEventListener('click',e => {
      if (e.ctrlKey || e.shiftKey || e.metaKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      if (current === link && !player.paused) player.pause();
      else play(link);
    }));
    get('[data-mc57-next]').addEventListener('click',() => shift(1));
    get('[data-mc57-back]').addEventListener('click',() => shift(-1));
    player.addEventListener('ended',() => {if (get('[data-mc57-auto]').checked) shift(1,false);});
    player.addEventListener('timeupdate',draw);
    player.addEventListener('playing',() => current.classList.add('is-playing'));
    player.addEventListener('pause',() => current.classList.remove('is-playing'));
    paint();
    show('0');
    root.classList.add('is-ready');
  };
  const run = () => document.querySelectorAll('.mc57-sound').forEach(setup);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',run);
  else run();
})();
