// ===== v163 · 13.12.2026 · Bölge müdürü ekranlarından bölgenin işi olmayanlar çıktı (fabriq: "gereksizleri çıkaralım, bölgede gerçekten olması gerekenlere yoğunlaş", öncelikli 10 madde onaylandı) =====
// Kaldırılan sayfalar: Made in Uzbekistan, Kurum entegrasyonları, İşyeri ruhsatları (+ firmanın Ruhsatım'ı), Dijital dönüşüm ofisi, Bölge içi teknopark,
// Kapasite paylaşımı (bölge + firma), Firma enerji kıyası. Sekmeler (kaynakta): Bankamatik › Banka karnesi ve Maaş günü; Kümelenme › Yurtdışı kümeler, Bölge dışından üyeler,
// Ulusal küme kayıtları; Dijital altyapı › Dijital olgunluk; Tedarik merkezi › Pano, Bölge pazarı, Ortak alım (yalnız Bölge ihaleleri kaldı). Mevzuat listesi Özbekistan'a göre.
// 13.12 ek (fabriq: "diğer gereksiz yerleri de çıkar"): Rezidentler ve ofisler + Üyeler sekmesi (aynı firma listesi), Aday havuzu, Müşteri ilişkileri → Firma talepleri sekmesi,
// Eğitim ve sanayi → İstihdam ofisi sekmesi, Dış ticaret alıcı ve danışmanlık talepleri, şarj tarife/filo/OCPP, karbon beyan doğrulaması, Evraklar InvestPark sekmesi,
// Ek hizmetler, Bölge türü ve Destek talepleri yalnız platform hesabında.
// Web sitesi Yatırımcı adımından çıktı, sol menüde Ayarlar'ın üstünde (fabriq: "sol tarafta ayarlar tarafında olmalı").
const V163_OFF = ['miu', 'links', 'ruhsat', 'myruhsat', 'dijdon', 'tpark', 'share', 'myshare', 'enbench', 'zmod', 'aday'];
{ const _eh163 = ediHide; ediHide = function (mod) { return V163_OFF.indexOf(mod) >= 0 || _eh163(mod); }; }
{ const n1 = NAV.find(n => n[1] === 'supply'), n2 = NAV.find(n => n[1] === 'mysupply'); if (n1) n1[3] = 'Bölge ihaleleri'; if (n2) n2[3] = 'Bölge ihaleleri'; }
// Ek hizmetler (modül aç/kapa) ve Destek talepleri platform hesabının işi; bölge yönetiminin menüsünden çıktı
{ const _mo163 = menuOK; menuOK = function (page) { if ((page === 'ext' || page === 'support') && !isPlatform()) return false; return _mo163(page); }; }
{ const _bp163 = btPanel; btPanel = function (z) { return isPlatform() ? _bp163(z) : h('div', { hidden: true }); }; }
// Müşteri ilişkileri Firma talepleri içinde, Eğitim ve sanayi İstihdam ofisi içinde sekme
{ const add = (host, k) => { const m = YP_MERGE.find(x => x.indexOf(host) >= 0); YP_MERGE.forEach(x => { if (x !== m) { const i = x.indexOf(k); if (i >= 0) x.splice(i, 1); } }); if (m && m.indexOf(k) < 0) m.push(k); };
  add('requests', 'musteri'); add('jobs', 'egitim');
  Object.keys(YP_KEY2M).forEach(k => { delete YP_KEY2M[k]; }); YP_MERGE.forEach(m => m.forEach(k => { YP_KEY2M[k] = m; })); }
{ const n3 = NAV.find(n => n[1] === 'uyeler'); if (n3) n3[3] = 'Tesisler'; }
{ const _ff163 = foreignFirmPanel; foreignFirmPanel = function () { return null; }; }
const V163_REG_OLD = 'Organize Sanayi Bölgeleri mevzuatı', V163_REG_NEW = 'Özel ekonomik bölgeler mevzuatı (ZRU-604) ve bölge nizomu';
function v163Migrate(db) { try {
  if (!db || !db.zones || db.v163ayikla) return;
  Object.keys(db.zones).forEach(k => { const z = db.zones[k]; if (!z || !z.ops || !Array.isArray(z.ops.regs)) return;
    z.ops.regs.forEach(r => { if (r && r.name === V163_REG_OLD) r.name = V163_REG_NEW; }); });
  Object.keys(db.zones).forEach(k => { const z = db.zones[k]; if (z && z.carbon && Array.isArray(z.carbon.decls)) z.carbon.decls.forEach(d => { if (d.status === 'bekliyor') d.status = 'onay'; }); });
  if (S.atmTab === 'karne' || S.atmTab === 'nakit') S.atmTab = 'liste';
  if (S.dgTab === 'olg') S.dgTab = 'ag';
  if (S.carbTab === 'beyan') S.carbTab = 'pano';
  if (S.evTab === 'tar' || S.evTab === 'filo') S.evTab = 'ist';
  if (S.uyTab === 'uye') S.uyTab = 'tesis';
  if (S.tradeTab === 'exdan' || S.tradeTab === 'alici') S.tradeTab = 'expano';
  db.v163ayikla = 1;
} catch (e) { /* sessiz */ } }
try { v163Migrate(S.db); } catch (e) { /* sessiz */ }
{ const _dl163 = doLogin; doLogin = function (un, pw) { try { v163Migrate(S.db); } catch (x) { /* sessiz */ } const e = _dl163(un, pw); try { v163Migrate(S.db); } catch (x) { /* sessiz */ } return e; }; }
{ const TR163 = {
  'Özel ekonomik bölgeler mevzuatı (ZRU-604) ve bölge nizomu': ['Special economic zones law (ZRU-604) and zone charter', 'Закон об особых экономических зонах (ЗРУ-604) и положение зоны', 'Maxsus iqtisodiy zonalar toʻgʻrisidagi qonun (OʻRQ-604) va hudud nizomi'],
  'Tesisler': ['Facilities', 'Объекты', 'Obyektlar'],
  'Beyanınız karbon karnenize eklendi': ['Your declaration was added to your carbon scorecard', 'Декларация добавлена в вашу углеродную карточку', 'Deklaratsiyangiz uglerod kartangizga qoʻshildi'],
  'Bölge ihaleleri': ['Zone tenders', 'Тендеры зоны', 'Hudud tenderlari'],
  'Bölge yönetiminin ihaleleri bölge firmalarına da duyurulur; firmalar doğrudan teklif verir.': ['Zone management tenders are also announced to zone companies; companies bid directly.', 'Тендеры администрации зоны объявляются и компаниям зоны; компании подают предложения напрямую.', 'Hudud boshqaruvi tenderlari hudud firmalariga ham eʼlon qilinadi; firmalar bevosita taklif beradi.'],
  'Bölge satınalmasında bölge firması payı': ['Share of zone companies in zone purchasing', 'Доля компаний зоны в закупках зоны', 'Hudud xaridlarida hudud firmalari ulushi'],
  'Kümeler, zincir ve eşleştirme ve küme rehberi Kümelenme modülünde.': ['Clusters, chain matching and the cluster guide are in the Clustering module.', 'Кластеры, цепочки и подбор, справочник кластеров находятся в модуле «Кластеризация».', 'Klasterlar, zanjir va moslashtirish hamda klaster qoʻllanmasi Klasterlash modulida.'],
  'Kümeler, küme üyeliği, zincir ve tedarikçi eşleştirme, küme rehberi. Rolü: Küme koordinatörü.': ['Clusters, cluster membership, chain and supplier matching, cluster guide. Role: Cluster coordinator.', 'Кластеры, членство, цепочки и подбор поставщиков, справочник кластеров. Роль: координатор кластера.', 'Klasterlar, aʼzolik, zanjir va yetkazib beruvchi moslashtirish, klaster qoʻllanmasi. Roli: klaster koordinatori.'],
  'Kurumlardan alınan bütün ruhsat ve izinler tek dosyada; süreler izlenir.': ['All licences and permits obtained from agencies in one file; deadlines are tracked.', 'Все лицензии и разрешения от ведомств в одном деле; сроки отслеживаются.', 'Idoralardan olingan barcha litsenziya va ruxsatlar bitta jildda; muddatlar kuzatiladi.']
}; Object.keys(TR163).forEach(k => { I18N[k] = TR163[k]; }); }
