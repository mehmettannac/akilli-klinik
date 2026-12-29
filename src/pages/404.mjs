import { button } from '../components/button.mjs';
export default (h) => {
  const { t, link } = h;
  return {
    title: t('Böyle bir oda yok (404) | Avlu Akıllı Klinik', 'No such room (404) | Avlu Smart Clinic'),
    description: t('Aradığın sayfa bulunamadı.', 'The page you’re looking for wasn’t found.'),
    main: `
<section class="lost"><div class="container grid">
  <div class="lost__plan" aria-hidden="true"><i></i><i></i><i></i><i class="lost__x">404</i><i></i><i></i></div>
  <div class="lost__text stack"><h1>${t('Planda böyle bir oda yok', 'That room isn’t on the plan')}</h1>
  <p class="lead">${t('Adres yanlış yazılmış ya da sayfa taşınmış olabilir. Avluya dönüp oradan devam et.', 'The address may be mistyped or the page may have moved. Go back to the courtyard and start from there.')}</p>
  <div class="btn-row">${button({ href: link('home'), label: t('Ana sayfaya dön', 'Go to home page') })}${button({ href: link('contact'), label: t('İletişime geç', 'Contact us'), kind: 'ghost' })}</div></div>
</div></section>`,
  };
};
