// ===== v169 · 16.12.2026 · e-OSB karşılaştırmasında eksik kalan işler + İşyeri ruhsatı geri (fabriq: "olmayanları koy, çıkardıklarımızı ekle") =====
// Yeni sayfalar: Kişisel veriler (kvkk), Depo ve stok (depo), İdari işler (idari), Özel güvenlik (guvenlik), Hukuk ve davalar (hukuk), Laboratuvar (lab).
// Abone ve fatura › Atık su sekmesi (su tüketiminden atık su bedeli, numune aşımında kirlilik katsayısı). İşyeri ruhsatı v163'te kapanmıştı, yeniden açık (build.py).
// İş çıkaran kayıtlarda dayanak zorunlu: stok çıkışı iş emrine, dava müdürlük kararına, satınalma talebi kritik stoka bağlanır.
const V169_P = {
  kvkk: { zone_admin: 'rwa', it: 'rw', legal: 'rw' },
  depo: { zone_admin: 'rwa', procure: 'rw', engineer: 'r', dispatcher: 'r', finance: 'r' },
  idari: { zone_admin: 'rwa', dispatcher: 'rw', crm: 'rw', legal: 'r', it: 'r' },
  guvenlik: { zone_admin: 'rwa', dispatcher: 'rw' },
  hukuk: { zone_admin: 'rwa', legal: 'rw', finance: 'r' },
  lab: { zone_admin: 'rwa', sustain: 'rw', engineer: 'rw' }
};
const V169_KEYS = Object.keys(V169_P);
function v169Perm() { try {
  V169_KEYS.forEach(m => Object.keys(V169_P[m]).forEach(r => { const p = PERM[r]; if (p && typeof p === 'object' && p[m] === undefined) p[m] = V169_P[m][r]; }));
  Object.keys(S.db.zones).forEach(c => { const rd = S.db.zones[c].roleDefs || {}; Object.keys(rd).forEach(k => { const d = rd[k]; if (!d || !d.perms) return; const b = d.base || k;
    V169_KEYS.forEach(m => { const v = V169_P[m][b]; if (v && d.perms[m] === undefined) d.perms[m] = v; }); }); });
} catch (e) { /* sessiz */ } }
{
  NAV.push(['Yönetim', 'kvkk', 'kvkk', 'Kişisel veriler'], ['Yönetim', 'hukuk', 'hukuk', 'Hukuk ve davalar'], ['Yönetim', 'idari', 'idari', 'İdari işler'],
    ['Gelir ve tedarik', 'depo', 'depo', 'Depo ve stok'], ['Operasyon', 'guvenlik', 'guvenlik', 'Özel güvenlik'], ['Operasyon', 'lab', 'lab', 'Laboratuvar']);
  Object.assign(NAV_ICON, { kvkk: 'key', hukuk: 'scale', idari: 'inbox', depo: 'box', guvenlik: 'shield', lab: 'search' });
  [['Finans ve yönetim', ['hukuk', 'depo', 'idari', 'kvkk']], ['Operasyon ve altyapı', ['guvenlik', 'lab']]].forEach(x => { const g = YP_GROUPS.find(y => y[0] === x[0]); if (!g) return;
    x[1].forEach(k => { if (g[1].indexOf(k) < 0) g[1].push(k); }); g[1].forEach((k, i) => { YP_KEY2G[k] = [x[0], YP_GROUPS.indexOf(g), i]; }); });
  v169Perm();
  { const _dl169 = doLogin; doLogin = function () { v169Perm(); const e = _dl169.apply(this, arguments); v169Perm(); return e; }; }
  { const _mo169 = menuOK; menuOK = function (page) { return V169_KEYS.indexOf(page) >= 0 ? can(page, 'r') : _mo169(page); }; }
}
const v169Staff = z => { try { return opStaff(z); } catch (e) { return []; } };
const v169Late = d => d && d < todayS;
const v169Sel = (arr, cur) => arr.map(x => (typeof x === 'string' ? { value: x, label: x } : x)).map(o => Object.assign(o, { selected: String(o.value) === String(cur) }));
const v169Seq = (D, p) => p + '-' + TODAY.getFullYear() + '/' + (D.seq++);
function v169Ops(z, key, mk) { z.ops = z.ops || {}; if (z.ops[key] && z.ops[key].v === 1) return z.ops[key]; z.ops[key] = mk(z); return z.ops[key]; }
function v169Doc(title, pairs, foot) {
  const dlg = h('dialog', { class: 'v169doc' }, h('h3', null, title), kv(pairs), foot ? h('p', { class: 'small muted' }, foot) : null,
    h('div', { class: 'row' }, h('button', { onclick: () => { try { window.print(); } catch (e) { /* yok */ } } }, 'Yazdır'), h('button', { class: 'primary', onclick: () => dlg.close() }, 'Kapat')));
  dlg.addEventListener('close', () => dlg.remove()); document.body.appendChild(dlg); if (dlg.showModal) dlg.showModal();
}

// ----------------------------------------------------------------- Kişisel veriler
const KV_REQ_T = ['Verilerimi görmek istiyorum', 'Düzeltme', 'Silme', 'Rızamı geri alıyorum'];
const KV_REQ_ST = { yeni: ['Yeni', 'ps-talep'], islemde: ['İşlemde', 'ps-devam'], yanit: ['Yanıtlandı', 'is-paid'], red: ['Reddedildi', 'is-overdue'] };
function kvS(z) { return v169Ops(z, 'kv169', () => {
  const D = { v: 1, seq: 3, inv: [], req: [], ihl: [] };
  D.inv = [['Giriş kartları ve ziyaretçi kayıtları', 'Firma çalışanları, ziyaretçiler', 'Ad soyad, kimlik no, araç plakası, giriş-çıkış saati', 'Bölgeye giriş güvenliği', 'Bölge nizomu; ziyaretçinin rızası', '1 yıl', 'Operasyon merkezi, Özel güvenlik', 'kayitli'],
    ['Kamera kayıtları', 'Bölgeye giren herkes', 'Görüntü', 'Güvenlik ve olay incelemesi', 'Bölge nizomu; giriş levhalarında bilgilendirme', '30 gün', 'Operasyon merkezi, Bilgi teknolojileri', 'kayitli'],
    ['Personel özlük dosyaları', 'Bölge yönetimi personeli', 'Kimlik, adres, eğitim, ücret, sağlık raporu', 'İş sözleşmesi ve bordro', 'İş mevzuatı; iş sözleşmesi', 'Arşiv mevzuatındaki süre', 'İnsan kaynakları, Muhasebe', 'kayitli'],
    ['Firma yetkilileri ve abone iletişim bilgileri', 'Firma yetkilileri', 'Ad soyad, telefon, e-posta, E-IMZO sertifika bilgisi', 'Sözleşme, fatura ve bildirim', 'Kira ve abonelik sözleşmesi', 'Sözleşme bitiminden sonra 5 yıl', 'Yatırım, Finans, Firma ilişkileri', 'kayitli'],
    ['İş başvuruları', 'Aday çalışanlar', 'Özgeçmiş, telefon, mülakat notu', 'Bölge yönetimine personel alımı', 'Adayın rızası', '1 yıl', 'İnsan kaynakları', 'gerekli'],
    ['Platform kullanıcıları ve denetim izi', 'Platform kullanıcıları', 'Ad soyad, rol, giriş zamanı, işlem kaydı', 'Hesap güvenliği ve denetim', 'Kullanım koşulları', '3 yıl', 'Bilgi teknolojileri', 'kayitli']]
    .map((r, i) => ({ id: 'VK-' + (i + 1), name: r[0], who: r[1], fields: r[2], purpose: r[3], basis: r[4], keep: r[5], access: r[6], reg: r[7], place: 'Özbekistan (bölge sunucusu)', review: addDays(-40 - i * 25) }));
  D.req = [{ no: 'KB-' + TODAY.getFullYear() + '/1', date: addDays(-12), person: 'Nodir Rahimov', type: 'Verilerimi görmek istiyorum', set: 'VK-1', due: addDays(-2), status: 'yanit', ans: 'Son 6 aylık giriş kayıtları e-postayla gönderildi.', ansAt: addDays(-6) },
    { no: 'KB-' + TODAY.getFullYear() + '/2', date: addDays(-3), person: 'Malika Usmonova', type: 'Silme', set: 'VK-5', due: addDays(7), status: 'yeni', ans: '', ansAt: '' }];
  D.ihl = [{ no: 'VI-' + TODAY.getFullYear() + '/1', date: addDays(-58), what: 'Ziyaretçi listesi yanlış firmaya e-postayla gitti', count: 14, set: 'VK-1', act: 'Alıcıdan silme teyidi alındı; liste gönderimi şifreli dosyaya çevrildi.', told: 'evet', status: 'kapandi' }];
  return D; }); }
