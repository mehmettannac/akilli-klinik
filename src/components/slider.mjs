import { picture } from './picture.mjs';
export const doctors = [
  ['elif',  'Dr. Elif Soydan',   'Kardiyoloji',  'Cardiology',        'Pazartesi, çarşamba, cuma', 'Monday, Wednesday, Friday'],
  ['kerem', 'Dr. Kerem Altınok', 'Göz',          'Eye care',          'Salı, perşembe',            'Tuesday, Thursday'],
  ['nil',   'Dr. Nil Varlı',     'Çocuk',        'Paediatrics',       'Hafta içi her gün',         'Every weekday'],
  ['tarik', 'Dr. Tarık Ünsal',   'Dahiliye',     'Internal medicine', 'Pazartesi, salı, perşembe', 'Monday, Tuesday, Thursday'],
  ['asya',  'Dr. Asya Demirel',  'Görüntüleme',  'Imaging',           'Çarşamba, cuma',            'Wednesday, Friday'],
];
export const slider = (h) => {
  const { t } = h;
  return `
<div class="slider" data-slider>
  <div class="slider__head"><h2 id="docs">${t('Doktorlar ve günleri', 'Doctors and their days')}</h2>
    <div class="slider__btns">
      <button type="button" class="round" data-prev aria-label="${t('Önceki doktorlar', 'Previous doctors')}"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M13 3 6 10l7 7" fill="none" stroke="currentColor" stroke-width="2.5"/></svg></button>
      <button type="button" class="round" data-next aria-label="${t('Sonraki doktorlar', 'Next doctors')}"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="m7 3 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.5"/></svg></button></div></div>
  <ul class="slider__track" tabindex="0" aria-labelledby="docs">${doctors.map(([img, name, tr, en, dtr, den]) => `
    <li><article class="doctor">${picture(h, `dr-${img}`, t(`${name} için çizilmiş portre`, `Illustrated portrait of ${name}`), { w: 640, h: 800, sizes: '(min-width: 900px) 280px, 70vw' })}
      <h3>${name}</h3><p>${t(tr, en)}<br>${t(dtr, den)}</p></article></li>`).join('')}
  </ul>
</div>`;
};
