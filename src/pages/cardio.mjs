import { picture } from '../components/picture.mjs';
import { button } from '../components/button.mjs';

export default (h) => {
  const { t, link } = h;
  const exams = [
    [t('EKG', 'ECG'), t('Kalbin elektriğini kâğıda çizer. Ağrısızdır, sırtüstü yatman yeterli.', 'Draws your heart’s electrical activity. It’s painless and you only need to lie down.'), t('yaklaşık 10 dakika', 'about 10 minutes')],
    [t('Eko', 'Echo'), t('Ses dalgalarıyla kalbin hareketli görüntüsünü alır. Radyasyon içermez.', 'Uses sound waves to show your heart moving. No radiation involved.'), t('yaklaşık 30 dakika', 'about 30 minutes')],
    [t('Efor testi', 'Stress test'), t('Yürüme bandında, doktor gözetiminde kalbin yük altındaki ritmi izlenir.', 'Your heart rhythm is watched under load on a treadmill, with a doctor present.'), t('yaklaşık 40 dakika', 'about 40 minutes')],
  ];
  const prep = [
    t('Kullandığın ilaçların listesi', 'A list of the medicines you take'),
    t('Varsa eski EKG ve tahlil sonuçların', 'Any earlier ECG or test results'),
    t('Üstü kolay çıkan iki parça kıyafet', 'Two-piece clothing that’s easy to change'),
    t('Efor testi için rahat ayakkabı', 'Comfortable shoes for the stress test'),
  ];
  const faq = [
    [t('Randevudan önce ilacımı bırakmalı mıyım?', 'Should I stop my medicine before the visit?'), t('Doktoruna sormadan hiçbir ilacı bırakma. Teste göre bir değişiklik gerekiyorsa bunu doktorun söyler.', 'Don’t stop any medicine without asking your doctor. If a test calls for a change, your doctor will tell you.')],
    [t('Yanımda biri gelebilir mi?', 'Can someone come with me?'), t('Evet. Muayene odasında bir refakatçi için yer var, diğerleri avluda bekleyebilir.', 'Yes. The room has space for one companion, and others can wait in the courtyard.')],
    [t('Sonucumu ne zaman görürüm?', 'When will I see my results?'), t('EKG sonucun muayene sırasında açıklanır. Diğer sonuçlar hazır olunca telefonuna bildirim gelir.', 'Your ECG is explained during the visit. You get a notification when other results are ready.')],
  ];
  return {
    title: t('Kardiyoloji | Avlu Akıllı Klinik', 'Cardiology | Avlu Smart Clinic'),
    description: t('EKG, eko ve efor testi tek odada. Muayene nasıl geçer, yanında ne getirmelisin, sonuç ne zaman çıkar?', 'ECG, echo and stress test in one room. How the visit goes, what to bring and when results arrive.'),
    scripts: ['ecg', 'reveal'],
    schema: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    main: `
<section class="page-head page-head--sun"><div class="container grid">
  <div class="page-head__text stack"><h1>${t('Kardiyoloji', 'Cardiology')}</h1>
  <p class="lead">${t('Üç test, tek oda, tek doktor. Avlunun kuzey kanadında, bekleme alanının hemen yanında.', 'Three tests, one room, one doctor. In the north wing, right beside the waiting room.')}</p>
  ${button({ href: link('contact') + `?${t('bolum', 'dept')}=kardiyoloji#form`, label: t('Kardiyoloji randevusu iste', 'Request a cardiology visit') })}</div>
  <div class="page-head__img">${picture(h, 'kardiyoloji', t('Kardiyoloji odası: muayene yatağı, EKG ekranı ve kemerli pencere', 'Cardiology room with an exam bed, an ECG screen and an arched window'), { w: 1200, h: 900, eager: true })}</div>
</div></section>
<section class="section exams"><div class="container">
  <h2>${t('Odada neler yapılır?', 'What happens in the room?')}</h2>
  <svg class="ecg" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M0 70h150l16-14 16 14h30l12 14 20-78 22 104 14-40h110l16-14 16 14h130l12 14 20-78 22 104 14-40h110l16-14 16 14h150l12 14 20-78 22 104 14-40h110"/></svg>
  <ul class="grid exams__list">${exams.map(([a, b, c]) => `<li><h3>${a}</h3><p>${b}</p><p class="exams__time">${c}</p></li>`).join('')}</ul>
</div></section>
<section class="section section--mist"><div class="container grid">
  <form class="prep"><fieldset><legend><h2>${t('Yanında getir', 'Bring with you')}</h2></legend>
    ${prep.map((p, i) => `<label for="p${i}"><input type="checkbox" id="p${i}"> <span>${p}</span></label>`).join('')}</fieldset></form>
  <article class="lead-doc">${picture(h, 'dr-elif', t('Dr. Elif Soydan için çizilmiş portre', 'Illustrated portrait of Dr. Elif Soydan'), { w: 640, h: 800, sizes: '220px' })}
    <div class="stack"><h2>Dr. Elif Soydan</h2><p>${t('Muayenesine ekrana değil sana bakarak başlar. Pazartesi, çarşamba ve cuma günleri burada.', 'She starts by looking at you, not at the screen. Here on Mondays, Wednesdays and Fridays.')}</p></div></article>
</div></section>
<section class="section"><div class="container grid">
  <h2 class="faq__head">${t('Sık sorulanlar', 'Common questions')}</h2>
  <div class="faq">${faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}
  <p class="alert">${t('Göğüs ağrısı, nefes darlığı veya bayılma varsa randevu bekleme, 112’yi ara.', 'If you have chest pain, trouble breathing or fainting, don’t wait for a visit. Call 112.')}</p></div>
</div></section>`,
  };
};