PAGES.kvkk = function () {
  const z = Z(), D = kvS(z), w = can('kvkk', 'w'), open = D.req.filter(r => r.status === 'yeni' || r.status === 'islemde');
  const [tab, seg] = v8seg('kvTab', [['inv', 'Veri envanteri', D.inv.filter(x => x.reg === 'gerekli').length], ['req', 'Kişi başvuruları', open.length], ['ihl', 'İhlal kayıtları', D.ihl.filter(x => x.status !== 'kapandi').length]]);
  const setName = id => (D.inv.find(x => x.id === id) || {}).name || '—', setOpts = D.inv.map(x => ({ value: x.id, label: x.name }));
  const addSet = async () => { const v = await formDialog('Veri kümesi', [{ key: 'name', label: 'Veri kümesi', required: true }, { key: 'who', label: 'Kimin verisi', required: true }, { key: 'fields', label: 'Hangi bilgiler', type: 'textarea', required: true },
      { key: 'purpose', label: 'Amaç', required: true }, { key: 'basis', label: 'Dayanak', required: true }, { key: 'keep', label: 'Saklama süresi', required: true, value: '1 yıl' }, { key: 'access', label: 'Erişen birimler' },
      { key: 'reg', label: 'Devlet siciline kayıt', type: 'select', options: [{ value: 'kayitli', label: 'Kayıtlı' }, { value: 'gerekli', label: 'Kayıt gerekli' }] }], { submit: 'Kaydet' }); if (!v) return;
    const x = Object.assign({ id: 'VK-' + (D.inv.length + 1), place: 'Özbekistan (bölge sunucusu)', review: todayS, reg: 'gerekli', access: '' }, v); D.inv.push(x); audit('create', 'kişisel veri kümesi', x.name, z.code); toast(t('Veri kümesi envantere eklendi'), 'ok'); render(); };
  const reviewed = x => { x.review = todayS; audit('update', 'kişisel veri kümesi', x.name + ' · gözden geçirildi', z.code); render(); };
  const regDone = x => { x.reg = 'kayitli'; audit('update', 'kişisel veri kümesi', x.name + ' · devlet siciline kaydedildi', z.code); render(); };
  const addReq = async () => { const v = await formDialog('Kişi başvurusu', [{ key: 'person', label: 'Başvuran kişi', required: true }, { key: 'type', label: 'Talep', type: 'select', options: v169Sel(KV_REQ_T) }, { key: 'set', label: 'İlgili veri kümesi', type: 'select', options: setOpts }], { submit: 'Kaydet' }); if (!v) return;
    const r = { no: v169Seq(D, 'KB'), date: todayS, person: v.person, type: v.type || KV_REQ_T[0], set: v.set || D.inv[0].id, due: addDays(10), status: 'yeni', ans: '', ansAt: '' }; D.req.unshift(r); audit('create', 'kişi başvurusu ' + r.no, r.type, z.code); toast(t('Başvuru kaydedildi; yanıt hedefi 10 gün'), 'ok'); render(); };
  const answer = async r => { const v = await formDialog(t('Yanıtla') + ' · ' + r.no, [{ key: 'res', label: 'Sonuç', type: 'select', options: [{ value: 'yanit', label: 'Yerine getirildi' }, { value: 'red', label: 'Reddedildi (gerekçeli)' }] }, { key: 'ans', label: 'Kişiye verilen yanıt', type: 'textarea', required: true }], { submit: 'Kaydet' }); if (!v) return;
    r.status = v.res || 'yanit'; r.ans = v.ans; r.ansAt = todayS; audit('update', 'kişi başvurusu ' + r.no, KV_REQ_ST[r.status][0], z.code); toast(t('Yanıt kaydedildi'), 'ok'); render(); };
  const addIhl = async () => { const v = await formDialog('İhlal kaydı', [{ key: 'what', label: 'Ne oldu', type: 'textarea', required: true }, { key: 'set', label: 'Etkilenen veri kümesi', type: 'select', options: setOpts }, { key: 'count', label: 'Etkilenen kişi sayısı', type: 'number', min: 0, required: true }, { key: 'act', label: 'Alınan önlem', type: 'textarea', required: true }], { submit: 'Kaydet' }); if (!v) return;
    const x = { no: v169Seq(D, 'VI'), date: todayS, what: v.what, count: v.count || 0, set: v.set || D.inv[0].id, act: v.act, told: 'hayir', status: 'acik' }; D.ihl.unshift(x); audit('create', 'veri ihlali ' + x.no, x.what.slice(0, 80), z.code); toast(t('İhlal kaydedildi; etkilenen kişilere bildirim yapın'), 'warn'); render(); };
  let body;
  if (tab === 'inv') body = h('div', null, h('p', { class: 'muted small' }, 'Bölge yönetiminin işlediği kişisel veriler: hangi veri, ne için, hangi dayanakla, ne kadar süre tutulur, kim erişir. Dayanak: Kişisel veriler hakkında Kanun (OʻRQ-547, 2019). Özbekistan vatandaşlarının verileri Özbekistan\'daki sunucularda tutulur.'),
    w ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: addSet }, '+ Veri kümesi')) : null,
    table([{ label: 'Veri kümesi', render: x => h('div', { style: 'max-width:20rem;white-space:normal' }, h('b', null, x.name), h('div', { class: 'small muted' }, x.who), h('div', { class: 'small' }, x.fields)) },
      { label: 'Amaç ve dayanak', render: x => h('div', { style: 'max-width:16rem;white-space:normal' }, x.purpose, h('div', { class: 'small muted' }, x.basis)) },
      { label: 'Saklama', render: x => x.keep }, { label: 'Erişen', render: x => h('span', { class: 'small' }, x.access || '—') }, { label: 'Yer', render: x => h('span', { class: 'small' }, x.place) },
      { label: 'Sicil', render: x => x.reg === 'kayitli' ? badge('Kayıtlı', 'is-paid') : badge('Kayıt gerekli', 'ps-talep') },
      { label: 'Gözden geçirme', render: x => h('span', { class: daysBetween(x.review, todayS) > 180 ? 'bad' : '' }, x.review) },
      { label: '', render: x => w ? h('span', { class: 'toolbar nomargin' }, x.reg !== 'kayitli' ? h('button', { class: 'small-btn primary', onclick: () => regDone(x) }, 'Siciline kaydedildi') : null, h('button', { class: 'small-btn', onclick: () => reviewed(x) }, 'Gözden geçirildi')) : null }], D.inv, 'Veri kümesi yok'));
  else if (tab === 'req') body = h('div', null, h('p', { class: 'muted small' }, 'Kişilerin kendi verileri için başvuruları: görme, düzeltme, silme, rızayı geri alma. Her başvuru numaralanır; bölgenin iç yanıt hedefi 10 gündür.'),
    w ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: addReq }, '+ Başvuru')) : null,
    table([{ label: 'No', render: r => h('div', null, h('span', { class: 'mono notr' }, r.no), h('div', { class: 'small muted' }, r.date)) }, { label: 'Kişi', render: r => h('b', { class: 'notr' }, r.person) }, { label: 'Talep', render: r => t(r.type) }, { label: 'Veri kümesi', render: r => h('span', { class: 'small' }, setName(r.set)) },
      { label: 'Son tarih', render: r => h('span', { class: (r.status === 'yeni' || r.status === 'islemde') && v169Late(r.due) ? 'bad' : '' }, r.due) }, { label: 'Durum', render: r => h('div', null, badge(t(KV_REQ_ST[r.status][0]), KV_REQ_ST[r.status][1]), r.ans ? h('div', { class: 'small muted', style: 'max-width:18rem;white-space:normal' }, r.ans + ' (' + r.ansAt + ')') : null) },
      { label: '', render: r => w && (r.status === 'yeni' || r.status === 'islemde') ? h('button', { class: 'small-btn primary', onclick: () => answer(r) }, 'Yanıtla') : null }], D.req, 'Başvuru yok'));
  else body = h('div', null, h('p', { class: 'muted small' }, 'Kişisel verinin yetkisiz kişiye gitmesi, kaybolması ya da değiştirilmesi. Ne olduğu, kaç kişiyi etkilediği, alınan önlem ve kişilere bildirim yapılıp yapılmadığı yazılır.'),
    w ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: addIhl }, '+ İhlal kaydı')) : null,
    table([{ label: 'No', render: x => h('div', null, h('span', { class: 'mono notr' }, x.no), h('div', { class: 'small muted' }, x.date)) }, { label: 'Ne oldu', render: x => h('div', { style: 'max-width:22rem;white-space:normal' }, h('b', null, x.what), h('div', { class: 'small muted' }, t('Önlem') + ': ' + x.act)) },
      { label: 'Veri kümesi', render: x => h('span', { class: 'small' }, setName(x.set)) }, { label: 'Kişi', num: true, render: x => String(x.count) }, { label: 'Kişilere bildirim', render: x => x.told === 'evet' ? badge('Yapıldı', 'is-paid') : badge('Yapılmadı', 'ps-talep') },
      { label: 'Durum', render: x => x.status === 'kapandi' ? badge('Kapandı', 'is-paid') : badge('Açık', 'ps-devam') },
      { label: '', render: x => w && x.status !== 'kapandi' ? h('span', { class: 'toolbar nomargin' }, x.told !== 'evet' ? h('button', { class: 'small-btn', onclick: () => { x.told = 'evet'; audit('update', 'veri ihlali ' + x.no, 'kişilere bildirildi', z.code); render(); } }, 'Bildirildi') : null,
        h('button', { class: 'small-btn primary', onclick: () => { x.status = 'kapandi'; audit('update', 'veri ihlali ' + x.no, 'kapatıldı', z.code); render(); } }, 'Kapat')) : null }], D.ihl, 'İhlal kaydı yok'));
  return h('div', null, opHead('Kişisel veriler', z.name + ' · ' + t('veri envanteri, kişi başvuruları ve ihlal kayıtları')), seg, body);
};

// ----------------------------------------------------------------- Depo ve stok
const DP_GRP = ['Elektrik', 'Su ve kanalizasyon', 'Yol ve altyapı', 'İdari', 'İş güvenliği'];
const DP_T1CAT = { 'Elektrik': 'Enerji', 'Su ve kanalizasyon': 'Altyapı', 'Yol ve altyapı': 'Altyapı', 'İdari': 'İdari', 'İş güvenliği': 'İdari' };
function dpS(z) { return v169Ops(z, 'dp169', () => {
  const D = { v: 1, seq: 20, wh: ['Ana depo', 'Saha deposu'], items: [], mov: [], zim: [], say: [] };
  D.items = [['LED armatür 150 W', 'Elektrik', 'adet', 'Ana depo', 'A-01', 14, 20, 118], ['Kablo NYY 4x16', 'Elektrik', 'm', 'Ana depo', 'A-02', 80, 150, 6.4], ['Sigorta 63 A', 'Elektrik', 'adet', 'Ana depo', 'A-03', 40, 20, 9.5],
    ['Vana DN100', 'Su ve kanalizasyon', 'adet', 'Saha deposu', 'B-01', 6, 4, 145], ['PE boru 110 mm', 'Su ve kanalizasyon', 'm', 'Saha deposu', 'B-02', 240, 100, 7.8], ['Rögar kapağı', 'Su ve kanalizasyon', 'adet', 'Saha deposu', 'B-03', 3, 2, 96],
    ['Yol tuzu', 'Yol ve altyapı', 'ton', 'Saha deposu', 'C-01', 12, 10, 62], ['A4 kâğıt', 'İdari', 'paket', 'Ana depo', 'D-01', 22, 30, 4.2], ['Yazıcı tonu', 'İdari', 'adet', 'Ana depo', 'D-02', 4, 3, 38],
    ['İş eldiveni', 'İş güvenliği', 'çift', 'Ana depo', 'E-01', 60, 50, 2.1], ['Baret', 'İş güvenliği', 'adet', 'Ana depo', 'E-02', 14, 10, 7.5], ['Yangın söndürücü 6 kg', 'İş güvenliği', 'adet', 'Ana depo', 'E-03', 9, 6, 31]]
    .map((r, i) => ({ id: 'MZ-' + (i + 1), name: r[0], grp: r[1], unit: r[2], wh: r[3], shelf: r[4], qty: r[5], min: r[6], cost: r[7], req: null }));
  const wo = (z.orders || []).find(o => o.kind === 'electric') || (z.orders || [])[0];
  D.mov = [{ no: 'GF-' + TODAY.getFullYear() + '/1', date: addDays(-21), type: 'giris', itemId: 'MZ-7', qty: 15, price: 62, basis: 'Sipariş SP-3 (kış tuzu ve kum)', by: 'Akmal Yoqubov' },
    { no: 'CF-' + TODAY.getFullYear() + '/2', date: addDays(-9), type: 'cikis', itemId: 'MZ-1', qty: 6, price: 118, basis: wo ? t('İş emri') + ' ' + wo.id : 'İş emri', to: 'Ekip-3', by: 'Akmal Yoqubov' },
    { no: 'CF-' + TODAY.getFullYear() + '/3', date: addDays(-4), type: 'cikis', itemId: 'MZ-7', qty: 3, price: 62, basis: 'Kış yol tuzlama planı (müdürlük kararı)', to: 'Ekip-2', by: 'Akmal Yoqubov' }];
  D.zim = [{ id: 'ZM-1', item: 'Dizüstü bilgisayar', tag: 'DM-0012', kind: 'Demirbaş', person: 'Timur Khasanov', date: addDays(-210), status: 'zimmetli' },
    { id: 'ZM-2', item: 'Saha aracı (pikap)', tag: '01 A 123 BC', kind: 'Taşıt', person: 'Anvar Tojiev', date: addDays(-120), status: 'zimmetli' },
    { id: 'ZM-3', item: 'El telsizi', tag: 'DM-0047', kind: 'Demirbaş', person: 'Kamola Ismoilova', date: addDays(-60), status: 'zimmetli' },
    { id: 'ZM-4', item: 'Gaz dedektörü', tag: 'DM-0031', kind: 'Demirbaş', person: 'Rustam Haydarov', date: addDays(-300), status: 'iade', back: addDays(-30) }];
  D.say = [{ no: 'SY-' + TODAY.getFullYear() + '/1', date: addDays(-33), wh: 'Ana depo', by: 'Akmal Yoqubov', diffs: [{ itemId: 'MZ-8', sys: 24, real: 22 }], note: 'Fark düzeltme fişiyle kayda alındı.' }];
  return D; }); }
