// Canlı kat planı: ana sayfanın imzası. Her oda bir <button>, durumlar js/plan.js içinde.
export const rooms = [
  ['bekleme',   'Bekleme',        'Waiting room'],
  ['kardiyo',   'Kardiyoloji',    'Cardiology'],
  ['kayit',     'Kayıt',          'Check-in'],
  ['goz',       'Göz',            'Eye care'],
  ['lab',       'Laboratuvar',    'Laboratory'],
  ['cocuk',     'Çocuk',          'Paediatrics'],
  ['dahiliye',  'Dahiliye',       'Internal med.'],
  ['goruntu',   'Görüntüleme',    'Imaging'],
];
export const plan = ({ t }) => `
<div class="plan-wrap" data-plan>
  <div class="plan" role="group" aria-label="${t('Klinik kat planı, bir oda seç', 'Clinic floor plan, choose a room')}">
    ${rooms.map(([k, tr, en]) => `<button type="button" class="room room--${k}" data-room="${k}" aria-pressed="false"><span class="room__name">${t(tr, en)}</span><span class="room__state"></span></button>`).join('\n    ')}
    <div class="court" aria-hidden="true"><svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="#8fc07a" stroke-width="1.5"><path d="M0 40H200M0 80H200M0 120H200M0 160H200M40 0V200M80 0V200M120 0V200M160 0V200"/></g>
      <g fill="#4f9a5f"><circle cx="62" cy="70" r="27"/><circle cx="88" cy="52" r="19"/><circle cx="142" cy="138" r="23"/></g>
      <g fill="#22603f"><circle cx="66" cy="66" r="12"/><circle cx="144" cy="136" r="9"/></g>
      <rect x="112" y="48" width="52" height="34" rx="2" fill="#dbe9ff" stroke="#2a43cf" stroke-width="2"/></svg></div>
  </div>
  <div class="hour">
    <label for="hour">${t('Günün saati', 'Time of day')} <output for="hour" data-hour>10:00</output></label>
    <input id="hour" type="range" min="0" max="8" step="1" value="1">
  </div>
  <ul class="legend"><li class="is-free">${t('Boş', 'Free')}</li><li class="is-busy">${t('Dolu', 'In use')}</li><li class="is-prep">${t('Hazırlanıyor', 'Being prepared')}</li></ul>
  <div class="readout" aria-live="polite" data-readout></div>
</div>`;
