import { logo } from './header.mjs';
export const footer = (h) => {
  const { t, link } = h;
  return `
<footer class="footer">
  <div class="container grid">
    <div class="footer__brand">${logo(h)}
      <p>${t('Sekiz odası bir avluya açılan akıllı klinik.', 'A smart clinic whose eight rooms open onto one courtyard.')}</p></div>
    <nav class="footer__nav" aria-label="${t('Alt menü', 'Footer menu')}"><ul>
      <li><a href="${link('systems')}">${t('Akıllı sistemler', 'Smart systems')}</a></li>
      <li><a href="${link('cardio')}">${t('Kardiyoloji', 'Cardiology')}</a></li>
      <li><a href="${link('contact')}">${t('İletişim', 'Contact')}</a></li></ul></nav>
    <p class="footer__note">${t('Acil durumda bu siteyi kullanma, 112’yi ara.', 'In an emergency, don’t use this site. Call 112.')}</p>
    <p class="footer__legal">${t('Avlu kurgusal bir kliniktir. Bu site Akdeniz Üniversitesi Web Tasarımının Temelleri dersi için Mehmet Annaç tarafından hazırlandı.', 'Avlu is a fictional clinic. Mehmet Annaç made this site for the Fundamentals of Web Design course at Akdeniz University.')}</p>
  </div>
</footer>`;
};