const dpVal = D => D.items.reduce((a, x) => a + x.qty * x.cost, 0);
const dpCrit = D => D.items.filter(x => x.qty < x.min);
PAGES.depo = function () {
  const z = Z(), D = dpS(z), w = can('depo', 'w'), crit = dpCrit(D), item = id => D.items.find(x => x.id === id) || { name: '—', unit: '' };
  const [tab, seg] = v8seg('dpTab', [['stok', 'Stok', crit.length], ['har', 'Hareketler'], ['zim', 'Zimmet', D.zim.filter(x => x.status === 'zimmetli').length], ['say', 'Sayım']]);
  const itOpts = D.items.map(x => ({ value: x.id, label: x.name + ' · ' + x.qty + ' ' + t(x.unit) }));
  const giris = async x => { const T = (() => { try { return t1S(z); } catch (e) { return null; } })(), pos = T ? T.pos.filter(p => p.status !== 'kapandi') : [];
    const v = await formDialog(t('Giriş fişi') + (x ? ' · ' + x.name : ''), [x ? null : { key: 'itemId', label: 'Malzeme', type: 'select', options: itOpts }, { key: 'qty', label: 'Miktar', type: 'number', min: 0.01, required: true }, { key: 'price', label: 'Birim fiyat (USD)', type: 'number', min: 0, value: x ? x.cost : '' },
      { key: 'basis', label: 'Dayanak', type: 'select', options: pos.map(p => ({ value: t('Sipariş') + ' ' + p.id + ' (' + p.title + ')', label: p.id + ' · ' + p.title })).concat([{ value: 'İade (sahadan geri dönen)', label: 'İade (sahadan geri dönen)' }]) }].filter(Boolean), { submit: 'Depoya al' }); if (!v) return;
    const it = x || item(v.itemId); if (!it.id) return; const p = v.price == null ? it.cost : v.price;
    it.cost = Math.round(((it.qty * it.cost + v.qty * p) / (it.qty + v.qty)) * 100) / 100; it.qty = Math.round((it.qty + v.qty) * 100) / 100; if (it.qty >= it.min) it.req = null;
    const m = { no: v169Seq(D, 'GF'), date: todayS, type: 'giris', itemId: it.id, qty: v.qty, price: p, basis: v.basis || 'İade (sahadan geri dönen)', by: S.person }; D.mov.unshift(m); audit('create', 'stok giriş fişi ' + m.no, it.name + ' × ' + v.qty, z.code); toast(t('Depoya alındı') + ': ' + it.name, 'ok'); render(); };
  const cikis = async x => { const wos = (z.orders || []).filter(o => o.status !== 'tamam');
    const v = await formDialog(t('Çıkış fişi') + ' · ' + x.name, [{ key: 'qty', label: t('Miktar') + ' (' + t(x.unit) + ')', type: 'number', min: 0.01, max: x.qty, required: true },
      { key: 'basis', label: 'Dayanak', type: 'select', options: wos.map(o => ({ value: t('İş emri') + ' ' + o.id, label: o.id + ' · ' + o.title })).concat([{ value: 'İdari kullanım', label: 'İdari kullanım' }]) }, { key: 'to', label: 'Teslim alan', required: true }], { submit: 'Çıkış yap' }); if (!v) return;
    if (v.qty > x.qty) { toast(t('Stokta bu kadar yok'), 'warn'); return; }
    x.qty = Math.round((x.qty - v.qty) * 100) / 100; const m = { no: v169Seq(D, 'CF'), date: todayS, type: 'cikis', itemId: x.id, qty: v.qty, price: x.cost, basis: v.basis || 'İdari kullanım', to: v.to, by: S.person }; D.mov.unshift(m);
    audit('create', 'stok çıkış fişi ' + m.no, x.name + ' × ' + v.qty + ' · ' + m.basis, z.code); toast(x.qty < x.min ? t('Çıkış yapıldı; malzeme kritik seviyenin altına düştü') : t('Çıkış yapıldı'), x.qty < x.min ? 'warn' : 'ok'); render(); };
  const talep = x => { let T; try { T = t1S(z); } catch (e) { T = null; } if (!T) { toast(t('Satınalma modülü açık değil'), 'warn'); return; }
    const need = Math.max(x.min * 2 - x.qty, x.min), r = { id: 'ST-' + (T.seq++), unit: S.role, by: S.person, title: x.name, qty: need + ' ' + t(x.unit), cat: DP_T1CAT[x.grp] || 'İdari', est: Math.round(need * x.cost), acc: '9110', need: addDays(14), why: t('Kritik stok') + ': ' + x.qty + ' / ' + x.min + ' ' + t(x.unit) + ' (' + x.id + ')', status: 'onay', at: todayS };
    T.reqs.unshift(r); x.req = r.id; audit('create', 'satınalma talebi ' + r.id, x.name + ' · kritik stok', z.code); toast(r.id + ' ' + t('satınalma talebi müdür onayına gitti'), 'ok'); render(); };
  const addItem = async () => { const v = await formDialog('Yeni malzeme', [{ key: 'name', label: 'Malzeme', required: true }, { key: 'grp', label: 'Grup', type: 'select', options: v169Sel(DP_GRP) }, { key: 'unit', label: 'Birim', required: true, value: 'adet' },
      { key: 'wh', label: 'Depo', type: 'select', options: v169Sel(D.wh) }, { key: 'shelf', label: 'Raf' }, { key: 'min', label: 'Kritik seviye', type: 'number', min: 0, required: true }], { submit: 'Kaydet' }); if (!v) return;
    const x = { id: 'MZ-' + (D.items.length + 1), name: v.name, grp: v.grp || DP_GRP[0], unit: v.unit, wh: v.wh || D.wh[0], shelf: v.shelf || '', qty: 0, min: v.min || 0, cost: 0, req: null }; D.items.push(x); audit('create', 'malzeme kartı', x.name, z.code); render(); };
  const addZim = async () => { const st = v169Staff(z); const v = await formDialog('Zimmet', [{ key: 'item', label: 'Eşya', required: true }, { key: 'tag', label: 'Demirbaş no ya da plaka', required: true }, { key: 'kind', label: 'Tür', type: 'select', options: v169Sel(['Demirbaş', 'Taşıt']) },
      { key: 'person', label: 'Teslim alan', type: 'select', options: st.map(s => ({ value: s.name, label: s.name + ' · ' + roleLabel(s.role, z) })) }], { submit: 'Zimmetle' }); if (!v) return;
    const x = { id: 'ZM-' + (D.zim.length + 1), item: v.item, tag: v.tag, kind: v.kind || 'Demirbaş', person: v.person || (st[0] || {}).name || '—', date: todayS, status: 'zimmetli' }; D.zim.unshift(x); audit('create', 'zimmet', x.item + ' · ' + x.person, z.code); toast(t('Zimmet kaydedildi'), 'ok'); render(); };
  const count = async () => { const v = await formDialog('Sayım sonucu', [{ key: 'itemId', label: 'Malzeme', type: 'select', options: itOpts }, { key: 'real', label: 'Sayılan miktar', type: 'number', min: 0, required: true }], { submit: 'Kaydet' }); if (!v) return;
    const it = item(v.itemId); if (!it.id) return; const sys = it.qty, diff = Math.round((v.real - sys) * 100) / 100;
    const s = { no: v169Seq(D, 'SY'), date: todayS, wh: it.wh, by: S.person, diffs: [{ itemId: it.id, sys, real: v.real }], note: diff ? t('Fark düzeltme fişiyle kayda alındı.') : t('Fark yok.') }; D.say.unshift(s);
    if (diff) { it.qty = v.real; D.mov.unshift({ no: v169Seq(D, 'DF'), date: todayS, type: 'sayim', itemId: it.id, qty: diff, price: it.cost, basis: t('Sayım') + ' ' + s.no, by: S.person }); }
    audit('create', 'stok sayımı ' + s.no, it.name + ' · ' + t('kayıt') + ' ' + sys + ' / ' + t('sayılan') + ' ' + v.real, z.code); toast(diff ? t('Sayım farkı kayda alındı') : t('Sayım kaydedildi, fark yok'), diff ? 'warn' : 'ok'); render(); };
  let body;
  if (tab === 'stok') body = h('div', null, h('p', { class: 'muted small' }, 'Bakım ve işletmede kullanılan malzemeler. Giriş siparişe, çıkış iş emrine bağlanır; maliyet ağırlıklı ortalamayla hesaplanır. Kritik seviyenin altına düşen malzeme için tek tuşla satınalma talebi açılır.'),
    h('div', { class: 'cards' }, opCard(D.items.length, 'Malzeme'), opCard(money(dpVal(D)), 'Stok değeri'), opCard(crit.length, 'Kritik seviyede', crit.length ? 'warn' : 'ok'), opCard(D.mov.filter(m => m.date.slice(0, 7) === todayS.slice(0, 7)).length, 'Bu ay hareket')),
    w ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: () => giris(null) }, '+ Giriş fişi'), h('button', { onclick: addItem }, '+ Malzeme')) : null,
    table([{ label: 'Malzeme', render: x => h('div', null, h('b', null, x.name), h('div', { class: 'small muted' }, h('span', { class: 'mono notr' }, x.id), ' · ' + t(x.grp))) }, { label: 'Depo ve raf', render: x => h('span', { class: 'small' }, t(x.wh) + ' · ' + (x.shelf || '—')) },
      { label: 'Miktar', num: true, render: x => h('b', { class: x.qty < x.min ? 'bad' : '' }, fmt(x.qty) + ' ' + t(x.unit)) }, { label: 'Kritik seviye', num: true, render: x => fmt(x.min) }, { label: 'Ort. maliyet', num: true, render: x => money2(x.cost) }, { label: 'Değer', num: true, render: x => money(x.qty * x.cost) },
      { label: '', render: x => w ? h('span', { class: 'toolbar nomargin' }, x.qty < x.min ? (x.req ? badge(t('Talep') + ' ' + x.req, 'ps-devam') : h('button', { class: 'small-btn primary', onclick: () => talep(x) }, 'Satınalma talebi')) : null,
        h('button', { class: 'small-btn', onclick: () => giris(x) }, 'Giriş'), h('button', { class: 'small-btn', disabled: x.qty > 0 ? null : '', onclick: () => cikis(x) }, 'Çıkış')) : null }],
      D.items.slice().sort((a, b) => (a.qty < a.min ? 0 : 1) - (b.qty < b.min ? 0 : 1) || a.id.localeCompare(b.id, undefined, { numeric: true })), 'Malzeme yok'));
  else if (tab === 'har') body = h('div', null, h('p', { class: 'muted small' }, 'Giriş, çıkış ve sayım düzeltme fişleri. Her fişin dayanağı yazılıdır.'),
    table([{ label: 'Fiş', render: m => h('div', null, h('span', { class: 'mono notr' }, m.no), h('div', { class: 'small muted' }, m.date)) }, { label: 'Tür', render: m => m.type === 'giris' ? badge('Giriş', 'is-paid') : m.type === 'cikis' ? badge('Çıkış', 'ps-talep') : badge('Sayım farkı', 'ps-devam') },
      { label: 'Malzeme', render: m => item(m.itemId).name }, { label: 'Miktar', num: true, render: m => fmt(m.qty) + ' ' + t(item(m.itemId).unit) }, { label: 'Tutar', num: true, render: m => money2(Math.abs(m.qty) * m.price) },
      { label: 'Dayanak', render: m => h('span', { class: 'small' }, t(m.basis) + (m.to ? ' · ' + t('teslim') + ': ' + m.to : '')) }, { label: 'Kaydeden', render: m => h('span', { class: 'small notr' }, m.by) }], D.mov, 'Hareket yok'));
  else if (tab === 'zim') body = h('div', null, h('p', { class: 'muted small' }, 'Personele teslim edilen demirbaş ve taşıtlar. İade alınınca zimmet kapanır.'),
    w ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: addZim }, '+ Zimmet')) : null,
    table([{ label: 'Eşya', render: x => h('div', null, h('b', null, x.item), h('div', { class: 'small muted notr' }, x.tag)) }, { label: 'Tür', render: x => t(x.kind) }, { label: 'Kişi', render: x => h('span', { class: 'notr' }, x.person) }, { label: 'Teslim', render: x => x.date },
      { label: 'Durum', render: x => x.status === 'zimmetli' ? badge('Zimmetli', 'ps-devam') : h('div', null, badge('İade alındı', 'is-paid'), h('div', { class: 'small muted' }, x.back)) },
      { label: '', render: x => w && x.status === 'zimmetli' ? h('button', { class: 'small-btn', onclick: () => { x.status = 'iade'; x.back = todayS; audit('update', 'zimmet', x.item + ' · iade alındı', z.code); render(); } }, 'İade alındı') : null }], D.zim, 'Zimmet yok'));
  else body = h('div', null, h('p', { class: 'muted small' }, 'Sayılan miktar kayıttakinden farklıysa fark düzeltme fişiyle kayda alınır.'),
    w ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: count }, '+ Sayım sonucu')) : null,
    table([{ label: 'No', render: s => h('div', null, h('span', { class: 'mono notr' }, s.no), h('div', { class: 'small muted' }, s.date)) }, { label: 'Depo', render: s => t(s.wh) }, { label: 'Malzeme', render: s => s.diffs.map(d => item(d.itemId).name).join(', ') },
      { label: 'Kayıt / sayılan', render: s => s.diffs.map(d => d.sys + ' / ' + d.real).join(', ') }, { label: 'Sonuç', render: s => h('span', { class: 'small' }, s.note) }, { label: 'Sayan', render: s => h('span', { class: 'small notr' }, s.by) }], D.say, 'Sayım yok'));
  return h('div', null, opHead('Depo ve stok', z.name + ' · ' + t('malzeme, giriş-çıkış fişleri, zimmet ve sayım')), seg, body);
};
{ const _nc169 = navCount; navCount = function (z, pg) { try { if (pg === 'depo') return dpCrit(dpS(z || Z())).length; if (pg === 'kvkk') { const D = kvS(z || Z()); return D.req.filter(r => r.status === 'yeni').length; }
  if (pg === 'guvenlik') return gvS(z || Z()).olay.filter(o => o.status === 'acik').length; if (pg === 'lab') return lbS(z || Z()).req.filter(r => r.status !== 'sonuc').length; } catch (e) { return 0; } return _nc169.apply(this, arguments); }; }

