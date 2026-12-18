(() => {
  const rail = document.querySelector('.rail');
  const stops = [...rail.querySelectorAll('.stop')];
  const cards = [...rail.querySelectorAll('.rail-card')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const stacked = matchMedia('(max-width: 960px)');

  function reveal(element) {
    if (!stacked.matches) return;
    const {top, bottom, height} = element.getBoundingClientRect();
    if (top >= 12 && bottom <= window.innerHeight - 12) return;
    element.scrollIntoView({
      behavior: motion.matches ? 'instant' : 'smooth',
      block: height > window.innerHeight - 24 ? 'start' : 'nearest'
    });
  }

  let active = -1;
  let returning = false;
  let entered = false;

  function close(restore = false) {
    if (active < 0) return;
    const stop = stops[active];
    cards[active].querySelector('video')?.pause();
    cards[active].scrollTop = 0;
    cards[active].hidden = true;
    stop.setAttribute('aria-expanded', 'false');
    active = -1;
    if (restore) {
      returning = true;
      stop.focus({preventScroll:true});
      returning = false;
      reveal(stop);
    }
  }

  function open(i, hover) {
    if (returning || (hover && rail.contains(document.activeElement) && document.activeElement.matches(':focus-visible'))) return;
    entered = true;
    rail.classList.remove('play');
    if (active === i) {
      if (!motion.matches && !cards[i].querySelector('video')?.currentTime) {
        cards[i].querySelector('video')?.play().catch(() => {});
      }
      return;
    }
    close();
    active = i;
    stops[i].setAttribute('aria-expanded', 'true');
    cards[i].hidden = false;
    const video = cards[i].querySelector('video');
    if (video && !motion.matches) video.play().catch(() => {});
  }

  stops.forEach((stop, i) => {
    cards[i].hidden = true;
    stop.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse') open(i, true);
    });
    stop.addEventListener('focus', () => open(i));
    stop.addEventListener('click', () => {
      open(i);
      // A tap can focus and open the card before the click arrives.
      reveal(cards[i]);
    });
    stop.addEventListener('keydown', event => {
      if (event.key === 'Tab' && !event.shiftKey && active === i) {
        event.preventDefault();
        cards[i].querySelector('video, button').focus();
      }
    });
    cards[i].addEventListener('keydown', event => {
      if (event.key !== 'Tab') return;
      if (event.shiftKey && event.target === cards[i].querySelector('video, button')) {
        event.preventDefault();
        stop.focus();
      } else if (!event.shiftKey && event.target === [...cards[i].querySelectorAll('button, .rail-body > video')].pop() && stops[i+1]) {
        event.preventDefault();
        stops[i+1].focus();
      }
    });
    cards[i].querySelector('button').onclick = () => close(true);
  });
  rail.classList.add('ready');
  // Preview the featured transfer until the visitor chooses a station.
  if (matchMedia('(min-width:961px)').matches) {
    active = 3;
    stops[3].setAttribute('aria-expanded', 'true');
    cards[3].hidden = false;
  }
  rail.addEventListener('pointerdown', () => {
    entered = true;
    rail.classList.remove('play');
  });
  rail.addEventListener('animationend', event => {
    if (event.animationName === 'appear') rail.classList.remove('play');
  });
  rail.addEventListener('pointerleave', e => {
    if (entered && e.pointerType === 'mouse' && !rail.contains(document.activeElement)) close();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close(rail.contains(document.activeElement));
  });
  for (const event of ['pointerdown', 'focusin']) {
    document.addEventListener(event, e => { if (!rail.contains(e.target)) close(); });
  }
  if ('IntersectionObserver' in window && !motion.matches) {
    const connector = document.querySelector('.connector');
    connector.classList.add('waiting');
    const approach = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      connector.classList.replace('waiting', 'tracing');
      approach.disconnect();
    }, {threshold: 0.15});
    approach.observe(connector);

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      if (!entered) rail.classList.add('play');
      observer.disconnect();
    }, {threshold:0.25});
    observer.observe(rail);
  }
})();
