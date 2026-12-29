// Kaydırma animasyonu: ekrana giren öğeler yerine kayar.
// İçerik hiç gizlenmez; hareket azaltma açıksa bu dosya hiçbir şey yapmaz.
const items = document.querySelectorAll('.visit li, .slider__track, .feature__img, .feature__text, .system__mini, .exams__list > li, .lead-doc');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const seen = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      target.classList.remove('is-waiting');
      seen.unobserve(target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  const start = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      start.unobserve(target);
      if (isIntersecting) continue; // ilk ekranda görünenler yerinde kalır
      target.classList.add('reveal', 'is-waiting');
      seen.observe(target);
    }
  });
  items.forEach((el) => start.observe(el));
}