// ----------------------------------------------------------------- İdari işler
function idS(z) { return v169Ops(z, 'id169', () => {
  const st = v169Staff(z), nm = i => (st[i % Math.max(1, st.length)] || {}).name || 'Görevli';
  const D = { v: 1, seq: 4, nob: [], krg: [], pol: [], reh: [] };
  for (let d = -2; d <= 6; d++) D.nob.push({ id: 'NB-' + (d + 3), date: addDays(d), place: d % 2 ? 'Operasyon merkezi' : 'Kuzey kapı', person: nm(d + 3), shift: 'Gece (20:00 – 08:00)' });
  D.krg = [{ no: 'KR-1', date: addDays(-1), dir: 'gelen', from: 'UzPost', to: 'Bölge müdürlüğü', what: 'Bakanlık yazısı (taahhütlü)', track: 'RR123456789UZ', status: 'teslim', got: 'Kamola Ismoilova' },
    { no: 'KR-2', date: addDays(0), dir: 'gelen', from: 'Kargo firması', to: 'Ipak Yo\'li Gıda LLC', what: 'Koli (2 parça)', track: 'FX-55120', status: 'bekliyor', got: '' },
    { no: 'KR-3', date: addDays(-3), dir: 'giden', from: 'Bölge müdürlüğü', to: 'Vergi idaresi', what: 'Aylık beyan ekleri', track: 'RR987654321UZ', status: 'teslim', got: 'Vergi idaresi' }];
  D.pol = [['Bina ve tesis sigortası', 'Yönetim binası ve ortak tesisler', 'Sigorta şirketi A (örnek)', -320, 45, 4200], ['Araç kasko', 'Saha araçları (4 araç)', 'Sigorta şirketi B (örnek)', -340, 25, 1900],
    ['Üçüncü şahıs mali sorumluluk', 'Bölge yönetimi faaliyetleri', 'Sigorta şirketi A (örnek)', -100, 265, 2600], ['Zorunlu trafik sigortası', 'Saha araçları (4 araç)', 'Sigorta şirketi B (örnek)', -200, 165, 480]]
    .map((r, i) => ({ no: 'PL-' + (i + 1), kind: r[0], asset: r[1], ins: r[2], start: addDays(r[3]), end: addDays(r[4]), prem: r[5] }));
  D.reh = st.slice(0, 14).map((s, i) => ({ name: s.name, role: s.role, ext: String(101 + i), radio: i < 6 ? 'Kanal ' + (1 + (i % 3)) : '' }));
  return D; }); }
PAGES.idari = function () {
  const z = Z(), D = idS(z), w = can('idari', 'w'), soon = D.pol.filter(p => daysBetween(todayS, p.end) <= 30);
  const [tab, seg] = v8seg('idTab', [['nob', 'Nöbet çizelgesi'], ['krg', 'Kargo ve posta', D.krg.filter(k => k.status === 'bekliyor').length], ['pol', 'Sigorta poliçeleri', soon.length], ['reh', 'Telefon rehberi']]);
  const st = v169Staff(z), stOpts = st.map(s => ({ value: s.name, label: s.name + ' · ' + roleLabel(s.role, z) }));
  const addNob = async () => { const v = await formDialog('Nöbet', [{ key: 'date', label: 'Tarih', type: 'date', value: addDays(1), required: true }, { key: 'place', label: 'Görev yeri', type: 'select', options: v169Sel(['Operasyon merkezi', 'Kuzey kapı', 'Güney kapı', 'Arıtma tesisi']) },
      { key: 'person', label: 'Nöbetçi', type: 'select', options: stOpts }, { key: 'shift', label: 'Vardiya', type: 'select', options: v169Sel(['Gece (20:00 – 08:00)', 'Hafta sonu gündüz (08:00 – 20:00)']) }], { submit: 'Kaydet' }); if (!v) return;
    D.nob.push({ id: 'NB-' + (D.seq++), date: v.date, place: v.place || 'Operasyon merkezi', person: v.person || (st[0] || {}).name, shift: v.shift || 'Gece (20:00 – 08:00)' }); audit('create', 'nöbet', v.date + ' · ' + (v.person || ''), z.code); toast(t('Nöbet çizelgeye eklendi'), 'ok'); render(); };
  const addKrg = async () => { const v = await formDialog('Kargo ve posta', [{ key: 'dir', label: 'Yön', type: 'select', options: [{ value: 'gelen', label: 'Gelen' }, { value: 'giden', label: 'Giden' }] }, { key: 'from', label: 'Gönderen', required: true }, { key: 'to', label: 'Alıcı', required: true },
      { key: 'what', label: 'İçerik', required: true }, { key: 'track', label: 'Takip no' }], { submit: 'Kaydet' }); if (!v) return;
    const k = { no: 'KR-' + (D.seq++), date: todayS, dir: v.dir || 'gelen', from: v.from, to: v.to, what: v.what, track: v.track || '', status: 'bekliyor', got: '' }; D.krg.unshift(k); audit('create', 'kargo ' + k.no, k.what, z.code); toast(t('Kargo kaydedildi'), 'ok'); render(); };
  const deliver = async k => { const v = await formDialog(t('Teslim') + ' · ' + k.no, [{ key: 'got', label: 'Teslim alan', required: true }], { submit: 'Teslim edildi' }); if (!v) return; k.status = 'teslim'; k.got = v.got; audit('update', 'kargo ' + k.no, 'teslim: ' + v.got, z.code); render(); };
  const renew = async p => { const v = await formDialog(t('Poliçe yenileme') + ' · ' + t(p.kind), [{ key: 'end', label: 'Yeni bitiş tarihi', type: 'date', value: addDays(365, p.end), required: true }, { key: 'prem', label: 'Prim (USD)', type: 'number', min: 0, value: p.prem }], { submit: 'Yenilendi' }); if (!v) return;
    p.start = p.end; p.end = v.end; if (v.prem != null) p.prem = v.prem; audit('update', 'sigorta poliçesi ' + p.no, t(p.kind) + ' · ' + p.end, z.code); toast(t('Poliçe yenilendi'), 'ok'); render(); };
  let body;
  if (tab === 'nob') { const L = D.nob.filter(n => n.date >= addDays(-2)).sort((a, b) => a.date.localeCompare(b.date));
    body = h('div', null, h('p', { class: 'muted small' }, 'Mesai dışı nöbetler: tarih, görev yeri ve nöbetçi. Bugünkü nöbetçi Operasyon merkezinde görünür.'),
      w ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: addNob }, '+ Nöbet')) : null,
      table([{ label: 'Tarih', render: n => h('b', { class: n.date === todayS ? 'ok' : '' }, n.date + (n.date === todayS ? ' · ' + t('bugün') : '')) }, { label: 'Görev yeri', render: n => t(n.place) }, { label: 'Nöbetçi', render: n => h('span', { class: 'notr' }, n.person) }, { label: 'Vardiya', render: n => t(n.shift) }], L, 'Nöbet yok')); }
  else if (tab === 'krg') body = h('div', null, h('p', { class: 'muted small' }, 'Bölgeye gelen ve bölgeden giden kargo ve posta. Firmalara gelen kargo kapıda kayda alınır, firmaya teslimde kapanır. Resmî yazışmalar Evraklar ekranındadır.'),
    w ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: addKrg }, '+ Kargo')) : null,
    table([{ label: 'No', render: k => h('div', null, h('span', { class: 'mono notr' }, k.no), h('div', { class: 'small muted' }, k.date)) }, { label: 'Yön', render: k => k.dir === 'gelen' ? badge('Gelen', 'ps-devam') : badge('Giden', '') }, { label: 'Gönderen → alıcı', render: k => h('span', { class: 'notr' }, k.from + ' → ' + k.to) },
      { label: 'İçerik', render: k => h('div', null, t(k.what), k.track ? h('div', { class: 'small muted mono notr' }, k.track) : null) }, { label: 'Durum', render: k => k.status === 'teslim' ? h('div', null, badge('Teslim edildi', 'is-paid'), h('div', { class: 'small muted notr' }, k.got)) : badge('Bekliyor', 'ps-talep') },
      { label: '', render: k => w && k.status === 'bekliyor' ? h('button', { class: 'small-btn primary', onclick: () => deliver(k) }, 'Teslim edildi') : null }], D.krg, 'Kayıt yok'));
  else if (tab === 'pol') body = h('div', null, h('p', { class: 'muted small' }, 'Bölge yönetiminin sigorta poliçeleri. Bitişine 30 gün kalan poliçe uyarı verir; yenilenince yeni dönem yazılır.'),
    table([{ label: 'Poliçe', render: p => h('div', null, h('b', null, t(p.kind)), h('div', { class: 'small muted' }, t(p.asset))) }, { label: 'Sigortacı', render: p => h('span', { class: 'small' }, t(p.ins)) }, { label: 'Dönem', render: p => p.start + ' – ' + p.end },
      { label: 'Kalan', render: p => { const d = daysBetween(todayS, p.end); return d < 0 ? badge(t('Süresi geçti'), 'is-overdue') : d <= 30 ? badge(d + ' ' + t('gün'), 'ps-talep') : h('span', null, d + ' ' + t('gün')); } }, { label: 'Prim', num: true, render: p => money(p.prem) },
      { label: '', render: p => w && daysBetween(todayS, p.end) <= 60 ? h('button', { class: 'small-btn primary', onclick: () => renew(p) }, 'Yenilendi') : null }], D.pol.slice().sort((a, b) => a.end.localeCompare(b.end)), 'Poliçe yok'));
  else body = h('div', null, h('p', { class: 'muted small' }, 'Bölge yönetimi personelinin dahili numarası ve telsiz kanalı.'),
    table([{ label: 'Ad soyad', render: r => h('b', { class: 'notr' }, r.name) }, { label: 'Birim', render: r => roleLabel(r.role, z) }, { label: 'Dahili', render: r => h('span', { class: 'mono' }, r.ext) }, { label: 'Telsiz', render: r => r.radio ? t(r.radio) : '—' }], D.reh, 'Kayıt yok'));
  return h('div', null, opHead('İdari işler', z.name + ' · ' + t('nöbet, kargo ve posta, sigorta poliçeleri, telefon rehberi')), seg, body);
};

