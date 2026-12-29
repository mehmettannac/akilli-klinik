// Form alanı: label, alan ve hata mesajı hep birlikte gelir.
export const field = ({ id, label, type = 'text', attrs = '', options, error, wide }) => {
  const a = `id="${id}" name="${id}" ${attrs}${error ? ` aria-describedby="${id}-e"` : ''}`;
  const input = type === 'select' ? `<select ${a}>${options.map(([v, l]) => `<option value="${v}">${l}</option>`).join('')}</select>`
    : type === 'textarea' ? `<textarea ${a}></textarea>` : `<input type="${type}" ${a}>`;
  return `<div class="field${wide ? ' field--wide' : ''}"><label for="${id}">${label}</label>${input}${error ? `<p class="field__error" id="${id}-e" hidden>${error}</p>` : ''}</div>`;
};
