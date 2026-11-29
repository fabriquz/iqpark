// ===== v144-v145 Simülasyon alanı: herkes platformu kendi kopyasında dener; senaryolar işi adım adım öğretir, hatayı gösterir, ne yapılacağını söyler =====
// Simülasyondayken veri ortak demoya ve gerçek kayda yazılmaz: dbSave, shPush ve liveApply simülasyon kopyasına yönlenir; kopya yalnız bu tarayıcıda tutulur.
ICONS.sim = 'M9 3h6M10 3v6.5L4.6 18.6A1.6 1.6 0 0 0 6 21h12a1.6 1.6 0 0 0 1.4-2.4L14 9.5V3M7.2 15h9.6';
NAV_ICON.sim = 'sim';
{ const k = NAV.findIndex(n => n[1] === 'home'); NAV.splice(k >= 0 ? k + 1 : 0, 0, ['Genel', 'sim', 'sim', 'Simülasyon alanı']); }
// Herkese açık: her rolün yetkisine eklenir (yalnız tanımsızsa; bölge müdürü Roller ve yetkiler'den kapatabilir)
function simPerm() {
  try { Object.keys(PERM).forEach(r => { const p = PERM[r]; if (p && typeof p === 'object' && p.sim === undefined) p.sim = 'rw'; });
    Object.keys(S.db.zones).forEach(c => { const rd = S.db.zones[c].roleDefs || {}; Object.keys(rd).forEach(k => { const d = rd[k]; if (d && d.perms && d.perms.sim === undefined) d.perms.sim = 'rw'; }); }); } catch (e) { /* sessiz */ }
}
{ const _mo = menuOK; menuOK = function (page) { return page === 'sim' ? true : _mo(page); }; }
{ const _lp = landingPage; landingPage = function () { const p = _lp(); if (p !== 'sim') return p; const f = NAV.find(n => n[1] !== 'sim' && can(n[2], 'r') && menuOK(n[1])); return f ? f[1] : p; }; }

const SIM = { on: false, real: null, pend: null, sess: null, set: 'demo', sc: null, st: 0, stBase: null, vBase: '{}', scBase: null, t0: 0, errs: 0, warn: null, ok: false, v: {}, seen: null, fin: null, min: false, hint: false, zone: 'E', lastErr: null, svT: null };
const simUid = () => (SIM.sess ? SIM.sess.userId : S.userId) || 'x';
function simLS(k, v) {
  const key = 'osb.sim.' + k + '.' + simUid();
  try { if (v === undefined) return JSON.parse(localStorage.getItem(key) || 'null'); if (v === null) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(v)); } catch (e) { return null; }
  return null;
}
const simSaveNow = () => { if (SIM.on) simLS('db', { db: S.db, set: SIM.set, at: nowStr() }); };
{ const _ds = dbSave; dbSave = function () { if (!SIM.on) return _ds.apply(this, arguments); clearTimeout(SIM.svT); SIM.svT = setTimeout(simSaveNow, 700); }; }
{ const _sp = shPush; shPush = function () { if (SIM.on) return; return _sp.apply(this, arguments); }; }
{ const _la = liveApply; liveApply = function () { if (SIM.on) { if (LIVE.pend) { SIM.pend = LIVE.pend; LIVE.pend = null; } return; } return _la.apply(this, arguments); }; }

const SIM_SETS = [
  { k: 'demo', ic: 'layers', ti: 'Bugünkü demo verisi', tx: 'Ortak demonun şu anki kopyası. Herkesin gördüğü kayıtlarla çalışırsın ama değişiklikler yalnız senin kopyanda kalır.' },
  { k: 'yogun', ic: 'alert', ti: 'Yoğun gün', tx: 'Aynı kopyaya ek olarak 5 yeni arıza ve onay bekleyen 3 satınalma talebi gelir. Önceliklendirmeyi ve sırayla bitirmeyi denersin.' }];
const SIM_KDESC = { electric: 'Elektrik kesildi, üretim durdu', water: 'Su basıncı çok düşük', gas: 'Doğalgaz kokusu var', fiber: 'İnternet bağlantısı yok', sewer: 'Kanalizasyon taşıyor', heat: 'Isıtma çalışmıyor' };
function simBusy() {
  const zs = ['E']; if (S.zone && S.zone !== 'E' && S.db.zones[S.zone]) zs.push(S.zone);
  zs.forEach(code => { const z = S.db.zones[code]; if (!z || !z.conns || !z.faults) return; const usedC = {}, usedK = {}; let n = 0;
    const pick = strict => z.conns.forEach(c => { if (n >= 5 || usedC[c.companyId] || (strict && usedK[c.kind]) || !KINDS[c.kind] || !c.path || !c.path.length) return; const co = coOf(z, c.companyId); if (!co) return; usedC[c.companyId] = usedK[c.kind] = 1;
      createFault(z, { kind: c.kind, segId: c.path[c.path.length - 1], channel: 'Web', reporter: co.name, desc: SIM_KDESC[c.kind] || 'Hizmet kesintisi' }); n++; });
    pick(true); pick(false);
    try { const T = t1S(z); [['Yedek trafo sigortası', 2400, 'Enerji'], ['Güvenlik kamerası (4 adet)', 3200, 'Bilgi işlem'], ['Temizlik malzemesi', 900, 'İdari']].forEach(x => T.reqs.unshift({ id: 'ST-' + (T.seq++), unit: 'engineer', by: 'Altyapı mühendisi', title: x[0], qty: '1 parti', cat: x[2], est: x[1], acc: '9110', need: addDays(20), why: 'Yoğun gün', status: 'onay', at: todayS })); } catch (e) { /* tedarik modülü yok */ } });
}
function simAccts() { return DEMO_ACCOUNTS.filter(a => { const u = S.db.users.find(x => x.username === a[0]); return u && u.active && !(typeof ediBlocked === 'function' && ediBlocked(u)); }); }
const simMe = () => (S.db.users.find(u => u.id === S.userId) || {}).username || '';
function simAs(un, pg) {
  const u = S.db.users.find(x => x.username === un); if (!u) { toast('Bu kullanıcı simülasyon verisinde yok', 'err'); return false; }
  if (simMe() !== un) { const e = doLogin(u.username, u.password); if (e) { toast(e, 'err'); return false; } }
  if (pg && pageOK(pg)) S.page = pg; S.sel = null; return true;
}
function simEnter(set, quiet) {
  if (SIM.on) return true; if (!S.userId) return false;
  const real = JSON.stringify(S.db);
  { const ru = S.db.users.find(u => u.id === S.userId) || {}; SIM.who = { uid: S.userId, un: ru.username || '', name: S.person || ru.name || ru.username || '', role: ru.role || S.role || '' }; }
  SIM.sess = { userId: S.userId, roleKey: S.roleKey, role: S.role, person: S.person, zone: S.zone, team: S.team, companyId: S.companyId, page: S.page };
  SIM.real = real; SIM.pend = null; SIM.sc = null; SIM.fin = null; SIM.lastErr = null;
  let db = null;
  if (set === 'resume') { const o = simLS('db'); if (o && o.db && o.db.zones && o.db.users) { db = o.db; set = o.set || 'demo'; } else set = 'demo'; }
  SIM.on = true; SIM.set = set; S.db = db || JSON.parse(real);
  if (!db && set === 'yogun') simBusy();
  if (!S.db.users.some(u => u.id === S.userId)) Object.assign(S, SIM.sess);
  S.sel = null; S.vb = {}; simSaveNow();
  if (!quiet) toast('Simülasyon alanına girdiniz. Yaptıklarınız ortak demoya yazılmaz.', 'ok');
  return true;
}
function simReset(set) {
  if (!SIM.on) return; const me = simMe(), pg = S.page;
  SIM.set = set || SIM.set; S.db = JSON.parse(SIM.pend || SIM.real); if (SIM.set === 'yogun') simBusy();
  SIM.sc = null; SIM.fin = null; SIM.lastErr = null; SIM.warn = null;
  if (!simAs(me, pg)) Object.assign(S, SIM.sess);
  simSaveNow(); toast('Simülasyon verisi baştan alındı', 'ok'); render();
}
function simExit() {
  if (!SIM.on) return; clearTimeout(SIM.svT); simSaveNow();
  const j = SIM.pend || SIM.real; SIM.on = false; SIM.sc = null; SIM.fin = null; SIM.lastErr = null;
  S.db = JSON.parse(j); LIVE.last = j; try { localStorage.setItem(LIVE.key, j); } catch (e) { /* yok */ }
  Object.assign(S, SIM.sess); S.view = 'app'; S.sel = null; S.vb = {}; S.page = 'sim'; SIM.sess = null;
  const c = document.getElementById('simcoach'); if (c) c.remove();
  toast('Simülasyondan çıktınız. Ortak demo olduğu gibi duruyor.', 'ok'); render();
}
{ const _lo = logout; logout = function () { if (SIM.on) { simExit(); } return _lo.apply(this, arguments); }; }

// ----- Hata yakalama: platformun verdiği uyarı kutucukta açıklamasıyla görünür
const SIM_FIX = [
  [/imzalamadı|imzalanmadı/i, 'Sözleşme iki imzayla geçerli olur. Önce kiracı firma kendi portalından E-IMZO ile imzalar, bölge müdürü ondan sonra onaylar. Simülasyon çubuğundaki Rol listesinden kiracı firmaya geç.'],
  [/en az 15 karakter/i, 'Onay gerekçesi karara ve denetim izine geçer; tek kelime yetmez. Neden onayladığını en az 15 karakterle açıkça yaz.'],
  [/Bitiş başlangıçtan önce/i, 'Bitiş tarihi başlangıçtan önce olamaz. Tarihleri düzeltip yeniden kaydet.'],
  [/onay yetkisi/i, 'Bu işi kapatma yetkisi bu rolde yok. Saha ekibi işi bitirip onaya gönderir; mühendis ya da saha müdürü onaylar. Simülasyon çubuğundaki Rol listesinden onaylayacak kişiye geç.'],
  [/görevinizde açık değil|yetki/i, 'Bu sayfa ya da işlem bu rolde açık değil. Simülasyon çubuğundaki Rol listesinden işi yapan rolü seç.'],
  [/bütçe|ödenek/i, 'Bütçe kalemindeki kalan ödenek bu tutara yetmiyor. Daha küçük bir tutar ya da ödeneği olan başka bir kalem seç; gerçek hayatta finans biriminden ödenek aktarımı istenir.'],
  [/zorunlu|boş bırak|girin|seçin|eksik/i, 'Formda eksik ya da hatalı alan var. Yıldızlı alanları doldurup yeniden kaydet.'],
  [/parola|kullanıcı adı/i, 'Simülasyonda parola gerekmez; rolü simülasyon çubuğundaki listeden seç.']];
const simFix = m => { const f = SIM_FIX.find(x => x[0].test(m)); return f ? f[1] : 'Platform bu işlemi durdurdu. Uyarıyı oku ve adımdaki talimata dön; gerekirse “Adımı yeniden dene” ile adımı baştan al.'; };
function simErr(msg) { { const st = simStep(); if (st && st.expect && !SIM.ok && st.expect.test(String(msg))) { SIM.v.exp = String(msg); SIM.lastErr = null; setTimeout(() => { simTick(); simDraw(); simHl(); }, 0); return; } }
  SIM.lastErr = { msg: String(msg), fix: simFix(String(msg)) }; if (SIM.sc && !SIM.fin && !SIM.ok) SIM.errs++; setTimeout(simDraw, 0); }
{ const _to = toast; toast = function (msg, kind) { if (SIM.on && kind === 'err') simErr(msg); return _to.apply(this, arguments); }; }
if (typeof budCheck === 'function') { const _bc = budCheck; budCheck = function () { const a = arguments, r = _bc.apply(this, a);
  Promise.resolve(r).then(ok => { if (!SIM.on || ok !== false) return; const st = simStep(); if (st && st.block && !SIM.ok) { SIM.v.blocked = true; simTick(); simDraw(); } else simErr(t('Bütçe dışı işlem yapılamaz') + ': ' + (a[4] || '')); }); return r; }; }