// ----------------------------------------------------------------- Özel güvenlik
function gvS(z) { return v169Ops(z, 'gv169', () => {
  const D = { v: 1, seq: 5, types: ['Hırsızlık', 'Yetkisiz giriş', 'Şüpheli araç', 'Kavga', 'Kayıp eşya', 'Trafik kazası', 'Diğer'], olay: [], dev: [], ekip: [] };
  D.ekip = [['Sardor Aliev', 'Kuzey kapı', 'Gündüz'], ['Bekzod Nurmatov', 'Kuzey kapı', 'Gece'], ['Javlon Karimov', 'Güney kapı', 'Gündüz'], ['Ulugbek Rasulov', 'Güney kapı', 'Gece'], ['Akmal Tursunov', 'Devriye', 'Gündüz'], ['Shohruh Yusupov', 'Devriye', 'Gece']]
    .map((r, i) => ({ id: 'GP-' + (i + 1), name: r[0], post: r[1], shift: r[2] }));
  D.olay = [{ no: 'GO-' + TODAY.getFullYear() + '/1', at: addDays(-26) + ' 02:15', type: 'Yetkisiz giriş', place: 'Güney kapı', staff: 'Ulugbek Rasulov', desc: 'Kartsız araç girmeye çalıştı, geri çevrildi.', act: 'Plaka kayda alındı, kamera kaydı saklandı.', status: 'kapandi', res: 'Olay tekrarlanmadı.' },
    { no: 'GO-' + TODAY.getFullYear() + '/2', at: addDays(-9) + ' 23:40', type: 'Hırsızlık', place: 'Parsel 2/4 çevresi', staff: 'Shohruh Yusupov', desc: 'Firma çitinin yanında kablo kesilmiş halde bulundu.', act: 'Firma ve polis bilgilendirildi, tutanak tutuldu.', status: 'acik', res: '' },
    { no: 'GO-' + TODAY.getFullYear() + '/3', at: addDays(-2) + ' 14:05', type: 'Kayıp eşya', place: 'Kantin', staff: 'Akmal Tursunov', desc: 'Cüzdan bulundu.', act: 'Sahibine kimlik kontrolüyle teslim edildi.', status: 'kapandi', res: 'Teslim edildi.' }];
  const R = ['Kuzey çevre yolu', 'Güney çevre yolu', 'Arıtma tesisi ve trafo', 'Boş parseller'];
  for (let d = -1; d <= 0; d++) R.forEach((r, i) => D.dev.push({ id: 'DV-' + (d + 2) + '-' + i, date: addDays(d), time: ['08:00', '14:00', '22:00', '03:00'][i], route: r, staff: i % 2 ? 'Shohruh Yusupov' : 'Akmal Tursunov', done: d < 0 ? i !== 3 : i === 0, note: '' }));
  return D; }); }
PAGES.guvenlik = function () {
  const z = Z(), D = gvS(z), w = can('guvenlik', 'w'), a = can('guvenlik', 'a'), open = D.olay.filter(o => o.status === 'acik'), today = D.dev.filter(d => d.date === todayS), miss = D.dev.filter(d => d.date < todayS && !d.done);
  const [tab, seg] = v8seg('gvTab', [['olay', 'Olaylar', open.length], ['dev', 'Devriye', today.filter(d => !d.done).length], ['ekip', 'Ekip ve vardiya'], ['rap', 'Rapor']]);
  const tut = o => v169Doc(t('Olay tutanağı') + ' · ' + o.no, [['Bölge', z.name], ['Tarih ve saat', o.at], ['Olay türü', t(o.type)], ['Yer', o.place], ['Tutanağı tutan', o.staff], ['Ne oldu', o.desc], ['Yapılan', o.act], o.res ? ['Sonuç', o.res] : null], t('Özel güvenlik birimi') + ' · ' + t('İmza') + ': ____________');
  const addOlay = async () => { const v = await formDialog('Olay kaydı', [{ key: 'type', label: 'Olay türü', type: 'select', options: v169Sel(D.types) }, { key: 'place', label: 'Yer', required: true }, { key: 'staff', label: 'Görevli', type: 'select', options: D.ekip.map(e => ({ value: e.name, label: e.name + ' · ' + t(e.post) })) },
      { key: 'desc', label: 'Ne oldu', type: 'textarea', required: true }, { key: 'act', label: 'Yapılan', type: 'textarea', required: true }], { submit: 'Kaydet ve tutanak' }); if (!v) return;
    const o = { no: v169Seq(D, 'GO'), at: nowStr(), type: v.type || D.types[0], place: v.place, staff: v.staff || D.ekip[0].name, desc: v.desc, act: v.act, status: 'acik', res: '' }; D.olay.unshift(o); audit('create', 'güvenlik olayı ' + o.no, o.type + ' · ' + o.place, z.code); render(); tut(o); };
  const close = async o => { const v = await formDialog(t('Olayı kapat') + ' · ' + o.no, [{ key: 'res', label: 'Sonuç', type: 'textarea', required: true }], { submit: 'Kapat' }); if (!v) return; o.status = 'kapandi'; o.res = v.res; audit('update', 'güvenlik olayı ' + o.no, 'kapatıldı', z.code); render(); };
  const addType = async () => { const v = await formDialog('Olay türü ekle', [{ key: 'n', label: 'Olay türü', required: true }], { submit: 'Ekle' }); if (!v || D.types.indexOf(v.n) >= 0) return; D.types.splice(D.types.length - 1, 0, v.n); audit('update', 'güvenlik olay türleri', v.n, z.code); render(); };
  let body;
  if (tab === 'olay') body = h('div', null, h('p', { class: 'muted small' }, 'Güvenlik ekibinin kaydettiği olaylar. Her olayın tutanağı yazdırılır; olay sonucu yazılınca kapanır. Yangın ve acil durumlar Acil durum ekranındadır.'),
    w ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: addOlay }, '+ Olay kaydı'), a ? h('button', { onclick: addType }, '+ Olay türü') : null) : null,
    table([{ label: 'No', render: o => h('div', null, h('span', { class: 'mono notr' }, o.no), h('div', { class: 'small muted' }, o.at)) }, { label: 'Tür', render: o => h('b', null, t(o.type)) }, { label: 'Yer', render: o => o.place },
      { label: 'Ne oldu', render: o => h('div', { style: 'max-width:22rem;white-space:normal' }, o.desc, h('div', { class: 'small muted' }, t('Yapılan') + ': ' + o.act), o.res ? h('div', { class: 'small' }, t('Sonuç') + ': ' + o.res) : null) }, { label: 'Görevli', render: o => h('span', { class: 'small notr' }, o.staff) },
      { label: 'Durum', render: o => o.status === 'acik' ? badge('Açık', 'ps-talep') : badge('Kapandı', 'is-paid') },
      { label: '', render: o => h('span', { class: 'toolbar nomargin' }, h('button', { class: 'small-btn', onclick: () => tut(o) }, 'Tutanak'), w && o.status === 'acik' ? h('button', { class: 'small-btn primary', onclick: () => close(o) }, 'Kapat') : null) }], D.olay, 'Olay yok'));
  else if (tab === 'dev') body = h('div', null, h('p', { class: 'muted small' }, 'Günlük devriye turları. Görevli turu bitirince işaretler; yapılmayan tur ertesi gün kırmızı görünür.'),
    miss.length ? h('div', { class: 'msg warn' }, miss.length + ' ' + t('tur dün yapılmadı') + ': ' + miss.map(d => t(d.route) + ' ' + d.time).join(', ')) : null,
    table([{ label: 'Saat', render: d => h('span', { class: 'mono' }, d.time) }, { label: 'Güzergâh', render: d => h('b', null, t(d.route)) }, { label: 'Görevli', render: d => h('span', { class: 'notr' }, d.staff) },
      { label: 'Durum', render: d => d.done ? badge('Yapıldı', 'is-paid') : badge('Bekliyor', 'ps-talep') }, { label: '', render: d => w && !d.done ? h('button', { class: 'small-btn primary', onclick: () => { d.done = true; audit('update', 'devriye', t(d.route) + ' ' + d.time + ' · yapıldı', z.code); render(); } }, 'Tur yapıldı') : null }], today, 'Bugün tur yok'));
  else if (tab === 'ekip') body = h('div', null, h('p', { class: 'muted small' }, 'Güvenlik görevlileri, görev yerleri ve vardiyaları.'),
    table([{ label: 'Görevli', render: e => h('b', { class: 'notr' }, e.name) }, { label: 'Görev yeri', render: e => t(e.post) }, { label: 'Vardiya', render: e => t(e.shift) },
      { label: '', render: e => w ? h('button', { class: 'small-btn', onclick: () => { e.shift = e.shift === 'Gündüz' ? 'Gece' : 'Gündüz'; audit('update', 'güvenlik vardiyası', e.name + ' · ' + e.shift, z.code); render(); } }, 'Vardiya değiştir') : null }], D.ekip, 'Görevli yok'));
  else { const ms = [monthKey(-2), monthKey(-1), monthKey(0)], cnt = (ty, m) => D.olay.filter(o => o.type === ty && o.at.slice(0, 7) === m).length;
    body = h('div', null, h('p', { class: 'muted small' }, 'Son üç ayda olay türlerine göre olay sayısı.'),
      table([{ label: 'Olay türü', render: ty => h('b', null, t(ty)) }].concat(ms.map(m => ({ label: monthLabel(m), num: true, render: ty => String(cnt(ty, m)) })), [{ label: 'Toplam', num: true, render: ty => String(ms.reduce((s, m) => s + cnt(ty, m), 0)) }]), D.types, 'Kayıt yok')); }
  return h('div', null, opHead('Özel güvenlik', z.name + ' · ' + t('olay kayıtları ve tutanak, devriye, ekip ve vardiya')), seg, body);
};

