// Buton: normal, hover, focus ve disabled durumları css/components.css içinde.
export const button = ({ href, label, kind = 'primary', attrs = '' }) =>
  href ? `<a class="btn btn--${kind}" href="${href}" ${attrs}>${label}</a>`
       : `<button class="btn btn--${kind}" ${attrs}>${label}</button>`;
