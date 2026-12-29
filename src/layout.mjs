import { helpers, url, routes, LANGS, ORIGIN, BASE } from './site.mjs';
import { header } from './components/header.mjs';
import { footer } from './components/footer.mjs';

export function layout(id, lang, page) {
  const h = helpers(id, lang);
  const { t, asset } = h;
  const { title, description, main, scripts = [], schema } = page(h);
  const ld = [{
    '@context': 'https://schema.org', '@type': 'MedicalClinic', name: t('Avlu Akıllı Klinik', 'Avlu Smart Clinic'),
    description: t('Ders projesi için tasarlanmış kurgusal akıllı klinik.', 'A fictional smart clinic designed for a course project.'),
    url: url('home', lang), image: ORIGIN + BASE + 'img/og.png', inLanguage: lang,
    address: { '@type': 'PostalAddress', addressLocality: 'Antalya', addressCountry: 'TR' },
    openingHours: 'Mo-Fr 09:00-18:00', medicalSpecialty: 'Cardiovascular',
  }, ...(schema ? [schema] : [])];
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
${id === '404' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url(id, lang)}">
${LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${url(id, l)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${url(id, 'tr')}">`}
<meta name="theme-color" content="#1b2150">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Avlu">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url(id, lang)}">
<meta property="og:locale" content="${t('tr_TR', 'en_US')}">
<meta property="og:image" content="${ORIGIN + BASE}img/og.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${t('Avlu Akıllı Klinik kat planı', 'Avlu Smart Clinic floor plan')}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${asset('img/favicon.svg')}" type="image/svg+xml">
<link rel="preload" href="${asset('fonts/familjen-grotesk-latin.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${asset('style.css')}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
${id === '404' && lang === 'tr' ? `<script>if (location.pathname.startsWith('${BASE}en/')) location.replace('${BASE}${routes[404].en}')</script>` : ''}
</head>
<body data-page="${id}">
${header(h)}
<main id="main" tabindex="-1">${main}</main>
${footer(h)}
${id === 'tour' ? '' : `<a class="tour-fab" href="${h.link('tour')}"><span class="cube" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>${t('3B tura çık', 'Take the 3D tour')}</a>`}
${['menu', ...scripts, 'depth'].map((s) => `<script type="module" src="${asset(`js/${s}.js`)}"></script>`).join('\n')}
</body>
</html>
`;
}
