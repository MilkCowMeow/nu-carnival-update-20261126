for (const select of document.querySelectorAll('.audio-track')) {
  const panel = select.closest('.audio-panel');
  const player = panel.querySelector('audio');
  const directLink = panel.querySelector('.audio-link');
  select.addEventListener('change', () => {
    player.src = select.value;
    directLink.href = select.value;
  });
}

const legacyLinks = {
  '#schedule': '#november',
  '#quincy': 'quincy.html',
  '#halloween': 'halloween.html',
  '#garu': 'garu.html',
  '#assets': 'resources.html',
  '#index': 'data.html',
  '#winter-contract': 'dec-contracts.html#winter-contract',
  '#art-gallery': 'art.html#art-gallery',
  '#voice-library': 'voices.html#voice-library',
  '#login-videos': 'videos.html#login-videos',
};

function followOldLink() {
  if (document.body.dataset.page !== 'index') return;
  const hash = window.location.hash;
  let target = legacyLinks[hash];
  if (hash.startsWith('#art-') || hash.startsWith('#artwork-')) target = 'art.html' + hash;
  if (hash.startsWith('#video-')) target = 'videos.html' + hash;
  if (hash.startsWith('#voice-')) target = 'voices.html' + hash;
  if (target) window.location.replace(target);
}

window.addEventListener('hashchange', followOldLink);
followOldLink();
