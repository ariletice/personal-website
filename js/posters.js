(() => {
  const viewer = document.getElementById('poster-view');
  const posters = [...document.querySelectorAll('.projects-slot')];
  const image = viewer.querySelector('img');
  const [close, previous, next] = viewer.querySelectorAll('button');
  let current = 0;
  function show(index) {
    current = (index + posters.length) % posters.length;
    image.src = posters[current].querySelector('img').src;
    image.alt = 'StockFlow inventory project, poster ' + (current + 1);
    viewer.querySelector('span').textContent = (current + 1) + ' / ' + posters.length;
  }
  document.querySelectorAll('.projects-slot, .projects-mobile-card').forEach((link, i) => {
    link.setAttribute('aria-haspopup','dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      show(i);
      viewer.showModal();
    });
  });
  close.onclick = () => viewer.close();
  previous.onclick = () => show(current - 1);
  next.onclick = () => show(current + 1);
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
})();
