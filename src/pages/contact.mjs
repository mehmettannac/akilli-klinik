import { button } from '../components/button.mjs';
import { field } from '../components/field.mjs';

export default (h) => {
  const { t } = h;
  const depts = [['kardiyoloji', t('Kardiyoloji', 'Cardiology')], ['goz', t('Göz', 'Eye care')], ['cocuk', t('Çocuk', 'Paediatrics')], ['dahiliye', t('Dahiliye', 'Internal medicine')], ['rontgen', t('Röntgen', 'X-ray')]];
  return {
    title: t('İletişim ve randevu | Avlu Akıllı Klinik', 'Contact and visits | Avlu Smart Clinic'),
    description: t('Avlu Akıllı Klinik’ten randevu iste. Çalışma saatleri, adres ve iletişim bilgileri.', 'Request a visit at Avlu Smart Clinic. Opening hours, address and contact details.'),
    scripts: ['form'],
    main: `
<section class="contact"><div class="container grid">
  <div class="contact__info stack">
    <h1>${t('Ne zaman gelmek istersin?', 'When would you like to come?')}</h1>
    <p class="lead">${t('Formu doldur, uygun saati sana önerelim.', 'Fill in the form and we’ll suggest a time.')}</p>
    <dl class="info">
      <div><dt>${t('Çalışma saatleri', 'Opening hours')}</dt><dd>${t('Hafta içi 09.00–18.00', 'Weekdays 09:00–18:00')}</dd></div>
      <div><dt>${t('Telefon', 'Phone')}</dt><dd>0242 000 00 00 ${t('(örnek)', '(sample)')}</dd></div>
      <div><dt>${t('E-posta', 'Email')}</dt><dd>merhaba@avlu.example</dd></div>
      <div><dt>${t('Adres', 'Address')}</dt><dd>${t('Örnek Mahallesi, Avlu Sokak 8, Antalya', '8 Avlu Street, Örnek District, Antalya')}</dd></div>
    </dl>
  </div>
  <form class="form" id="form" novalidate data-ok="${t('Talebin alındı', 'Request received')}" data-okmsg="${t('Bu bir ders projesi olduğu için gerçek bir randevu oluşturulmadı ve bilgilerin hiçbir yere gönderilmedi.', 'This is a course project, so no real visit was booked and your details weren’t sent anywhere.')}" data-again="${t('Yeni talep oluştur', 'Make another request')}" data-busy="${t('Gönderiliyor', 'Sending')}">
    <h2>${t('Randevu talebi', 'Visit request')}</h2>
    ${field({ id: 'name', label: t('Ad soyad', 'Full name'), attrs: 'autocomplete="name" required minlength="3"', error: t('Adını ve soyadını yaz.', 'Enter your full name.') })}
    ${field({ id: 'email', type: 'email', label: t('E-posta', 'Email'), attrs: 'autocomplete="email" required', error: t('E-postanı ad@ornek.com biçiminde yaz.', 'Enter your email like name@example.com.') })}
    ${field({ id: 'dept', type: 'select', label: t('Bölüm', 'Department'), attrs: 'required', options: [['', t('Bölüm seç', 'Choose a department')], ...depts], error: t('Bir bölüm seç.', 'Choose a department.') })}
    ${field({ id: 'date', type: 'date', label: t('İstediğin gün', 'Preferred day'), attrs: 'required', error: t('Bugün veya sonrası için hafta içi bir gün seç.', 'Choose a weekday, today or later.') })}
    ${field({ id: 'msg', type: 'textarea', label: t('Not (isteğe bağlı)', 'Note (optional)'), attrs: 'rows="4" maxlength="400"', wide: true })}
    ${button({ label: t('Talebi gönder', 'Send request'), attrs: 'type="submit"' })}
  </form>
</div></section>`,
  };
};
