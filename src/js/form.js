const form = document.getElementById('form');
const btn = form.querySelector('[type="submit"]');
const { date, dept } = form.elements;
const now = new Date();
date.min = new Date(now - now.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);

// ?bolum=kardiyoloji ile gelindiyse bölüm hazır seçilir.
const q = new URLSearchParams(location.search);
const wanted = q.get('bolum') || q.get('dept');
if ([...dept.options].some((o) => o.value === wanted)) dept.value = wanted;

function check(el) {
  const err = document.getElementById(`${el.id}-e`);
  if (!err) return true;
  let ok = el.checkValidity() && el.value.trim() !== '';
  if (ok && el === date) ok = ![0, 6].includes(new Date(`${el.value}T12:00`).getDay());
  err.hidden = ok;
  el.setAttribute('aria-invalid', !ok);
  return ok;
}
const fields = [...form.elements].filter((el) => el.matches('input, select, textarea'));
fields.forEach((el) => {
  el.addEventListener('blur', () => { if (el.value) check(el); });
  el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') check(el); });
});
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const bad = fields.filter((el) => !check(el));
  if (bad.length) return bad[0].focus();
  btn.disabled = true;
  btn.textContent = form.dataset.busy;
  setTimeout(() => {
    const d = form.dataset, box = document.createElement('div');
    box.className = 'form form--ok stack'; box.tabIndex = -1; box.setAttribute('role', 'status');
    box.innerHTML = `<h2>${d.ok}</h2><p>${d.okmsg}</p><button class="btn btn--ghost" type="button">${d.again}</button>`;
    box.querySelector('button').addEventListener('click', () => location.reload());
    form.replaceWith(box); box.focus();
  }, 700);
});
