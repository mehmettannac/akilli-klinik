// EKG çizgisi sayfa kaydıkça çizilir. Hareket azaltma açıksa çizgi baştan tamdır.
const svg = document.querySelector('.ecg'), path = svg.querySelector('path');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
function draw() {
  const top = svg.getBoundingClientRect().top;
  const p = calm.matches ? 1 : Math.min(1, Math.max(0, (innerHeight - top) / (innerHeight * .6)));
  path.style.strokeDashoffset = 1 - p;
}
addEventListener('scroll', () => requestAnimationFrame(draw), { passive: true });
calm.addEventListener('change', draw);
draw();