// ----------------------------------------------------------------- Hukuk ve davalar
const HK_ST = { devam: ['Devam ediyor', 'ps-devam'], karar: ['Karar verildi', 'ps-talep'], kesin: ['Kesinleşti', 'is-paid'] };
const HK_TYPES = ['Alacak (kira ve aidat)', 'Sözleşme uyuşmazlığı', 'Tahliye', 'İş davası', 'Tazminat', 'İdari dava'];
function hkS(z) { return v169Ops(z, 'hk169', () => {
  const y = TODAY.getFullYear(), co = (z.companies || []).filter(c => c.status === 'active'), cn = i => (co[i] || {}).name || 'Örnek LLC';
  const D = { v: 1, seq: 4, dava: [], icra: [] };
  D.dava = [{ no: 'D-' + y + '/1', court: 'Toshkent shahar iqtisodiy sudi', type: 'Alacak (kira ve aidat)', side: 'davaci', party: cn(3), subj: '14 aylık ödenmemiş aidat ve gecikme bedeli', amount: 18400, lawyer: 'Otabek Saidov', opened: addDays(-95), basis: 'Yönetim kurulu kararı (aidat borcu 90 günü geçen firmalar)', status: 'devam',
      hear: [{ date: addDays(-40), note: 'Ön inceleme', res: 'Bilirkişiye gönderildi' }, { date: addDays(12), note: 'Bilirkişi raporu ve sözlü savunma', res: '' }], dec: null },
    { no: 'D-' + y + '/2', court: 'Toshkent viloyati iqtisodiy sudi', type: 'Sözleşme uyuşmazlığı', side: 'davali', party: 'Demo Altyapı A.Ş.', subj: 'Yol yapım işi hakediş farkı', amount: 46000, lawyer: 'Dış avukat: Adolat hukuk bürosu (örnek)', opened: addDays(-160), basis: 'Davalı (karşı taraf açtı)', status: 'karar',
      hear: [{ date: addDays(-120), note: 'Ön inceleme', res: 'Ertelendi' }, { date: addDays(-30), note: 'Karar duruşması', res: 'Dava kısmen kabul' }], dec: { date: addDays(-30), text: '46.000 USD talebin 12.000 USD\'si kabul edildi; itiraz süresi işliyor.' } },
    { no: 'D-' + (y - 1) + '/7', court: 'Toshkent shahar iqtisodiy sudi', type: 'Tahliye', side: 'davaci', party: cn(5), subj: 'Sözleşme feshi sonrası parselin boşaltılması', amount: 0, lawyer: 'Otabek Saidov', opened: addDays(-300), basis: 'Yönetim kurulu kararı', status: 'kesin',
      hear: [{ date: addDays(-210), note: 'Karar duruşması', res: 'Kabul' }], dec: { date: addDays(-210), text: 'Parselin 60 gün içinde boşaltılmasına karar verildi; kesinleşti.' } }];
  D.icra = [{ no: 'IC-' + y + '/1', party: cn(7), amount: 9200, paid: 3500, office: 'Majburiy ijro byurosi (MIB) · ilçe bölümü', opened: addDays(-70), basis: 'D-' + (y - 1) + '/4 ' + 'kesin kararı', status: 'devam' }];
  return D; }); }
PAGES.hukuk = function () {
  const z = Z(), D = hkS(z), w = can('hukuk', 'w'), act = D.dava.filter(d => d.status !== 'kesin');
  const hears = [].concat(...D.dava.map(d => d.hear.map(x => ({ d, x })))).filter(r => r.x.date >= todayS && !r.x.res).sort((a, b) => a.x.date.localeCompare(b.x.date));
  const [tab, seg] = v8seg('hkTab', [['dava', 'Davalar', act.length], ['dur', 'Duruşma takvimi', hears.filter(r => daysBetween(todayS, r.x.date) <= 14).length], ['icra', 'İcra takipleri', D.icra.filter(i => i.status === 'devam').length]]);
  const mud = (() => { try { return (z.ops && z.ops.mud && z.ops.mud.kar) || []; } catch (e) { return []; } })();
  const basisOpts = mud.filter(k => k.status !== 'iptal').map(k => ({ value: t('Müdürlük kararı') + ' ' + k.no, label: k.no + ' · ' + k.text.slice(0, 60) })).concat([{ value: 'Yönetim kurulu kararı', label: 'Yönetim kurulu kararı' }, { value: 'Davalı (karşı taraf açtı)', label: 'Davalı (karşı taraf açtı)' }]);
  const addDava = async () => { const v = await formDialog('Dava', [{ key: 'court', label: 'Mahkeme', required: true, value: 'Toshkent shahar iqtisodiy sudi' }, { key: 'type', label: 'Dava türü', type: 'select', options: v169Sel(HK_TYPES) },
      { key: 'side', label: 'Bölgenin durumu', type: 'select', options: [{ value: 'davaci', label: 'Davacı' }, { value: 'davali', label: 'Davalı' }] }, { key: 'party', label: 'Karşı taraf', required: true }, { key: 'subj', label: 'Konu', type: 'textarea', required: true },
      { key: 'amount', label: 'Dava değeri (USD)', type: 'number', min: 0 }, { key: 'lawyer', label: 'Avukat', value: S.person }, { key: 'basis', label: 'Dayanak', type: 'select', options: basisOpts }], { submit: 'Kaydet' }); if (!v) return;
    const d = { no: v169Seq(D, 'D'), court: v.court, type: v.type || HK_TYPES[0], side: v.side || 'davaci', party: v.party, subj: v.subj, amount: v.amount || 0, lawyer: v.lawyer || S.person, opened: todayS, basis: v.basis || basisOpts[0].value, status: 'devam', hear: [], dec: null };
    D.dava.unshift(d); audit('create', 'dava ' + d.no, d.party + ' · ' + d.type, z.code); toast(t('Dava kaydedildi'), 'ok'); render(); };
  const addHear = async d => { const v = await formDialog(t('Duruşma') + ' · ' + d.no, [{ key: 'date', label: 'Duruşma tarihi', type: 'date', value: addDays(14), required: true }, { key: 'note', label: 'Gündem', required: true }], { submit: 'Kaydet' }); if (!v) return;
    d.hear.push({ date: v.date, note: v.note, res: '' }); audit('create', 'duruşma', d.no + ' · ' + v.date, z.code); render(); };
  const hearRes = async (d, x) => { const v = await formDialog(t('Duruşma sonucu') + ' · ' + d.no, [{ key: 'res', label: 'Sonuç', required: true }], { submit: 'Kaydet' }); if (!v) return; x.res = v.res; audit('update', 'duruşma', d.no + ' · ' + v.res, z.code); render(); };
  const decide = async d => { const v = await formDialog(t('Karar') + ' · ' + d.no, [{ key: 'text', label: 'Karar', type: 'textarea', required: true }, { key: 'st', label: 'Durum', type: 'select', options: [{ value: 'karar', label: 'Karar verildi (itiraz süresi işliyor)' }, { value: 'kesin', label: 'Kesinleşti' }] }], { submit: 'Kaydet' }); if (!v) return;
    d.dec = { date: todayS, text: v.text }; d.status = v.st || 'karar'; audit('update', 'dava ' + d.no, HK_ST[d.status][0], z.code); render(); };
  const addIcra = async () => { const v = await formDialog('İcra takibi', [{ key: 'party', label: 'Borçlu', type: 'select', options: (z.companies || []).map(c => ({ value: c.name, label: c.name })) }, { key: 'amount', label: 'Alacak (USD)', type: 'number', min: 1, required: true },
      { key: 'basis', label: 'Dayanak', type: 'select', options: D.dava.filter(d => d.status === 'kesin').map(d => ({ value: d.no + ' ' + t('kesin kararı'), label: d.no + ' · ' + d.party })).concat([{ value: 'Noter senedi', label: 'Noter senedi' }]) }], { submit: 'Takip başlat' }); if (!v) return;
    const x = { no: v169Seq(D, 'IC'), party: v.party || ((z.companies || [])[0] || {}).name, amount: v.amount, paid: 0, office: 'Majburiy ijro byurosi (MIB) · ilçe bölümü', opened: todayS, basis: v.basis || 'Noter senedi', status: 'devam' }; D.icra.unshift(x); audit('create', 'icra takibi ' + x.no, x.party + ' · ' + money(x.amount), z.code); render(); };
  const pay = async x => { const v = await formDialog(t('Tahsilat') + ' · ' + x.no, [{ key: 'amt', label: 'Tahsil edilen (USD)', type: 'number', min: 0.01, max: x.amount - x.paid, required: true }], { submit: 'Kaydet' }); if (!v) return;
    x.paid = Math.min(x.amount, x.paid + v.amt); if (x.paid >= x.amount) x.status = 'kapandi'; audit('update', 'icra takibi ' + x.no, 'tahsilat ' + money2(v.amt), z.code); render(); };
  let body;
  if (tab === 'dava') body = h('div', null, h('p', { class: 'muted small' }, 'Bölge yönetiminin taraf olduğu davalar: mahkeme, karşı taraf, avukat, duruşmalar ve karar. Bölgenin açtığı her davanın dayanağı (müdürlük ya da yönetim kurulu kararı) yazılır.'),
    w ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: addDava }, '+ Dava')) : null,
    table([{ label: 'No', render: d => h('div', null, h('span', { class: 'mono notr' }, d.no), h('div', { class: 'small muted' }, d.opened)) },
      { label: 'Dava', render: d => h('div', { style: 'max-width:24rem;white-space:normal' }, h('b', null, t(d.type) + ' · '), h('span', { class: 'notr' }, d.party), h('div', { class: 'small' }, d.subj), h('div', { class: 'small muted' }, h('span', { class: 'notr' }, d.court), ' · ' + (d.side === 'davaci' ? t('Davacı') : t('Davalı')) + ' · ' + t('Dayanak') + ': ' + t(d.basis)),
        d.hear.length ? h('div', { class: 'small muted' }, t('Duruşmalar') + ': ' + d.hear.map(x => x.date + (x.res ? ' (' + x.res + ')' : '')).join(' · ')) : null, d.dec ? h('div', { class: 'small' }, t('Karar') + ' (' + d.dec.date + '): ' + d.dec.text) : null) },
      { label: 'Değer', num: true, render: d => d.amount ? money(d.amount) : '—' }, { label: 'Avukat', render: d => h('span', { class: 'small notr' }, d.lawyer) }, { label: 'Durum', render: d => badge(t(HK_ST[d.status][0]), HK_ST[d.status][1]) },
      { label: '', render: d => w && d.status !== 'kesin' ? h('span', { class: 'toolbar nomargin' }, h('button', { class: 'small-btn', onclick: () => addHear(d) }, '+ Duruşma'), h('button', { class: 'small-btn primary', onclick: () => decide(d) }, d.status === 'karar' ? 'Kesinleşti' : 'Karar')) : null }], D.dava, 'Dava yok'));
  else if (tab === 'dur') body = h('div', null, h('p', { class: 'muted small' }, 'Önümüzdeki duruşmalar. Duruşma bitince sonucu yazılır.'),
    table([{ label: 'Tarih', render: r => h('b', { class: daysBetween(todayS, r.x.date) <= 7 ? 'bad' : '' }, r.x.date) }, { label: 'Kalan', render: r => daysBetween(todayS, r.x.date) + ' ' + t('gün') }, { label: 'Dava', render: r => h('span', { class: 'notr' }, r.d.no + ' · ' + r.d.party) },
      { label: 'Mahkeme', render: r => h('span', { class: 'small notr' }, r.d.court) }, { label: 'Gündem', render: r => r.x.note }, { label: '', render: r => w ? h('button', { class: 'small-btn', onclick: () => hearRes(r.d, r.x) }, 'Sonuç yaz') : null }], hears, 'Yaklaşan duruşma yok'));
  else body = h('div', null, h('p', { class: 'muted small' }, 'Kesinleşen karar ya da senede dayanan alacak takipleri. Tahsilat yazıldıkça kalan borç düşer.'),
    w ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: addIcra }, '+ İcra takibi')) : null,
    table([{ label: 'No', render: x => h('div', null, h('span', { class: 'mono notr' }, x.no), h('div', { class: 'small muted' }, x.opened)) }, { label: 'Borçlu', render: x => h('b', { class: 'notr' }, x.party) }, { label: 'İcra dairesi', render: x => h('span', { class: 'small notr' }, x.office) },
      { label: 'Dayanak', render: x => h('span', { class: 'small' }, t(x.basis)) }, { label: 'Alacak', num: true, render: x => money(x.amount) }, { label: 'Tahsil', num: true, render: x => money(x.paid) }, { label: 'Kalan', num: true, render: x => h('b', null, money(x.amount - x.paid)) },
      { label: 'Durum', render: x => x.status === 'devam' ? badge('Devam ediyor', 'ps-devam') : badge('Kapandı', 'is-paid') }, { label: '', render: x => w && x.status === 'devam' ? h('button', { class: 'small-btn primary', onclick: () => pay(x) }, 'Tahsilat') : null }], D.icra, 'İcra takibi yok'));
  return h('div', null, opHead('Hukuk ve davalar', z.name + ' · ' + t('davalar, duruşma takvimi ve icra takipleri')), seg, body);
};

