import { button } from '../components/button.mjs';

export default (h) => {
  const { t, link } = h;
  const stops = [
    [t('Avlu’yu üç boyutlu gez', 'Walk through Avlu in 3D'), t('Kaydırdıkça kamera ilerler. Sahneyi sürükleyerek çevrene bakabilirsin.', 'Scroll to move the camera. Drag the scene to look around.')],
    [t('Plan ayağa kalkar', 'The plan stands up'), t('Ana sayfadaki kat planı bu binadır. Sarı odalar dolu, beyaz odalar boş.', 'The floor plan on the home page is this building. Yellow rooms are in use, white rooms are free.')],
    [t('Avluda beklersin', 'You wait in the courtyard'), t('Odaların kapısı buraya açılır. Telefonun titreyene kadar ağaçların altındasın.', 'The rooms open onto it. Stay under the trees until your phone buzzes.')],
    [t('Kalbin için ayrı bir oda', 'A room set aside for your heart'), t('EKG, eko ve muayene tek odada yapılır. Ekrandaki çizgi kalple birlikte atar.', 'ECG, echo and examination happen in one room. The line on the screen beats with the heart.'), button({ href: link('cardio'), label: t('Kardiyolojiyi gör', 'Visit cardiology'), kind: 'ghost' })],
    [t('Gün biter, odalar dinlenir', 'The day ends and the rooms rest'), t('Klinik 18.00’de kapanır. Odalar havalandırılır, ışıklar yanar.', 'The clinic closes at 18:00. The rooms are aired and the lights come on.')],
    [t('Sıra sende', 'Your turn'), t('Gezdiğin odalardan birinde görüşelim.', 'See you in one of the rooms you just visited.'), button({ href: link('contact') + '#form', label: t('Randevu iste', 'Request a visit') }) + button({ href: link('home'), label: t('Ana sayfaya dön', 'Go to home page'), kind: 'ghost' })],
  ];
  return {
    title: t('3B tur | Avlu Akıllı Klinik', '3D tour | Avlu Smart Clinic'),
    description: t('Avlu Akıllı Klinik’i üç boyutlu gez: kat planından avluya, kardiyoloji odasından gece görünümüne.', 'Walk through Avlu Smart Clinic in 3D, from the floor plan to the courtyard, the cardiology room and the clinic at night.'),
    scripts: ['tour'],
    main: `
<div class="tour" data-tour>
  <div class="tour__stage"><canvas aria-hidden="true"></canvas></div>
  <div class="tour__stops">${stops.map(([a, b, c = ''], i) => `
    <section class="stop"><div class="container"><div class="stop__card stack"><h${i ? 2 : 1}>${a}</h${i ? 2 : 1}><p>${b}</p>${c && `<div class="btn-row">${c}</div>`}</div></div></section>`).join('')}
  </div>
</div>`,
  };
};