// ----- Senaryolar. ok(c): adım doğru bitti mi; bad(c): bilinen yanlışın açıklaması
const simNew = (arr, seen) => (arr || []).find(x => !seen.has(x.id));
const SIM_SC = [
  { id: 'ariza', ic: 'alert', c: '#d0582a', ti: 'Arızadan kapanışa', who: 'Kiracı firma → Operasyon merkezi → Saha ekibi → Mühendis', dur: '6 dk',
    tx: 'Bir arızanın firmadan çıkıp onaylı kapanışa kadar dört elden geçişini yaparsın.',
    steps: [
      { u: 'firma.e', pg: 'mycompany', ti: 'Arızayı bildir', do: 'Firmam sayfasında “Arıza bildir” düğmesine bas. Hizmet olarak Elektrik seç, açıklamaya “Elektrik panosunda kıvılcım” yaz ve Kaydet.',
        why: 'Kiracı arızayı telefonla değil platformdan bildirir; kayıt numarası alır ve süreci kendi ekranından izler.', hint: 'Düğme “Hizmetlerim” başlığının sağında. Hizmet listesinde ilk seçenek Doğalgaz gelir, değiştirmeyi unutma.', hl: ['Arıza bildir'],
        ok: c => { const f = simNew(c.z.faults, c.seen.faults); if (f && f.kind === 'electric') { c.v.f = f.id; return true; } },
        bad: c => { const f = simNew(c.z.faults, c.seen.faults); if (f && f.kind !== 'electric') return t('Arıza kaydı açıldı ama hizmet olarak') + ' ' + t(KINDS[f.kind].label) + ' ' + t('seçildi. Bu senaryodaki saha ekibi elektrik ekibi; yanlış hizmet seçilince iş emri başka ekibe gider. “Adımı yeniden dene” ile tekrar aç ve Elektrik seç.'); },
        done: 'Arıza kaydı açıldı ve operasyon merkezinin listesine düştü. Firma kayıt numarasını gördü.' },
      { u: 'operasyon.e', pg: 'faults', ti: 'İş emrine çevir', do: 'Arıza ve talepler listesinde az önce açılan arızanın satırında “İş emri oluştur ve ekibe ata” düğmesine bas.',
        why: 'Arıza iş emrine dönmeden saha ekibine iş gitmez. Platform elektrik arızasını elektrik ekibine (Ekip-1) atar.', hint: 'Satır en üstte, durumu “Yeni”. Vurgulanan düğmeye bas; “Çözüldü olarak kapat”a basma.', hl: ['İş emri oluştur ve ekibe ata'], row: c => c.v.f,
        ok: c => { const f = c.z.faults.find(x => x.id === c.v.f); if (f && f.orderId) { c.v.o = f.orderId; return true; } },
        bad: c => { const f = c.z.faults.find(x => x.id === c.v.f); if (f && f.status === 'cozuldu' && !f.orderId) return 'Arızayı iş emri açmadan “Çözüldü” diye kapattın. Saha ekibine iş gitmedi, firma da sorununu çözülmüş sanacak. “Adımı yeniden dene” ile geri al.'; },
        done: 'İş emri açıldı ve Ekip-1’e atandı. Arızanın durumu “Atandı” oldu.' },
      { u: 'saha1.e', pg: 'field', ti: 'İşi kabul et ve başla', do: 'Saha uygulamasında iş emri kartında sırayla “Kabul et”, “Yola çıktım” ve “Başladım” düğmelerine bas.',
        why: 'Her adım kişi, cihaz, saat ve konumla kaydolur; operasyon merkezi ekibin nerede olduğunu canlı görür.', hint: 'Kart, arıza numarasını taşıyan yüksek öncelikli iş emridir. Düğmenin adı her basışta değişir.', hl: ['Kabul et', 'Yola çıktım', 'Başladım'], row: c => c.v.o,
        ok: c => { const o = c.z.orders.find(x => x.id === c.v.o); return o && (o.status === 'devam' || o.status === 'onay' || o.status === 'tamam'); },
        done: 'Ekip işe başladı; arıza “Onarımda” göründü, firma bunu kendi ekranında görür.' },
      { u: 'saha1.e', pg: 'field', ti: 'İşi bitir ve onaya gönder', do: '“Bitti” düğmesine bas. Kapanış tipi Çözüldü kalsın, nota “Sigorta değişti” yaz ve “Bitir ve onaya gönder”.',
        why: 'Saha ekibi işi kendisi kapatmaz; mühendis onaylayınca kapanır. Böylece yarım iş kapanmış görünmez.', hint: 'Not alanını boş bırakma.', hl: ['Bitti'], row: c => c.v.o,
        ok: c => { const o = c.z.orders.find(x => x.id === c.v.o); return o && (o.status === 'onay' || o.status === 'tamam'); },
        done: 'İş emri mühendis onayına gitti.' },
      { u: 'muhendis.e', pg: 'orders', ti: 'Onayla ve kapat', do: 'İş emirleri panosunda bu iş emrinin kartında “Onayla ve kapat” düğmesine bas.',
        why: 'Onayla iş emri kapanır, arıza “Çözüldü” olur ve firmaya bildirim gider.', hint: 'Kart “Onay bekliyor” sütununda.', hl: ['Onayla ve kapat'], row: c => c.v.o,
        ok: c => { const o = c.z.orders.find(x => x.id === c.v.o), f = c.z.faults.find(x => x.id === c.v.f); return o && o.status === 'tamam' && f && f.status === 'cozuldu'; },
        bad: c => { const o = c.z.orders.find(x => x.id === c.v.o); if (o && o.status === 'devam') return 'İşi onaylamadan ekibe geri gönderdin. Ekip işi yeniden bitirmek zorunda kalır. “Adımı yeniden dene” ile geri al ve onayla.'; },
        done: 'Arıza çözüldü olarak kapandı. Kayıt; kimin, ne zaman, ne yaptığıyla denetim izinde.' }] },
  { id: 'kapi', ic: 'shield', c: '#2c8a7a', ti: 'Misafir ve tır girişi', who: 'Kiracı firma → Operasyon merkezi', dur: '4 dk',
    tx: 'Firma misafirini ve tırını önceden kaydeder; kapıda giriş ve çıkış verilir.',
    steps: [
      { u: 'firma.e', pg: 'mygate', ti: 'Misafir davet et', do: '“+ Misafir davet et” düğmesine bas. Tür Misafir kalsın, ad soyada “Dilshod Karimov” yaz, tarih bugün kalsın ve “İzni oluştur”. Çıkan davet kartını Kapat ile kapat.',
        why: 'Misafir kapıda beklemez; QR kodu ya da plakası okunur, giriş kendiliğinden kaydolur.', hint: 'Ziyaret tarihi zorunlu alan.', hl: ['+ Misafir davet et'],
        ok: c => { const p = simNew(c.g().passes, c.seen.passes); if (p) { c.v.p = p.id; c.v.pn = p.name; return true; } }, done: 'Davet oluştu; güvenlik misafiri onaylı izinler listesinde görür.' },
      { u: 'firma.e', pg: 'mygate', ti: 'Tır randevusu al', do: '“+ Tır randevusu al” düğmesine bas. Plakaya “01 777 AA” yaz, işlem Yükleme, tarih bugün; boş alanı olan bir saat seç ve “Randevu al”.',
        why: 'Yükleme alanları saat saat dağıtılır; kapıda tır kuyruğu oluşmaz.', hint: 'Saat listesinde boş alan sayısı yazar.', hl: ['+ Tır randevusu al'],
        ok: c => !!simNew(c.g().trucks, c.seen.trucks), done: 'Randevu alındı; tır kapıya geldiğinde plaka okununca alanına yönlendirilir.' },
      { u: 'operasyon.e', pg: 'gate', ti: 'Misafire giriş ver', do: 'Giriş ve ziyaretçi sayfasında “Misafir ve araç izinleri” sekmesini aç ve Dilshod Karimov satırında giriş ver.',
        why: 'İçeri giren herkes “Şu an içeride” listesine düşer; acil durumda tahliye sayımı bu listeyle yapılır.', hint: 'Sekme sayfanın üstünde; satırdaki düğmeye bas.', hl: ['Misafir ve araç izinleri', 'Giriş ver', 'İçeri al'], row: c => c.v.pn,
        ok: c => { const p = (c.g().passes || []).find(x => x.id === c.v.p); return p && (p.status === 'icerde' || p.status === 'cikti'); }, done: 'Misafir içeride; giriş saati kaydoldu.' },
      { u: 'operasyon.e', pg: 'gate', ti: 'Çıkış ver', do: '“Şu an içeride” sekmesinde Dilshod Karimov satırında “Çıkış ver” düğmesine bas.',
        why: 'Çıkışı verilmeyen kişi içeride sayılır; tahliye listesi yanlış olur.', hl: ['Şu an içeride', 'Çıkış ver'], row: c => c.v.pn,
        ok: c => { const p = (c.g().passes || []).find(x => x.id === c.v.p); return p && p.status === 'cikti'; }, done: 'Misafirin ziyareti giriş ve çıkış saatiyle kapandı.' }] },
  { id: 'kira', ic: 'coins', c: '#b7791f', ti: 'Boş alana kira teklifi', who: 'Kiralama ve satış', dur: '4 dk',
    tx: 'Boş parsele teklif hazırlar, gönderir, aday kabul edince sözleşmeye çevirirsin.',
    steps: [
      { u: 'kiralama', pg: 'lease', ti: 'Teklif hazırla', do: '“Boş alan ve fiyat” sekmesinde boş bir parselin satırında “Teklif hazırla”ya bas. Aday kiracıya “Deneme Tekstil LLC” yaz, fiyatı liste fiyatında bırak ve “Teklifi kaydet”.',
        why: 'Liste fiyatı şirketin fiyat politikasıdır; altındaki teklif yönetim onayı ister.', hint: 'Fiyat alanına dokunmazsan liste fiyatı kalır.', hl: ['Boş alan ve fiyat', 'Teklif hazırla'],
        ok: c => { const L = lsS(c.z), o = simNew(L.offers, c.seen.offers); if (o && o.price >= L.price * 0.95) { c.v.k = o.id; return true; } },
        bad: c => { const L = lsS(c.z), o = simNew(L.offers, c.seen.offers); if (o && o.price < L.price * 0.95) return t('Teklifi liste fiyatının altında verdin') + ' ($' + o.price.toFixed(2) + ' / $' + L.price.toFixed(2) + ' m²). ' + t('Platform taslağı kaydeder ama bu indirim yönetim onayı ister. “Adımı yeniden dene” ile fiyatı liste fiyatında bırak.'); },
        done: 'Teklif taslağı kaydedildi ve Teklifler listesine düştü.' },
      { u: 'kiralama', pg: 'lease', ti: 'Teklifi gönder', do: '“Teklifler” sekmesini aç ve Deneme Tekstil LLC satırında “Teklifi gönder”e bas.',
        why: 'Gönderilen teklif adayın ekranına ve e-postasına gider; süre işlemeye başlar.', hl: ['Teklifler', 'Teklifi gönder'], row: c => c.v.k,
        ok: c => { const o = lsS(c.z).offers.find(x => x.id === c.v.k); return o && o.status !== 'taslak'; }, done: 'Teklif gönderildi.' },
      { u: 'kiralama', pg: 'lease', ti: 'Adayın cevabını işle', do: 'Aday teklifi kabul etti. Aynı satırda “Kabul edildi” düğmesine bas.',
        why: 'Kabul edilen teklif sözleşmeye çevrilmeyi bekler; parsel başkasına teklif edilmez.', hl: ['Kabul edildi'], row: c => c.v.k,
        ok: c => { const o = lsS(c.z).offers.find(x => x.id === c.v.k); return o && (o.status === 'kabul' || o.status === 'sozlesme'); },
        bad: c => { const o = lsS(c.z).offers.find(x => x.id === c.v.k); if (o && o.status === 'red') return '“Reddedildi”ye bastın. Bu senaryoda aday kabul etti; “Adımı yeniden dene” ile geri al.'; }, done: 'Teklif kabul edildi.' },
      { u: 'kiralama', pg: 'lease', ti: 'Sözleşmeye çevir', do: 'Aynı satırda “Sözleşmeye çevir” düğmesine bas; açılan pencerede bilgileri kontrol edip onayla.',
        why: 'Sözleşme açılınca parsel kiracıya ayrılır ve kira her ay şirket defterine kendiliğinden kaydolur.', hl: ['Sözleşmeye çevir'], row: c => c.v.k,
        ok: c => { const o = lsS(c.z).offers.find(x => x.id === c.v.k); return o && o.status === 'sozlesme'; }, done: 'Sözleşme taslağı açıldı; parsel kiracıya ayrıldı.' }] },
  { id: 'butce', ic: 'receipt', c: '#8a63d2', ti: 'Satınalma talebi ve bütçe kontrolü', who: 'Mühendis → Saha müdürü', dur: '5 dk',
    tx: 'Bütçesi yetmeyen bir talebin nasıl durduğunu görür, doğru kalemle yeniden açıp onaylatırsın.',
    steps: [
      { u: 'muhendis.e', pg: 'procure', ti: 'Talep aç', do: '“+ Satınalma talebi aç” düğmesine bas. Ne alınacak: “Toplantı odası sandalyesi”, tahmini tutar 1500, bütçe kalemi “İdari giderler ve malzeme”. “Talebi gönder”.',
        why: 'Her harcama bir bütçe kalemine bağlanır. Bu kalemde yalnız birkaç yüz dolar kaldı; bunu bilerek seçiyorsun.', hint: 'Bütçe kalemi listesinde her kalemin kalan ödeneği yazar.', hl: ['+ Satınalma talebi aç'],
        ok: c => { const r = simNew(t1S(c.z).reqs, c.seen.reqs); if (r && r.acc === '9430' && r.est >= 1000) { c.v.r = r.id; return true; } },
        bad: c => { const r = simNew(t1S(c.z).reqs, c.seen.reqs); if (r) return 'Talep açıldı ama “İdari giderler ve malzeme” kalemi ya da 1500 tutarı seçilmedi. Bu adımda bütçe engelini görmek için o kalemi seçmelisin. “Adımı yeniden dene”.'; },
        done: 'Talep saha müdürünün onayına gitti.' },
      { u: 'saha.e', pg: 'procure', ti: 'Onaylamayı dene', block: true, do: 'Talebin satırında “Onayla”ya bas. Platform bütçe kontrolü yapacak; çıkan pencerede kalan ve eksik ödeneği oku, sonra Kapat.',
        why: 'Bütçe dışı işlem yapılamaz: kalan ödenek yetmezse işlem durur ve kayda geçer. Bu bir hata değil, kontrol.', hl: ['Onayla'], row: c => c.v.r,
        ok: c => !!c.v.blocked, done: 'Platform onayı durdurdu: kalan ödenek talebe yetmiyor. Doğru davranış talebi reddedip doğru kalemle yeniden açtırmak.' },
      { u: 'saha.e', pg: 'procure', ti: 'Talebi reddet', do: 'Aynı satırda “Reddet”e bas; gerekçeye “İdari kalemde ödenek yok, İşletme ve hizmet alımlarından yeniden açın” yaz ve Reddet.',
        why: 'Gerekçe talebi açan kişiye görünür; ne yapması gerektiğini bilir.', hl: ['Reddet'], row: c => c.v.r,
        ok: c => { const r = t1S(c.z).reqs.find(x => x.id === c.v.r); return r && r.status === 'red'; }, done: 'Talep gerekçesiyle reddedildi.' },
      { u: 'muhendis.e', pg: 'procure', ti: 'Doğru kalemle yeniden aç', do: 'Yeni talep aç: aynı ürün ve tutar, bütçe kalemi “İşletme ve hizmet alımları”. “Talebi gönder”.',
        why: 'Bu kalemde yeterli ödenek var; onay bütçeden takılmaz.', hl: ['+ Satınalma talebi aç'],
        ok: c => { const r = t1S(c.z).reqs.find(x => x.id !== c.v.r && !c.seen.reqs.has(x.id) && x.acc === '9110'); if (r) { c.v.r2 = r.id; return true; } },
        bad: c => { const r = t1S(c.z).reqs.find(x => x.id !== c.v.r && !c.seen.reqs.has(x.id) && x.acc !== '9110'); if (r) return 'Yeni talepte yine başka bir kalem seçildi. “İşletme ve hizmet alımları” kalemini seç; “Adımı yeniden dene”.'; },
        done: 'Yeni talep onaya gitti.' },
      { u: 'saha.e', pg: 'procure', ti: 'Onayla', do: 'Yeni talebin satırında “Onayla”ya bas.',
        why: 'Onayla tutar bütçeden taahhüt olarak ayrılır; satınalma birimi teklif toplamaya başlar.', hl: ['Onayla'], row: c => c.v.r2,
        ok: c => { const r = t1S(c.z).reqs.find(x => x.id === c.v.r2); return r && r.status !== 'onay' && r.status !== 'red'; }, done: 'Talep onaylandı; tutar bütçeden taahhüt olarak ayrıldı.' }] },
  { id: 'hukuk', ic: 'scale', c: '#3b6fb6', ti: 'Sözleşme yenileme ve imza', who: 'Hukuk → Bölge müdürü → Kiracı firma', dur: '5 dk',
    tx: 'Süresi dolan kira sözleşmesini yenilersin; imzasız sözleşmenin neden onaylanamadığını görürsün.',
    steps: [
      { u: 'hukuk.merkez', pg: 'contracts', ti: 'Yenileme taslağı hazırla', do: 'Sözleşmeler listesinde Yulduz Oziq-ovqat LLC satırında “Yenileme taslağı”na bas. Dayanak olarak yenileme talebi seçili gelir; “Talebe binaen devam et”. Sonraki pencerede tarih ve tutarı olduğu gibi bırak ve “Taslağı hazırla”.',
        why: 'Her sözleşme işlemi bir talebe ya da karara dayanır. Dayanak kayda geçer ve denetimde ilk sorulan şeydir.', hint: 'Satırı bulmak için listede firma adına bak; düğme satırın sağında.', hl: ['Yenileme taslağı'], row: () => 'Yulduz Oziq',
        ok: c => { const k = simNew(c.z.contracts, c.seen.contracts); if (k && k.renewOf) { c.v.k = k.id; return true; } }, done: 'Yenileme taslağı hazırlandı ve bölge müdürünün onay listesine düştü.' },
      { u: 'saha.e', pg: 'contracts', ti: 'Onaylamayı dene', expect: /imzalamadı|imzalanmadı/i, do: 'Sözleşmeler listesinde Yulduz Oziq-ovqat LLC’nin “Onay bekliyor” durumundaki taslağında “Onayla”ya bas ve platformun ne dediğini oku.',
        why: 'Platform firma imzası olmayan sözleşmeyi onaylatmaz. Bu bir hata değil, kontrol: imzasız sözleşme hukuken geçersizdir.', hl: ['Onayla'], row: () => 'Yulduz Oziq',
        ok: c => !!c.v.exp, done: 'Platform onayı durdurdu: firma henüz imzalamadı. Sıradaki iş, firmanın kendi portalından imzalaması.' },
      { u: 'firma.e', pg: 'mycompany', ti: 'Firma olarak imzala', do: 'Firma portalında sözleşme taslağının yanındaki “E-IMZO ile imzala”ya bas. PIN koduna 4 rakam yaz (ör. 1234) ve “İmzala”.',
        why: 'Firma imzasını kendi E-IMZO anahtarıyla, kendi portalından atar; onun yerine kimse imzalayamaz.', hint: 'Simülasyonda gerçek E-IMZO yok; herhangi bir PIN kabul edilir.', hl: ['E-IMZO ile imzala'],
        ok: c => { const k = (c.z.contracts || []).find(x => x.id === c.v.k); return k && !!k.firmSig; }, done: 'Firma imzaladı. Taslak bölge müdürünün onayına hazır.' },
      { u: 'saha.e', pg: 'contracts', ti: 'Gerekçeyle onayla', do: 'Aynı taslakta yeniden “Onayla”ya bas. Gerekçeye neden onayladığını en az 15 karakterle yaz (ör. “Yenileme talebi ve kira şartları uygun”), “Gerekçeyle onayla”, sonra kendi PIN’ini girip “İmzala”.',
        why: 'Gerekçe ve iki imza sözleşmeyi geçerli kılar. Yeni sözleşme yürürlüğe girer, eskisi kendiliğinden kapanır.', hint: 'Gerekçe kısa olursa platform kaydetmez ve nedenini söyler.', hl: ['Onayla'], row: () => 'Yulduz Oziq',
        ok: c => { const k = (c.z.contracts || []).find(x => x.id === c.v.k); return k && k.status === 'active'; },
        bad: c => { const k = (c.z.contracts || []).find(x => x.id === c.v.k); if (k && k.status !== 'taslak' && k.status !== 'active') return 'Taslağı reddettin. Firma imzaladı ve talep uygun; bu adımda onaylanmalıydı. “Adımı yeniden dene” ile geri al.'; },
        done: 'Yeni sözleşme yürürlüğe girdi; eski sözleşme “Süresi doldu” oldu ve teminat teyidi bankaya gönderildi.' }] },
  { id: 'ik', ic: 'users', c: '#2f8f5b', ti: 'İşe alım ve izin', who: 'İK ve muhasebe', dur: '3 dk',
    tx: 'Yeni personeli kaydeder, ona izin açar ve izni onaylarsın; izin puantaja kendiliğinden işlenir.',
    steps: [
      { u: 'muhasebe', pg: 'co_hr', pre: () => { S.coPer = null; }, ti: 'Yeni personel ekle', do: '“Personel” sekmesinde “+ Personel”e bas. Ad soyad “Malika Tursunova”, görev “Ön muhasebe uzmanı”, çalıştığı yer Şirket merkezi, brüt maaş 1200 yaz ve Kaydet.',
        why: 'Personel kaydı açılınca kişi puantaja ve bordroya kendiliğinden girer; ayrıca liste tutulmaz.', hint: 'Brüt maaş zorunlu alan.', hl: ['+ Personel'],
        ok: c => { const p = (c.b.staff || []).find(x => !c.seen.staff.has(x.id)); if (p) { c.v.p = p.id; c.v.pn = p.name; return true; } }, done: 'Personel kaydı açıldı; bu aydan itibaren puantaj ve bordroda görünür.' },
      { u: 'muhasebe', pg: 'co_hr', pre: () => { S.coPer = null; }, ti: 'İzin talebi aç', do: '“İzinler” sekmesinde “+ İzin talebi”ne bas. Personel listesinden yeni eklediğin kişiyi seç, tür Yıllık izin kalsın, başlangıç ve bitiş tarihini seç, Kaydet.',
        why: 'İzin yazılı talep ve onayla kullanılır; onaylanan gün puantajda izin olarak işaretlenir ve maaş hesabına doğru girer.', hint: 'Personel listesi ilk kişiyle açılır; yeni kişiyi seçmeyi unutma. Bitiş başlangıçtan önce olursa platform kaydetmez.', hl: ['İzinler', '+ İzin talebi'],
        ok: c => { const l = (c.b.leave || []).find(x => !c.seen.leave.has(x.id) && x.staff === c.v.p); if (l) { c.v.l = l.id; return true; } },
        bad: c => { const l = (c.b.leave || []).find(x => !c.seen.leave.has(x.id) && x.staff !== c.v.p); if (l) return t('İzni başka bir personele açtın. Bu adımda yeni eklediğin kişi için açmalısın') + ' (' + (c.v.pn || '') + '). ' + t('“Adımı yeniden dene” ile geri al.'); },
        done: 'İzin talebi kaydedildi ve onay bekliyor.' },
      { u: 'muhasebe', pg: 'co_hr', pre: () => { S.coPer = null; }, ti: 'İzni onayla', do: 'İzinler listesinde bu talebin satırında “Onayla”ya bas.',
        why: 'Onaysız izin puantaja işlenmez; kişi o gün devamsız görünür.', hl: ['İzinler', 'Onayla'], row: c => c.v.pn,
        ok: c => { const l = (c.b.leave || []).find(x => x.id === c.v.l); return l && l.status === 'onaylandi'; },
        bad: c => { const l = (c.b.leave || []).find(x => x.id === c.v.l); if (l && l.status === 'red') return 'Talebi reddettin. Bu senaryoda izin uygun; “Adımı yeniden dene” ile geri al ve onayla.'; },
        done: 'İzin onaylandı; puantajda o günler izin olarak işaretlendi.' }] },
  { id: 'muhasebe', ic: 'inbox', c: '#a3553a', ti: 'Gelen fatura ve bordro', who: 'Muhasebe', dur: '4 dk',
    tx: 'Tedarikçi faturasını kabul eder, ayın bordrosunu onaylayıp maaşları ödersin; kayıtlar yevmiyeye kendiliğinden düşer.',
    steps: [
      { u: 'muhasebe', pg: 'co_tax', ti: 'Gelen faturayı kabul et', do: '“Gelen faturalar” sekmesini aç. Qalqon Güvenlik LLC’nin güvenlik hizmeti faturasında “Kabul et”e bas.',
        why: 'Kabul edilen fatura gidere ve tedarikçi borcuna kendiliğinden kaydolur; bütçe kontrolünden de geçer.', hint: 'Faturalar soliq.uz’dan gelir; tedarikçi adı satırın ilk sütununda.', hl: ['Gelen faturalar', 'Kabul et'], row: () => 'Qalqon',
        ok: c => (c.b.inbox || []).some(x => c.seen.inboxWait.has(x.id) && x.status === 'kabul' && /Qalqon/.test(x.supplier)),
        bad: c => { const L = (c.b.inbox || []).filter(x => c.seen.inboxWait.has(x.id) && x.status !== 'bekliyor');
          if (L.some(x => x.status === 'red')) return 'Faturayı reddettin. Reddedilen fatura tedarikçiye geri döner ve gider kaydı oluşmaz; bu hizmet alındı, kabul edilmeliydi. “Adımı yeniden dene”.';
          if (L.some(x => !/Qalqon/.test(x.supplier))) return 'Başka bir tedarikçinin faturasını kabul ettin. Bu adımda Qalqon Güvenlik LLC’nin faturası istendi; “Adımı yeniden dene”.'; },
        done: 'Fatura kabul edildi; gider ve tedarikçi borcu yevmiyeye kendiliğinden kaydoldu.' },
      { u: 'muhasebe', pg: 'co_hr', pre: () => { S.coPer = null; S.coBm = null; }, ti: 'Bordroyu onayla', do: '“Bordro” sekmesinde bu ayın bordrosunu gözden geçir ve “Onayla ve muhasebeleştir”e bas; soruyu Onayla ile kabul et.',
        why: 'Onaylanan bordro maaş gideri, gelir vergisi ve sosyal vergi borcu olarak yevmiyeye kaydolur; puantaj kilitlenir.', hint: 'Ay seçicisi bu ayda açılır; başka aya geçme.', hl: ['Bordro', 'Onayla ve muhasebeleştir'],
        ok: c => { const P = (c.b.pay || {})[monthKey(0)]; return !!P && (P.status === 'onay' || P.status === 'odendi'); }, done: 'Bordro onaylandı ve muhasebeleşti; vergi beyannamesindeki gelir vergisi ve sosyal vergi tutarları doldu.' },
      { u: 'muhasebe', pg: 'co_hr', pre: () => { S.coPer = null; S.coBm = null; }, ti: 'Maaşları öde', do: 'Aynı ekranda “Maaşları öde”ye bas ve tutarı kontrol edip Öde.',
        why: 'Net maaşlar banka hesabından çıkar ve personele maaş borcu kapanır.', hl: ['Bordro', 'Maaşları öde'],
        ok: c => { const P = (c.b.pay || {})[monthKey(0)]; return !!P && P.status === 'odendi'; }, done: 'Maaşlar ödendi ve ödeme yevmiyeye kaydoldu.' }] }];

