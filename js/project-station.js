(() => {
  const station = document.querySelector('#projects');
  const video = station.querySelector('video');
  const gif = station.querySelector('[data-project="stock"] img');
  const pause = station.querySelector('.pause');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const buttons = station.querySelectorAll('[data-project]');
  const panels = station.querySelectorAll('article');
  const wall = station.querySelector('.wall');
  const platforms = [...wall.querySelectorAll('.platform')];
  const controls = [...station.querySelectorAll('.platform-controls button')];
  const projectLinks = station.querySelectorAll('nav [data-project]');
  let platform = 0;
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
    const playing = visible && !paused && !document.hidden;
    wall.classList.toggle('running', playing && platform === 1);
    if (!playing || platform !== 0) {
      video.pause();
      freezeStockFlow();
      return;
    }
    still.replaceWith(gif);
    video.play().catch(() => {
      if (visible && !paused && !platform && !document.hidden && video.paused) {
        paused = true;
        updatePlayback();
      }
    });
  }

  gif.addEventListener('load', () => {
    if (paused || !visible || platform || document.hidden) freezeStockFlow();
  });
  document.addEventListener('visibilitychange', updatePlayback);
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
      station.querySelector('.platform-controls').scrollIntoView({behavior: motion.matches ? 'instant' : 'smooth'});
    }
  }
  let finishTimer;
  function changePlatform(index) {
    if (platform === index) return;
    const moveFocus = platforms[platform].contains(document.activeElement)
      || [...projectLinks].includes(document.activeElement);
    platform = index;
    controls[1].setAttribute('aria-pressed', index === 0);
    controls[2].setAttribute('aria-pressed', index === 1);
    if (moveFocus) controls[index + 1].focus({preventScroll:true});
    platforms.forEach((panel, i) => panel.inert = i !== index);
    projectLinks.forEach(link => {
      link.hidden = !platforms[index].querySelector('[data-project="' + link.dataset.project + '"]');
    });
    select(platforms[index].querySelector('button').dataset.project, false);
    wall.classList.toggle('moving', !motion.matches);
    wall.classList.toggle('next-platform', index === 1);
    wall.querySelector('.steel-post b').textContent = index ? '02' : '01';
    clearTimeout(finishTimer);
    finishTimer = setTimeout(() => wall.classList.remove('moving'), 1560);
    updatePlayback();
  }
  controls.forEach((button, i) => {
    button.onclick = () => changePlatform(i === 1 || i === 2 ? i - 1 : 1 - platform);
  });
  station.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey || event.repeat) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      changePlatform(1 - platform);
      controls[platform + 1].focus({preventScroll:true});
    }
  });

  let origin;
  let suppressClick = false;
  wall.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    suppressClick = false;
    origin = {x:e.clientX, y:e.clientY, id:e.pointerId};
  });
  wall.addEventListener('pointercancel', () => { origin = null; });
  wall.addEventListener('pointerup', e => {
    if (!origin || origin.id !== e.pointerId) return;
    const dx = e.clientX - origin.x;
    const dy = e.clientY - origin.y;
    origin = null;
    if (Math.abs(dx) < Math.max(32, Math.abs(dy) * 1.4)) return;
    suppressClick = true;
    changePlatform(dx < 0 ? 1 : 0);
  });
  wall.addEventListener('dragstart', e => e.preventDefault());
  for (const button of buttons) button.onclick = event => {
    if (event.detail && suppressClick && wall.contains(button)) return;
    select(button.dataset.project, true);
  };
  select('slot', false);
})();
