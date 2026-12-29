// Saat kaydırıcısı ve oda seçimi. Veri örnektir: b = boş, d = dolu, h = hazırlanıyor (09:00-17:00).
const day = {
  bekleme: 'bbdbdbbdb', kardiyo: 'dhdbdbhdb', kayit: 'dbbdbbdbb', goz: 'bdhdbbdhb', lab: 'ddbhbdbbb',
  cocuk: 'hbddbdbdh', dahiliye: 'bdbdhbdbd', goruntu: 'bhddbbhdb',
};
const tr = document.documentElement.lang === 'tr';
const text = tr
  ? { b: 'Boş', d: 'Dolu', h: 'Hazırlanıyor', now: 'Hemen girebilirsin.', wait: (h) => `Tahmini boşalma ${h}.`, full: 'Bugün başka boşluk yok.', prep: 'Oda temizleniyor ve havalandırılıyor.', temp: 'Sıcaklık', air: 'Hava (CO₂)', note: 'Örnek veri' }
  : { b: 'Free', d: 'In use', h: 'Preparing', now: 'You can walk right in.', wait: (h) => `Expected to be free at ${h}.`, full: 'No more openings today.', prep: 'The room is being cleaned and aired.', temp: 'Temperature', air: 'Air (CO₂)', note: 'Sample data' };

const wrap = document.querySelector('[data-plan]');
const range = wrap.querySelector('input'), out = wrap.querySelector('[data-hour]'), panel = wrap.querySelector('[data-readout]');
const rooms = [...wrap.querySelectorAll('[data-room]')];
const clock = (i) => `${String(i + 9).padStart(2, '0')}:00`;
let active = 'kardiyo';

function render() {
  const i = +range.value;
  out.textContent = clock(i);
  range.setAttribute('aria-valuetext', clock(i));
  for (const r of rooms) {
    const s = day[r.dataset.room][i];
    r.dataset.state = s;
    r.querySelector('.room__state').textContent = text[s];
    r.setAttribute('aria-pressed', r.dataset.room === active);
  }
  const line = day[active], s = line[i], k = rooms.findIndex((r) => r.dataset.room === active);
  const free = line.indexOf('b', i);
  const msg = s === 'b' ? text.now : s === 'h' ? text.prep : free < 0 ? text.full : text.wait(clock(free));
  panel.innerHTML = `<p class="readout__name">${rooms[k].querySelector('.room__name').textContent}: ${text[s].toLocaleLowerCase(tr ? 'tr' : 'en')}</p><p>${msg}</p>
    <dl><div><dt>${text.temp}</dt><dd>${21 + (k + i) % 3} °C</dd></div><div><dt>${text.air}</dt><dd>${(s === 'd' ? 640 : 460) + k * 12} ppm</dd></div></dl><p class="readout__note">${text.note}</p>`;
  wrap.dispatchEvent(new Event('plan:render')); // 3B katman yükseklikleri günceller
}
range.addEventListener('input', render);
rooms.forEach((r) => r.addEventListener('click', () => { active = r.dataset.room; render(); }));
render();