const simSc = () => SIM_SC.find(x => x.id === SIM.sc);
const simStep = () => { const sc = simSc(); return sc && !SIM.fin ? sc.steps[SIM.st] : null; };
const simBook = () => { let b = null; try { b = typeof coS === 'function' ? coS() : null; } catch (e) { b = null; } return b || Object.values(S.db.coBooks || {})[0] || { staff: [], leave: [], inbox: [], pay: {} }; };
function simCtx() { const z = S.db.zones[SIM.zone]; return { z, b: simBook(), v: SIM.v, seen: SIM.seen, g: () => (z.v8 && z.v8.gate) || {} }; }
function simSeen(z) {
  const ids = a => new Set((a || []).map(x => x.id)); let T = null, L = null; try { T = t1S(z); } catch (e) { /* yok */ } try { L = lsS(z); } catch (e) { /* yok */ }
  const g = (z.v8 && z.v8.gate) || {};
  const b = simBook();
  return { faults: ids(z.faults), passes: ids(g.passes), trucks: ids(g.trucks), reqs: ids(T && T.reqs), offers: ids(L && L.offers), contracts: ids(z.contracts), staff: ids(b.staff), leave: ids(b.leave), inboxWait: new Set((b.inbox || []).filter(x => x.status === 'bekliyor').map(x => x.id)) };
}
function simGoStep() {
  const st = simStep(); if (!st) return; SIM.ok = false; SIM.warn = null; SIM.lastErr = null; SIM.hint = false; SIM.min = false; delete SIM.v.exp;
  simAs(st.u, st.pg); if (st.pre) try { st.pre(); } catch (e) { /* sessiz */ } SIM.stBase = JSON.stringify(S.db); SIM.vBase = JSON.stringify(SIM.v); render(); try { window.scrollTo(0, 0); } catch (e) { /* sessiz */ }
}
function simStart(id) {
  const sc = SIM_SC.find(x => x.id === id); if (!sc) return;
  if (!SIM.on && !simEnter('demo', true)) return;
  const u = S.db.users.find(x => x.username === sc.steps[0].u); SIM.zone = (u && u.zone) || 'E';
  const z = S.db.zones[SIM.zone]; [t1S, lsS, typeof gtS === 'function' ? gtS : null].forEach(f => { try { if (f) f(z); } catch (e) { /* yok */ } });
  SIM.sc = id; SIM.seen = simSeen(z); SIM.scBase = JSON.stringify(S.db); SIM.v = {}; SIM.st = 0; SIM.errs = 0; SIM.t0 = Date.now(); SIM.fin = null; simGoStep();
}
function simRestart() { if (!SIM.sc) return; const id = SIM.sc; S.db = JSON.parse(SIM.scBase); SIM.v = {}; SIM.st = 0; SIM.errs = 0; SIM.t0 = Date.now(); SIM.fin = null; SIM.seen = simSeen(S.db.zones[SIM.zone]); SIM.sc = id; simGoStep(); }
function simRetry() { if (!SIM.stBase) return; S.db = JSON.parse(SIM.stBase); SIM.v = JSON.parse(SIM.vBase || '{}'); SIM.ok = false; SIM.warn = null; SIM.lastErr = null; const st = simStep(); if (st) simAs(st.u, st.pg); document.querySelectorAll('dialog[open]').forEach(d => { try { d.close(); } catch (e) { /* sessiz */ } }); render(); }
function simNext() {
  const sc = simSc(); if (!sc) return; SIM.st++;
  if (SIM.st >= sc.steps.length) { const ms = Date.now() - SIM.t0; SIM.fin = { ms, errs: SIM.errs }; const d = simLS('done') || {}; const o = d[sc.id] || { n: 0, best: null };
    o.n++; o.best = o.best == null ? ms : Math.min(o.best, ms); o.err = SIM.errs; d[sc.id] = o; simLS('done', d); simKarneAdd(sc.id, o, ms, SIM.errs); render(); return; }
  simGoStep();
}
function simStop() { SIM.sc = null; SIM.fin = null; SIM.warn = null; SIM.lastErr = null; S.page = 'sim'; render(); }
function simTick() {
  const st = simStep(); if (!st || SIM.ok) return; const c = simCtx(); let ok = false;
  try { ok = !!st.ok(c); } catch (e) { ok = false; }
  if (ok) { SIM.ok = true; SIM.warn = null; SIM.lastErr = null; return; }
  let b = null; try { b = st.bad ? st.bad(c) : null; } catch (e) { b = null; }
  if (b && b !== SIM.warn) { SIM.warn = b; SIM.errs++; }
}
const simMs = ms => { const s0 = Math.round(ms / 1000); return Math.floor(s0 / 60) + ':' + String(s0 % 60).padStart(2, '0'); };
const simNavPath = pg => { const n = NAV.find(x => x[1] === pg); return n ? t(n[0]) + ' › ' + t(n[3]) : ''; };
const simAcc = un => DEMO_ACCOUNTS.find(a => a[0] === un) || [un, un];
const simUL = un => { const u = S.db.users.find(x => x.username === un); return simAcc(un)[1] + ' · ' + t(roleLabel(u ? u.role : '')); };

// ----- Kutucuk paneli (sağ altta; telefonda alttan açılır)
function simBox(cls, ic, head, body) { return h('div', { class: 'simbox ' + cls }, h('div', { class: 'sbh' }, icon(ic, 15), h('b', null, head)), body); }
function simDraw() {
  let el = document.getElementById('simcoach');
  const st = simStep(), sc = simSc();
  document.body.classList.toggle('simdock', !!(SIM.on && S.view === 'app' && sc && !SIM.min));
  if (!SIM.on || S.view !== 'app' || (!sc && !SIM.lastErr)) { if (el) el.remove(); return; }
  let nb;
  if (!sc) {
    nb = h('div', { id: 'simcoach', class: 'simcoach lite', role: 'region', 'aria-label': 'Simülasyon kutucukları' },
      simBox('bad', 'alert', 'Platformun uyarısı', h('div', null, h('p', null, SIM.lastErr.msg), h('p', { class: 'sfix' }, h('b', null, 'Ne yapmalısın: '), SIM.lastErr.fix))),
      h('div', { class: 'sfoot' }, h('button', { type: 'button', class: 'small-btn', onclick: () => { SIM.lastErr = null; simDraw(); } }, 'Tamam'), h('button', { type: 'button', class: 'small-btn', onclick: () => { S.page = 'sim'; SIM.lastErr = null; render(); } }, 'Senaryolarla öğren')));
  } else if (SIM.min) {
    nb = h('button', { id: 'simcoach', type: 'button', class: 'simcoach mini', style: '--sc:' + sc.c, onclick: () => { SIM.min = false; simDraw(); } }, icon('sim', 16),
      h('span', null, SIM.fin ? t('Senaryo tamamlandı') : t('Adım') + ' ' + (SIM.st + 1) + ' / ' + sc.steps.length + ' · ' + t(st.ti)), SIM.warn || SIM.lastErr ? h('i', { class: 'sdot' }) : null);
  } else {
    const N = sc.steps.length, i = SIM.fin ? N : SIM.st;
    const head = h('div', { class: 'schd' }, h('span', { class: 'scic' }, icon(sc.ic, 18)), h('div', { class: 'sctt' }, h('span', { class: 'scsub' }, t('Senaryo') + ' · ' + (SIM.fin ? t('tamamlandı') : t('Adım') + ' ' + (i + 1) + ' / ' + N)), h('b', null, sc.ti)),
      h('button', { type: 'button', class: 'iconbtn', title: 'Küçült', 'aria-label': 'Küçült', onclick: () => { SIM.min = true; simDraw(); } }, icon('chev', 16)),
      h('button', { type: 'button', class: 'iconbtn', title: 'Senaryodan çık', 'aria-label': 'Senaryodan çık', onclick: simStop }, icon('x', 16)));
    const prog = h('div', { class: 'scprog' }, sc.steps.map((x, k) => h('i', { class: k < i || (k === i && SIM.ok) ? 'ok' : k === i ? 'on' : '' })));
    let body;
    if (SIM.fin) {
      body = h('div', null, simBox('ok', 'check', 'Senaryo tamamlandı', h('div', null, h('p', null, h('b', null, t('Süre') + ': '), simMs(SIM.fin.ms), ' · ', h('b', null, t('Hata sayısı') + ': '), String(SIM.fin.errs)),
          h('p', { class: 'small' }, SIM.fin.errs ? 'Hatalı adımları yeniden deneyerek daha kısa sürede ve hatasız bitirmeyi dene.' : 'Hatasız bitirdin. Başka bir rolün senaryosunu deneyebilirsin.'))),
        h('ol', { class: 'scsteps' }, sc.steps.map(x => h('li', null, icon('check', 13), h('span', null, x.ti)))),
        h('div', { class: 'sfoot' }, h('button', { type: 'button', class: 'primary', onclick: simRestart }, 'Yeniden dene'), h('button', { type: 'button', onclick: simStop }, 'Başka senaryo')));
    } else {
      const meOK = simMe() === st.u, pgOK = S.page === st.pg;
      body = h('div', null,
        h('div', { class: 'scwho' }, icon('user', 13), h('span', null, h('b', null, t('Bu adımda') + ': '), h('span', { class: 'notr' }, simUL(st.u))), h('br'), icon('grid', 13), h('span', null, h('b', null, t('Menüde') + ': '), simNavPath(st.pg)),
          !(meOK && pgOK) ? h('button', { type: 'button', class: 'small-btn', onclick: () => { simAs(st.u, st.pg); render(); } }, 'Oraya git') : null),
        simBox('do', 'flow', 'Ne yapmalısın', h('p', null, st.do)),
        SIM.ok ? simBox('ok', 'check', 'Doğru', h('div', null, st.expect && SIM.v.exp ? h('p', { class: 'sfix' }, h('b', null, t('Platformun uyarısı') + ': '), SIM.v.exp) : null, h('p', null, st.done), h('button', { type: 'button', class: 'primary', onclick: simNext }, SIM.st + 1 < N ? 'Sonraki adım' : 'Senaryoyu bitir')))
          : SIM.warn ? simBox('bad', 'alert', 'Hata', h('div', null, h('p', null, SIM.warn), h('button', { type: 'button', class: 'primary', onclick: simRetry }, 'Adımı yeniden dene')))
          : SIM.lastErr ? simBox('bad', 'alert', 'Platformun uyarısı', h('div', null, h('p', null, SIM.lastErr.msg), h('p', { class: 'sfix' }, h('b', null, t('Ne yapmalısın') + ': '), SIM.lastErr.fix)))
          : h('p', { class: 'scwait' }, h('i', { class: 'spulse' }), t('Adımı yapmanı bekliyorum; doğru yapınca burası yeşile döner.')),
        h('details', { class: 'scwhy' }, h('summary', null, 'Neden önemli'), h('p', null, st.why)),
        st.hint ? (SIM.hint ? simBox('hint', 'eye', 'İpucu', h('p', null, st.hint)) : h('button', { type: 'button', class: 'linkbtn', onclick: () => { SIM.hint = true; simDraw(); } }, 'İpucu göster')) : null,
        h('div', { class: 'sfoot' }, SIM.warn ? null : h('button', { type: 'button', class: 'small-btn', onclick: simRetry }, 'Adımı yeniden dene'), h('button', { type: 'button', class: 'small-btn', onclick: simRestart }, 'Senaryoyu baştan al'),
          h('span', { class: 'scerr' }, t('Hata sayısı') + ': ' + SIM.errs)));
    }
    nb = h('div', { id: 'simcoach', class: 'simcoach', role: 'region', 'aria-label': 'Simülasyon kutucukları', style: '--sc:' + sc.c }, head, prog, body);
  }
  if (el) el.replaceWith(nb); else document.body.appendChild(nb);
}
// Sıradaki düğmeyi vurgula
function simHl() {
  document.querySelectorAll('.simhl').forEach(x => x.classList.remove('simhl'));
  const st = simStep(); if (!st || SIM.ok || SIM.min) return;
  const main = document.querySelector('main.main'); if (!main) return;
  const nz = x => String(x).replace(/^[\s+]+/, '').replace(/\s*\d+\s*$/, '').trim(), want = st.hl.map(x => nz(t(x)));
  let rows = null; if (st.row) { const key = st.row(simCtx()); if (key) rows = [...main.querySelectorAll('tr, .wo, .card')].filter(r => r.textContent.indexOf(key) >= 0 && !r.querySelector('tr, .wo')); }
  const btns = [...main.querySelectorAll('button, label.filebtn')];
  for (let k = want.length - 1; k >= 0; k--) {
    let hits = btns.filter(x => nz(x.textContent) === want[k]);
    if (rows) { const inRow = hits.filter(x => rows.some(r => r.contains(x))); hits = inRow.length ? inRow : hits.filter(x => !x.closest('tr, .wo')); }
    if (hits.length) { hits.forEach(x => x.classList.add('simhl')); const key = SIM.sc + SIM.st + '|' + S.page + '|' + k; if (SIM.scrolled !== key) { SIM.scrolled = key; try { hits[0].scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'smooth' }); } catch (e) { /* sessiz */ } } return; }
  }
}

// ----- Üst şerit: simülasyondasın, rol seç, baştan al, çık
function simBar() {
  const me = simMe(), acc = simAccts();
  const sel = h('select', { class: 'simrole', 'aria-label': 'Rol', onchange: ev => { if (simAs(ev.target.value)) { S.page = landingPage(); render(); } } },
    acc.map(a => { const u = S.db.users.find(x => x.username === a[0]); return h('option', { value: a[0], selected: a[0] === me ? true : null, class: 'notr' }, a[1] + ' · ' + t(roleLabel(u.role))); }));
  const ds = SIM_SETS.find(x => x.k === SIM.set) || SIM_SETS[0];
  return h('div', { class: 'simbar', role: 'region', 'aria-label': 'Simülasyon alanı' },
    h('span', { class: 'simtag' }, icon('sim', 15), h('b', null, 'Simülasyon alanı')),
    h('span', { class: 'simnote' }, t('Veri') + ': ' + t(ds.ti) + ' · ' + t('yaptıkların yalnız bu kopyada kalır')),
    h('label', { class: 'simrl' }, h('span', null, 'Rol'), sel),
    h('span', { class: 'sp' }),
    h('button', { type: 'button', class: 'small-btn', onclick: () => { S.page = 'sim'; S.sel = null; render(); } }, 'Senaryolar'),
    h('button', { type: 'button', class: 'small-btn', onclick: async () => { if (await confirmDialog('Simülasyon verisi başa dönsün mü? Yalnız senin kopyan sıfırlanır; ortak demo değişmez.', 'Baştan al')) simReset(); } }, icon('refresh', 14), h('span', null, 'Baştan al')),
    h('button', { type: 'button', class: 'small-btn primary', onclick: simExit }, 'Simülasyondan çık'));
}
{ const _sh = shell; shell = function () { const v = _sh.apply(this, arguments); if (!SIM.on) return v;
  try { v.classList.add('simon'); const c = v.querySelector('.content'), m = c && c.querySelector('main'); if (m) c.insertBefore(simBar(), m);
    v.querySelectorAll('.livechip').forEach(x => x.remove()); v.querySelectorAll('.pagebar button').forEach(b => { if (b.getAttribute('aria-label') === t('Demoyu sıfırla')) b.remove(); }); } catch (e) { if (window.console) console.warn('sim', e); }
  return v; }; }
{ const _rs = render; render = function () { simPerm(); const r = _rs.apply(this, arguments); try { simTick(); simDraw(); simHl(); } catch (e) { if (window.console) console.warn('sim', e); } return r; }; }

