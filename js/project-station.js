(() => {
  const station = document.querySelector('#projects');
  const video = station.querySelector('video');
  const gif = station.querySelector('[data-project="stock"] img');
  const pause = station.querySelector('.pause');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const buttons = station.querySelectorAll('[data-project]');
  const panels = station.querySelectorAll('article');
  let paused = motion.matches;
  let visible = !('IntersectionObserver' in window);

  // A GIF has no pause API. Keep its first frame in the same layout.
  const still = document.createElement('canvas');
  still.setAttribute('aria-hidden', 'true');
  function freezeStockFlow() {
    if (!gif.isConnected || !gif.naturalWidth) return;
    still.width = gif.naturalWidth;
    still.height = gif.naturalHeight;
    still.getContext('2d').drawImage(gif, 0, 0);
    gif.replaceWith(still);
  }

  function updatePlayback() {
    pause.textContent = paused ? 'Play ads' : 'Pause ads';
    if (paused || !visible) {
      video.pause();
      freezeStockFlow();
      return;
    }
    still.replaceWith(gif);
    video.play().catch(() => {
      if (visible && !paused) {
        paused = true;
        updatePlayback();
      }
    });
  }

  gif.addEventListener('load', () => {
    if (paused || !visible) freezeStockFlow();
  });
  pause.onclick = () => {
    paused = !paused;
    updatePlayback();
  };
  motion.addEventListener('change', () => {
    paused = motion.matches;
    updatePlayback();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    }).observe(station.querySelector('.wall'));
  }
  updatePlayback();

  function select(id, focus) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', button.dataset.project === id);
      button.setAttribute('aria-controls', button.dataset.project);
    }
    for (const panel of panels) panel.hidden = panel.id !== id;
    if (focus) {
      document.getElementById(id).focus({preventScroll: true});
      station.querySelector('nav').scrollIntoView({behavior: motion.matches ? 'instant' : 'smooth'});
    }
  }
  for (const button of buttons) button.onclick = () => select(button.dataset.project, true);
  select('slot', false);
})();
