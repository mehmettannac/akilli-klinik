import { picture } from '../components/picture.mjs';
import { button } from '../components/button.mjs';

export default (h) => {
  const { t, link } = h;
  const systems = [
    ['ticket', t('Karekodla giriş', 'Entry by QR code'),
      t('Randevu mesajındaki karekodu kapıda okutursun. Dosyan açılır, kayıt masasında beklemezsin. Telefonun yoksa kapıdaki görevli adınla kaydını yapar.', 'Scan the code from your booking message at the door. Your file opens and you skip the desk. No phone? Staff at the door check you in by name.'),
      `<div class="mini mini--ticket"><svg viewBox="0 0 70 70" width="96" height="96" aria-hidden="true"><path fill="#1b2150" d="M0 0h20v20H0zM50 0h20v20H50zM0 50h20v20H0zM30 0h10v10H30zM30 20h10v10H30zM10 30h10v10H10zM40 30h10v10H40zM60 30h10v20H60zM30 50h10v20H30zM50 60h20v10H50zM40 40h10v10H40z"/><path fill="#fff" d="M5 5h10v10H5zM55 5h10v10H55zM5 55h10v10H5z"/></svg><div><strong>${t('Kardiyoloji', 'Cardiology')}</strong><span>${t('Bugün 11.00', 'Today 11:00')}</span><span>${t('Avluda bekle', 'Wait in the courtyard')}</span></div></div>`],
    ['rooms', t('Oda takibi', 'Room tracking'),
      t('Kapı sensörleri odanın boş mu dolu mu olduğunu bilir. Kamera yoktur, içeride kimin olduğu kaydedilmez. Ana sayfadaki plan bu bilgiyle çalışır.', 'Door sensors know whether a room is free or in use. There are no cameras and nobody’s identity is recorded. The plan on the home page runs on this.'),
      `<ul class="mini mini--rooms"><li class="is-busy">${t('Kardiyoloji', 'Cardiology')}<span>${t('Dolu', 'In use')}</span></li><li class="is-free">${t('Kayıt', 'Check-in')}<span>${t('Boş', 'Free')}</span></li><li class="is-prep">${t('Göz', 'Eye care')}<span>${t('Hazırlanıyor', 'Preparing')}</span></li></ul>`],
    ['air', t('Hava ve temizlik', 'Air and cleaning'),
      t('Her muayeneden sonra oda havalandırılır. Hava değeri sınırın altına inmeden kapıdaki ışık yeşile dönmez.', 'Every room is aired after each visit. The light at the door won’t turn green until the air reading drops below the limit.'),
      `<div class="mini mini--air"><p><strong>472 ppm</strong> CO₂</p><div class="bar"><i style="width:47%"></i><b style="left:80%"></b></div><p class="mini__cap">${t('Sınır 800 ppm (örnek değer)', 'Limit 800 ppm (sample value)')}</p></div>`],
    ['result', t('Anlaşılır sonuç', 'Results you can read'),
      t('Tahlilin yalnızca rakam olarak gelmez. Değerinin aralığın neresinde olduğunu görür, doktorunun notunu altında okursun.', 'Your results arrive as more than numbers. You see where each value sits in its range, with your doctor’s note underneath.'),
      `<div class="mini mini--result"><p><strong>${t('Örnek değer', 'Sample value')}: 88</strong></p><div class="range"><i></i></div><div class="range__lbl"><span>70</span><span>100</span></div><p class="mini__cap">${t('Doktor notu: Aralığın içinde.', 'Doctor’s note: Within range.')}</p></div>`],
  ];
  const rows = [
    [t('Randevu saatin', 'Appointment time'), t('Sen, doktorun, kayıt görevlisi', 'You, your doctor, front desk')],
    [t('Tahlil ve reçete', 'Tests and prescription'), t('Sen ve doktorun', 'You and your doctor')],
    [t('Odanın doluluğu', 'Room availability'), t('Herkes, isimsiz olarak', 'Everyone, without names')],
    [t('Konumun', 'Your location'), t('Kimse, kaydedilmez', 'Nobody, it isn’t recorded')],
  ];
  return {
    title: t('Akıllı sistemler | Avlu Akıllı Klinik', 'Smart systems | Avlu Smart Clinic'),
    description: t('Karekodla giriş, kamerasız oda takibi, hava ölçümü ve anlaşılır tahlil sonuçları: Avlu’daki sistemler ne yapar?', 'QR entry, camera-free room tracking, air monitoring and readable results: what the systems at Avlu do.'),
    scripts: ['reveal'],
    main: `
<section class="page-head"><div class="container grid">
  <div class="page-head__text stack"><h1>${t('Bina çalışır, sen dinlenirsin', 'The building works while you rest')}</h1>
  <p class="lead">${t('Dört sistem arka planda birlikte çalışır. Hepsinin tek işi var: seni bekletmemek.', 'Four systems run together in the background. They share one job: not keeping you waiting.')}</p></div>
  <div class="page-head__img">${picture(h, 'avlu', t('Avlunun kesiti: dört kemer, iki ağaç ve bir bank', 'Section through the courtyard with four arches, two trees and a bench'), { w: 1200, h: 900, eager: true })}</div>
</div></section>
<section class="section"><div class="container systems">
  <h2 class="sr">${t('Dört sistem', 'The four systems')}</h2>
  ${systems.map(([k, a, b, mini]) => `<article class="system grid" id="${k}"><div class="system__text"><h3>${a}</h3><p>${b}</p></div><div class="system__mini">${mini}</div></article>`).join('')}
</div></section>
<section class="section section--mist"><div class="container grid">
  <div class="data__head stack"><h2>${t('Verini kim görür?', 'Who sees your data?')}</h2><p>${t('Akıllı olmak her şeyi kaydetmek demek değil.', 'Being smart doesn’t mean recording everything.')}</p></div>
  <table class="data"><caption class="sr">${t('Bilgi türü ve görebilen kişiler', 'Type of data and who can see it')}</caption>
    <thead><tr><th scope="col">${t('Bilgi', 'Data')}</th><th scope="col">${t('Kim görür', 'Who sees it')}</th></tr></thead>
    <tbody>${rows.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</tbody></table>
  <div class="data__cta">${button({ href: link('contact') + '#form', label: t('Randevu iste', 'Request a visit') })}</div>
</div></section>`,
  };
};
