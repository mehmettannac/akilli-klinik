// 3B katman: kat planı fareyle ve kaydırmayla binaya dönüşür, kartlar imleci izler.
// Hareket azaltma açıksa çalışmaz. Sayfa duruş halinde tasarımla aynıdır.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

// 3B tur düğmesi ilk etkileşimde görünür.
const fab = document.querySelector('.tour-fab');
if (fab) {
  const events = ['scroll', 'pointermove', 'pointerdown', 'keydown'];
  const show = () => { fab.classList.add('is-on'); events.forEach((e) => removeEventListener(e, show)); };
  events.forEach((e) => addEventListener(e, show, { passive: true }));
}

function raisePlan(wrap) {
  const plan = wrap.querySelector('.plan'), range = wrap.querySelector('input');
  const rooms = [...plan.querySelectorAll('.room')];
  const add = (cls, area, html) => {
    const el = document.createElement('div');
    el.className = cls; el.style.gridArea = area; el.innerHTML = html; el.setAttribute('aria-hidden', 'true');
    plan.append(el);
    return el;
  };
  const sides = '<i class="s"></i><i class="n"></i><i class="e"></i><i class="w"></i>';
  add('plan__shadow', '1 / 1 / -1 / -1', '');
  add('block block--slab', '1 / 1 / -1 / -1', sides).style.setProperty('--h', -18);
  const blocks = rooms.map((r) => add(`block block--${r.dataset.room}`, getComputedStyle(r).gridRowStart, sides));

  // Ağaçlar: avlu çiziminin katmanları farklı yüksekliklerde üst üste durur.
  const svg = plan.querySelector('.court svg');
  for (const [part, z] of [[1, 22], [1, 36], [1, 50], [2, 62]]) {
    const copy = svg.cloneNode(true);
    [...copy.children].forEach((el, i) => { if (i !== part) el.remove(); });
    const layer = add('leaf', 'avlu', '');
    layer.append(copy); layer.style.setProperty('--z', z);
  }

  const height = { d: 84, h: 56, b: 34 };
  const sync = () => {
    rooms.forEach((r, i) => {
      const h = height[r.dataset.state] + (r.getAttribute('aria-pressed') === 'true' ? 30 : 0);
      r.style.setProperty('--h', h); blocks[i].style.setProperty('--h', h);
      blocks[i].dataset.state = r.dataset.state;
    });
    const t = range.value / range.max; // güneş doğudan batıya geçer, yüzlerin gölgesi değişir
    const set = (k, v) => plan.style.setProperty(k, v);
    set('--she', 4 + 44 * t); set('--shw', 48 - 44 * t); set('--shs', 8 + 28 * Math.abs(t - .5)); set('--shn', 46); set('--dx', -70 + 140 * t);
  };
  wrap.addEventListener('plan:render', sync);
  sync();

  let over = false, held = 0, nx = 0, ny = 0, p = 0, off;
  const pose = () => {
    const hot = over || held;
    const k = hot ? 1 : p;
    clearTimeout(off);
    if (k > .01 && !plan.classList.contains('is-3d')) { plan.classList.add('is-3d'); plan.getBoundingClientRect(); }
    if (k <= .01) off = setTimeout(() => plan.classList.remove('is-3d'), 950);
    plan.classList.toggle('is-up', k > .3);
    plan.style.setProperty('--k', k.toFixed(3));
    plan.style.setProperty('--rx', (hot && p < .5 ? 46 - ny * 14 : 57).toFixed(1));
    plan.style.setProperty('--rz', (hot && p < .5 ? -26 + nx * 26 : -40).toFixed(1));
  };
  if (fine) {
    wrap.addEventListener('pointermove', (e) => {
      const r = wrap.getBoundingClientRect();
      nx = (e.clientX - r.left) / plan.offsetWidth - .5; ny = (e.clientY - r.top) / plan.offsetHeight - .5;
      over = Math.abs(nx) < .54 && Math.abs(ny) < .54;
      pose();
    });
    wrap.addEventListener('pointerleave', () => { over = false; pose(); });
  }
  const hold = (ms) => { clearTimeout(held); held = setTimeout(() => { held = 0; pose(); }, ms); pose(); };
  range.addEventListener('input', () => hold(2200));
  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      const top = wrap.getBoundingClientRect().top + scrollY;
      const from = Math.max(24, top - innerHeight * .3);
      const next = Math.min(1, Math.max(0, (scrollY - from) / (innerHeight * .5)));
      if (next !== p) { p = next; pose(); }
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  if (scrollY < 10) setTimeout(() => hold(1700), 600); // açılış: plan bir kez ayağa kalkar, sonra yerine yatar
}

function tilt(el) {
  el.classList.add('tilt');
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--ty', (((e.clientX - r.left) / r.width - .5) * 22).toFixed(1));
    el.style.setProperty('--tx', ((.5 - (e.clientY - r.top) / r.height) * 18).toFixed(1));
    el.classList.add('is-tilted');
  });
  el.addEventListener('pointerleave', () => el.classList.remove('is-tilted'));
}

if (!calm) {
  document.querySelectorAll('[data-plan]').forEach(raisePlan);
  if (fine) document.querySelectorAll('.doctor, .mini, .page-head__img, .feature__img, .lost__plan, .lead-doc img').forEach(tilt);
}
