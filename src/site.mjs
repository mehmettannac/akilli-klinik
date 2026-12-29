// Site genel bilgileri ve adresler. Kendi alan adına geçersen yalnızca burayı değiştir.
export const ORIGIN = 'https://mehmettannac.github.io';
export const BASE = '/akilli-klinik/';
export const LANGS = ['tr', 'en'];

export const routes = {
  home:    { tr: 'index.html',            en: 'en/index.html' },
  systems: { tr: 'akilli-sistemler.html', en: 'en/smart-systems.html' },
  cardio:  { tr: 'kardiyoloji.html',      en: 'en/cardiology.html' },
  contact: { tr: 'iletisim.html',         en: 'en/contact.html' },
  tour:    { tr: 'tur.html',              en: 'en/tour.html' },
  404:     { tr: '404.html',              en: 'en/404.html' },
};

export const url = (id, lang) => ORIGIN + BASE + routes[id][lang].replace(/index\.html$/, '');

// Her sayfaya verilen yardımcılar: t() dili seçer, link() ve asset() göreli yol üretir.
export function helpers(id, lang) {
  const root = id === '404' ? BASE : lang === 'en' ? '../' : '';
  return {
    id, lang,
    t: (tr, en) => (lang === 'tr' ? tr : en),
    link: (to, l = lang) => root + routes[to][l],
    asset: (p) => root + p,
  };
}