// Bazı işlemler ekranı yeniden çizmeden veri değiştirir: adım kontrolü kısa aralıkla da çalışır
setInterval(() => { if (!SIM.on || !SIM.sc || SIM.fin || SIM.ok || S.view !== 'app') return; const w = SIM.warn, e = SIM.errs; try { simTick(); } catch (x) { return; } if (SIM.ok || SIM.warn !== w || SIM.errs !== e) { simDraw(); simHl(); } }, 700);
// ----- Simülasyon karnesi (v145): tamamlanan senaryo ortak depoya yazılır (yalnız sonuç: kim, hangi senaryo, süre, hata; simülasyon verisi yazılmaz). Yönetici kimin hangi senaryoyu geçtiğini görür.
const SIM_KR = { rows: null, sub: false, vid: null, names: {}, nameT: 0 };
const SIM_MGR = ['platform', 'super_admin', 'zone_admin', 'operator', 'auditor'];
function simKrLocal(v) { try { if (v === undefined) return JSON.parse(localStorage.getItem('osb.sim.karne') || '{}') || {}; localStorage.setItem('osb.sim.karne', JSON.stringify(v)); } catch (e) { return {}; } return null; }
function simKrMerge(a, b) { const o = Object.assign({}, a || {}); Object.keys(b || {}).forEach(k => { const x = b[k]; if (x && (!o[k] || String(x.at || '') >= String(o[k].at || ''))) o[k] = x; }); return o; }
const simKrRows = () => simKrMerge(simKrLocal(), SIM_KR.rows);
(async () => { try { if (!(window.claude && claude.use)) return; const u = await claude.use('user'); if (u && typeof u.id === 'function') SIM_KR.vid = await u.id(); } catch (e) { /* kimlik yok: demo hesabıyla kaydedilir */ } })();
function simKrSub() {
  if (SIM_KR.sub || !SH.db) return; SIM_KR.sub = true;
  try { SH.db.doc('shared/simkarne').onSnapshot(sn => { SIM_KR.rows = sn.exists ? ((sn.data() || {}).rows || {}) : {}; if (S.view === 'app' && S.page === 'sim') render(); }, () => { SIM_KR.sub = false; }); } catch (e) { SIM_KR.sub = false; }
}
async function simKrNames(ids) {
  if (!ids.length || Date.now() - SIM_KR.nameT < 30000) return; SIM_KR.nameT = Date.now();
  try { const u = await claude.use('user'); if (!u || typeof u.profiles !== 'function') return; const ps = await u.profiles(ids); let ch = false;
    ids.forEach(id => { const n = ps && ps[id] && ps[id].name; if (n && SIM_KR.names[id] !== n) { SIM_KR.names[id] = n; ch = true; } }); if (ch && S.page === 'sim') render(); } catch (e) { /* ad çözülmezse demo hesabı adı görünür */ }
}
async function simKarneAdd(id, o, ms, errs) {
  const w = SIM.who || {}; if (!w.uid) return;
  const k = (SIM_KR.vid || ('u:' + w.uid)) + '|' + w.un + '|' + id;
  const r = { vid: SIM_KR.vid || '', uid: w.uid, un: w.un, name: w.name, role: w.role, sc: id, n: 1, best: ms, last: ms, err: errs, at: nowStr() };
  const L = simKrLocal(), p0 = L[k]; if (p0) { r.n = (p0.n || 0) + 1; r.best = Math.min(ms, p0.best || ms); } L[k] = r; simKrLocal(L);
  if (!SH.db || !SH.write) return;
  try { const d = SH.db.doc('shared/simkarne'), sn = await d.get(), cur = sn.exists ? ((sn.data() || {}).rows || {}) : {}, p = cur[k];
    if (p) { r.n = Math.max(r.n, (p.n || 0) + 1); r.best = Math.min(r.best, p.best || r.best); }
    cur[k] = r; await d.set({ rows: cur, at: nowStr() }); SIM_KR.rows = cur; } catch (e) { /* ortak depo yazılamazsa sonuç bu tarayıcıda kalır */ }
}
function simIsMgr() { const role = SIM.on && SIM.who ? SIM.who.role : ((S.db.users.find(u => u.id === S.userId) || {}).role || S.role); return SIM_MGR.indexOf(role) >= 0; }
function simKarne() {
  simKrSub();
  const all = simKrRows(), L = Object.keys(all).map(k => all[k]).filter(x => x && x.sc && SIM_SC.some(s => s.id === x.sc));
  const vids = [...new Set(L.map(x => x.vid).filter(Boolean))]; if (vids.length) simKrNames(vids);
  const scT = id => { const s = SIM_SC.find(x => x.id === id); return s ? t(s.ti) : id; };
  const ppl = {}; L.forEach(x => { const pk = (x.vid || 'u:' + x.uid) + '|' + x.un; (ppl[pk] = ppl[pk] || { vid: x.vid, un: x.un, name: x.name, role: x.role, rows: [] }).rows.push(x); });
  const P = Object.keys(ppl).map(k => ppl[k]).sort((a, b) => b.rows.length - a.rows.length || String(a.name).localeCompare(String(b.name)));
  const who = p => h('div', null, h('b', { class: 'notr' }, (p.vid && SIM_KR.names[p.vid]) || p.name || p.un), h('div', { class: 'small muted' }, h('span', { class: 'notr' }, p.un), ' · ', t(roleLabel(p.role))));
  const last = p => p.rows.reduce((m, x) => String(x.at) > m ? String(x.at) : m, '');
  return [h('h3', null, 'Simülasyon karnesi'), h('div', { class: 'simkarne' },
    h('p', { class: 'small muted' }, 'Kim hangi senaryoyu kaç kez, ne kadar sürede ve kaç hatayla bitirdi. Karneye yalnız sonuç yazılır; simülasyonda yapılan işler yazılmaz. Bu bölümü yalnız yöneticiler görür.'),
    h('div', { class: 'simkpi' },
      h('div', null, h('b', null, String(P.length)), h('span', { class: 'small muted' }, t('kişi'))),
      h('div', null, h('b', null, String(L.reduce((s, x) => s + (x.n || 1), 0))), h('span', { class: 'small muted' }, t('tamamlama'))),
      h('div', null, h('b', null, String(L.filter(x => !x.err).length)), h('span', { class: 'small muted' }, t('hatasız son deneme')))),
    P.length ? table([{ label: 'Kişi', render: who },
      { label: 'Geçtiği senaryolar', render: p => h('div', { class: 'simkchips' }, SIM_SC.map(s => { const x = p.rows.find(r => r.sc === s.id);
        return h('span', { class: 'simkc' + (x ? (x.err ? ' warn' : ' ok') : ''), title: x ? t('Tamamlandı') + ' · ' + (x.n || 1) + ' · ' + t('en iyi süre') + ' ' + simMs(x.best) + ' · ' + t('Hata sayısı') + ': ' + x.err : t('Henüz yok') }, x ? icon('check', 11) : null, t(s.ti)); })) },
      { label: 'Senaryo', num: true, render: p => p.rows.length + ' / ' + SIM_SC.length },
      { label: 'Son deneme', render: p => last(p) }], P, '')
      : h('p', { class: 'muted' }, 'Henüz tamamlanan senaryo yok. Ekipten biri bir senaryoyu bitirince burada görünür.'),
    P.length ? h('details', { class: 'scwhy' }, h('summary', null, 'Ayrıntı: senaryo bazında'),
      table([{ label: 'Kişi', render: x => h('span', { class: 'notr' }, (x.vid && SIM_KR.names[x.vid]) || x.name || x.un) }, { label: 'Senaryo', render: x => scT(x.sc) }, { label: 'Kaç kez', key: 'n', num: true },
        { label: 'En iyi süre', num: true, render: x => simMs(x.best) }, { label: 'Son hata sayısı', num: true, render: x => String(x.err) }, { label: 'Tarih', key: 'at' }],
      L.slice().sort((a, b) => String(b.at).localeCompare(String(a.at))), '')) : null)];
}
// ----- Sayfa
function simPage() {
  const saved = !SIM.on ? simLS('db') : null, done = simLS('done') || {};
  const enter = k => { if (SIM.on) simReset(k); else { simEnter(k); render(); } };
  const ds = SIM_SETS.find(x => x.k === SIM.set) || SIM_SETS[0];
  return h('div', { class: 'simpg' },
    h('h2', null, 'Simülasyon alanı'),
    h('p', { class: 'muted' }, 'Platformu gerçek kayıtlara ve ortak demoya dokunmadan dene. Her kullanıcı kendi kopyasında çalışır; her rolü deneyebilirsin. Yanlış yapınca kutucuklar ne olduğunu ve ne yapman gerektiğini söyler. İstediğin kadar baştan alabilirsin.'),
    SIM.on ? h('div', { class: 'msg ok' }, icon('sim', 15), ' ', t('Şu an simülasyondasın') + ' · ' + t('Veri') + ': ' + t(ds.ti) + '. ', t('Üstteki şeritten rol değiştirebilir, baştan alabilir ya da çıkabilirsin.')) : null,
    h('h3', null, 'Senaryolar: işi adım adım öğren'),
    h('div', { class: 'simgrid' }, SIM_SC.map(sc => { const d = done[sc.id];
      return h('div', { class: 'simcard', style: '--sc:' + sc.c }, h('div', { class: 'scth' }, h('span', { class: 'scic' }, icon(sc.ic, 18)), h('b', null, sc.ti), d ? badge(t('Tamamlandı') + ' · ' + d.n, 'is-paid') : null),
        h('p', { class: 'small' }, sc.tx), h('p', { class: 'small muted' }, icon('users', 12), ' ', sc.who),
        h('div', { class: 'scmeta' }, h('span', { class: 'small muted' }, sc.steps.length + ' ' + t('adım') + ' · ~' + sc.dur.replace(' dk', ' ' + t('dk')) + (d && d.best ? ' · ' + t('en iyi süre') + ' ' + simMs(d.best) : '')),
          h('button', { type: 'button', class: 'primary', onclick: () => simStart(sc.id) }, d ? 'Yeniden başlat' : 'Başlat'))); })),
    h('h3', null, 'Veriyle serbest dene'),
    h('p', { class: 'small muted' }, 'Senaryo olmadan da girip istediğin rolle istediğin işi deneyebilirsin. Platform bir işlemi durdurursa uyarı, açıklamasıyla kutucukta görünür.'),
    h('div', { class: 'simgrid' }, SIM_SETS.map(x => h('div', { class: 'simcard' }, h('div', { class: 'scth' }, h('span', { class: 'scic' }, icon(x.ic, 18)), h('b', null, x.ti), SIM.on && SIM.set === x.k ? badge('Şu an bu veride', 'ps-devam') : null),
      h('p', { class: 'small' }, x.tx), h('div', { class: 'scmeta' }, h('span'), h('button', { type: 'button', class: SIM.on ? '' : 'primary', onclick: () => enter(x.k) }, SIM.on ? 'Bu veriyle baştan al' : 'Simülasyona gir'))))),
    saved && saved.db ? h('div', { class: 'toolbar' }, h('span', { class: 'small muted' }, t('Kayıtlı simülasyonun var') + ' (' + (saved.at || '') + ')'), h('button', { type: 'button', onclick: () => { simEnter('resume'); render(); } }, 'Kaldığın yerden devam et'),
      h('button', { type: 'button', class: 'ghost', onclick: () => { simLS('db', null); render(); } }, 'Kaydı sil')) : null,
    simIsMgr() ? simKarne() : null,
    h('h3', null, 'Kutucuklar ne söyler'),
    h('div', { class: 'simhow' },
      simBox('do', 'flow', 'Ne yapmalısın', h('p', { class: 'small' }, 'Adımda hangi rolle, menünün neresinde, hangi düğmeye basacağını söyler. Sıradaki düğme ekranda yanıp söner.')),
      simBox('ok', 'check', 'Doğru', h('p', { class: 'small' }, 'Adımı doğru yapınca ne olduğunu açıklar ve sonraki adımı açar.')),
      simBox('bad', 'alert', 'Hata', h('p', { class: 'small' }, 'Yanlış düğmeye ya da yanlış seçime ne yol açtığını ve nasıl düzelteceğini söyler. Platformun kendi uyarıları da burada açıklanır.')),
      simBox('hint', 'refresh', 'Yeniden dene', h('p', { class: 'small' }, '“Adımı yeniden dene” yalnız o adımı, “Senaryoyu baştan al” bütün senaryoyu geri alır. Ortak demo hiç değişmez.'))));
}
PAGES.sim = simPage;

{ const css = `
.simbar { display: flex; flex-wrap: wrap; align-items: center; gap: .45rem .7rem; margin: 0 0 .6rem; padding: .45rem .7rem; border-radius: 12px; background: color-mix(in srgb, #8a63d2 11%, var(--surface)); border: 1px dashed color-mix(in srgb, #8a63d2 55%, var(--line)); font-size: .84rem; }
.simbar .simtag { display: inline-flex; align-items: center; gap: .35rem; color: #6d4bb8; }
.simbar .simnote { color: var(--muted); }
.simbar .simrl { display: inline-flex; align-items: center; gap: .35rem; }
.simbar .simrl select { max-width: 260px; font-size: .82rem; padding: .2rem .4rem; }
.simbar .sp { flex: 1; }
.simbar button { display: inline-flex; align-items: center; gap: .3rem; }
.shell.simon .main { outline: 2px dashed color-mix(in srgb, #8a63d2 28%, transparent); outline-offset: -2px; border-radius: 10px; }
.simcoach { position: fixed; right: 16px; bottom: 74px; z-index: 70; width: min(380px, calc(100vw - 24px)); max-height: min(78vh, 640px); overflow: auto; background: var(--surface); border: 1px solid color-mix(in srgb, var(--sc, #8a63d2) 45%, var(--line)); border-radius: 16px; box-shadow: 0 14px 40px rgba(16,32,48,.24); padding: .7rem .8rem .75rem; font-size: .86rem; }
.simcoach.lite { width: min(340px, calc(100vw - 24px)); }
.simcoach.mini { width: auto; max-width: calc(100vw - 24px); display: inline-flex; align-items: center; gap: .45rem; padding: .5rem .85rem; border-radius: 999px; cursor: pointer; font: inherit; font-size: .84rem; color: var(--ink); }
.simcoach.mini .sdot { width: 9px; height: 9px; border-radius: 50%; background: var(--bad); }
.simcoach .schd { display: flex; align-items: center; gap: .5rem; }
.simcoach .scic, .simcard .scic { display: inline-grid; place-items: center; width: 30px; height: 30px; border-radius: 9px; color: var(--sc, #8a63d2); background: color-mix(in srgb, var(--sc, #8a63d2) 13%, transparent); flex: none; }
.simcoach .sctt { flex: 1; min-width: 0; line-height: 1.2; } .simcoach .sctt b { display: block; }
.simcoach .scsub { font-size: .72rem; color: var(--muted); text-transform: uppercase; letter-spacing: .04em; }
.simcoach .scprog { display: flex; gap: 4px; margin: .55rem 0 .5rem; } .simcoach .scprog i { flex: 1; height: 5px; border-radius: 3px; background: var(--line); }
.simcoach .scprog i.on { background: color-mix(in srgb, var(--sc, #8a63d2) 55%, var(--line)); } .simcoach .scprog i.ok { background: var(--ok); }
.simcoach .scwho { font-size: .8rem; color: var(--ink2); background: var(--surface2); border-radius: 10px; padding: .4rem .55rem; margin-bottom: .45rem; line-height: 1.6; }
.simcoach .scwho .ico { vertical-align: -2px; margin-right: .2rem; color: var(--muted); } .simcoach .scwho button { margin-left: .3rem; }
.simbox { border-radius: 11px; padding: .45rem .6rem .5rem; margin: .4rem 0; border: 1px solid transparent; }
.simbox .sbh { display: flex; align-items: center; gap: .35rem; font-size: .76rem; text-transform: uppercase; letter-spacing: .04em; margin-bottom: .15rem; }
.simbox p { margin: .2rem 0; } .simbox button { margin-top: .35rem; }
.simbox.do { background: color-mix(in srgb, #3567b7 10%, transparent); border-color: color-mix(in srgb, #3567b7 30%, transparent); } .simbox.do .sbh { color: #3567b7; }
.simbox.ok { background: color-mix(in srgb, var(--ok) 12%, transparent); border-color: color-mix(in srgb, var(--ok) 35%, transparent); } .simbox.ok .sbh { color: var(--ok); }
.simbox.bad { background: color-mix(in srgb, var(--bad) 10%, transparent); border-color: color-mix(in srgb, var(--bad) 35%, transparent); } .simbox.bad .sbh { color: var(--bad); }
.simbox.hint { background: color-mix(in srgb, var(--warn) 12%, transparent); border-color: color-mix(in srgb, var(--warn) 35%, transparent); } .simbox.hint .sbh { color: color-mix(in srgb, var(--warn) 70%, var(--ink)); }
.simbox .sfix { font-size: .82rem; }
.simcoach .scwait { display: flex; align-items: center; gap: .45rem; color: var(--muted); font-size: .8rem; margin: .45rem 0; }
.simcoach .spulse { width: 9px; height: 9px; border-radius: 50%; background: var(--sc, #8a63d2); animation: simp 1.4s ease-in-out infinite; flex: none; }
.simkpi { display: flex; flex-wrap: wrap; gap: .6rem; margin: .3rem 0 .7rem; }
.simkpi > div { display: flex; flex-direction: column; flex: 1 1 90px; max-width: 200px; padding: .5rem .8rem; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }
.simkpi b { font-size: 1.3rem; }
.simkchips { display: flex; flex-wrap: wrap; gap: .3rem; }
.simkc { display: inline-flex; align-items: center; gap: .2rem; padding: .1rem .45rem; border-radius: 999px; font-size: .74rem; border: 1px dashed var(--line); color: var(--muted); }
.simkc.ok { border-style: solid; border-color: color-mix(in srgb, var(--ok, #2f8f5b) 50%, var(--line)); color: var(--ink); background: color-mix(in srgb, var(--ok, #2f8f5b) 10%, transparent); }
.simkc.warn { border-style: solid; border-color: color-mix(in srgb, #b7791f 50%, var(--line)); color: var(--ink); background: color-mix(in srgb, #b7791f 10%, transparent); }
@keyframes simp { 0%, 100% { opacity: .25; } 50% { opacity: 1; } }
.simcoach .scwhy { margin: .3rem 0; font-size: .82rem; } .simcoach .scwhy summary { cursor: pointer; color: var(--muted); } .simcoach .scwhy p { margin: .25rem 0 0; }
.simcoach .linkbtn { opacity: 1; background: none; border: 0; padding: 0; color: #3567b7; cursor: pointer; font: inherit; font-size: .82rem; text-decoration: underline; }
.simcoach .sfoot { display: flex; flex-wrap: wrap; align-items: center; gap: .35rem; margin-top: .5rem; padding-top: .45rem; border-top: 1px solid var(--line2); }
.simcoach .scerr { margin-left: auto; font-size: .76rem; color: var(--muted); }
.simcoach .scsteps { margin: .3rem 0; padding-left: 0; list-style: none; font-size: .82rem; } .simcoach .scsteps li { display: flex; gap: .35rem; align-items: center; padding: .1rem 0; } .simcoach .scsteps .ico { color: var(--ok); }
.simhl { outline: 3px solid #8a63d2 !important; outline-offset: 2px; animation: simhl 1.3s ease-in-out infinite; position: relative; z-index: 1; }
@keyframes simhl { 0%, 100% { box-shadow: 0 0 0 0 rgba(138,99,210,.55); } 50% { box-shadow: 0 0 0 7px rgba(138,99,210,0); } }
.simpg .simgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: .6rem; margin: .4rem 0 .6rem; }
.simpg .simcard { border: 1px solid var(--line); border-radius: 13px; padding: .6rem .7rem; background: color-mix(in srgb, var(--surface) 70%, transparent); display: flex; flex-direction: column; gap: .15rem; min-width: 0; }
.simpg .simcard p { margin: .15rem 0; } .simpg .scth { display: flex; align-items: center; gap: .5rem; flex-wrap: wrap; } .simpg .scth b { flex: 1; min-width: 0; }
.simpg .scmeta { display: flex; align-items: center; justify-content: space-between; gap: .5rem; margin-top: auto; padding-top: .35rem; flex-wrap: wrap; }
.simpg .simhow { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: .5rem; }
.simpg .msg .ico { vertical-align: -2px; }
body.turon .simcoach { display: none; }
@media (min-width: 1100px) { body.simdock .content { margin-right: 372px; } body.simdock .simcoach { width: 356px; } body.simdock .simcoach { top: 64px; bottom: auto; max-height: calc(100vh - 150px); } }
@media (max-width: 640px) {
  .simcoach { right: 8px; left: 8px; bottom: 8px; width: auto; max-height: 55vh; border-radius: 14px; }
  .simcoach.mini { left: auto; bottom: 74px; }
  .simbar .simnote { flex-basis: 100%; order: 5; font-size: .76rem; }
  .simbar .simrl select { max-width: 190px; }
  .main { padding-bottom: 46vh; }
}`; document.head.appendChild(h('style', null, css)); }

