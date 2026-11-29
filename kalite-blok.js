// ===== Kalite taraması · v149 =====
// Çeviri: eksik etiketler; "kod · metin" biçimindeki birleşik satırlar parça parça çevrilir. Telefon: Telegram bildirimleri bölümü taşmaz.
{ const TRK = {
  'Ekranı aç': ['Open screen', 'Открыть экран', 'Ekranni ochish'], 'Ruhsat': ['Permit', 'Разрешение', 'Ruxsatnoma'], 'Abonelik': ['Subscription', 'Абонемент', 'Obuna'], 'Başvuru': ['Application', 'Заявка', 'Ariza'],
  'İştirak': ['Affiliate', 'Дочерняя компания', 'Shoʻba korxona'], 'Kullanıcılarım': ['My users', 'Мои пользователи', 'Foydalanuvchilarim'], 'Teknoparkım': ['My technopark', 'Мой технопарк', 'Texnoparkim'],
  'Kaydımız': ['Our registrations', 'Наши регистрации', 'Roʻyxatdan oʻtganlarimiz'], 'Rezervasyonlarım': ['My bookings', 'Мои бронирования', 'Bronlarim'], 'Yaş': ['Age', 'Возраст', 'Yosh'],
  'Öğrencilerimiz': ['Our students', 'Наши студенты', 'Talabalarimiz'], 'Mezunlarımız': ['Our graduates', 'Наши выпускники', 'Bitiruvchilarimiz'], 'Önerdiğimiz': ['Referred by us', 'Рекомендованные нами', 'Biz tavsiya qilganlar'],
  'Geliştirme anahtarı: bu sahada faturalama modülünü aç ya da kapat. Lisans verilirken kaldırılacak.': ['Development switch: turn the billing module on or off for this site. It will be removed when the licence is issued.', 'Переключатель разработки: включить или выключить модуль биллинга на этой площадке. Будет убран при выдаче лицензии.', 'Ishlab chiqish kaliti: ushbu maydonda hisob-kitob modulini yoqish yoki oʻchirish. Litsenziya berilganda olib tashlanadi.'],
  'Kuluçka merkezi, ortak ofis ve prototip atölyesi': ['Incubation centre, shared office and prototyping workshop', 'Инкубационный центр, общий офис и мастерская прототипов', 'Inkubatsiya markazi, umumiy ofis va prototip ustaxonasi'],
  'Sera ve depo için sensör ve veri platformu': ['Sensor and data platform for greenhouses and warehouses', 'Сенсорная и информационная платформа для теплиц и складов', 'Issiqxona va omborlar uchun sensor va maʼlumot platformasi'],
  'Gıda işleme kümesi': ['Food processing cluster', 'Кластер пищевой переработки', 'Oziq-ovqatni qayta ishlash klasteri'],
  'Deri işleme kümesi açılırsa üye olurum.': ['I will join if a leather processing cluster opens.', 'Вступлю, если откроется кластер по переработке кожи.', 'Teri qayta ishlash klasteri ochilsa, aʼzo boʻlaman.'],
  'Bölgede deri işleme kümesi açılırsa üye olurum.': ['I will join if a leather processing cluster opens in the zone.', 'Вступлю, если в зоне откроется кластер по переработке кожи.', 'Hududda teri qayta ishlash klasteri ochilsa, aʼzo boʻlaman.'],
  'Trafo yük ölçümü ve kontrol': ['Transformer load measurement and check', 'Замер нагрузки и проверка трансформатора', 'Transformator yuklamasini oʻlchash va tekshirish']
}; Object.keys(TRK).forEach(k => { if (!I18N[k]) I18N[k] = TRK[k]; }); if (typeof TC !== 'undefined' && TC.clear) TC.clear(); }
// "IE-1553 · Pano ve sigorta kontrolü" gibi birleşik satırlar: bütün satırın çevirisi yoksa her parça ayrı çevrilir
{ const _t = t; t = function (x) { const r = _t(x); if (LANG === 'tr' || typeof x !== 'string' || r !== x || x.indexOf(' · ') < 0 || x.length > 300) return r;
  const parts = x.split(' · '); return parts.map(p => _t(p)).join(' · '); }; }
{ const st = document.createElement('style'); st.textContent = 'main.main div:has(> .tghead) { min-width: 0; max-width: 100%; } .tghead > * { min-width: 0; } @media (max-width: 760px) { .tgev { display: block; overflow-x: auto; max-width: 100%; } .tghead { flex-wrap: wrap; } }'; document.head.appendChild(st); }
