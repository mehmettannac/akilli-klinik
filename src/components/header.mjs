import { button } from './button.mjs';

export const logo = ({ link, t }) => `
<a class="logo" href="${link('home')}" aria-label="${t('Avlu Akıllı Klinik, ana sayfa', 'Avlu Smart Clinic, home')}">
  <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="3" fill="#1b2150"/><path d="M8 28V17a9 9 0 0 1 18 0v11z" fill="#c5e6b0"/><circle cx="17" cy="19" r="4" fill="#22603f"/></svg>
  <span>Avlu</span>
</a>`;

export function header(h) {
  const { id, lang, t, link } = h;
  const items = [
    ['home', t('Ana sayfa', 'Home')],
    ['systems', t('Akıllı sistemler', 'Smart systems')],
    ['cardio', t('Kardiyoloji', 'Cardiology')],
    ['contact', t('İletişim', 'Contact')],
  ];
  const other = lang === 'tr' ? 'en' : 'tr';
  return `
<a class="skip" href="#main">${t('İçeriğe geç', 'Skip to content')}</a>
<header class="header">
  <div class="container header__row">
    ${logo(h)}
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu" data-open="${t('Menüyü aç', 'Open menu')}" data-close="${t('Menüyü kapat', 'Close menu')}" aria-label="${t('Menüyü aç', 'Open menu')}"><span></span><span></span></button>
    <div class="menu" id="menu">
      <nav aria-label="${t('Ana menü', 'Main menu')}">
        <ul class="nav">${items.map(([to, label]) =>
          `<li><a href="${link(to)}"${to === id ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}</ul>
      </nav>
      <a class="lang" href="${link(id, other)}" lang="${other}" hreflang="${other}">${other === 'en' ? 'English' : 'Türkçe'}</a>
      ${button({ href: link('contact') + '#form', label: t('Randevu iste', 'Request a visit') })}
    </div>
  </div>
</header>`;
}
