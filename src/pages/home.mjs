import { plan } from '../components/plan.mjs';
import { button } from '../components/button.mjs';
import { picture } from '../components/picture.mjs';
import { slider } from '../components/slider.mjs';

export default (h) => {
  const { t, link } = h;
  const steps = [
    [t('Randevunu seç', 'Pick a time'), t('Bölümü ve saati yaz. Hatırlatma mesajı bir gün önce gelir.', 'Choose a department and time. You get a reminder the day before.')],
    [t('Kapıda karekodu okut', 'Scan your code at the door'), t('Kayıt sırası yok. Karekod dosyanı açar, oda numaran telefonuna düşer.', 'No check-in queue. The code opens your file and your room number appears on your phone.')],
    [t('Avluda bekle', 'Wait in the courtyard'), t('Odan hazır olunca telefonun titrer. İstersen bu sırada kahveni bitir.', 'Your phone buzzes when the room is ready. Until then, finish your coffee.')],
    [t('Sonucunu eve götür', 'Take your results home'), t('Tahlil ve reçeten aynı ekranda. Doktorun notu sade bir dille yazılır.', 'Tests and prescription on one screen, with your doctor’s note in plain language.')],
  ];
  return {
    title: t('Avlu Akıllı Klinik | Sırada değil, avluda bekle', 'Avlu Smart Clinic | Wait in the courtyard, not in line'),
    description: t('Oda doluluğunu canlı gösteren, randevudan sonuca kadar telefonundan takip ettiğin akıllı klinik.', 'A smart clinic that shows room availability live and lets you follow your visit from booking to results on your phone.'),
    scripts: ['plan', 'slider', 'reveal'],
    main: `
<section class="hero"><div class="container grid">
  <div class="hero__text stack">
    <h1>${t('Sırada değil, avluda bekle', 'Wait in the courtyard, not in line')}</h1>
    <p class="lead">${t('Avlu’da hangi oda boş, hangisi dolu, önceden görürsün. Sıran gelince telefonun haber verir.', 'At Avlu you see which rooms are free before you arrive. Your phone tells you when it’s your turn.')}</p>
    <div class="btn-row">${button({ href: link('contact') + '#form', label: t('Randevu iste', 'Request a visit') })}${button({ href: link('systems'), label: t('Sistemleri incele', 'See the systems'), kind: 'ghost' })}</div>
  </div>
  <div class="hero__plan">${plan(h)}</div>
</div></section>

<section class="section section--mist"><div class="container grid">
  <h2 class="visit__title">${t('Bir ziyaret dört adım sürer', 'A visit takes four steps')}</h2>
  <ol class="visit">${steps.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>
</div></section>

<section class="section"><div class="container">${slider(h)}</div></section>

<section class="feature"><div class="container grid">
  <div class="feature__img">${picture(h, 'kardiyoloji', t('Kardiyoloji odası: muayene yatağı, EKG ekranı ve avluya bakan kemerli pencere', 'Cardiology room with an exam bed, an ECG screen and an arched window onto the courtyard'), { w: 1200, h: 900 })}</div>
  <div class="feature__text stack">
    <h2>${t('Kalbin için ayrı bir oda', 'A room set aside for your heart')}</h2>
    <p>${t('EKG, eko ve muayene aynı odada yapılır. Koridorda elinde kâğıtla dolaşmazsın.', 'ECG, echo and examination happen in the same room, so you don’t walk the corridors carrying papers.')}</p>
    ${button({ href: link('cardio'), label: t('Kardiyolojiyi gör', 'Visit cardiology') })}
  </div>
</div></section>`,
  };
};
