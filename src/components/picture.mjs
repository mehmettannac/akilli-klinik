// Görsel: WebP, iki boyut, sabit oran ve lazy loading.
export const picture = ({ asset }, name, alt, { w, h, cls = '', eager = false, sizes = '(min-width: 900px) 50vw, 100vw' }) =>
  `<img class="${cls}" src="${asset(`img/${name}-${w}.webp`)}" srcset="${asset(`img/${name}-${w / 2}.webp`)} ${w / 2}w, ${asset(`img/${name}-${w}.webp`)} ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
