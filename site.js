const motionToggle = document.querySelector('#motion-toggle');
const motionImage = document.querySelector('#motion-image');
const motionStatus = document.querySelector('#motion-status');

if (motionToggle && motionImage && motionStatus) {
  const poster = motionImage.getAttribute('src');
  const animation = new URL('assets/quincy-spine.gif', document.baseURI).href;
  motionToggle.hidden = false;

  motionToggle.addEventListener('click', () => {
    const playing = motionToggle.getAttribute('aria-pressed') === 'true';
    motionToggle.setAttribute('aria-pressed', String(!playing));
    motionToggle.textContent = playing ? '播放动画' : '停止动画';
    motionImage.src = playing ? poster : animation;
    motionStatus.textContent = playing ? '' : '正在载入 GIF';
  });

  motionImage.addEventListener('load', () => {
    if (motionImage.src === animation) motionStatus.textContent = '循环播放中';
  });

  motionImage.addEventListener('error', () => {
    if (motionImage.src !== animation) return;
    motionToggle.setAttribute('aria-pressed', 'false');
    motionToggle.textContent = '播放动画';
    motionStatus.textContent = '动图加载失败，可使用 GIF 链接重试。';
    motionImage.src = poster;
  });
}

const sectionLinks = Array.from(document.querySelectorAll('.section-nav a'));
const sections = sectionLinks.map((link) => document.querySelector(link.hash)).filter(Boolean);
if ('IntersectionObserver' in window && sections.length) {
  const update = () => {
    const active = sections.filter((section) => section.getBoundingClientRect().top <= 145).at(-1);
    sectionLinks.forEach((link) => {
      if (active && link.hash === '#' + active.id) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };
  const observer = new IntersectionObserver(update, { rootMargin: '-125px 0px -60% 0px' });
  sections.forEach((section) => observer.observe(section));
  update();
}

for (const select of document.querySelectorAll('.audio-track')) {
  const panel = select.closest('.audio-panel');
  const player = panel.querySelector('audio');
  const directLink = panel.querySelector('.audio-link');
  select.addEventListener('change', () => {
    player.src = select.value;
    directLink.href = select.value;
  });
}

const openLinkedDetails = () => {
  const target = document.getElementById(window.location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
};
window.addEventListener('hashchange', openLinkedDetails);
openLinkedDetails();