// ----------------------------------------------------------------- Laboratuvar
const LB_ST = { numune: ['Numune bekleniyor', 'ps-talep'], analiz: ['Analizde', 'ps-devam'], sonuc: ['Sonuçlandı', 'is-paid'] };
const LB_LIM = z => { const w = z.ext && z.ext.wwtp && z.ext.wwtp.limits; return { phMin: w ? w.phMin : 6.5, phMax: w ? w.phMax : 9.5, cod: w ? w.cod : 500, akm: 350 }; };
function lbBad(z, r) { const L = LB_LIM(z), b = []; if (r.ph != null && (r.ph < L.phMin || r.ph > L.phMax)) b.push('pH'); if (r.cod != null && r.cod > L.cod) b.push('KOİ'); if (r.akm != null && r.akm > L.akm) b.push('AKM'); return b; }
function lbS(z) { return v169Ops(z, 'lb169', () => {
  const co = (z.companies || []).filter(c => c.status === 'active'), ci = i => (co[i] || {}).id || null;
  const D = { v: 1, seq: 5, req: [], dev: [] };
  D.req = [{ no: 'LB-0', date: addDays(-38), src: 'Bölge denetimi', companyId: ci(0), sample: 'Atık su', params: 'pH, KOİ, AKM', due: addDays(-34), status: 'sonuc', res: { ph: 8.1, cod: 640, akm: 290 }, bad: ['KOİ'], at: addDays(-35) },
    { no: 'LB-1', date: addDays(-6), src: 'Bölge denetimi', companyId: ci(1), sample: 'Atık su', params: 'pH, KOİ, AKM', due: addDays(-2), status: 'sonuc', res: { ph: 7.6, cod: 410, akm: 220 }, bad: [], at: addDays(-3) },
    { no: 'LB-2', date: addDays(-3), src: 'Firma talebi', companyId: ci(4), sample: 'Atık su', params: 'pH, KOİ, AKM', due: addDays(1), status: 'analiz', res: null, bad: [] },
    { no: 'LB-3', date: addDays(-1), src: 'Arıtma tesisi', companyId: null, sample: 'Arıtma çıkış suyu', params: 'pH, KOİ, AKM', due: addDays(3), status: 'numune', res: null, bad: [] },
    { no: 'LB-4', date: addDays(-1), src: 'Şebeke kontrolü', companyId: null, sample: 'İçme suyu', params: 'pH', due: addDays(2), status: 'numune', res: null, bad: [] }];
  D.dev = [['pH metre', 'PH-2231', -300, 365], ['KOİ termoreaktörü', 'TR-0417', -350, 365], ['Spektrofotometre', 'SP-1180', -120, 365], ['Hassas terazi', 'HT-0902', -200, 180]]
    .map((r, i) => ({ id: 'CH-' + (i + 1), name: r[0], serial: r[1], last: addDays(r[2]), period: r[3], next: addDays(r[2] + r[3]), by: 'Akredite kalibrasyon firması (örnek)', result: 'Uygun' }));
  return D; }); }