{ const TRS = {
  "Sözleşme yenileme ve imza": ["Contract renewal and signature", "Продление договора и подпись", "Shartnomani uzaytirish va imzolash"],
  "Hukuk → Bölge müdürü → Kiracı firma": ["Legal → Zone manager → Tenant company", "Юрист → Директор зоны → Компания-арендатор", "Huquq → Hudud direktori → Ijarachi korxona"],
  "Süresi dolan kira sözleşmesini yenilersin; imzasız sözleşmenin neden onaylanamadığını görürsün.": ["You renew an expiring lease and see why an unsigned contract cannot be approved.", "Вы продлеваете истекающий договор аренды и видите, почему неподписанный договор нельзя утвердить.", "Muddati tugayotgan ijara shartnomasini uzaytirasiz va imzolanmagan shartnoma nega tasdiqlanmasligini ko‘rasiz."],
  "Yenileme taslağı hazırla": ["Prepare the renewal draft", "Подготовьте проект продления", "Uzaytirish loyihasini tayyorlang"],
  "Sözleşmeler listesinde Yulduz Oziq-ovqat LLC satırında “Yenileme taslağı”na bas. Dayanak olarak yenileme talebi seçili gelir; “Talebe binaen devam et”. Sonraki pencerede tarih ve tutarı olduğu gibi bırak ve “Taslağı hazırla”.": ["In the Contracts list, press “Renewal draft” on the Yulduz Oziq-ovqat LLC row. The renewal request is preselected as the basis; press “Continue on request”. In the next window leave the dates and amount as they are and press “Prepare draft”.", "В списке «Договоры» в строке Yulduz Oziq-ovqat LLC нажмите «Проект продления». Основанием уже выбрана заявка на продление; нажмите «Продолжить по заявке». В следующем окне оставьте даты и сумму как есть и нажмите «Подготовить проект».", "Shartnomalar ro‘yxatida Yulduz Oziq-ovqat LLC qatorida «Uzaytirish loyihasi»ni bosing. Asos sifatida uzaytirish arizasi tanlangan; «Ariza asosida davom etish»ni bosing. Keyingi oynada sana va summani o‘zgartirmay «Loyihani tayyorlash»ni bosing."],
  "Her sözleşme işlemi bir talebe ya da karara dayanır. Dayanak kayda geçer ve denetimde ilk sorulan şeydir.": ["Every contract action rests on a request or decision. The basis is recorded and it is the first thing an audit asks for.", "Каждое действие с договором опирается на заявку или решение. Основание фиксируется, и аудит спрашивает его первым.", "Har bir shartnoma amali ariza yoki qarorga asoslanadi. Asos qayd etiladi va tekshiruvda birinchi so‘raladi."],
  "Satırı bulmak için listede firma adına bak; düğme satırın sağında.": ["Look for the company name in the list; the button is on the right of the row.", "Найдите название компании в списке; кнопка справа в строке.", "Ro‘yxatdan korxona nomini toping; tugma qatorning o‘ng tomonida."],
  "Yenileme taslağı hazırlandı ve bölge müdürünün onay listesine düştü.": ["The renewal draft is ready and is in the zone manager’s approval list.", "Проект продления готов и попал в список на утверждение директора зоны.", "Uzaytirish loyihasi tayyor va hudud direktorining tasdiq ro‘yxatiga tushdi."],
  "Onaylamayı dene": ["Try to approve", "Попробуйте утвердить", "Tasdiqlashga urinib ko‘ring"],
  "Sözleşmeler listesinde Yulduz Oziq-ovqat LLC’nin “Onay bekliyor” durumundaki taslağında “Onayla”ya bas ve platformun ne dediğini oku.": ["In the Contracts list, press “Approve” on Yulduz Oziq-ovqat LLC’s draft with status “Awaiting approval” and read what the platform says.", "В списке «Договоры» нажмите «Утвердить» у проекта Yulduz Oziq-ovqat LLC со статусом «Ожидает утверждения» и прочитайте, что скажет платформа.", "Shartnomalar ro‘yxatida Yulduz Oziq-ovqat LLC ning «Tasdiq kutilmoqda» holatidagi loyihasida «Tasdiqlash»ni bosing va platforma nima deyishini o‘qing."],
  "Platform firma imzası olmayan sözleşmeyi onaylatmaz. Bu bir hata değil, kontrol: imzasız sözleşme hukuken geçersizdir.": ["The platform does not let a contract without the company’s signature be approved. This is a control, not a fault: an unsigned contract is legally void.", "Платформа не даёт утвердить договор без подписи компании. Это не ошибка, а контроль: неподписанный договор юридически недействителен.", "Platforma korxona imzosi bo‘lmagan shartnomani tasdiqlatmaydi. Bu xato emas, nazorat: imzolanmagan shartnoma huquqan haqiqiy emas."],
  "Platform onayı durdurdu: firma henüz imzalamadı. Sıradaki iş, firmanın kendi portalından imzalaması.": ["The platform stopped the approval: the company has not signed yet. Next, the company signs from its own portal.", "Платформа остановила утверждение: компания ещё не подписала. Далее компания подписывает в своём портале.", "Platforma tasdiqni to‘xtatdi: korxona hali imzolamagan. Keyingi ish: korxona o‘z portalidan imzolaydi."],
  "Firma olarak imzala": ["Sign as the company", "Подпишите от имени компании", "Korxona sifatida imzolang"],
  "Firma portalında sözleşme taslağının yanındaki “E-IMZO ile imzala”ya bas. PIN koduna 4 rakam yaz (ör. 1234) ve “İmzala”.": ["In the company portal, press “Sign with E-IMZO” next to the contract draft. Enter 4 digits as the PIN (e.g. 1234) and press “Sign”.", "В портале компании нажмите «Подписать через E-IMZO» рядом с проектом договора. Введите 4 цифры PIN-кода (напр. 1234) и нажмите «Подписать».", "Korxona portalida shartnoma loyihasi yonidagi «E-IMZO bilan imzolash»ni bosing. PIN kodga 4 ta raqam yozing (masalan 1234) va «Imzolash»ni bosing."],
  "Firma imzasını kendi E-IMZO anahtarıyla, kendi portalından atar; onun yerine kimse imzalayamaz.": ["The company signs with its own E-IMZO key from its own portal; nobody can sign on its behalf.", "Компания подписывает своим ключом E-IMZO в своём портале; никто не может подписать за неё.", "Korxona o‘z E-IMZO kaliti bilan o‘z portalidan imzolaydi; uning o‘rniga hech kim imzolay olmaydi."],
  "Simülasyonda gerçek E-IMZO yok; herhangi bir PIN kabul edilir.": ["There is no real E-IMZO in the simulation; any PIN is accepted.", "В симуляции нет настоящего E-IMZO; подходит любой PIN.", "Simulyatsiyada haqiqiy E-IMZO yo‘q; istalgan PIN qabul qilinadi."],
  "Firma imzaladı. Taslak bölge müdürünün onayına hazır.": ["The company signed. The draft is ready for the zone manager’s approval.", "Компания подписала. Проект готов к утверждению директором зоны.", "Korxona imzoladi. Loyiha hudud direktori tasdig‘iga tayyor."],
  "Gerekçeyle onayla": ["Approve with a reason", "Утвердите с обоснованием", "Asos bilan tasdiqlang"],
  "Aynı taslakta yeniden “Onayla”ya bas. Gerekçeye neden onayladığını en az 15 karakterle yaz (ör. “Yenileme talebi ve kira şartları uygun”), “Gerekçeyle onayla”, sonra kendi PIN’ini girip “İmzala”.": ["Press “Approve” on the same draft again. In the reason, write why you approve in at least 15 characters (e.g. “Renewal request and lease terms are in order”), press “Approve with reason”, then enter your own PIN and press “Sign”.", "Снова нажмите «Утвердить» у того же проекта. В обосновании напишите не менее 15 символов, почему вы утверждаете (напр. «Заявка на продление и условия аренды в порядке»), нажмите «Утвердить с обоснованием», затем введите свой PIN и нажмите «Подписать».", "Shu loyihada yana «Tasdiqlash»ni bosing. Asosga nega tasdiqlayotganingizni kamida 15 belgida yozing (masalan «Uzaytirish arizasi va ijara shartlari to‘g‘ri»), «Asos bilan tasdiqlash»ni bosing, so‘ng o‘z PIN kodingizni kiritib «Imzolash»ni bosing."],
  "Gerekçe ve iki imza sözleşmeyi geçerli kılar. Yeni sözleşme yürürlüğe girer, eskisi kendiliğinden kapanır.": ["The reason and both signatures make the contract valid. The new contract takes effect and the old one closes automatically.", "Обоснование и две подписи делают договор действительным. Новый договор вступает в силу, старый закрывается автоматически.", "Asos va ikki imzo shartnomani haqiqiy qiladi. Yangi shartnoma kuchga kiradi, eskisi avtomatik yopiladi."],
  "Gerekçe kısa olursa platform kaydetmez ve nedenini söyler.": ["If the reason is too short, the platform does not save and tells you why.", "Если обоснование слишком короткое, платформа не сохранит и объяснит почему.", "Asos qisqa bo‘lsa, platforma saqlamaydi va sababini aytadi."],
  "Taslağı reddettin. Firma imzaladı ve talep uygun; bu adımda onaylanmalıydı. “Adımı yeniden dene” ile geri al.": ["You rejected the draft. The company signed and the request is in order; it should have been approved here. Undo it with “Retry step”.", "Вы отклонили проект. Компания подписала, заявка в порядке; на этом шаге его нужно было утвердить. Отмените через «Повторить шаг».", "Loyihani rad etdingiz. Korxona imzolagan va ariza to‘g‘ri; bu qadamda tasdiqlanishi kerak edi. «Qadamni qayta urinish» bilan qaytaring."],
  "Yeni sözleşme yürürlüğe girdi; eski sözleşme “Süresi doldu” oldu ve teminat teyidi bankaya gönderildi.": ["The new contract took effect; the old one is now “Expired” and the guarantee confirmation was sent to the bank.", "Новый договор вступил в силу; старый получил статус «Истёк», подтверждение гарантии отправлено в банк.", "Yangi shartnoma kuchga kirdi; eskisi «Muddati tugagan» bo‘ldi va kafolat tasdig‘i bankka yuborildi."],
  "İşe alım ve izin": ["Hiring and leave", "Приём на работу и отпуск", "Ishga qabul va ta’til"],
  "İK ve muhasebe": ["HR and accounting", "Кадры и бухгалтерия", "Kadrlar va buxgalteriya"],
  "Yeni personeli kaydeder, ona izin açar ve izni onaylarsın; izin puantaja kendiliğinden işlenir.": ["You register a new employee, open a leave for them and approve it; the leave goes into the timesheet automatically.", "Вы оформляете нового сотрудника, открываете ему отпуск и утверждаете его; отпуск автоматически попадает в табель.", "Yangi xodimni qayd etasiz, unga ta’til ochasiz va tasdiqlaysiz; ta’til tabelga avtomatik tushadi."],
  "Yeni personel ekle": ["Add a new employee", "Добавьте нового сотрудника", "Yangi xodim qo‘shing"],
  "“Personel” sekmesinde “+ Personel”e bas. Ad soyad “Malika Tursunova”, görev “Ön muhasebe uzmanı”, çalıştığı yer Şirket merkezi, brüt maaş 1200 yaz ve Kaydet.": ["On the “Staff” tab press “+ Staff”. Name “Malika Tursunova”, position “Junior accountant”, workplace Head office, gross salary 1200, then Save.", "На вкладке «Персонал» нажмите «+ Сотрудник». ФИО «Malika Tursunova», должность «Младший бухгалтер», место работы — головной офис, оклад брутто 1200, затем «Сохранить».", "«Xodimlar» varag‘ida «+ Xodim»ni bosing. F.I.Sh. «Malika Tursunova», lavozim «Kichik buxgalter», ish joyi Bosh ofis, yalpi maosh 1200, so‘ng Saqlash."],
  "Personel kaydı açılınca kişi puantaja ve bordroya kendiliğinden girer; ayrıca liste tutulmaz.": ["Once the employee record exists, the person enters the timesheet and payroll automatically; no separate list is kept.", "После создания карточки сотрудник автоматически попадает в табель и ведомость; отдельный список не нужен.", "Xodim qaydi ochilgach, u tabel va oylik vedomostiga avtomatik kiradi; alohida ro‘yxat yuritilmaydi."],
  "Brüt maaş zorunlu alan.": ["Gross salary is required.", "Оклад брутто обязателен.", "Yalpi maosh majburiy maydon."],
  "Personel kaydı açıldı; bu aydan itibaren puantaj ve bordroda görünür.": ["The employee record is created; from this month on they appear in the timesheet and payroll.", "Карточка сотрудника создана; с этого месяца он виден в табеле и ведомости.", "Xodim qaydi ochildi; shu oydan boshlab tabel va vedomostda ko‘rinadi."],
  "İzin talebi aç": ["Open a leave request", "Откройте заявку на отпуск", "Ta’til arizasini oching"],
  "“İzinler” sekmesinde “+ İzin talebi”ne bas. Personel listesinden yeni eklediğin kişiyi seç, tür Yıllık izin kalsın, başlangıç ve bitiş tarihini seç, Kaydet.": ["On the “Leave” tab press “+ Leave request”. Pick the person you just added from the staff list, keep the type Annual leave, choose start and end dates, then Save.", "На вкладке «Отпуска» нажмите «+ Заявка на отпуск». Выберите в списке только что добавленного сотрудника, тип оставьте «Ежегодный отпуск», выберите даты начала и окончания и сохраните.", "«Ta’tillar» varag‘ida «+ Ta’til arizasi»ni bosing. Xodimlar ro‘yxatidan hozir qo‘shgan kishini tanlang, turi Yillik ta’til qolsin, boshlanish va tugash sanasini tanlab Saqlang."],
  "İzin yazılı talep ve onayla kullanılır; onaylanan gün puantajda izin olarak işaretlenir ve maaş hesabına doğru girer.": ["Leave is taken on a written request and approval; approved days are marked as leave in the timesheet and enter the salary calculation correctly.", "Отпуск оформляется по письменной заявке и утверждению; утверждённые дни отмечаются в табеле и правильно попадают в расчёт зарплаты.", "Ta’til yozma ariza va tasdiq bilan olinadi; tasdiqlangan kunlar tabelda ta’til deb belgilanadi va maosh hisobiga to‘g‘ri kiradi."],
  "Personel listesi ilk kişiyle açılır; yeni kişiyi seçmeyi unutma. Bitiş başlangıçtan önce olursa platform kaydetmez.": ["The staff list opens on the first person; remember to pick the new one. If the end is before the start, the platform will not save.", "Список сотрудников открывается на первом человеке; не забудьте выбрать нового. Если окончание раньше начала, платформа не сохранит.", "Xodimlar ro‘yxati birinchi kishida ochiladi; yangisini tanlashni unutmang. Tugash boshlanishdan oldin bo‘lsa, platforma saqlamaydi."],
  "İzni başka bir personele açtın. Bu adımda yeni eklediğin kişi için açmalısın": ["You opened the leave for another employee. In this step you should open it for the person you just added", "Вы открыли отпуск другому сотруднику. На этом шаге его нужно открыть только что добавленному сотруднику", "Ta’tilni boshqa xodimga ochdingiz. Bu qadamda uni hozir qo‘shgan kishiga ochishingiz kerak"],
  "“Adımı yeniden dene” ile geri al.": ["Undo it with “Retry step”.", "Отмените через «Повторить шаг».", "«Qadamni qayta urinish» bilan qaytaring."],
  "İzin talebi kaydedildi ve onay bekliyor.": ["The leave request is saved and awaiting approval.", "Заявка на отпуск сохранена и ждёт утверждения.", "Ta’til arizasi saqlandi va tasdiq kutmoqda."],
  "İzni onayla": ["Approve the leave", "Утвердите отпуск", "Ta’tilni tasdiqlang"],
  "İzinler listesinde bu talebin satırında “Onayla”ya bas.": ["In the Leave list, press “Approve” on this request’s row.", "В списке отпусков нажмите «Утвердить» в строке этой заявки.", "Ta’tillar ro‘yxatida shu ariza qatorida «Tasdiqlash»ni bosing."],
  "Onaysız izin puantaja işlenmez; kişi o gün devamsız görünür.": ["Unapproved leave is not entered in the timesheet; the person shows as absent that day.", "Неутверждённый отпуск не попадает в табель; сотрудник в этот день числится отсутствующим.", "Tasdiqlanmagan ta’til tabelga tushmaydi; xodim o‘sha kuni kelmagan bo‘lib ko‘rinadi."],
  "Talebi reddettin. Bu senaryoda izin uygun; “Adımı yeniden dene” ile geri al ve onayla.": ["You rejected the request. In this scenario the leave is fine; undo it with “Retry step” and approve.", "Вы отклонили заявку. В этом сценарии отпуск допустим; отмените через «Повторить шаг» и утвердите.", "Arizani rad etdingiz. Bu ssenariyda ta’til to‘g‘ri; «Qadamni qayta urinish» bilan qaytaring va tasdiqlang."],
  "İzin onaylandı; puantajda o günler izin olarak işaretlendi.": ["The leave is approved; those days are marked as leave in the timesheet.", "Отпуск утверждён; эти дни отмечены в табеле как отпуск.", "Ta’til tasdiqlandi; tabelda o‘sha kunlar ta’til deb belgilandi."],
  "Gelen fatura ve bordro": ["Incoming invoice and payroll", "Входящий счёт и зарплата", "Kiruvchi hisob-faktura va oylik"],
  "Tedarikçi faturasını kabul eder, ayın bordrosunu onaylayıp maaşları ödersin; kayıtlar yevmiyeye kendiliğinden düşer.": ["You accept a supplier invoice, approve the month’s payroll and pay salaries; the entries post to the journal automatically.", "Вы принимаете счёт поставщика, утверждаете ведомость за месяц и выплачиваете зарплату; проводки попадают в журнал автоматически.", "Yetkazib beruvchi hisob-fakturasini qabul qilasiz, oylik vedomostini tasdiqlab maoshlarni to‘laysiz; yozuvlar jurnalga avtomatik tushadi."],
  "Gelen faturayı kabul et": ["Accept the incoming invoice", "Примите входящий счёт", "Kiruvchi hisob-fakturani qabul qiling"],
  "“Gelen faturalar” sekmesini aç. Qalqon Güvenlik LLC’nin güvenlik hizmeti faturasında “Kabul et”e bas.": ["Open the “Incoming invoices” tab. Press “Accept” on Qalqon Güvenlik LLC’s security service invoice.", "Откройте вкладку «Входящие счета». Нажмите «Принять» у счёта Qalqon Güvenlik LLC за охрану.", "«Kiruvchi hisob-fakturalar» varag‘ini oching. Qalqon Güvenlik LLC ning qo‘riqlash xizmati hisob-fakturasida «Qabul qilish»ni bosing."],
  "Kabul edilen fatura gidere ve tedarikçi borcuna kendiliğinden kaydolur; bütçe kontrolünden de geçer.": ["An accepted invoice is posted to expenses and to the supplier payable automatically; it also goes through the budget check.", "Принятый счёт автоматически проводится в расходы и в задолженность поставщику; он также проходит проверку бюджета.", "Qabul qilingan hisob-faktura xarajat va yetkazib beruvchiga qarzga avtomatik yoziladi; byudjet tekshiruvidan ham o‘tadi."],
  "Faturalar soliq.uz’dan gelir; tedarikçi adı satırın ilk sütununda.": ["Invoices come from soliq.uz; the supplier name is in the row’s first column.", "Счета приходят из soliq.uz; название поставщика в первом столбце строки.", "Hisob-fakturalar soliq.uz dan keladi; yetkazib beruvchi nomi qatorning birinchi ustunida."],
  "Faturayı reddettin. Reddedilen fatura tedarikçiye geri döner ve gider kaydı oluşmaz; bu hizmet alındı, kabul edilmeliydi. “Adımı yeniden dene”.": ["You rejected an invoice. A rejected invoice goes back to the supplier and no expense is posted; this service was received and should have been accepted. Use “Retry step”.", "Вы отклонили счёт. Отклонённый счёт возвращается поставщику, расход не проводится; услуга была оказана, счёт нужно было принять. Нажмите «Повторить шаг».", "Hisob-fakturani rad etdingiz. Rad etilgan hisob-faktura yetkazib beruvchiga qaytadi va xarajat yozilmaydi; xizmat olingan, qabul qilinishi kerak edi. «Qadamni qayta urinish»."],
  "Başka bir tedarikçinin faturasını kabul ettin. Bu adımda Qalqon Güvenlik LLC’nin faturası istendi; “Adımı yeniden dene”.": ["You accepted another supplier’s invoice. This step asked for Qalqon Güvenlik LLC’s invoice; use “Retry step”.", "Вы приняли счёт другого поставщика. На этом шаге нужен счёт Qalqon Güvenlik LLC; нажмите «Повторить шаг».", "Boshqa yetkazib beruvchining hisob-fakturasini qabul qildingiz. Bu qadamda Qalqon Güvenlik LLC hisob-fakturasi so‘ralgan; «Qadamni qayta urinish»."],
  "Fatura kabul edildi; gider ve tedarikçi borcu yevmiyeye kendiliğinden kaydoldu.": ["The invoice is accepted; the expense and supplier payable were posted to the journal automatically.", "Счёт принят; расход и задолженность поставщику автоматически проведены в журнале.", "Hisob-faktura qabul qilindi; xarajat va yetkazib beruvchiga qarz jurnalga avtomatik yozildi."],
  "Bordroyu onayla": ["Approve the payroll", "Утвердите ведомость", "Oylik vedomostini tasdiqlang"],
  "“Bordro” sekmesinde bu ayın bordrosunu gözden geçir ve “Onayla ve muhasebeleştir”e bas; soruyu Onayla ile kabul et.": ["On the “Payroll” tab review this month’s payroll and press “Approve and post”; confirm the question with Approve.", "На вкладке «Зарплата» проверьте ведомость за этот месяц и нажмите «Утвердить и провести»; подтвердите вопрос кнопкой «Утвердить».", "«Oylik» varag‘ida shu oy vedomostini ko‘rib chiqing va «Tasdiqlash va buxgalteriyaga o‘tkazish»ni bosing; savolni «Tasdiqlash» bilan qabul qiling."],
  "Onaylanan bordro maaş gideri, gelir vergisi ve sosyal vergi borcu olarak yevmiyeye kaydolur; puantaj kilitlenir.": ["An approved payroll posts salary expense, income tax and social tax payable to the journal; the timesheet is locked.", "Утверждённая ведомость проводится в журнале как расход на зарплату, НДФЛ и социальный налог к уплате; табель блокируется.", "Tasdiqlangan vedomost jurnalga maosh xarajati, daromad solig‘i va ijtimoiy soliq qarzi sifatida yoziladi; tabel qulflanadi."],
  "Ay seçicisi bu ayda açılır; başka aya geçme.": ["The month picker opens on this month; do not switch to another month.", "Выбор месяца открывается на текущем месяце; не переключайтесь на другой.", "Oy tanlagich shu oyda ochiladi; boshqa oyga o‘tmang."],
  "Bordro onaylandı ve muhasebeleşti; vergi beyannamesindeki gelir vergisi ve sosyal vergi tutarları doldu.": ["The payroll is approved and posted; income tax and social tax amounts in the tax return are now filled in.", "Ведомость утверждена и проведена; суммы НДФЛ и социального налога в декларации заполнились.", "Vedomost tasdiqlandi va buxgalteriyaga o‘tdi; soliq deklaratsiyasidagi daromad solig‘i va ijtimoiy soliq summalari to‘ldi."],
  "Aynı ekranda “Maaşları öde”ye bas ve tutarı kontrol edip Öde.": ["On the same screen press “Pay salaries”, check the amount and press Pay.", "На том же экране нажмите «Выплатить зарплату», проверьте сумму и нажмите «Оплатить».", "Shu ekranda «Maoshlarni to‘lash»ni bosing, summani tekshirib «To‘lash»ni bosing."],
  "Net maaşlar banka hesabından çıkar ve personele maaş borcu kapanır.": ["Net salaries leave the bank account and the salary payable to staff is closed.", "Чистая зарплата списывается с банковского счёта, задолженность перед персоналом закрывается.", "Sof maoshlar bank hisobidan chiqadi va xodimlarga maosh qarzi yopiladi."],
  "Maaşlar ödendi ve ödeme yevmiyeye kaydoldu.": ["Salaries are paid and the payment was posted to the journal.", "Зарплата выплачена, платёж проведён в журнале.", "Maoshlar to‘landi va to‘lov jurnalga yozildi."],
  "Simülasyon karnesi": ["Simulation scorecard", "Табель симуляции", "Simulyatsiya tabeli"],
  "Kim hangi senaryoyu kaç kez, ne kadar sürede ve kaç hatayla bitirdi. Karneye yalnız sonuç yazılır; simülasyonda yapılan işler yazılmaz. Bu bölümü yalnız yöneticiler görür.": ["Who finished which scenario, how many times, how fast and with how many mistakes. Only the result is recorded; the work done in the simulation is not. Only managers see this section.", "Кто какой сценарий прошёл, сколько раз, за какое время и с каким числом ошибок. Записывается только результат, действия в симуляции не записываются. Этот раздел видят только руководители.", "Kim qaysi ssenariyni necha marta, qancha vaqtda va nechta xato bilan tugatdi. Tabelga faqat natija yoziladi; simulyatsiyadagi ishlar yozilmaydi. Bu bo‘limni faqat rahbarlar ko‘radi."],
  "hatasız son deneme": ["last attempts without mistakes", "последних попыток без ошибок", "xatosiz oxirgi urinish"],
  "Geçtiği senaryolar": ["Scenarios passed", "Пройденные сценарии", "O‘tgan ssenariylar"],
  "Son deneme": ["Last attempt", "Последняя попытка", "Oxirgi urinish"],
  "Henüz tamamlanan senaryo yok. Ekipten biri bir senaryoyu bitirince burada görünür.": ["No scenario completed yet. It appears here when someone on the team finishes one.", "Пока нет пройденных сценариев. Они появятся здесь, когда кто-то из команды завершит сценарий.", "Hali tugallangan ssenariy yo‘q. Jamoadan kimdir ssenariyni tugatsa, shu yerda ko‘rinadi."],
  "Ayrıntı: senaryo bazında": ["Details by scenario", "Подробно по сценариям", "Ssenariylar bo‘yicha batafsil"],
  "Kaç kez": ["Times", "Сколько раз", "Necha marta"],
  "En iyi süre": ["Best time", "Лучшее время", "Eng yaxshi vaqt"],
  "Son hata sayısı": ["Mistakes last time", "Ошибок в последний раз", "Oxirgi xatolar soni"],
  "Sözleşme iki imzayla geçerli olur. Önce kiracı firma kendi portalından E-IMZO ile imzalar, bölge müdürü ondan sonra onaylar. Simülasyon çubuğundaki Rol listesinden kiracı firmaya geç.": ["A contract is valid with two signatures. The tenant company signs first with E-IMZO from its portal; the zone manager approves after that. Switch to the tenant company from the Role list on the simulation bar.", "Договор действителен с двумя подписями. Сначала компания-арендатор подписывает через E-IMZO в своём портале, затем директор зоны утверждает. Переключитесь на компанию-арендатора в списке «Роль» на панели симуляции.", "Shartnoma ikki imzo bilan haqiqiy bo‘ladi. Avval ijarachi korxona o‘z portalidan E-IMZO bilan imzolaydi, keyin hudud direktori tasdiqlaydi. Simulyatsiya panelidagi Rol ro‘yxatidan ijarachi korxonaga o‘ting."],
  "Onay gerekçesi karara ve denetim izine geçer; tek kelime yetmez. Neden onayladığını en az 15 karakterle açıkça yaz.": ["The approval reason goes into the decision and the audit trail; one word is not enough. Write clearly why you approve, in at least 15 characters.", "Обоснование попадает в решение и журнал аудита; одного слова мало. Ясно напишите, почему вы утверждаете, не менее 15 символов.", "Tasdiq asosi qaror va audit iziga yoziladi; bitta so‘z yetmaydi. Nega tasdiqlayotganingizni kamida 15 belgida aniq yozing."],
  "Bitiş tarihi başlangıçtan önce olamaz. Tarihleri düzeltip yeniden kaydet.": ["The end date cannot be before the start date. Fix the dates and save again.", "Дата окончания не может быть раньше начала. Исправьте даты и сохраните снова.", "Tugash sanasi boshlanishdan oldin bo‘lishi mumkin emas. Sanalarni tuzatib qayta saqlang."],
  'Simülasyon alanı': ['Simulation area', 'Зона симуляции', 'Simulyatsiya maydoni'],
  'Simülasyon kutucukları': ['Simulation guide', 'Подсказки симуляции', 'Simulyatsiya yo‘riqnomasi'],
  'Bugünkü demo verisi': ['Today’s demo data', 'Текущие демо-данные', 'Bugungi demo ma’lumotlari'],
  'Ortak demonun şu anki kopyası. Herkesin gördüğü kayıtlarla çalışırsın ama değişiklikler yalnız senin kopyanda kalır.': ['A copy of the shared demo as it is now. You work with the records everyone sees, but changes stay only in your copy.', 'Копия общего демо в текущем виде. Вы работаете с теми же записями, что и все, но изменения остаются только в вашей копии.', 'Umumiy demoning hozirgi nusxasi. Hamma ko‘radigan yozuvlar bilan ishlaysiz, lekin o‘zgarishlar faqat sizning nusxangizda qoladi.'],
  'Yoğun gün': ['Busy day', 'Загруженный день', 'Band kun'],
  'Aynı kopyaya ek olarak 5 yeni arıza ve onay bekleyen 3 satınalma talebi gelir. Önceliklendirmeyi ve sırayla bitirmeyi denersin.': ['The same copy plus 5 new faults and 3 purchase requests awaiting approval. You practise prioritising and finishing them in order.', 'Та же копия плюс 5 новых аварий и 3 заявки на закупку, ожидающие утверждения. Вы учитесь расставлять приоритеты и закрывать их по порядку.', 'Xuddi shu nusxa, ustiga 5 ta yangi nosozlik va tasdiq kutayotgan 3 ta xarid so‘rovi. Ustuvorlik berish va navbat bilan yakunlashni mashq qilasiz.'],
  'Bu kullanıcı simülasyon verisinde yok': ['This user is not in the simulation data', 'Этого пользователя нет в данных симуляции', 'Bu foydalanuvchi simulyatsiya ma’lumotlarida yo‘q'],
  'Simülasyon alanına girdiniz. Yaptıklarınız ortak demoya yazılmaz.': ['You entered the simulation area. Nothing you do is written to the shared demo.', 'Вы вошли в зону симуляции. Ваши действия не записываются в общее демо.', 'Simulyatsiya maydoniga kirdingiz. Qilganlaringiz umumiy demoga yozilmaydi.'],
  'Simülasyon verisi baştan alındı': ['Simulation data reset', 'Данные симуляции сброшены', 'Simulyatsiya ma’lumotlari boshidan olindi'],
  'Simülasyondan çıktınız. Ortak demo olduğu gibi duruyor.': ['You left the simulation. The shared demo is unchanged.', 'Вы вышли из симуляции. Общее демо не изменилось.', 'Simulyatsiyadan chiqdingiz. Umumiy demo o‘zgarmadi.'],
  'Bu işi kapatma yetkisi bu rolde yok. Saha ekibi işi bitirip onaya gönderir; mühendis ya da saha müdürü onaylar. Simülasyon çubuğundaki Rol listesinden onaylayacak kişiye geç.': ['This role cannot close the job. The field crew finishes and sends it for approval; an engineer or site manager approves. Switch to the approver in the Role list on the simulation bar.', 'Эта роль не может закрыть работу. Бригада завершает и отправляет на утверждение; утверждает инженер или руководитель площадки. Переключитесь на утверждающего в списке «Роль» на панели симуляции.', 'Bu rolda ishni yopish huquqi yo‘q. Dala brigadasi ishni tugatib tasdiqqa yuboradi; muhandis yoki maydon rahbari tasdiqlaydi. Simulyatsiya panelidagi Rol ro‘yxatidan tasdiqlovchiga o‘ting.'],
  'Bu sayfa ya da işlem bu rolde açık değil. Simülasyon çubuğundaki Rol listesinden işi yapan rolü seç.': ['This page or action is not open for this role. Pick the role that does the job from the Role list on the simulation bar.', 'Эта страница или действие недоступны для роли. Выберите нужную роль в списке «Роль» на панели симуляции.', 'Bu sahifa yoki amal bu rolda ochiq emas. Simulyatsiya panelidagi Rol ro‘yxatidan ishni bajaradigan rolni tanlang.'],
  'Bütçe kalemindeki kalan ödenek bu tutara yetmiyor. Daha küçük bir tutar ya da ödeneği olan başka bir kalem seç; gerçek hayatta finans biriminden ödenek aktarımı istenir.': ['The remaining allocation on this budget line does not cover the amount. Choose a smaller amount or another line with funds; in real life you request a transfer from finance.', 'Остатка по статье бюджета не хватает. Выберите меньшую сумму или другую статью с остатком; в реальности запрашивается перенос средств у финансового отдела.', 'Byudjet moddasidagi qoldiq bu summaga yetmaydi. Kichikroq summa yoki mablag‘i bor boshqa moddani tanlang; amalda moliya bo‘limidan mablag‘ ko‘chirish so‘raladi.'],
  'Formda eksik ya da hatalı alan var. Yıldızlı alanları doldurup yeniden kaydet.': ['The form has a missing or wrong field. Fill in the starred fields and save again.', 'В форме есть пустое или неверное поле. Заполните поля со звёздочкой и сохраните снова.', 'Formada bo‘sh yoki noto‘g‘ri maydon bor. Yulduzchali maydonlarni to‘ldirib qayta saqlang.'],
  'Simülasyonda parola gerekmez; rolü simülasyon çubuğundaki listeden seç.': ['No password is needed in the simulation; pick the role from the list on the simulation bar.', 'В симуляции пароль не нужен; выберите роль в списке на панели симуляции.', 'Simulyatsiyada parol kerak emas; rolni simulyatsiya panelidagi ro‘yxatdan tanlang.'],
  'Platform bu işlemi durdurdu. Uyarıyı oku ve adımdaki talimata dön; gerekirse “Adımı yeniden dene” ile adımı baştan al.': ['The platform stopped this action. Read the warning and go back to the step’s instruction; if needed, use “Retry step” to start the step again.', 'Платформа остановила действие. Прочитайте предупреждение и вернитесь к инструкции шага; при необходимости нажмите «Повторить шаг».', 'Platforma bu amalni to‘xtatdi. Ogohlantirishni o‘qing va qadam ko‘rsatmasiga qayting; kerak bo‘lsa «Qadamni qayta urinish» bilan qadamni boshidan oling.'],
  'Bütçe dışı işlem yapılamaz': ['No action outside the budget', 'Операции вне бюджета запрещены', 'Byudjetdan tashqari amal bajarilmaydi'],
  'Arızadan kapanışa': ['From fault to closure', 'От аварии до закрытия', 'Nosozlikdan yopilishgacha'],
  'Kiracı firma → Operasyon merkezi → Saha ekibi → Mühendis': ['Tenant company → Operations centre → Field crew → Engineer', 'Компания-арендатор → Операционный центр → Бригада → Инженер', 'Ijarachi korxona → Operatsion markaz → Dala brigadasi → Muhandis'],
  'Bir arızanın firmadan çıkıp onaylı kapanışa kadar dört elden geçişini yaparsın.': ['You take a fault through four hands, from the company’s report to an approved closure.', 'Вы проводите аварию через четыре роли — от заявки компании до утверждённого закрытия.', 'Nosozlikni korxona xabaridan tasdiqlangan yopilishgacha to‘rt qo‘ldan o‘tkazasiz.'],
  'Arızayı bildir': ['Report the fault', 'Сообщите об аварии', 'Nosozlik haqida xabar bering'],
  'Firmam sayfasında “Arıza bildir” düğmesine bas. Hizmet olarak Elektrik seç, açıklamaya “Elektrik panosunda kıvılcım” yaz ve Kaydet.': ['On My company, press “Report fault”. Choose Electricity as the service, write “Sparks in the electrical panel” and Save.', 'На странице «Моя компания» нажмите «Сообщить об аварии». Выберите услугу «Электричество», напишите «Искры в электрощите» и нажмите «Сохранить».', '«Korxonam» sahifasida «Nosozlik haqida xabar» tugmasini bosing. Xizmat sifatida Elektrni tanlang, «Elektr shitida uchqun» deb yozing va Saqlang.'],
  'Kiracı arızayı telefonla değil platformdan bildirir; kayıt numarası alır ve süreci kendi ekranından izler.': ['The tenant reports the fault on the platform, not by phone; they get a number and follow the process on their own screen.', 'Арендатор сообщает об аварии через платформу, а не по телефону; получает номер и следит за процессом на своём экране.', 'Ijarachi nosozlikni telefon orqali emas, platformada bildiradi; raqam oladi va jarayonni o‘z ekranida kuzatadi.'],
  'Düğme “Hizmetlerim” başlığının sağında. Hizmet listesinde ilk seçenek Doğalgaz gelir, değiştirmeyi unutma.': ['The button is to the right of the “My services” heading. The service list starts with Gas, so remember to change it.', 'Кнопка справа от заголовка «Мои услуги». Первым в списке идёт «Газ» — не забудьте сменить.', 'Tugma «Xizmatlarim» sarlavhasining o‘ng tomonida. Ro‘yxatda birinchi Gaz turadi, o‘zgartirishni unutmang.'],
  'Arıza kaydı açıldı ama hizmet olarak': ['The fault was recorded but the service chosen was', 'Авария зарегистрирована, но выбрана услуга', 'Nosozlik qayd etildi, lekin xizmat sifatida'],
  'seçildi. Bu senaryodaki saha ekibi elektrik ekibi; yanlış hizmet seçilince iş emri başka ekibe gider. “Adımı yeniden dene” ile tekrar aç ve Elektrik seç.': ['. The field crew in this scenario is the electrical crew; with the wrong service the work order goes to another crew. Use “Retry step” and choose Electricity.', '. В этом сценарии бригада — электрики; при неверной услуге наряд уйдёт другой бригаде. Нажмите «Повторить шаг» и выберите «Электричество».', 'tanlandi. Bu ssenariydagi brigada elektrchilar; noto‘g‘ri xizmatda naryad boshqa brigadaga ketadi. «Qadamni qayta urinish» bilan qayta oching va Elektrni tanlang.'],
  'Arıza kaydı açıldı ve operasyon merkezinin listesine düştü. Firma kayıt numarasını gördü.': ['The fault is recorded and appears in the operations centre’s list. The company saw its number.', 'Авария зарегистрирована и появилась в списке операционного центра. Компания увидела номер.', 'Nosozlik qayd etildi va operatsion markaz ro‘yxatiga tushdi. Korxona raqamni ko‘rdi.'],
  'İş emrine çevir': ['Turn it into a work order', 'Создайте наряд', 'Naryadga aylantiring'],
  'Arıza ve talepler listesinde az önce açılan arızanın satırında “İş emri oluştur ve ekibe ata” düğmesine bas.': ['In Faults and requests, press “Create work order and assign crew” on the row of the fault you just opened.', 'В «Аварии и заявки» нажмите «Создать наряд и назначить бригаду» в строке только что открытой аварии.', '«Nosozliklar va so‘rovlar» ro‘yxatida hozir ochilgan nosozlik qatorida «Naryad yaratish va brigadaga biriktirish» tugmasini bosing.'],
  'Arıza iş emrine dönmeden saha ekibine iş gitmez. Platform elektrik arızasını elektrik ekibine (Ekip-1) atar.': ['No job reaches the crew until the fault becomes a work order. The platform assigns an electrical fault to the electrical crew (Ekip-1).', 'Пока авария не стала нарядом, бригада не получит работу. Платформа назначает электрическую аварию бригаде электриков (Ekip-1).', 'Nosozlik naryadga aylanmaguncha brigadaga ish bormaydi. Platforma elektr nosozligini elektr brigadasiga (Ekip-1) biriktiradi.'],
  'Satır en üstte, durumu “Yeni”. Vurgulanan düğmeye bas; “Çözüldü olarak kapat”a basma.': ['The row is at the top with status “New”. Press the highlighted button; do not press “Close as resolved”.', 'Строка вверху, статус «Новая». Нажмите подсвеченную кнопку; не нажимайте «Закрыть как решённую».', 'Qator eng yuqorida, holati «Yangi». Ajratilgan tugmani bosing; «Hal qilingan deb yopish»ni bosmang.'],
  'Arızayı iş emri açmadan “Çözüldü” diye kapattın. Saha ekibine iş gitmedi, firma da sorununu çözülmüş sanacak. “Adımı yeniden dene” ile geri al.': ['You closed the fault as “Resolved” without a work order. No job went to the crew and the company will think it is fixed. Use “Retry step” to undo.', 'Вы закрыли аварию как «Решена» без наряда. Бригада не получила работу, а компания решит, что всё исправлено. Нажмите «Повторить шаг».', 'Nosozlikni naryadsiz «Hal qilindi» deb yopdingiz. Brigadaga ish bormadi, korxona esa muammo hal bo‘ldi deb o‘ylaydi. «Qadamni qayta urinish» bilan qaytaring.'],
  'İş emri açıldı ve Ekip-1’e atandı. Arızanın durumu “Atandı” oldu.': ['The work order was created and assigned to Ekip-1. The fault is now “Assigned”.', 'Наряд создан и назначен Ekip-1. Статус аварии — «Назначена».', 'Naryad yaratildi va Ekip-1 ga biriktirildi. Nosozlik holati «Biriktirildi».'],
  'İşi kabul et ve başla': ['Accept the job and start', 'Примите работу и начните', 'Ishni qabul qiling va boshlang'],
  'Saha uygulamasında iş emri kartında sırayla “Kabul et”, “Yola çıktım” ve “Başladım” düğmelerine bas.': ['In the Field app, on the work order card press “Accept”, “On my way” and “Started” in turn.', 'В полевом приложении на карточке наряда нажмите по очереди «Принять», «Выехал» и «Начал».', 'Dala ilovasida naryad kartasida navbat bilan «Qabul qilish», «Yo‘lga chiqdim» va «Boshladim» tugmalarini bosing.'],
  'Her adım kişi, cihaz, saat ve konumla kaydolur; operasyon merkezi ekibin nerede olduğunu canlı görür.': ['Each step is logged with person, device, time and location; the operations centre sees where the crew is live.', 'Каждый шаг фиксируется с исполнителем, устройством, временем и местом; операционный центр видит бригаду в реальном времени.', 'Har qadam shaxs, qurilma, vaqt va joy bilan qayd etiladi; operatsion markaz brigadani jonli ko‘radi.'],
  'Kart, arıza numarasını taşıyan yüksek öncelikli iş emridir. Düğmenin adı her basışta değişir.': ['The card is the high-priority work order carrying the fault number. The button label changes after each press.', 'Это карточка наряда с высоким приоритетом и номером аварии. Название кнопки меняется после каждого нажатия.', 'Karta nosozlik raqamini ko‘rsatgan yuqori ustuvorlikdagi naryad. Tugma nomi har bosishda o‘zgaradi.'],
  'Ekip işe başladı; arıza “Onarımda” göründü, firma bunu kendi ekranında görür.': ['The crew has started; the fault shows “Under repair” and the company sees this on its screen.', 'Бригада приступила; авария в статусе «В ремонте», компания видит это у себя.', 'Brigada ishni boshladi; nosozlik «Ta’mirlanmoqda», korxona buni o‘z ekranida ko‘radi.'],
  'İşi bitir ve onaya gönder': ['Finish and send for approval', 'Завершите и отправьте на утверждение', 'Ishni tugating va tasdiqqa yuboring'],
  '“Bitti” düğmesine bas. Kapanış tipi Çözüldü kalsın, nota “Sigorta değişti” yaz ve “Bitir ve onaya gönder”.': ['Press “Done”. Keep closure type Resolved, write “Fuse replaced” in the note and press “Finish and send for approval”.', 'Нажмите «Готово». Тип закрытия оставьте «Решено», в примечании напишите «Заменён предохранитель» и нажмите «Завершить и отправить на утверждение».', '«Tayyor» tugmasini bosing. Yopish turi «Hal qilindi» qolsin, izohga «Saqlagich almashtirildi» deb yozing va «Tugatish va tasdiqqa yuborish».'],
  'Saha ekibi işi kendisi kapatmaz; mühendis onaylayınca kapanır. Böylece yarım iş kapanmış görünmez.': ['The crew does not close the job itself; it closes when the engineer approves, so half-done work never looks closed.', 'Бригада не закрывает работу сама; она закрывается после утверждения инженером, поэтому незавершённая работа не выглядит закрытой.', 'Brigada ishni o‘zi yopmaydi; muhandis tasdiqlaganda yopiladi, shunda chala ish yopilgandek ko‘rinmaydi.'],
  'Not alanını boş bırakma.': ['Do not leave the note empty.', 'Не оставляйте примечание пустым.', 'Izoh maydonini bo‘sh qoldirmang.'],
  'İş emri mühendis onayına gitti.': ['The work order went to the engineer for approval.', 'Наряд отправлен инженеру на утверждение.', 'Naryad muhandis tasdig‘iga ketdi.'],
  'Onayla ve kapat': ['Approve and close', 'Утвердить и закрыть', 'Tasdiqlash va yopish'],
  'İş emirleri panosunda bu iş emrinin kartında “Onayla ve kapat” düğmesine bas.': ['On the Work orders board, press “Approve and close” on this work order’s card.', 'На доске нарядов нажмите «Утвердить и закрыть» на карточке этого наряда.', 'Naryadlar taxtasida shu naryad kartasida «Tasdiqlash va yopish» tugmasini bosing.'],
  'Onayla iş emri kapanır, arıza “Çözüldü” olur ve firmaya bildirim gider.': ['On approval the work order closes, the fault becomes “Resolved” and the company is notified.', 'После утверждения наряд закрывается, авария становится «Решённой», компании приходит уведомление.', 'Tasdiqlanganda naryad yopiladi, nosozlik «Hal qilindi» bo‘ladi va korxonaga xabar ketadi.'],
  'Kart “Onay bekliyor” sütununda.': ['The card is in the “Awaiting approval” column.', 'Карточка в колонке «Ожидает утверждения».', 'Karta «Tasdiq kutilmoqda» ustunida.'],
  'İşi onaylamadan ekibe geri gönderdin. Ekip işi yeniden bitirmek zorunda kalır. “Adımı yeniden dene” ile geri al ve onayla.': ['You sent the job back to the crew without approving. The crew would have to finish it again. Use “Retry step” to undo and approve.', 'Вы вернули работу бригаде без утверждения. Бригаде придётся завершать её снова. Нажмите «Повторить шаг» и утвердите.', 'Ishni tasdiqlamay brigadaga qaytardingiz. Brigada ishni qayta tugatishi kerak bo‘ladi. «Qadamni qayta urinish» bilan qaytaring va tasdiqlang.'],
  'Arıza çözüldü olarak kapandı. Kayıt; kimin, ne zaman, ne yaptığıyla denetim izinde.': ['The fault closed as resolved. The audit trail shows who did what and when.', 'Авария закрыта как решённая. В журнале аудита видно, кто, что и когда сделал.', 'Nosozlik hal qilingan deb yopildi. Audit izida kim, qachon, nima qilgani ko‘rinadi.'],
  'Misafir ve tır girişi': ['Visitor and truck entry', 'Въезд гостей и фур', 'Mehmon va fura kirishi'],
  'Kiracı firma → Operasyon merkezi': ['Tenant company → Operations centre', 'Компания-арендатор → Операционный центр', 'Ijarachi korxona → Operatsion markaz'],
  'Firma misafirini ve tırını önceden kaydeder; kapıda giriş ve çıkış verilir.': ['The company pre-registers its visitor and truck; entry and exit are given at the gate.', 'Компания заранее регистрирует гостя и фуру; на въезде фиксируются вход и выход.', 'Korxona mehmon va furasini oldindan ro‘yxatdan o‘tkazadi; darvozada kirish va chiqish beriladi.'],
  'Misafir davet et': ['Invite a visitor', 'Пригласите гостя', 'Mehmon taklif qiling'],
  '“+ Misafir davet et” düğmesine bas. Tür Misafir kalsın, ad soyada “Dilshod Karimov” yaz, tarih bugün kalsın ve “İzni oluştur”. Çıkan davet kartını Kapat ile kapat.': ['Press “+ Invite visitor”. Keep type Visitor, enter “Dilshod Karimov” as the name, keep today’s date and press “Create pass”. Close the invitation card that appears.', 'Нажмите «+ Пригласить гостя». Тип оставьте «Гость», имя — «Dilshod Karimov», дата — сегодня, нажмите «Создать пропуск». Закройте появившуюся карточку приглашения.', '«+ Mehmon taklif qilish» tugmasini bosing. Turi Mehmon qolsin, ismga «Dilshod Karimov» yozing, sana bugun qolsin va «Ruxsatnoma yaratish». Chiqqan taklif kartasini Yopish bilan yoping.'],
  'Misafir kapıda beklemez; QR kodu ya da plakası okunur, giriş kendiliğinden kaydolur.': ['The visitor does not wait at the gate; the QR code or plate is read and entry is logged automatically.', 'Гость не ждёт на въезде: считывается QR-код или номер, вход фиксируется автоматически.', 'Mehmon darvozada kutmaydi; QR kod yoki raqam o‘qiladi, kirish o‘zi qayd etiladi.'],
  'Ziyaret tarihi zorunlu alan.': ['Visit date is required.', 'Дата визита обязательна.', 'Tashrif sanasi majburiy.'],
  'Davet oluştu; güvenlik misafiri onaylı izinler listesinde görür.': ['The invitation is created; security sees the visitor among approved passes.', 'Приглашение создано; охрана видит гостя в списке одобренных пропусков.', 'Taklif yaratildi; qo‘riqlash mehmonni tasdiqlangan ruxsatnomalar ro‘yxatida ko‘radi.'],
  'Tır randevusu al': ['Book a truck slot', 'Запишите фуру', 'Fura uchun vaqt oling'],
  '“+ Tır randevusu al” düğmesine bas. Plakaya “01 777 AA” yaz, işlem Yükleme, tarih bugün; boş alanı olan bir saat seç ve “Randevu al”.': ['Press “+ Book truck slot”. Enter plate “01 777 AA”, operation Loading, today’s date; pick an hour with a free bay and press “Book”.', 'Нажмите «+ Записать фуру». Номер «01 777 AA», операция «Погрузка», дата — сегодня; выберите час со свободной площадкой и нажмите «Записаться».', '«+ Fura uchun vaqt olish» tugmasini bosing. Raqamga «01 777 AA» yozing, amal Yuklash, sana bugun; bo‘sh joyi bor soatni tanlang va «Vaqt olish».'],
  'Yükleme alanları saat saat dağıtılır; kapıda tır kuyruğu oluşmaz.': ['Loading bays are allocated hour by hour, so no truck queue forms at the gate.', 'Площадки распределяются по часам, очереди фур на въезде не образуется.', 'Yuklash joylari soatma-soat taqsimlanadi; darvozada fura navbati bo‘lmaydi.'],
  'Saat listesinde boş alan sayısı yazar.': ['The hour list shows how many bays are free.', 'В списке часов указано число свободных площадок.', 'Soatlar ro‘yxatida bo‘sh joylar soni yozilgan.'],
  'Randevu alındı; tır kapıya geldiğinde plaka okununca alanına yönlendirilir.': ['Slot booked; when the truck arrives its plate is read and it is sent to its bay.', 'Запись создана; когда фура приедет, номер считается и её направят к площадке.', 'Vaqt olindi; fura kelganda raqami o‘qilib, joyiga yo‘naltiriladi.'],
  'Misafire giriş ver': ['Let the visitor in', 'Впустите гостя', 'Mehmonni kiriting'],
  'Giriş ve ziyaretçi sayfasında “Misafir ve araç izinleri” sekmesini aç ve Dilshod Karimov satırında giriş ver.': ['On Entry and visitors, open the “Visitor and vehicle passes” tab and give entry on Dilshod Karimov’s row.', 'На странице «Въезд и посетители» откройте вкладку «Пропуска гостей и машин» и отметьте вход в строке Dilshod Karimov.', '«Kirish va tashrifchilar» sahifasida «Mehmon va avtomobil ruxsatnomalari» yorlig‘ini oching va Dilshod Karimov qatorida kirish bering.'],
  'İçeri giren herkes “Şu an içeride” listesine düşer; acil durumda tahliye sayımı bu listeyle yapılır.': ['Everyone who enters appears in “Inside now”; in an emergency the evacuation count uses this list.', 'Все вошедшие попадают в список «Сейчас внутри»; при ЧС эвакуацию считают по нему.', 'Kirgan har kim «Hozir ichkarida» ro‘yxatiga tushadi; favqulodda holatda evakuatsiya shu ro‘yxat bilan sanaladi.'],
  'Sekme sayfanın üstünde; satırdaki düğmeye bas.': ['The tab is at the top of the page; press the button on the row.', 'Вкладка вверху страницы; нажмите кнопку в строке.', 'Yorliq sahifa tepasida; qatordagi tugmani bosing.'],
  'Misafir içeride; giriş saati kaydoldu.': ['The visitor is inside; entry time is logged.', 'Гость внутри; время входа записано.', 'Mehmon ichkarida; kirish vaqti qayd etildi.'],
  'Çıkış ver': ['Check out', 'Отметить выход', 'Chiqish berish'],
  '“Şu an içeride” sekmesinde Dilshod Karimov satırında “Çıkış ver” düğmesine bas.': ['In the “Inside now” tab, press “Check out” on Dilshod Karimov’s row.', 'Во вкладке «Сейчас внутри» нажмите «Отметить выход» в строке Dilshod Karimov.', '«Hozir ichkarida» yorlig‘ida Dilshod Karimov qatorida «Chiqish berish» tugmasini bosing.'],
  'Çıkışı verilmeyen kişi içeride sayılır; tahliye listesi yanlış olur.': ['Anyone not checked out counts as inside, so the evacuation list would be wrong.', 'Без отметки выхода человек считается внутри — список эвакуации будет неверным.', 'Chiqishi berilmagan odam ichkarida hisoblanadi; evakuatsiya ro‘yxati noto‘g‘ri bo‘ladi.'],
  'Misafirin ziyareti giriş ve çıkış saatiyle kapandı.': ['The visit closed with entry and exit times.', 'Визит закрыт с временем входа и выхода.', 'Tashrif kirish va chiqish vaqti bilan yopildi.'],
  'Boş alana kira teklifi': ['Lease offer for a vacant plot', 'Предложение аренды свободного участка', 'Bo‘sh maydonga ijara taklifi'],
  'Kiralama ve satış': ['Leasing and sales', 'Аренда и продажи', 'Ijara va sotuv'],
  'Boş parsele teklif hazırlar, gönderir, aday kabul edince sözleşmeye çevirirsin.': ['You prepare an offer for a vacant plot, send it and turn it into a contract once the candidate accepts.', 'Вы готовите предложение по свободному участку, отправляете его и после согласия кандидата превращаете в договор.', 'Bo‘sh uchastka uchun taklif tayyorlaysiz, yuborasiz va nomzod rozi bo‘lgach shartnomaga aylantirasiz.'],
  'Teklif hazırla': ['Prepare offer', 'Подготовить предложение', 'Taklif tayyorlash'],
  '“Boş alan ve fiyat” sekmesinde boş bir parselin satırında “Teklif hazırla”ya bas. Aday kiracıya “Deneme Tekstil LLC” yaz, fiyatı liste fiyatında bırak ve “Teklifi kaydet”.': ['In the “Vacant space and price” tab, press “Prepare offer” on a vacant plot. Enter “Deneme Tekstil LLC” as the candidate, leave the list price and press “Save offer”.', 'Во вкладке «Свободные площади и цены» нажмите «Подготовить предложение» у свободного участка. Кандидат — «Deneme Tekstil LLC», цену оставьте прейскурантной и нажмите «Сохранить предложение».', '«Bo‘sh maydon va narx» yorlig‘ida bo‘sh uchastka qatorida «Taklif tayyorlash»ni bosing. Nomzodga «Deneme Tekstil LLC» yozing, narxni ro‘yxat narxida qoldiring va «Taklifni saqlash».'],
  'Liste fiyatı şirketin fiyat politikasıdır; altındaki teklif yönetim onayı ister.': ['The list price is the company’s pricing policy; an offer below it needs management approval.', 'Прейскурант — ценовая политика компании; предложение ниже требует согласия руководства.', 'Ro‘yxat narxi kompaniyaning narx siyosati; undan past taklif rahbariyat roziligini talab qiladi.'],
  'Fiyat alanına dokunmazsan liste fiyatı kalır.': ['If you do not touch the price field, the list price stays.', 'Если не трогать поле цены, останется прейскурантная.', 'Narx maydoniga tegmasangiz, ro‘yxat narxi qoladi.'],
  'Teklifi liste fiyatının altında verdin': ['You offered below the list price', 'Вы предложили цену ниже прейскуранта', 'Ro‘yxat narxidan past taklif berdingiz'],
  'Platform taslağı kaydeder ama bu indirim yönetim onayı ister. “Adımı yeniden dene” ile fiyatı liste fiyatında bırak.': ['The platform saves the draft, but this discount needs management approval. Use “Retry step” and keep the list price.', 'Платформа сохранит черновик, но такая скидка требует согласия руководства. Нажмите «Повторить шаг» и оставьте прейскурантную цену.', 'Platforma qoralamani saqlaydi, lekin bu chegirma rahbariyat roziligini talab qiladi. «Qadamni qayta urinish» bilan ro‘yxat narxini qoldiring.'],
  'Teklif taslağı kaydedildi ve Teklifler listesine düştü.': ['The draft offer was saved and appears under Offers.', 'Черновик предложения сохранён и появился в списке предложений.', 'Taklif qoralamasi saqlandi va Takliflar ro‘yxatiga tushdi.'],
  'Teklifi gönder': ['Send offer', 'Отправить предложение', 'Taklifni yuborish'],
  '“Teklifler” sekmesini aç ve Deneme Tekstil LLC satırında “Teklifi gönder”e bas.': ['Open the “Offers” tab and press “Send offer” on the Deneme Tekstil LLC row.', 'Откройте вкладку «Предложения» и нажмите «Отправить предложение» в строке Deneme Tekstil LLC.', '«Takliflar» yorlig‘ini oching va Deneme Tekstil LLC qatorida «Taklifni yuborish»ni bosing.'],
  'Gönderilen teklif adayın ekranına ve e-postasına gider; süre işlemeye başlar.': ['A sent offer reaches the candidate’s screen and email; the clock starts.', 'Отправленное предложение приходит кандидату на экран и почту; начинается отсчёт срока.', 'Yuborilgan taklif nomzod ekraniga va pochtasiga boradi; muddat hisoblana boshlaydi.'],
  'Teklif gönderildi.': ['Offer sent.', 'Предложение отправлено.', 'Taklif yuborildi.'],
  'Adayın cevabını işle': ['Record the candidate’s answer', 'Отметьте ответ кандидата', 'Nomzod javobini qayd eting'],
  'Aday teklifi kabul etti. Aynı satırda “Kabul edildi” düğmesine bas.': ['The candidate accepted. Press “Accepted” on the same row.', 'Кандидат согласился. Нажмите «Принято» в той же строке.', 'Nomzod rozi bo‘ldi. Shu qatorda «Qabul qilindi» tugmasini bosing.'],
  'Kabul edilen teklif sözleşmeye çevrilmeyi bekler; parsel başkasına teklif edilmez.': ['An accepted offer waits to become a contract; the plot is not offered to anyone else.', 'Принятое предложение ждёт оформления договора; участок больше никому не предлагается.', 'Qabul qilingan taklif shartnomaga aylanishni kutadi; uchastka boshqaga taklif qilinmaydi.'],
  '“Reddedildi”ye bastın. Bu senaryoda aday kabul etti; “Adımı yeniden dene” ile geri al.': ['You pressed “Rejected”. In this scenario the candidate accepted; use “Retry step” to undo.', 'Вы нажали «Отклонено». В этом сценарии кандидат согласился; нажмите «Повторить шаг».', '«Rad etildi»ni bosdingiz. Bu ssenariyda nomzod rozi bo‘lgan; «Qadamni qayta urinish» bilan qaytaring.'],
  'Teklif kabul edildi.': ['Offer accepted.', 'Предложение принято.', 'Taklif qabul qilindi.'],
  'Sözleşmeye çevir': ['Convert to contract', 'Оформить договор', 'Shartnomaga aylantirish'],
  'Aynı satırda “Sözleşmeye çevir” düğmesine bas; açılan pencerede bilgileri kontrol edip onayla.': ['Press “Convert to contract” on the same row; check the details in the window and confirm.', 'Нажмите «Оформить договор» в той же строке; проверьте данные в окне и подтвердите.', 'Shu qatorda «Shartnomaga aylantirish»ni bosing; ochilgan oynada ma’lumotlarni tekshirib tasdiqlang.'],
  'Sözleşme açılınca parsel kiracıya ayrılır ve kira her ay şirket defterine kendiliğinden kaydolur.': ['Once the contract opens, the plot is reserved for the tenant and rent posts to the company ledger every month.', 'После оформления договора участок закрепляется за арендатором, а аренда ежемесячно сама проводится в учёте компании.', 'Shartnoma ochilgach uchastka ijarachiga ajratiladi va ijara har oy kompaniya daftariga o‘zi yoziladi.'],
  'Sözleşme taslağı açıldı; parsel kiracıya ayrıldı.': ['A draft contract opened; the plot is reserved for the tenant.', 'Открыт проект договора; участок закреплён за арендатором.', 'Shartnoma loyihasi ochildi; uchastka ijarachiga ajratildi.'],
  'Satınalma talebi ve bütçe kontrolü': ['Purchase request and budget check', 'Заявка на закупку и контроль бюджета', 'Xarid so‘rovi va byudjet nazorati'],
  'Mühendis → Saha müdürü': ['Engineer → Site manager', 'Инженер → Руководитель площадки', 'Muhandis → Maydon rahbari'],
  'Bütçesi yetmeyen bir talebin nasıl durduğunu görür, doğru kalemle yeniden açıp onaylatırsın.': ['You see how a request without enough budget is stopped, then reopen it on the right line and get it approved.', 'Вы увидите, как останавливается заявка без бюджета, затем откроете её по правильной статье и утвердите.', 'Byudjeti yetmagan so‘rov qanday to‘xtashini ko‘rasiz, keyin to‘g‘ri modda bilan qayta ochib tasdiqlatasiz.'],
  'Talep aç': ['Open a request', 'Создайте заявку', 'So‘rov oching'],
  '“+ Satınalma talebi aç” düğmesine bas. Ne alınacak: “Toplantı odası sandalyesi”, tahmini tutar 1500, bütçe kalemi “İdari giderler ve malzeme”. “Talebi gönder”.': ['Press “+ Open purchase request”. Item: “Meeting room chair”, estimate 1500, budget line “Administrative expenses and supplies”. Press “Send request”.', 'Нажмите «+ Создать заявку на закупку». Что купить: «Стул для переговорной», сумма 1500, статья «Административные расходы и материалы». Нажмите «Отправить заявку».', '«+ Xarid so‘rovini ochish» tugmasini bosing. Nima olinadi: «Majlislar xonasi stuli», taxminiy summa 1500, byudjet moddasi «Ma’muriy xarajatlar va materiallar». «So‘rovni yuborish».'],
  'Her harcama bir bütçe kalemine bağlanır. Bu kalemde yalnız birkaç yüz dolar kaldı; bunu bilerek seçiyorsun.': ['Every expense is tied to a budget line. Only a few hundred dollars are left on this line; you choose it on purpose.', 'Каждый расход привязан к статье бюджета. В этой статье осталось лишь несколько сотен долларов — вы выбираете её намеренно.', 'Har bir xarajat byudjet moddasiga bog‘lanadi. Bu moddada bir necha yuz dollar qolgan; uni ataylab tanlaysiz.'],
  'Bütçe kalemi listesinde her kalemin kalan ödeneği yazar.': ['The budget line list shows the remaining allocation of each line.', 'В списке статей указан остаток по каждой.', 'Byudjet moddalari ro‘yxatida har birining qoldig‘i yozilgan.'],
  'Talep açıldı ama “İdari giderler ve malzeme” kalemi ya da 1500 tutarı seçilmedi. Bu adımda bütçe engelini görmek için o kalemi seçmelisin. “Adımı yeniden dene”.': ['The request was opened, but not on “Administrative expenses and supplies” or not for 1500. To see the budget block in this step you must choose that line. Use “Retry step”.', 'Заявка создана, но не по статье «Административные расходы и материалы» или не на 1500. Чтобы увидеть бюджетный запрет, выберите эту статью. Нажмите «Повторить шаг».', 'So‘rov ochildi, lekin «Ma’muriy xarajatlar va materiallar» moddasi yoki 1500 summa tanlanmadi. Byudjet to‘sig‘ini ko‘rish uchun shu moddani tanlang. «Qadamni qayta urinish».'],
  'Talep saha müdürünün onayına gitti.': ['The request went to the site manager for approval.', 'Заявка отправлена руководителю площадки на утверждение.', 'So‘rov maydon rahbari tasdig‘iga ketdi.'],
  'Onaylamayı dene': ['Try to approve', 'Попробуйте утвердить', 'Tasdiqlashga urinib ko‘ring'],
  'Talebin satırında “Onayla”ya bas. Platform bütçe kontrolü yapacak; çıkan pencerede kalan ve eksik ödeneği oku, sonra Kapat.': ['Press “Approve” on the request row. The platform checks the budget; read the remaining and missing allocation in the window, then Close.', 'Нажмите «Утвердить» в строке заявки. Платформа проверит бюджет; прочитайте остаток и нехватку в окне и нажмите «Закрыть».', 'So‘rov qatorida «Tasdiqlash»ni bosing. Platforma byudjetni tekshiradi; oynada qoldiq va yetishmayotgan mablag‘ni o‘qing, keyin Yoping.'],
  'Bütçe dışı işlem yapılamaz: kalan ödenek yetmezse işlem durur ve kayda geçer. Bu bir hata değil, kontrol.': ['No action outside the budget: if the allocation is short, the action stops and is logged. This is a control, not a bug.', 'Операции вне бюджета запрещены: при нехватке остатка действие останавливается и фиксируется. Это контроль, а не ошибка.', 'Byudjetdan tashqari amal bajarilmaydi: qoldiq yetmasa amal to‘xtaydi va qayd etiladi. Bu xato emas, nazorat.'],
  'Platform onayı durdurdu: kalan ödenek talebe yetmiyor. Doğru davranış talebi reddedip doğru kalemle yeniden açtırmak.': ['The platform stopped the approval: the allocation does not cover the request. The right move is to reject it and have it reopened on the correct line.', 'Платформа остановила утверждение: остатка не хватает. Правильно — отклонить заявку и попросить открыть её по правильной статье.', 'Platforma tasdiqni to‘xtatdi: qoldiq so‘rovga yetmaydi. To‘g‘risi — so‘rovni rad etib, to‘g‘ri modda bilan qayta ochtirish.'],
  'Talebi reddet': ['Reject the request', 'Отклоните заявку', 'So‘rovni rad eting'],
  'Aynı satırda “Reddet”e bas; gerekçeye “İdari kalemde ödenek yok, İşletme ve hizmet alımlarından yeniden açın” yaz ve Reddet.': ['Press “Reject” on the same row; as the reason write “No funds on the administrative line, reopen under operations and services” and press Reject.', 'Нажмите «Отклонить» в той же строке; в причине напишите «Нет остатка по административной статье, откройте по статье эксплуатации и услуг» и нажмите «Отклонить».', 'Shu qatorda «Rad etish»ni bosing; sababga «Ma’muriy moddada mablag‘ yo‘q, foydalanish va xizmatlar moddasidan qayta oching» deb yozing va Rad eting.'],
  'Gerekçe talebi açan kişiye görünür; ne yapması gerektiğini bilir.': ['The reason is visible to the requester, so they know what to do.', 'Причина видна автору заявки — он знает, что делать.', 'Sabab so‘rov egasiga ko‘rinadi; u nima qilishni biladi.'],
  'Talep gerekçesiyle reddedildi.': ['The request was rejected with a reason.', 'Заявка отклонена с указанием причины.', 'So‘rov sababi bilan rad etildi.'],
  'Doğru kalemle yeniden aç': ['Reopen on the right line', 'Откройте заново по правильной статье', 'To‘g‘ri modda bilan qayta oching'],
  'Yeni talep aç: aynı ürün ve tutar, bütçe kalemi “İşletme ve hizmet alımları”. “Talebi gönder”.': ['Open a new request: same item and amount, budget line “Operations and service purchases”. Press “Send request”.', 'Создайте новую заявку: тот же товар и сумма, статья «Эксплуатация и закупка услуг». Нажмите «Отправить заявку».', 'Yangi so‘rov oching: o‘sha mahsulot va summa, byudjet moddasi «Foydalanish va xizmat xaridlari». «So‘rovni yuborish».'],
  'Bu kalemde yeterli ödenek var; onay bütçeden takılmaz.': ['This line has enough funds, so approval will not be blocked.', 'По этой статье остатка достаточно — утверждение пройдёт.', 'Bu moddada mablag‘ yetarli; tasdiq byudjetga qoqilmaydi.'],
  'Yeni talepte yine başka bir kalem seçildi. “İşletme ve hizmet alımları” kalemini seç; “Adımı yeniden dene”.': ['The new request again uses another line. Choose “Operations and service purchases”; use “Retry step”.', 'В новой заявке снова другая статья. Выберите «Эксплуатация и закупка услуг»; нажмите «Повторить шаг».', 'Yangi so‘rovda yana boshqa modda tanlandi. «Foydalanish va xizmat xaridlari»ni tanlang; «Qadamni qayta urinish».'],
  'Yeni talep onaya gitti.': ['The new request went for approval.', 'Новая заявка отправлена на утверждение.', 'Yangi so‘rov tasdiqqa ketdi.'],
  'Yeni talebin satırında “Onayla”ya bas.': ['Press “Approve” on the new request’s row.', 'Нажмите «Утвердить» в строке новой заявки.', 'Yangi so‘rov qatorida «Tasdiqlash»ni bosing.'],
  'Onayla tutar bütçeden taahhüt olarak ayrılır; satınalma birimi teklif toplamaya başlar.': ['On approval the amount is reserved from the budget as a commitment; procurement starts collecting bids.', 'После утверждения сумма резервируется в бюджете как обязательство; закупки начинают собирать предложения.', 'Tasdiqlanganda summa byudjetdan majburiyat sifatida ajratiladi; xarid bo‘limi takliflar yig‘a boshlaydi.'],
  'Talep onaylandı; tutar bütçeden taahhüt olarak ayrıldı.': ['Request approved; the amount is reserved from the budget.', 'Заявка утверждена; сумма зарезервирована в бюджете.', 'So‘rov tasdiqlandi; summa byudjetdan ajratildi.'],
  'Platformun uyarısı': ['Platform warning', 'Предупреждение платформы', 'Platforma ogohlantirishi'],
  'Ne yapmalısın: ': ['What to do: ', 'Что делать: ', 'Nima qilish kerak: '],
  'Ne yapmalısın': ['What to do', 'Что делать', 'Nima qilish kerak'],
  'Tamam': ['OK', 'Понятно', 'Tushunarli'],
  'Senaryolarla öğren': ['Learn with scenarios', 'Учиться по сценариям', 'Ssenariylar bilan o‘rganish'],
  'Senaryo tamamlandı': ['Scenario completed', 'Сценарий завершён', 'Ssenariy yakunlandi'],
  'Adım': ['Step', 'Шаг', 'Qadam'], 'Senaryo': ['Scenario', 'Сценарий', 'Ssenariy'], 'tamamlandı': ['completed', 'завершён', 'yakunlandi'],
  'Küçült': ['Minimise', 'Свернуть', 'Kichraytirish'], 'Senaryodan çık': ['Leave scenario', 'Выйти из сценария', 'Ssenariydan chiqish'],
  'Süre': ['Time', 'Время', 'Vaqt'], 'Hata': ['Error', 'Ошибка', 'Xato'], 'Hata sayısı': ['Errors', 'Ошибок', 'Xatolar soni'],
  'Hatalı adımları yeniden deneyerek daha kısa sürede ve hatasız bitirmeyi dene.': ['Retry the steps you got wrong and aim to finish faster and without errors.', 'Повторите шаги с ошибками и постарайтесь пройти быстрее и без ошибок.', 'Xato qilingan qadamlarni qayta urinib, tezroq va xatosiz tugatishga harakat qiling.'],
  'Hatasız bitirdin. Başka bir rolün senaryosunu deneyebilirsin.': ['You finished without errors. Try a scenario for another role.', 'Вы прошли без ошибок. Попробуйте сценарий другой роли.', 'Xatosiz tugatdingiz. Boshqa rol ssenariysini sinab ko‘ring.'],
  'Yeniden dene': ['Try again', 'Повторить', 'Qayta urinish'], 'Başka senaryo': ['Another scenario', 'Другой сценарий', 'Boshqa ssenariy'],
  'Bu adımda': ['In this step', 'На этом шаге', 'Bu qadamda'], 'Menüde': ['In the menu', 'В меню', 'Menyuda'], 'Oraya git': ['Go there', 'Перейти', 'U yerga o‘tish'],
  'Doğru': ['Correct', 'Верно', 'To‘g‘ri'], 'Sonraki adım': ['Next step', 'Следующий шаг', 'Keyingi qadam'], 'Senaryoyu bitir': ['Finish scenario', 'Завершить сценарий', 'Ssenariyni yakunlash'],
  'Adımı yeniden dene': ['Retry step', 'Повторить шаг', 'Qadamni qayta urinish'],
  'Adımı yapmanı bekliyorum; doğru yapınca burası yeşile döner.': ['Waiting for you to do the step; this turns green when it is right.', 'Жду выполнения шага; при верном действии здесь станет зелёным.', 'Qadamni bajarishingizni kutyapman; to‘g‘ri bo‘lsa bu yer yashil bo‘ladi.'],
  'Neden önemli': ['Why it matters', 'Почему это важно', 'Nega muhim'], 'İpucu': ['Hint', 'Подсказка', 'Maslahat'], 'İpucu göster': ['Show hint', 'Показать подсказку', 'Maslahatni ko‘rsatish'],
  'Senaryoyu baştan al': ['Restart scenario', 'Начать сценарий заново', 'Ssenariyni boshidan boshlash'],
  'Rol': ['Role', 'Роль', 'Rol'], 'Veri': ['Data', 'Данные', 'Ma’lumot'], 'yaptıkların yalnız bu kopyada kalır': ['what you do stays only in this copy', 'ваши действия остаются только в этой копии', 'qilganlaringiz faqat shu nusxada qoladi'],
  'Senaryolar': ['Scenarios', 'Сценарии', 'Ssenariylar'], 'Baştan al': ['Start over', 'Начать заново', 'Boshidan olish'], 'Simülasyondan çık': ['Leave simulation', 'Выйти из симуляции', 'Simulyatsiyadan chiqish'],
  'Simülasyon verisi başa dönsün mü? Yalnız senin kopyan sıfırlanır; ortak demo değişmez.': ['Reset the simulation data? Only your copy is reset; the shared demo does not change.', 'Сбросить данные симуляции? Сбрасывается только ваша копия; общее демо не меняется.', 'Simulyatsiya ma’lumotlari boshiga qaytsinmi? Faqat sizning nusxangiz tiklanadi; umumiy demo o‘zgarmaydi.'],
  'Platformu gerçek kayıtlara ve ortak demoya dokunmadan dene. Her kullanıcı kendi kopyasında çalışır; her rolü deneyebilirsin. Yanlış yapınca kutucuklar ne olduğunu ve ne yapman gerektiğini söyler. İstediğin kadar baştan alabilirsin.': ['Try the platform without touching real records or the shared demo. Each user works in their own copy and can try every role. When something goes wrong, the guide boxes explain what happened and what to do. Start over as often as you like.', 'Пробуйте платформу, не затрагивая реальные записи и общее демо. Каждый работает в своей копии и может попробовать любую роль. При ошибке подсказки объяснят, что произошло и что делать. Начинайте заново сколько угодно.', 'Platformani haqiqiy yozuvlar va umumiy demoga tegmasdan sinab ko‘ring. Har bir foydalanuvchi o‘z nusxasida ishlaydi va har bir rolni sinashi mumkin. Xato qilsangiz, qutichalar nima bo‘lganini va nima qilish kerakligini aytadi. Xohlagancha boshidan boshlang.'],
  'Şu an simülasyondasın': ['You are in the simulation', 'Вы в симуляции', 'Hozir simulyatsiyadasiz'],
  'Üstteki şeritten rol değiştirebilir, baştan alabilir ya da çıkabilirsin.': ['Use the strip above to change role, start over or leave.', 'На полосе сверху можно сменить роль, начать заново или выйти.', 'Yuqoridagi tasmadan rolni almashtirish, boshidan olish yoki chiqish mumkin.'],
  'Senaryolar: işi adım adım öğren': ['Scenarios: learn the job step by step', 'Сценарии: изучайте работу шаг за шагом', 'Ssenariylar: ishni qadamma-qadam o‘rganing'],
  'Tamamlandı': ['Completed', 'Пройден', 'Bajarildi'], 'adım': ['steps', 'шагов', 'qadam'], 'dk': ['min', 'мин', 'daq'], 'en iyi süre': ['best time', 'лучшее время', 'eng yaxshi vaqt'],
  'Yeniden başlat': ['Start again', 'Начать снова', 'Qayta boshlash'], 'Başlat': ['Start', 'Начать', 'Boshlash'],
  'Veriyle serbest dene': ['Try freely with data', 'Свободная практика с данными', 'Ma’lumot bilan erkin sinash'],
  'Senaryo olmadan da girip istediğin rolle istediğin işi deneyebilirsin. Platform bir işlemi durdurursa uyarı, açıklamasıyla kutucukta görünür.': ['You can also enter without a scenario and try any job in any role. If the platform stops an action, the warning appears in a box with an explanation.', 'Можно войти и без сценария и пробовать любую работу в любой роли. Если платформа остановит действие, предупреждение появится в подсказке с пояснением.', 'Ssenariysiz ham kirib, istalgan rolda istalgan ishni sinashingiz mumkin. Platforma amalni to‘xtatsa, ogohlantirish izohi bilan qutichada chiqadi.'],
  'Şu an bu veride': ['Current data', 'Текущие данные', 'Hozirgi ma’lumot'], 'Bu veriyle baştan al': ['Start over with this data', 'Начать заново с этими данными', 'Shu ma’lumot bilan boshidan olish'], 'Simülasyona gir': ['Enter simulation', 'Войти в симуляцию', 'Simulyatsiyaga kirish'],
  'Kayıtlı simülasyonun var': ['You have a saved simulation', 'У вас есть сохранённая симуляция', 'Saqlangan simulyatsiyangiz bor'], 'Kaldığın yerden devam et': ['Continue where you left off', 'Продолжить с места остановки', 'To‘xtagan joydan davom etish'], 'Kaydı sil': ['Delete save', 'Удалить сохранение', 'Saqlanganni o‘chirish'],
  'Kutucuklar ne söyler': ['What the boxes tell you', 'Что подсказывают блоки', 'Qutichalar nima deydi'],
  'Adımda hangi rolle, menünün neresinde, hangi düğmeye basacağını söyler. Sıradaki düğme ekranda yanıp söner.': ['Tells you which role, where in the menu and which button to press. The next button pulses on screen.', 'Говорит, под какой ролью, где в меню и какую кнопку нажать. Следующая кнопка подсвечивается.', 'Qaysi rolda, menyuning qayerida va qaysi tugmani bosishni aytadi. Keyingi tugma ekranda miltillaydi.'],
  'Adımı doğru yapınca ne olduğunu açıklar ve sonraki adımı açar.': ['When you do the step right, it explains what happened and opens the next step.', 'При верном выполнении объясняет результат и открывает следующий шаг.', 'Qadamni to‘g‘ri bajarsangiz, nima bo‘lganini tushuntiradi va keyingi qadamni ochadi.'],
  'Yanlış düğmeye ya da yanlış seçime ne yol açtığını ve nasıl düzelteceğini söyler. Platformun kendi uyarıları da burada açıklanır.': ['Explains what a wrong button or choice caused and how to fix it. The platform’s own warnings are explained here too.', 'Объясняет, к чему привела неверная кнопка или выбор и как исправить. Здесь же поясняются предупреждения платформы.', 'Noto‘g‘ri tugma yoki tanlov nimaga olib kelganini va qanday tuzatishni aytadi. Platformaning o‘z ogohlantirishlari ham shu yerda tushuntiriladi.'],
  'Yeniden dene': ['Try again', 'Повторить', 'Qayta urinish'],
  '“Adımı yeniden dene” yalnız o adımı, “Senaryoyu baştan al” bütün senaryoyu geri alır. Ortak demo hiç değişmez.': ['“Retry step” undoes only that step, “Restart scenario” undoes the whole scenario. The shared demo never changes.', '«Повторить шаг» откатывает только этот шаг, «Начать сценарий заново» — весь сценарий. Общее демо не меняется.', '«Qadamni qayta urinish» faqat shu qadamni, «Ssenariyni boshidan boshlash» butun ssenariyni qaytaradi. Umumiy demo hech o‘zgarmaydi.'] };
  Object.keys(TRS).forEach(k => { I18N[k] = TRS[k]; }); if (typeof TC !== 'undefined' && TC.clear) TC.clear(); }

// Kısayol: #kullanıcı~sim, #kullanıcı~sim~senaryo veya #kullanıcı~sim~yogun
try { const parts = ((window.location && window.location.hash) || '').replace(/^#/, '').split('~'); const pv = (typeof SIM_PREVIEW === 'string' && !parts[1]) ? SIM_PREVIEW.split('~') : parts;
  if (pv[1] === 'sim') { simPerm(); if (!S.userId && pv[0]) doLogin(pv[0], DEMO_PASS); if (S.userId) { S.page = 'sim'; if (pv[2] && SIM_SC.some(x => x.id === pv[2])) simStart(pv[2]); else if (pv[2] && SIM_SETS.some(x => x.k === pv[2])) simEnter(pv[2], true); } } } catch (e) { /* kısayol çalışmazsa normal açılış */ }
