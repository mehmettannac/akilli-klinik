for (const s of document.querySelectorAll('[data-slider]')) {
  const track = s.querySelector('.slider__track');
  const prev = s.querySelector('[data-prev]'), next = s.querySelector('[data-next]');
  const step = () => track.children[1].offsetLeft - track.children[0].offsetLeft;
  const update = () => {
    prev.disabled = track.scrollLeft < 8;
    next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step() }));
  next.addEventListener('click', () => track.scrollBy({ left: step() }));
  track.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(track);
}
