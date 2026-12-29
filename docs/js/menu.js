// Mobil menü: açma, kapama, Esc ve odağın menüde kalması.
const btn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
const rest = document.querySelectorAll('main, .footer');

function setMenu(open) {
  btn.setAttribute('aria-expanded', open);
  btn.setAttribute('aria-label', open ? btn.dataset.close : btn.dataset.open);
  menu.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
  rest.forEach((el) => { el.inert = open; });
}
btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setMenu(false); btn.focus(); }
  // Sunum için: G tuşu 12 kolonlu gridi gösterir.
  if (e.key.toLowerCase() === 'g' && !e.ctrlKey && !e.metaKey && !e.target.matches('input, textarea, select')) document.body.classList.toggle('show-grid');
});
matchMedia('(min-width: 1000px)').addEventListener('change', () => setMenu(false));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