PAGES.lab = function () {
  const z = Z(), D = lbS(z), w = can('lab', 'w'), L = LB_LIM(z), coN = id => id ? (coOf(z, id) || {}).name || '—' : t('Bölge (ortak)');
  const pend = D.req.filter(r => r.status !== 'sonuc'), calDue = D.dev.filter(d => daysBetween(todayS, d.next) <= 30);
  const [tab, seg] = v8seg('lbTab', [['req', 'Analiz talepleri', pend.length], ['dev', 'Cihazlar ve kalibrasyon', calDue.length], ['gec', 'Sonuçlar']]);
  const addReq = async () => { const v = await formDialog('Analiz talebi', [{ key: 'src', label: 'Kaynak', type: 'select', options: v169Sel(['Bölge denetimi', 'Firma talebi', 'Arıtma tesisi', 'Şebeke kontrolü']) },
      { key: 'companyId', label: 'Firma', type: 'select', numeric: true, options: [{ value: '', label: 'Bölge (ortak)' }].concat(coOpts(z)) }, { key: 'sample', label: 'Numune', type: 'select', options: v169Sel(['Atık su', 'Arıtma çıkış suyu', 'İçme suyu']) },
      { key: 'params', label: 'Parametreler', value: 'pH, KOİ, AKM' }, { key: 'due', label: 'Sonuç tarihi', type: 'date', value: addDays(3) }], { submit: 'Kaydet' }); if (!v) return;
    const r = { no: 'LB-' + (D.seq++), date: todayS, src: v.src || 'Bölge denetimi', companyId: v.companyId || null, sample: v.sample || 'Atık su', params: v.params || 'pH, KOİ, AKM', due: v.due || addDays(3), status: 'numune', res: null, bad: [] };
    D.req.unshift(r); audit('create', 'analiz talebi ' + r.no, coN(r.companyId) + ' · ' + r.sample, z.code); toast(t('Analiz talebi açıldı'), 'ok'); render(); };
  const result = async r => { const v = await formDialog(t('Sonuç') + ' · ' + r.no, [{ key: 'ph', label: 'pH', type: 'number', min: 0, max: 14, required: true }, { key: 'cod', label: 'KOİ (mg/L)', type: 'number', min: 0, required: true }, { key: 'akm', label: 'AKM (mg/L)', type: 'number', min: 0 }], { submit: 'Sonucu kaydet' }); if (!v) return;
    r.res = { ph: v.ph, cod: v.cod, akm: v.akm == null ? null : v.akm }; r.bad = lbBad(z, r.res); r.status = 'sonuc'; r.at = todayS;
    if (r.companyId && r.sample === 'Atık su' && z.ext && z.ext.wwtp && Array.isArray(z.ext.wwtp.samples)) z.ext.wwtp.samples.unshift({ id: 'NM-' + r.no, companyId: r.companyId, date: todayS, ph: v.ph, cod: v.cod, bad: r.bad.filter(b => b !== 'AKM') });
    if (r.bad.length && r.companyId) notify(z, 'Platform', r.companyId, t('Atık su numunenizde sınır aşımı') + ' (' + r.bad.join(', ') + ', ' + r.no + '). ' + t('Atık su faturanızda kirlilik katsayısı uygulanır.'));
    audit('update', 'analiz ' + r.no, r.bad.length ? 'sınır aşımı: ' + r.bad.join(', ') : 'sınırlar içinde', z.code); toast(r.bad.length ? t('Sınır aşımı var; firmaya bildirildi') : t('Sonuç sınırlar içinde'), r.bad.length ? 'warn' : 'ok'); render(); };
  const cal = async d => { const v = await formDialog(t('Kalibrasyon') + ' · ' + d.name, [{ key: 'date', label: 'Kalibrasyon tarihi', type: 'date', value: todayS, required: true }, { key: 'result', label: 'Sonuç', type: 'select', options: v169Sel(['Uygun', 'Ayar yapıldı', 'Uygun değil (kullanım dışı)']) }], { submit: 'Kaydet' }); if (!v) return;
    d.last = v.date; d.next = addDays(d.period, v.date); d.result = v.result || 'Uygun'; audit('update', 'cihaz kalibrasyonu', d.name + ' · ' + d.result, z.code); render(); };
  const resTxt = r => r.res ? 'pH ' + r.res.ph + ' · ' + t('KOİ') + ' ' + r.res.cod + (r.res.akm != null ? ' · ' + t('AKM') + ' ' + r.res.akm : '') : '—';
  let body;
  if (tab === 'req') body = h('div', null, h('p', { class: 'muted small' }, 'Bölge laboratuvarına gelen numuneler. Sınır aşan firma sonucu firmaya bildirilir, deşarj numunelerine ve atık su faturasındaki kirlilik katsayısına yansır.'), h('p', { class: 'small' }, t('Sınırlar') + ': pH ' + L.phMin + '–' + L.phMax + ' · ' + t('KOİ') + ' ≤ ' + L.cod + ' mg/L · ' + t('AKM') + ' ≤ ' + L.akm + ' mg/L'),
    w ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: addReq }, '+ Analiz talebi')) : null,
    table([{ label: 'No', render: r => h('div', null, h('span', { class: 'mono notr' }, r.no), h('div', { class: 'small muted' }, r.date)) }, { label: 'Kaynak', render: r => t(r.src) }, { label: 'Firma', render: r => h('span', { class: r.companyId ? 'notr' : '' }, coN(r.companyId)) },
      { label: 'Numune', render: r => h('div', null, t(r.sample), h('div', { class: 'small muted' }, r.params)) }, { label: 'Sonuç tarihi', render: r => h('span', { class: v169Late(r.due) ? 'bad' : '' }, r.due) }, { label: 'Durum', render: r => badge(t(LB_ST[r.status][0]), LB_ST[r.status][1]) },
      { label: '', render: r => w ? (r.status === 'numune' ? h('button', { class: 'small-btn', onclick: () => { r.status = 'analiz'; audit('update', 'analiz ' + r.no, 'numune alındı', z.code); render(); } }, 'Numune alındı') : h('button', { class: 'small-btn primary', onclick: () => result(r) }, 'Sonuç gir')) : null }], pend, 'Bekleyen analiz yok'));
  else if (tab === 'dev') body = h('div', null, h('p', { class: 'muted small' }, 'Laboratuvar cihazları ve kalibrasyon tarihleri. Kalibrasyonu geçen cihazla yapılan analiz geçersiz sayılır.'),
    table([{ label: 'Cihaz', render: d => h('div', null, h('b', null, t(d.name)), h('div', { class: 'small muted mono notr' }, d.serial)) }, { label: 'Son kalibrasyon', render: d => d.last }, { label: 'Sonraki', render: d => { const n = daysBetween(todayS, d.next); return h('span', { class: n < 0 ? 'bad' : n <= 30 ? 'warn' : '' }, d.next + (n < 0 ? ' · ' + t('geçti') : n <= 30 ? ' · ' + n + ' ' + t('gün') : '')); } },
      { label: 'Sonuç', render: d => t(d.result) }, { label: 'Yapan', render: d => h('span', { class: 'small' }, t(d.by)) }, { label: '', render: d => w ? h('button', { class: 'small-btn' + (daysBetween(todayS, d.next) <= 30 ? ' primary' : ''), onclick: () => cal(d) }, 'Kalibre edildi') : null }], D.dev, 'Cihaz yok'));
  else body = h('div', null, h('p', { class: 'muted small' }, 'Sonuçlanan analizler.'),
    table([{ label: 'No', render: r => h('span', { class: 'mono notr' }, r.no) }, { label: 'Tarih', render: r => r.at || r.date }, { label: 'Firma', render: r => h('span', { class: r.companyId ? 'notr' : '' }, coN(r.companyId)) }, { label: 'Numune', render: r => t(r.sample) },
      { label: 'Sonuç', render: r => h('span', { class: 'mono' }, resTxt(r)) }, { label: 'Değerlendirme', render: r => r.bad.length ? badge(t('Sınır aşımı') + ': ' + r.bad.map(b => t(b)).join(', '), 'is-overdue') : badge('Sınırlar içinde', 'is-paid') }], D.req.filter(r => r.status === 'sonuc'), 'Sonuç yok'));
  return h('div', null, opHead('Laboratuvar', z.name + ' · ' + t('analiz talepleri, sonuçlar ve cihaz kalibrasyonu')), seg, body);
};

// ----------------------------------------------------------------- Atık su faturası (Abone ve fatura › Atık su)
function wsS(z) { z.ws169 = z.ws169 || { ratio: 80, tariff: 0.18, fixed: 10, k: 1.5 }; return z.ws169; }
function wsRows(z, per) {
  const P = wsS(z), smp = (z.ext && z.ext.wwtp && z.ext.wwtp.samples) || [], lab = (() => { try { return lbS(z).req; } catch (e) { return []; } })();
  return z.subs.filter(s => s.kind === 'water').map(s => {
    const rd = z.readings.find(r => r.subId === s.id && r.period === per), m3 = rd ? rd.value : null;
    const bad = smp.filter(x => x.companyId === s.companyId && x.bad && x.bad.length && x.date.slice(0, 7) <= per && daysBetween(x.date, per + '-28') <= 90)[0] || lab.filter(r => r.companyId === s.companyId && r.bad.length && (r.at || r.date).slice(0, 7) <= per && daysBetween(r.at || r.date, per + '-28') <= 90)[0];
    const k = bad ? P.k : 1, ws = m3 == null ? null : Math.round(m3 * P.ratio / 100), amt = ws == null ? null : Math.round((ws * P.tariff * k + P.fixed) * 100) / 100;
    const inv = z.invoices.find(f => f.subId === 'AS-' + s.id && f.period === per);
    return { s, m3, ws, k, why: bad ? (bad.id || bad.no) + ' · ' + (bad.bad || []).join(', ') : '', amt, inv };
  }).filter(r => r.m3 != null).sort((a, b) => b.k - a.k || b.amt - a.amt);
}
function wsTab(z) {
  const P = wsS(z), a = can('billing', 'a'), pers = Array.from(new Set(z.readings.map(r => r.period))).sort().reverse().slice(0, 3), per = pers.indexOf(S.wsPer) >= 0 ? S.wsPer : pers[0] || monthKey(0);
  const rows = wsRows(z, per), todo = rows.filter(r => !r.inv);
  const gen = () => { const d = new Date(+per.slice(0, 4), +per.slice(5), 1), due = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-15';
    todo.forEach(r => z.invoices.push({ id: 'F' + (z.seq++), subId: 'AS-' + r.s.id, companyId: r.s.companyId, kind: 'sewer', period: per, amount: r.amt, due, status: 'unpaid', ws: { m3: r.ws, k: r.k } }));
    audit('create', 'atık su faturası', todo.length + ' ' + t('fatura') + ' · ' + monthLabel(per), z.code); toast(todo.length + ' ' + t('atık su faturası üretildi'), 'ok'); render(); };
  const setP = async () => { const v = await formDialog('Atık su tarifesi', [{ key: 'ratio', label: 'Atık su oranı (içme suyunun %)', type: 'number', min: 0, max: 100, value: P.ratio, required: true }, { key: 'tariff', label: 'Birim fiyat (USD/m³)', type: 'number', min: 0, value: P.tariff, required: true },
      { key: 'fixed', label: 'Sabit bedel (USD/ay)', type: 'number', min: 0, value: P.fixed, required: true }, { key: 'k', label: 'Kirlilik katsayısı (numune aşımında)', type: 'number', min: 1, value: P.k, required: true }], { submit: 'Kaydet' }); if (!v) return;
    Object.assign(P, v); audit('update', 'atık su tarifesi', '%' + P.ratio + ' · ' + P.tariff + ' USD/m³ · ' + t('katsayı') + ' ' + P.k, z.code); toast(t('Tarife kaydedildi'), 'ok'); render(); };
  return h('div', null, h('p', { class: 'muted small' }, 'Atık su bedeli içme suyu sayacından hesaplanır: tüketimin belirli oranı atık su sayılır. Son 90 günde deşarj numunesi sınırı aşan firmaya kirlilik katsayısı uygulanır. Faturada Kanalizasyon kalemi olarak görünür.'),
    h('div', { class: 'toolbar' }, h('select', { 'aria-label': 'Dönem', onchange: ev => { S.wsPer = ev.target.value; render(); } }, pers.map(p => h('option', { value: p, selected: p === per }, monthLabel(p)))),
      h('span', { class: 'small' }, t('Oran') + ' %' + P.ratio + ' · ' + money2(P.tariff) + '/m³ · ' + t('sabit') + ' ' + money2(P.fixed) + ' · ' + t('katsayı') + ' ×' + P.k),
      a ? h('button', { onclick: setP }, 'Tarifeyi değiştir') : null, a ? h('button', { class: 'primary', disabled: todo.length ? null : '', onclick: gen }, todo.length ? t('Dönem atık su faturalarını üret') + ' (' + todo.length + ')' : t('Üretilecek fatura yok')) : null),
    table([{ label: 'Firma', render: r => coOf(z, r.s.companyId).name }, { label: 'Su sayacı', render: r => r.s.meter, mono: true }, { label: 'İçme suyu', num: true, render: r => fmt(r.m3) + ' m³' }, { label: 'Atık su', num: true, render: r => fmt(r.ws) + ' m³' },
      { label: 'Katsayı', render: r => r.k > 1 ? h('div', null, badge('×' + r.k, 'is-overdue'), h('div', { class: 'small muted notr' }, r.why)) : '×1' }, { label: 'Tutar', num: true, render: r => money2(r.amt) },
      { label: 'Fatura', render: r => r.inv ? h('span', null, h('span', { class: 'mono notr' }, r.inv.id + ' '), badge(invState(r.inv).label, 'is-' + invState(r.inv).key)) : badge('Üretilmedi', '') }], rows, 'Bu dönem su okuması yok'));
}

// Önizleme kopyası yeni sayfalarla da açılsın
try { if (typeof AK_PREVIEW === 'string' && S.userId && !(((window.location && window.location.hash) || '').replace(/^#/, ''))) { const pg = AK_PREVIEW.split('~')[1]; if (pg && S.page !== pg && pageOK(pg)) S.page = pg; } } catch (e) { /* sessiz */ }
try { const pg = ((window.location && window.location.hash || '').split('~')[1] || ''); if (S.view === 'app' && pg && V169_KEYS.indexOf(pg) >= 0 && pageOK(pg)) S.page = pg; } catch (e) { /* sessiz */ }
