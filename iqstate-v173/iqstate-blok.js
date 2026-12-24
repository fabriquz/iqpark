// ===== v173 · 24.12.2026 · IQState bağlantısı (fabriq: "hepsini yap") =====
// IQPark IQState'e yalnız toplam ve aşama verir; değerlendirme IQState'in işi. Olay adları ve alanları ortak sözleşmedendir (iq-core 0.6.0).
// Kayıt: z.iqs = { core, prod (üretime başlama günü), prom (firmanın sözleri), conn (bağlantı günleri), decl[dönem][firma], rep[dönem], ann[yıl], box (gönderim listesi), snap }.
// İki çalışma biçimi: sunucu yoksa kayıt tarayıcıda durur ve hiçbir yere gitmez; IQPark sunucusuna bağlanınca aynı iş sunucuda yapılır, IQState'e yalnız sunucu gönderir.
const IQS_FEW = 3;
const IQS_REG = { qq: 'Karakalpakistan', xo: 'Harezm', na: 'Navoi', bu: 'Buhara', sa: 'Semerkant', qa: 'Kaşkaderya', su: 'Surhanderya', ji: 'Cizzah', si: 'Sirderya', tv: 'Taşkent bölgesi', ts: 'Taşkent şehri', nm: 'Namangan', an: 'Andican', fa: 'Fergana' };
const IQS_WHY = { demand: 'Sipariş az', labour: 'İşçi bulunamıyor', input: 'Hammadde ya da ekipman eksik', finance: 'Finansman yetersiz', energy: 'Enerji yetersiz', permit: 'İzin bekleniyor', other: 'Diğer' };
const IQS_PROM = { invest: ['Yatırım (USD)', 'invest'], jobs: ['Çalışan sayısı', 'jobs'], export: ['Yıllık ihracat (USD)', 'exportUsd'], start: ['Üretime başlama', ''] };
const IQS_EV = { 'zone.capacity': 'Toplam parsel sayısı', 'application.step_changed': 'Firmanın adımı değişti', 'resident.operating': 'Firma üretime başladı', 'connection.completed': 'Altyapı bağlantısı bitti', 'report.approved': 'Çeyrek raporu', 'operations.approved': 'İşletme bilgileri', 'capacity.approved': 'Kapasite raporu', 'production.approved': 'Üretim raporu', 'incentive.approved': 'İmtiyaz raporu', 'annual.approved': 'Yıllık rapor', 'obligation.overdue': 'Geciken söz' };
const IQS_STEP = { application: 'Başvuru', review: 'Değerlendirme', contract: 'Sözleşme', setup: 'Kurulum', operating: 'Faaliyet' };
const IQS_ST2 = { parsel_teklif: 'review', tahsis: 'review', sozlesme: 'contract', sozlesme_onay: 'contract', proje: 'setup', insaat: 'setup', iskan: 'setup', baglanti: 'setup', sayac: 'setup', uretim_bekliyor: 'setup', tamam: 'operating' };
// ----- Çeyrek takvimi
const iqsPer = d => d.slice(0, 4) + '-Q' + Math.ceil(+d.slice(5, 7) / 3);
const iqsPrev = p => p.slice(6) === '1' ? (p.slice(0, 4) - 1) + '-Q4' : p.slice(0, 6) + (p.slice(6) - 1);
const iqsMonths = p => [2, 1, 0].map(i => p.slice(0, 5) + String(p.slice(6) * 3 - i).padStart(2, '0'));
const iqsEnd = p => p.slice(0, 5) + ['03-31', '06-30', '09-30', '12-31'][p.slice(6) - 1];
const iqsOpen = () => { const L = []; for (let p = iqsPrev(iqsPer(todayS)); L.length < 4; p = iqsPrev(p)) L.push(p); return L; };
const iqsPN = p => p.slice(0, 4) + ' · ' + t(p.slice(6) + '. çeyrek');
const iqsSum = L => olR(L.reduce((a, b) => a + (b || 0), 0), 2);
// Firmanın çeyrek ihracatı aylık ihracat kayıtlarından; üç aydan biri eksikse bilinmiyor
function iqsExp(z, cid, per) { const F = exYear(z, per.slice(0, 4)), m = F && F[cid] && F[cid].m; if (!m) return null; const L = iqsMonths(per).map(x => m[+x.slice(5) - 1]); return L.some(v => v == null) ? null : iqsSum(L); }
// ----- Kayıt ve örnek veri
// Üretim işletmesi, hizmet işletmesi ve teknoloji firması; laboratuvar, kuluçka ve sosyal tesis rapora girmez
const iqsFirm = c => ['A1', 'A2', 'D2'].indexOf(uySb(c)) >= 0;
const iqsCos = z => z.companies.filter(c => c.status === 'active' && iqsFirm(c));
const iqsStage = (z, c) => liveCo(c, z) ? (z.iqs.prod[c.id] ? 'tamam' : 'uretim_bekliyor') : c.stage;
const iqsPar = (z, c) => { const p = c.parcelId && parcelOf(z, c.parcelId); return p ? p.code : null; };
function iqsS(z) {
  if (z.iqs && z.iqs.v === 1) return z.iqs;
  try { uySeed(z); op6Migrate(S.db); } catch (e) { /* üye kaydı yok */ }
  const I = z.iqs = { v: 1, core: { code: 'demo' + (z.code.charCodeAt(0) - 64), region: { E: 'sa', F: 'bu' }[z.code] || 'tv', tenancy: z.code === 'F' ? 'state' : 'private', sales: false }, prod: {}, prom: {}, conn: {}, decl: {}, rep: {}, ann: {}, box: [], day: '', snap: { parcels: z.parcels.length, st: {} } };
  // Örnek veri: faal firmaların çoğu üretimde, son ikisi "üretime başladı" denmesini bekler; biten çeyreğin beyanlarının bir bölümü gelmiş
  const L = iqsCos(z).filter(c => liveCo(c, z)), P = iqsOpen(), W = L.filter(c => c.parcelId && uyG(c) !== 'X' && !c.parentId && z.contracts.some(k => k.companyId === c.id)).slice(-2);
  L.filter(c => W.indexOf(c) < 0).forEach(c => { const k = z.contracts.find(x => x.companyId === c.id); I.prod[c.id] = addDays(60 + ozHash(c.name) % 90, k && k.start < addDays(-200) ? k.start : addDays(-420)); });
  iqsCos(z).forEach(c => { const i = c.incentive; if (i && i.minInvest > 1) I.prom[c.id] = { invest: { target: i.minInvest, due: i.deadline }, jobs: { target: Math.max(1, i.minJobs), due: i.deadline } }; });
  W.forEach((c, i) => { I.prom[c.id] = Object.assign(I.prom[c.id] || {}, { start: { due: addDays(i ? 75 : 20) } }); const b = addDays(-50 + i * 12), e = addDays(-12 + i * 5); I.conn[c.id] = { electric: { req: b, done: e }, water: { req: b, done: addDays(-3, e) } }; });
  [P[1], P[0]].forEach((per, k) => { const D = I.decl[per] = {}; L.filter(c => I.prod[c.id] && I.prod[c.id] <= iqsEnd(per)).forEach(c => { const r = ozHash(c.id + per); if (k && r % 10 > 6) return; const jobs = c.employees || 0, out = Math.round(jobs * (2600 + r % 2400) / 100) * 100, low = r % 4 === 0;
    D[c.id] = Object.assign({ invest: (c.incentive && c.incentive.actualInvest) || c.investment || 0, jobs, exportUsd: iqsExp(z, c.id, per) || 0, at: addDays(6 + r % 9, iqsEnd(per)) + ' 11:20', below: low, vacantJobs: r % 5 }, low ? { reason: Object.keys(IQS_WHY)[r % 6] } : {}, r % 3 ? { women: Math.round(jobs * (0.2 + (r % 30) / 100)), wagesUzs: jobs * (13 + r % 6) * 1e6, accidents: r % 11 === 0 ? 1 : 0 } : {}, r % 5 < 3 ? { outputUsd: out, localUsd: Math.round(out * (0.35 + (r % 40) / 100)) } : {}, r % 7 < 3 ? { taxUsd: Math.round(out * 0.03), customsUsd: Math.round(out * 0.02) } : {}); }); });
  z.companies.forEach(c => { I.snap.st[c.id] = iqsStage(z, c); });
  iqsPush(z, 'zone.capacity', { parcels: z.parcels.length }, { at: addDays(2, iqsEnd(P[1])) + ' 09:10' });
  const adm = S.db.users.find(x => x.role === 'zone_admin' && x.zone === z.code) || {}, at = addDays(16, iqsEnd(P[1])) + ' 15:40';
  iqsLock(z, P[1], { outageHours: 5.5, commonAccidents: 0 }, at, adm.name || '');
  return I;
}
// ----- Gönderim listesi (yerel). Özel bölgede parsel ve firma kaydı numarası olaya girmez.
function iqsPush(z, type, data, o) { const I = z.iqs, c = o && o.c, e = { id: iqsId(), type, at: (o && o.at) || nowStr(), data };
  if (c && I.core.tenancy === 'state') { e.ref = 'F-' + c.id; const p = iqsPar(z, c); if (p) e.parcel = p; }
  I.box.unshift(e); if (I.box.length > 300) I.box.length = 300; }
const iqsId = () => { try { return crypto.randomUUID(); } catch (e) { const x = () => Math.floor(Math.random() * 65536).toString(16).padStart(4, '0'); return x() + x() + '-' + x() + '-4' + x().slice(1) + '-a' + x().slice(1) + '-' + x() + x() + x(); } };
// ----- Dönem toplamları: yalnız beyan edilen ve kayıtlı olan sayılar; özel bölgede 3 firmadan az olan sayı gitmez (sunucudaki kuralın aynısı)
function iqsTotals(z, per, inp) {
  const I = z.iqs, min = I.core.tenancy === 'private' ? IQS_FEW : 1, end = iqsEnd(per), M = iqsMonths(per), D = I.decl[per] || {};
  const R = Object.keys(D).map(id => Object.assign({ id: +id }, D[id])).filter(r => coOf(z, r.id)), on = id => I.prod[id] && I.prod[id] <= end;
  const has = (...k) => { const l = R.filter(r => k.every(x => r[x] != null)); return l.length >= min ? l : []; }, S1 = (l, k) => iqsSum(l.map(r => r[k]));
  const up = iqsCos(z).filter(c => on(c.id)), T = { declared: R.length, expected: up.length, few: R.length < min, report: null, operations: null, capacity: null, production: null, incentive: null };
  if (T.few) return T;
  T.report = { period: per, firms: R.length, investUsd: S1(R, 'invest'), exportUsd: S1(R, 'exportUsd'), jobs: S1(R, 'jobs') };
  const p = has('outputUsd', 'localUsd'), i = has('taxUsd', 'customsUsd'), c = has('below', 'vacantJobs').filter(r => on(r.id));
  if (p.length) T.production = { period: per, outputUsd: S1(p, 'outputUsd'), localUsd: S1(p, 'localUsd') };
  if (i.length) T.incentive = { period: per, taxUsd: S1(i, 'taxUsd'), customsUsd: S1(i, 'customsUsd') };
  if (c.length >= min) { const G = {}; c.forEach(r => { if (r.below) G[r.reason] = (G[r.reason] || 0) + 1; }); T.capacity = { period: per, firms: c.length, below: c.filter(r => r.below).length, reasons: G, vacantJobs: S1(c, 'vacantJobs') }; }
  const o = { period: per }, a = up.filter(x => x.parcelId), w = has('wagesUzs'), f = has('women'), k = has('accidents');
  if (inp.outageHours != null) o.outageHours = inp.outageHours;
  if (a.length >= min) o.operatingHa = olHa(sum(Array.from(new Set(a.map(x => x.parcelId))).map(id => parcelOf(z, id)).filter(Boolean), 'area'));
  if (w.length) o.wagesUzs = S1(w, 'wagesUzs');
  if (f.length) { o.women = S1(f, 'women'); o.workforce = S1(f, 'jobs'); }
  if (k.length && inp.commonAccidents != null) o.accidents = S1(k, 'accidents') + inp.commonAccidents;
  const C = []; Object.keys(I.conn).forEach(id => Object.values(I.conn[id]).forEach(x => { if (x.done && M.indexOf(x.done.slice(0, 7)) >= 0) C.push({ id, d: daysBetween(x.req, x.done) }); }));
  if (C.length && new Set(C.map(x => x.id)).size >= min) { o.connections = C.length; o.connectionDays = olR(iqsSum(C.map(x => x.d)) / C.length, 1); }
  if (Object.keys(o).length > 1) T.operations = o;
  return T;
}
// Bölgenin kendi kayıtlarından gelen iki sayı: kesinti saati ve ortak alandaki iş kazası (firmanın kendi kazası firmanın beyanındadır)
const iqsInp = (z, per) => ({ outageHours: olR(iqsMonths(per).reduce((s, m) => s + sum(olOuts(z, m), 'hours'), 0), 1), commonAccidents: iqsMonths(per).reduce((s, m) => s + olEv(z, m, 'kaza').filter(e => !e.companyId).length, 0) });
function iqsLock(z, per, inp, at, by, note) {
  const I = z.iqs, old = I.rep[per], T = iqsTotals(z, per, inp); if (!T.report) return null;
  I.rep[per] = { st: 'approved', rev: old ? old.rev + 1 : 1, at, by, inp, T, old: old ? (old.old || []).concat([{ rev: old.rev, at: old.at, why: old.why }]) : [], note };
  ['report', 'operations', 'capacity', 'production', 'incentive'].forEach(k => { if (T[k]) iqsPush(z, k + '.approved', T[k], { at }); });
  return I.rep[per];
}
function iqsLocal(z, per) { const I = iqsS(z), r = I.rep[per], lock = r && r.st === 'approved', D = I.decl[per] || {};
  return { status: r ? r.st : 'open', rev: r ? r.rev : 0, at: r && r.at, by: r && r.by, why: r && r.why, totals: lock ? r.T : iqsTotals(z, per, iqsInp(z, per)),
    declarations: Object.keys(D).map(id => ({ c: coOf(z, +id), d: D[id] })).filter(x => x.c).map(x => ({ code: x.c.id, name: x.c.name, declaredAt: x.d.at, d: x.d })),
    missing: iqsCos(z).filter(c => I.prod[c.id] && I.prod[c.id] <= iqsEnd(per) && !D[c.id]).map(c => ({ code: c.id, name: c.name })) }; }
// ----- IQPark sunucusu (yalnız kurulu olduğu adreste görünür; claude.ai kopyası ve Vercel demo kalır)
const IQN = { probe: 0, on: false, me: null, box: {}, q: {}, dirty: {}, err: '', busy: false };
async function iqsReq(method, path, body) {
  let r; try { r = await fetch('/api' + path, { method, credentials: 'same-origin', headers: body ? { 'content-type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined }); } catch (e) { throw new Error(t('Sunucuya ulaşılamadı')); }
  let j = null; try { j = await r.json(); } catch (e) { throw new Error(t('Sunucuya ulaşılamadı')); }
  if (r.status === 401) { IQN.on = false; IQN.me = null; }
  if (!r.ok) throw new Error((j && j.error) || 'HTTP ' + r.status); return j;
}
const iqsCan = () => { const l = window.location || {}; return /^https?:$/.test(l.protocol || '') && !/(^|\.)(claude\.ai|claudeusercontent\.com|claude\.site|vercel\.app)$/.test(l.hostname || ''); };
function iqsProbe() { if (IQN.probe || !iqsCan()) return; IQN.probe = 1;
  iqsReq('GET', '/health').then(x => { if (!x || x.ok !== true) return; IQN.probe = 2; return iqsReq('GET', '/me').then(iqsIn, () => { /* giriş yapılmamış */ }); }, () => { /* bu adreste sunucu yok */ }).then(() => { if (IQN.probe === 2 && S.view === 'app') render(); }); }
const iqsMe = z => !!(IQN.on && IQN.me && (IQN.me.role === 'company' ? S.role === 'company' : IQN.me.zones.indexOf(z.code) >= 0 && S.role !== 'company'));
function iqsIn(me) { IQN.me = me; IQN.on = true; IQN.box = {}; IQN.q = {}; IQN.err = ''; }
async function iqsLogin() { const v = await formDialog('IQPark sunucusuna gir', [{ key: 'username', label: 'Kullanıcı adı', required: true }, { key: 'password', label: 'Parola', type: 'password', required: true }], { submit: 'Gir' }); if (!v) return;
  try { await iqsReq('POST', '/login', { username: v.username, password: v.password }); iqsIn(await iqsReq('GET', '/me')); toast(t('Sunucuya bağlandı'), 'ok'); } catch (e) { toast(e.message, 'err'); } render(); }
async function iqsLogout() { try { await iqsReq('POST', '/logout'); } catch (e) { /* oturum zaten kapalı */ } IQN.on = false; IQN.me = null; render(); }
// İş önce sunucuda yapılır; sunucu kabul etmezse ekrandaki kayıt da değişmez. Bağlı değilse iş yalnız tarayıcıda yapılır.
async function iqsDo(z, method, path, body) { if (!iqsMe(z)) return true; try { await iqsReq(method, path, body); IQN.box = {}; IQN.q = {}; return true; } catch (e) { toast(e.message, 'err'); render(); return false; } }
const iqsTm = s => new Date(Date.parse(s) + 18e6).toISOString().slice(0, 16).replace('T', ' '); // Taşkent saati
const iqsZ = z => '/zones/' + encodeURIComponent(z.code);
function iqsFetch(slot, key, path) { const x = slot[key]; if (x) return x.v || null; slot[key] = {}; iqsReq('GET', path).then(v => { slot[key] = { v }; }, e => { slot[key] = { v: { error: e.message } }; }).then(() => { if (S.view === 'app' && !liveBusy()) render(); }); return null; }
function iqsView(z, per) { const L = iqsLocal(z, per); if (!iqsMe(z)) return L; const i = iqsInp(z, per), v = iqsFetch(IQN.q, z.code + per, iqsZ(z) + '/quarters/' + per + '?outageHours=' + i.outageHours + '&commonAccidents=' + i.commonAccidents);
  if (!v || v.error) return { wait: !v, error: v && v.error }; return Object.assign(v, { declarations: v.declarations.map(d => d.d ? d : { code: d.code, name: d.name, declaredAt: iqsTm(d.declaredAt), d: Object.assign({ invest: d.investUsd }, d) }) }); }
const iqsPB = (z, c) => ({ name: c.name, stage: iqsStage(z, c) === 'tamam' ? 'uretim_bekliyor' : iqsStage(z, c), parcel: iqsPar(z, c) });
const iqsPL = z => ({ parcels: z.parcels.map(p => ({ code: iqsPcode(p.code), areaM2: p.area, status: p.status })) });
const iqsPcode = s => String(s).replace(/[^A-Za-z0-9/_-]/g, '-').slice(0, 40);
const iqsPbody = (z, id) => { const p = z.iqs.prom[id] || {}, o = {}; Object.keys(p).forEach(k => { o[k] = k === 'start' ? { due: p[k].due } : { target: p[k].target, due: p[k].due }; }); return o; };
// Örnek kaydı sunucuya bir kez aktarır; sonraki değişiklikler kendiliğinden gider
async function iqsUpload(z) {
  if (!(await confirmDialog(t('Bu bölgenin parselleri, firmaları ve sözleri sunucuya aktarılacak. Sunucudaki aynı numaralı kayıtlar güncellenir.'), 'Aktar'))) return;
  const I = iqsS(z), C = iqsCos(z); IQN.busy = true; render();
  try { await iqsReq('PUT', iqsZ(z) + '/parcels', iqsPL(z));
    const have = {}; (await iqsReq('GET', iqsZ(z) + '/companies')).forEach(c => { have[c.code] = c; });
    for (const c of C) { const u = iqsZ(z) + '/companies/' + c.id, old = have[c.id], done = {}; if (old) old.connections.forEach(x => { if (x.connectedOn) done[x.kind] = 1; });
      const b = iqsPB(z, c); if (b.parcel) b.parcel = iqsPcode(b.parcel); await iqsReq('PUT', u, b);
      if (I.prod[c.id] && !(old && old.operatingOn)) await iqsReq('POST', u + '/operating', { on: I.prod[c.id] });
      if (I.prom[c.id]) await iqsReq('PUT', u + '/promises', iqsPbody(z, c.id));
      for (const k of Object.keys(I.conn[c.id] || {})) if (!done[k]) await iqsReq('PUT', u + '/connections/' + k, { requestedOn: I.conn[c.id][k].req, connectedOn: I.conn[c.id][k].done || null }); }
    I.up = nowStr(); iqsSnap(z); toast(t('Kayıtlar sunucuya aktarıldı'), 'ok'); } catch (e) { toast(e.message, 'err'); }
  IQN.busy = false; IQN.box = {}; IQN.q = {}; render();
}
const iqsSnap = z => { const s = z.iqs.snap = { parcels: z.parcels.length, st: {} }; z.companies.forEach(c => { s.st[c.id] = iqsStage(z, c); }); };
// Her çizimde: hangi ekrandan yapılırsa yapılsın aşama ve parsel değişikliği bir kez yakalanır
function iqsStamp() { try { const z = S.db && S.zone && S.db.zones[S.zone]; if (S.view !== 'app' || !z || !z.companies || !z.contracts || z.status === 'askida') return; const I = iqsS(z), P = I.snap, net = iqsMe(z) && I.up, ch = [];
  if (z.parcels.length !== P.parcels) { if (net) ch.push(['PUT', iqsZ(z) + '/parcels', iqsPL(z)]); else iqsPush(z, 'zone.capacity', { parcels: z.parcels.length }); }
  iqsCos(z).forEach(c => { const a = P.st[c.id], b = iqsStage(z, c); if (a === b) return; if (net) { const x = iqsPB(z, c); if (x.parcel) x.parcel = iqsPcode(x.parcel); ch.push(['PUT', iqsZ(z) + '/companies/' + c.id, x]); return; }
    const from = a ? IQS_ST2[a] : null, to = IQS_ST2[b]; if (from !== to && !(I.core.sales && to !== 'setup' && to !== 'operating')) iqsPush(z, 'application.step_changed', { from, to }, { c }); });
  if (net) { if (ch.length && !IQN.busy && !(IQN.wait > Date.now())) { IQN.busy = true; (async () => { try { for (const x of ch) await iqsReq(x[0], x[1], x[2]); iqsSnap(z); IQN.err = ''; IQN.box = {}; IQN.q = {}; } catch (e) { IQN.err = e.message; IQN.wait = Date.now() + 60000; } IQN.busy = false; })(); } return; }
  if (z.parcels.length !== P.parcels || z.companies.some(c => P.st[c.id] !== iqsStage(z, c))) iqsSnap(z);
  if (I.day !== todayS) { I.day = todayS; iqsLate(z); } } catch (e) { if (window.console) console.warn('iqstate', e); } }
// ----- Sözler: durum ve gecikme. Yatırım, çalışan ve ihracat firmanın beyanından bilinir; sürenin dolduğu çeyrek beyan edilmeden "gecikti" denmez.
function iqsPromSt(z, c, k) { const I = z.iqs, p = (I.prom[c.id] || {})[k]; if (!p) return null;
  if (k === 'start') { const on = I.prod[c.id]; return { got: on || null, st: on ? 'tam' : p.due < todayS ? 'gec' : 'sur' }; }
  const Q = Object.keys(I.decl).filter(q => I.decl[q][c.id]).sort().reverse(), y = []; for (let q = Q[0]; q && y.length < 4; q = iqsPrev(q)) y.push(q);
  const L = k === 'export' ? Q.filter(q => y.indexOf(q) >= 0) : Q.slice(0, 1), got = L.length ? iqsSum(L.map(q => I.decl[q][c.id][IQS_PROM[k][1]])) : null;
  const known = Q.length && iqsEnd(Q[0]) >= p.due && (k !== 'export' || L.length === 4);
  return { got, st: got != null && got >= p.target ? 'tam' : p.due >= todayS ? 'sur' : known ? 'gec' : 'bek' }; }
function iqsLate(z) { const I = z.iqs; iqsCos(z).forEach(c => Object.keys(I.prom[c.id] || {}).forEach(k => { const p = I.prom[c.id][k]; if (p.due >= todayS || p.told || p.met) return; const s = iqsPromSt(z, c, k).st; if (s === 'tam') p.met = todayS; if (s === 'gec') { p.told = todayS; iqsPush(z, 'obligation.overdue', { kind: k }, { c }); } })); }
// ----- Firma kartı
const IQS_PS = { tam: ['Tutuldu', 'st-vacant'], sur: ['Süresi var', ''], gec: ['Gecikti', 'as-fault'], bek: ['Beyan bekleniyor', 'ps-talep'] };
const iqsW = () => can('olcum', 'a');
const iqsN = (v, u) => v == null ? h('span', { class: 'olno' }, 'veri yok') : h('span', { class: 'notr' }, olF(v), u ? ' ' + t(u) : '');
async function iqsStart(z, c) {
  const v = await formDialog(t('Üretime başladı') + ' · ' + c.name, [{ key: 'on', label: 'Üretimin başladığı gün', type: 'date', required: true, value: todayS, max: todayS }], { submit: 'Üretime başladı', check: v => v.on > todayS ? t('Gün gelecekte olamaz') : null, live: () => h('p', { class: 'small muted' }, 'Firma bu günden sonra IQState raporlarında üretimde sayılır. Bu kayıt geri alınmaz.') });
  if (!v || !(await iqsDo(z, 'POST', iqsZ(z) + '/companies/' + c.id + '/operating', { on: v.on }))) return;
  const I = iqsS(z); I.prod[c.id] = v.on; I.snap.st[c.id] = 'tamam';
  if (!iqsMe(z)) { const at = v.on === todayS ? nowStr() : v.on + ' 12:00'; iqsPush(z, 'application.step_changed', { from: 'setup', to: 'operating' }, { c, at }); iqsPush(z, 'resident.operating', {}, { c, at }); }
  audit('update', 'firma ' + c.name, 'üretime başladı · ' + v.on); toast(t('Üretime başladığı kaydedildi'), 'ok'); render();
}
async function iqsPromEdit(z, c) {
  const p = iqsS(z).prom[c.id] || {}, F = []; Object.keys(IQS_PROM).forEach(k => { const x = p[k] || {}; if (k !== 'start') F.push({ key: k, label: IQS_PROM[k][0], type: 'number', min: 1, value: x.target }); F.push({ key: k + 'D', label: t(IQS_PROM[k][0]) + ' · ' + t('son gün'), type: 'date', value: x.due }); });
  const v = await formDialog(t('Firmanın sözleri') + ' · ' + c.name, F, { check: v => Object.keys(IQS_PROM).some(k => k !== 'start' && (v[k] == null) !== !v[k + 'D']) ? t('Her söz için tutar ve son gün birlikte yazılır') : null }); if (!v) return;
  const o = {}; Object.keys(IQS_PROM).forEach(k => { if (!v[k + 'D']) return; const n = { due: v[k + 'D'] }; if (k !== 'start') n.target = v[k]; o[k] = p[k] && p[k].due === n.due && p[k].target === n.target ? p[k] : n; });
  const old = z.iqs.prom[c.id]; z.iqs.prom[c.id] = o; if (!(await iqsDo(z, 'PUT', iqsZ(z) + '/companies/' + c.id + '/promises', iqsPbody(z, c.id)))) { z.iqs.prom[c.id] = old; return; }
  z.iqs.day = ''; audit('update', 'firma ' + c.name, 'sözleri güncellendi'); toast('Kaydedildi', 'ok'); render();
}
async function iqsConnEdit(z, c, k) { const x = ((iqsS(z).conn[c.id] || {})[k]) || {}, v = await formDialog(t(KINDS[k].label) + ' · ' + t('bağlantı günleri'), [{ key: 'req', label: 'Başvuru günü', type: 'date', required: true, value: x.req, max: todayS }, { key: 'done', label: 'Bağlantının açıldığı gün', type: 'date', value: x.done, max: todayS }], { check: v => v.done && v.done < v.req ? t('Bitiş günü başvurudan önce olamaz') : v.req > todayS || (v.done || '') > todayS ? t('Gün gelecekte olamaz') : null });
  if (v) { if (await iqsConnSet(z, c, k, v.req, v.done || null)) { toast('Kaydedildi', 'ok'); render(); } } }
async function iqsConnSet(z, c, k, req, done) { if (!(await iqsDo(z, 'PUT', iqsZ(z) + '/companies/' + c.id + '/connections/' + k, { requestedOn: req, connectedOn: done }))) return false;
  const I = iqsS(z); (I.conn[c.id] = I.conn[c.id] || {})[k] = { req, done }; if (done && !iqsMe(z) && I.core.tenancy === 'state') iqsPush(z, 'connection.completed', { kind: k, requestedOn: req, connectedOn: done }, { c, at: done === todayS ? nowStr() : done + ' 12:00' }); return true; }
// "Bağlantı aç" formundan sonra: başvuru günü formdan, bitiş günü bugün
async function iqsConnected(z, c, req) { const L = z.subs.concat(z.conns).filter(x => x.companyId === c.id).map(x => x.kind); for (const k of Array.from(new Set(L))) if (!((iqsS(z).conn[c.id] || {})[k] || {}).done) await iqsConnSet(z, c, k, req && req <= todayS ? req : todayS, todayS); }
function iqsCard(z, c) {
  const I = iqsS(z), st = iqsStage(z, c), P = I.prom[c.id] || {}, C = I.conn[c.id] || {}, w = iqsW(), Q = Object.keys(I.decl).filter(q => I.decl[q][c.id]).sort().reverse();
  const kinds = NETK.filter(k => C[k] || z.subs.concat(z.conns).some(x => x.companyId === c.id && x.kind === k));
  return h('div', { class: 'iqsc' }, h('button', { class: 'olback', onclick: () => { S.iqCo = null; render(); } }, 'Listeye dön'), h('h2', { class: 'notr' }, c.name),
    h('div', { class: 'grid2' }, h('div', { class: 'panel lsoff' }, h('h4', null, 'Üretim'), kv([['Aşama', st === 'uretim_bekliyor' ? 'Üretime başlaması bekleniyor' : st === 'tamam' ? 'Üretimde' : stageOf(c).label], ['Parsel', iqsPar(z, c)], ['Üretime başladığı gün', I.prod[c.id]]]),
        st === 'uretim_bekliyor' ? w ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: () => iqsStart(z, c) }, 'Üretime başladı')) : null : st !== 'tamam' ? h('p', { class: 'small muted' }, 'Altyapı bağlantısı bitince buradan "Üretime başladı" denir.') : null),
      h('div', { class: 'panel lsoff' }, h('h4', null, 'Son beyan'), Q.length ? kv([['Dönem', iqsPN(Q[0])], ['Bugüne kadar yapılan yatırım', iqsN(I.decl[Q[0]][c.id].invest, 'USD')], ['Çalışan', iqsN(I.decl[Q[0]][c.id].jobs)], ['Çeyreğin ihracatı', iqsN(I.decl[Q[0]][c.id].exportUsd, 'USD')]]) : h('p', { class: 'olno' }, 'Firma henüz çeyrek beyanı vermedi'))),
    h('div', { class: 'panel sp lsoff' }, h('h4', null, 'Firmanın sözleri'), table([{ label: 'Söz', render: k => h('b', null, IQS_PROM[k][0]) }, { label: 'Hedef', num: true, render: k => k === 'start' ? '—' : iqsN(P[k].target) }, { label: 'Son gün', render: k => h('span', { class: 'notr' }, P[k].due) }, { label: 'Gerçekleşen', num: true, render: k => { const g = iqsPromSt(z, c, k).got; return k === 'start' ? (g ? h('span', { class: 'notr' }, g) : '—') : iqsN(g); } },
      { label: 'Durum', render: k => { const s = IQS_PS[iqsPromSt(z, c, k).st]; return badge(s[0], s[1]); } }], Object.keys(IQS_PROM).filter(k => P[k]), 'Kayıtlı söz yok'), w ? h('div', { class: 'toolbar' }, h('button', { onclick: () => iqsPromEdit(z, c) }, 'Düzenle')) : null),
    h('div', { class: 'panel sp lsoff' }, h('h4', null, 'Altyapı bağlantıları'),
    table([{ label: 'Hizmet', render: k => kindChip(k) }, { label: 'Başvuru günü', render: k => h('span', { class: 'notr' }, (C[k] || {}).req || '—') }, { label: 'Açıldığı gün', render: k => h('span', { class: 'notr' }, (C[k] || {}).done || '—') }, { label: 'Süre', num: true, render: k => C[k] && C[k].done ? iqsN(daysBetween(C[k].req, C[k].done), 'gün') : '—' },
      { label: '', render: k => w && !(C[k] && C[k].done) ? h('button', { class: 'small-btn', onclick: () => iqsConnEdit(z, c, k) }, 'Günleri yaz') : null }], kinds, 'Bağlantı yok')));
}
{ const _co = PAGES.companies; PAGES.companies = function () { const z = Z(), c = S.iqCo && coOf(z, S.iqCo); if (c) return iqsCard(z, c); S.iqCo = null; const v = _co.apply(this, arguments);
  try { const I = iqsS(z), L = iqsCos(z).filter(x => iqsStage(z, x) === 'uretim_bekliyor'); const H = v.querySelector('h2');
    if (L.length && iqsW() && H) H.after(h('div', { class: 'iqsbar' }, h('span', { class: 'olic', style: '--oc:#2c8a7a' }, icon('flow', 20)), h('div', null, h('b', null, 'Üretime başlaması beklenen firmalar'), h('div', { class: 'small muted' }, 'Altyapısı bitti. Üretime başlayınca kartından "Üretime başladı" deyin.')), h('span', { class: 'olact' }, L.slice(0, 4).map(x => h('button', { class: 'notr', onclick: () => { S.iqCo = x.id; render(); } }, x.name))))); } catch (e) { if (window.console) console.warn('iqstate', e); }
  return v; }; }
const iqsLink = r => iqsFirm(r) && r.status === 'active' ? h('button', { class: 'small-btn', onclick: () => { S.iqCo = r.id; render(); } }, 'Kart') : null;
// ----- Firma hesabı: çeyrek beyanı
async function iqsDeclare(z, c, per) {
  const I = iqsS(z), D = I.decl[per] = I.decl[per] || {}, old = D[c.id], prev = (I.decl[iqsPrev(per)] || {})[c.id], x = old || {}, ex = iqsExp(z, c.id, per), yn = [{ value: '', label: '—' }, { value: 'e', label: t('Evet') }, { value: 'h', label: t('Hayır') }], n = (key, label, value, required) => ({ key, label, type: 'number', min: 0, value, required });
  const v = await formDialog(t('Çeyrek beyanı') + ' · ' + iqsPN(per), [n('invest', 'Bugüne kadar yapılan toplam yatırım (USD)', x.invest != null ? x.invest : prev ? prev.invest : null, true), n('jobs', 'Çalışan sayısı', x.jobs != null ? x.jobs : c.employees, true),
    n('exportUsd', 'Çeyreğin ihracatı (USD)', x.exportUsd != null ? x.exportUsd : ex, true), n('women', 'Kadın çalışan sayısı', x.women), n('wagesUzs', 'Çeyrekte ödenen toplam brüt ücret (soʻm)', x.wagesUzs), n('accidents', 'İş kazası sayısı', x.accidents),
    { key: 'low', label: 'Planladığınız kapasitenin %70’inden az mı çalıştınız?', type: 'select', value: x.below == null ? '' : x.below ? 'e' : 'h', options: yn }, { key: 'reason', label: 'Az çalıştıysanız ana nedeni', type: 'select', value: x.reason || '', options: [{ value: '', label: '—' }].concat(Object.keys(IQS_WHY).map(k => ({ value: k, label: t(IQS_WHY[k]) }))) }, n('vacantJobs', 'Boş iş yeri sayısı', x.vacantJobs),
    n('outputUsd', 'Üretimin değeri (USD)', x.outputUsd), n('localUsd', 'Bunun yerli bölümü: ithal hammadde ve parça düşülünce kalan (USD)', x.localUsd), n('taxUsd', 'Kullanılan vergi imtiyazı (USD)', x.taxUsd), n('customsUsd', 'Kullanılan gümrük imtiyazı (USD)', x.customsUsd)],
    { submit: 'Beyanı gönder', live: () => h('p', { class: 'small muted' }, 'İlk üç sayı zorunlu. Bilmediğinizi boş bırakın, sıfır yazmayın. Bölge yalnız toplamı IQState’e gönderir; firma adınız ve beyanınız gitmez.'), check: v => {
      if (['jobs', 'women', 'accidents', 'vacantJobs'].some(k => v[k] != null && v[k] % 1)) return t('Kişi ve kaza sayısı tam sayı olmalı'); if (v.women > v.jobs) return t('Kadın çalışan, çalışan sayısından çok olamaz');
      if (!v.low !== (v.vacantJobs == null)) return t('Kapasite sorusu ile boş iş yeri birlikte yazılır'); if ((v.low === 'e') !== !!v.reason) return t('Az çalıştıysanız ana nedeni seçin; çalışmadıysanız boş bırakın');
      if ((v.outputUsd == null) !== (v.localUsd == null)) return t('Üretim ile yerli bölümü birlikte yazılır'); if (v.localUsd > v.outputUsd) return t('Yerli bölüm üretimden büyük olamaz'); if ((v.taxUsd == null) !== (v.customsUsd == null)) return t('Vergi ve gümrük imtiyazı birlikte yazılır'); return null; } });
  if (!v) return; const d = {}; ['invest', 'jobs', 'exportUsd', 'women', 'wagesUzs', 'accidents', 'vacantJobs', 'outputUsd', 'localUsd', 'taxUsd', 'customsUsd'].forEach(k => { if (v[k] != null) d[k] = v[k]; }); if (v.low) d.below = v.low === 'e'; if (v.reason) d.reason = v.reason;
  const { invest, ...b } = d; if (!(await iqsDo(z, 'PUT', '/company/declarations/' + per, Object.assign({ investUsd: invest }, b)))) return;
  D[c.id] = Object.assign(d, { at: nowStr() }); if (per === iqsOpen()[0]) { c.employees = d.jobs; if (c.incentive) { c.incentive.actualInvest = d.invest; c.incentive.actualJobs = d.jobs; } }
  audit(old ? 'update' : 'create', 'çeyrek beyanı ' + per, c.name); toast(t('Beyanınız bölge yönetimine gitti'), 'ok'); render();
}
{ const _mc = PAGES.mycompany; PAGES.mycompany = function () { const v = _mc.apply(this, arguments); try { const z = Z(), c = uyMe(); if (!c || !v || !iqsFirm(c) || S.role !== 'company' || !c.parcelId) return v; iqsProbe();
  const I = iqsS(z), per = iqsOpen()[0], d = (I.decl[per] || {})[c.id], r = I.rep[per], lock = r && r.st === 'approved';
  const el = h('div', { class: 'iqsbar' }, h('span', { class: 'olic', style: '--oc:#2f6fb0' }, icon('file', 20)), h('div', null, h('b', null, 'Çeyrek beyanı'), h('span', { class: 'notr muted' }, ' · ' + iqsPN(per)), ' ', d ? badge('Gönderildi', 'st-vacant') : lock ? badge('Dönem kapandı', '') : badge('Beyan bekleniyor', 'ps-talep'),
      h('div', { class: 'small muted' }, lock ? 'Bölge bu çeyreği onayladı. Düzeltme için bölge yönetimine başvurun.' : 'Yatırım, çalışan ve üretim bilginizi yılda dört kez yazarsınız. Üç sayı zorunlu, ötekiler isteğe bağlıdır.')),
    h('span', { class: 'olact' }, IQN.probe === 2 && !iqsMe(z) ? h('button', { onclick: iqsLogin }, 'Sunucuya gir') : null, lock ? null : h('button', { class: d ? '' : 'primary', onclick: () => iqsDeclare(z, c, per) }, d ? 'Düzelt' : 'Beyanı doldur')));
  const at = v.querySelector('.uymebar'); if (at) at.before(el); else v.prepend(el); } catch (e) { if (window.console) console.warn('iqstate', e); } return v; }; }
// ----- Ölçüm raporları › IQState raporları
const iqsBad = r => { const s = { open: ['Onay bekliyor', 'ps-talep'], reopened: ['Düzeltme için açıldı', 'ps-talep'], approved: ['Onaylandı', 'st-vacant'] }[r]; return badge(s[0], s[1]); };
async function iqsApprove(z, per) { const i = iqsInp(z, per), n = iqsView(z, per);
  const v = await formDialog(t('Çeyreği onayla') + ' · ' + iqsPN(per), [{ key: 'out', label: 'Bölgedeki kesintilerin toplam süresi (saat)', type: 'number', min: 0, value: i.outageHours }, { key: 'acc', label: 'Ortak alandaki iş kazası sayısı', type: 'number', min: 0, value: i.commonAccidents }], { submit: 'E-IMZO ile imzala ve gönder', check: v => v.acc != null && v.acc % 1 ? t('Kişi ve kaza sayısı tam sayı olmalı') : null,
    live: () => h('div', { class: 'small muted' }, h('p', null, h('b', { class: 'notr' }, n.totals.declared + ' / ' + Math.max(n.totals.expected, n.totals.declared)), ' ', h('span', null, 'firmanın beyanı var. Beyan etmeyen firma toplama girmez.')), h('p', null, 'İki sayı bölgenin kendi kayıtlarından geldi. Bilinmiyorsa boş bırakın.')) }); if (!v) return;
  const inp = { outageHours: v.out == null ? null : v.out, commonAccidents: v.acc == null ? null : v.acc };
  if (iqsMe(z)) { if (!(await iqsDo(z, 'POST', iqsZ(z) + '/quarters/' + per + '/approve', inp))) return; } else { const r = iqsLock(z, per, inp, nowStr(), S.person); if (!r) { toast(t('Gönderilecek beyan yok'), 'err'); return; } recordSig(z, { doc: 'IQState çeyrek raporu' }, per + '-' + r.rev, 'E-IMZO (ERI)', digest(JSON.stringify(r.T))); }
  audit('approve', 'IQState çeyrek raporu ' + per, 'onaylandı'); toast(iqsPN(per) + ' ' + t('onaylandı, gönderim listesine girdi'), 'ok'); render(); }
async function iqsReopen(z, per) { const v = await formDialog(t('Düzeltme için yeniden aç') + ' · ' + iqsPN(per), [{ key: 'why', label: 'Gerekçe (en az 10 karakter)', type: 'textarea', required: true }], { submit: 'Dönemi aç', check: v => String(v.why || '').trim().length < 10 ? t('Gerekçe en az 10 karakter olmalı') : null }); if (!v) return;
  if (!(await iqsDo(z, 'POST', iqsZ(z) + '/quarters/' + per + '/reopen', { reason: v.why.trim() }))) return; const r = iqsS(z).rep[per]; if (r) { r.st = 'reopened'; r.why = v.why.trim(); } audit('update', 'IQState çeyrek raporu ' + per, 'düzeltme için açıldı · ' + v.why.trim()); toast(iqsPN(per) + ' ' + t('düzeltme için açıldı'), 'ok'); render(); }
// Yıllık rapor: memnuniyet anketten, arıtılan su günlük ölçümden; ölçülmeyen gün varsa toplam eksik olacağından sayı önerilmez
function iqsYear(z, y) { const sv = svS(z).surveys.find(s => String(s.year) === y), G = sv && sv.resp.length ? svAgg(sv) : null, R = z.ext.wwtp.readings.filter(r => r.date.slice(0, 4) === y), n = daysBetween(y + '-01-01', y + '-12-31') + 1, d = new Set(R.map(r => r.date)).size;
  return { sat: G ? olR(G.avg, 2) : null, resp: G ? G.n : null, m3: d >= n ? sum(R, 'flow') : null, days: d, of: n }; }
async function iqsYearOK(z, y) { const Y = iqsYear(z, y), A = iqsS(z).ann[y] || {}, d0 = A.data || {}; const v = await formDialog(t('Yıllık rapor') + ' · ' + y, [{ key: 'treatedM3', label: 'Yılda arıtılan atık su (m³)', type: 'number', min: 0, value: d0.treatedM3 != null ? d0.treatedM3 : Y.m3 }, { key: 'reusedPct', label: 'Arıtılan suyun yeniden kullanılan bölümü (%)', type: 'number', min: 0, max: 100, value: d0.reusedPct }], { submit: 'E-IMZO ile imzala ve gönder',
    live: () => h('p', { class: 'small muted' }, h('span', null, 'Memnuniyet anketten gelir'), ': ', h('b', { class: 'notr' }, Y.sat == null ? '—' : olF(Y.sat) + ' / 5'), '. ', h('span', null, 'Günlük atık su ölçümü'), ': ', h('b', { class: 'notr' }, Y.days + ' / ' + Y.of), '. ', h('span', null, 'Bilinmeyen sayıyı boş bırakın.')) }); if (!v) return;
  const d = {}; if (Y.sat != null && (z.iqs.core.tenancy === 'state' || Y.resp >= IQS_FEW)) { d.satisfaction = Y.sat; d.responses = Y.resp; } if (v.treatedM3 != null) d.treatedM3 = v.treatedM3; if (v.reusedPct != null) d.reusedPct = v.reusedPct;
  if (!Object.keys(d).length) { toast(t('Gönderilecek sayı yok'), 'err'); return; } if (!(await iqsDo(z, 'POST', iqsZ(z) + '/years/' + y + '/approve', d))) return;
  z.iqs.ann[y] = { at: nowStr(), by: S.person, rev: (A.rev || 0) + 1, data: d }; if (!iqsMe(z)) iqsPush(z, 'annual.approved', Object.assign({ year: y }, d)); audit('approve', 'IQState yıllık raporu ' + y, 'onaylandı'); toast(y + ' ' + t('onaylandı, gönderim listesine girdi'), 'ok'); render(); }
const iqsWhat = e => { const d = e.data || {}; if (e.type === 'application.step_changed') return (d.from ? t(IQS_STEP[d.from]) + ' → ' : '') + t(IQS_STEP[d.to]); if (e.type === 'zone.capacity') return d.parcels + ' ' + t('parsel'); if (e.type === 'obligation.overdue') return t(IQS_PROM[d.kind][0]); if (e.type === 'connection.completed') return t(KINDS[d.kind].label) + ' · ' + daysBetween(d.requestedOn, d.connectedOn) + ' ' + t('gün'); if (d.period) return iqsPN(d.period); return d.year || ''; };
function iqsBox(z) { const I = iqsS(z), net = iqsMe(z), x = net ? iqsFetch(IQN.box, z.code, iqsZ(z) + '/outbox') : null; if (net && !x) return h('p', { class: 'muted' }, 'Yükleniyor…'); if (x && x.error) return h('div', { class: 'msg err' }, x.error);
  const L = net ? x.events.map(e => ({ id: e.id, type: e.type, at: iqsTm(e.createdAt), st: e.status, err: e.lastError, held: x.held.indexOf(e.type) >= 0 })) : I.box.map(e => Object.assign({ st: 'waiting' }, e)), n = net ? x.counts : { sent: 0, waiting: I.box.length, rejected: 0 }, ST = { waiting: ['Bekliyor', 'ps-talep'], sent: ['Gitti', 'st-vacant'], rejected: ['Hata', 'as-fault'] };
  return h('div', null, h('h3', { class: 'sp' }, 'Gönderim listesi'), h('p', { class: 'small muted' }, h('span', { class: 'notr' }, String(n.sent)), ' ', h('span', null, 'gitti'), ' · ', h('span', { class: 'notr' }, String(n.waiting)), ' ', h('span', null, 'bekliyor'), ' · ', h('span', { class: 'notr' }, String(n.rejected)), ' ', h('span', null, 'hata'), '. ', h('span', null, net ? x.connected ? 'Sunucu bekleyenleri kendiliğinden gönderir.' : 'Sunucuya IQState adresi girilmedi; kayıtlar bekler.' : 'IQState bağlantısı kurulmadı; kayıtlar bu listede bekler, hiçbir yere gitmez.')),
    table([{ label: 'Zaman', render: e => h('span', { class: 'notr' }, e.at) }, { label: 'Bilgi', render: e => h('b', null, IQS_EV[e.type] || e.type) }, net ? null : { label: 'İçerik', render: e => h('span', { class: 'notr' }, iqsWhat(e)) }, { label: 'Durum', render: e => h('div', null, badge(ST[e.st][0], ST[e.st][1]), e.held && e.st === 'waiting' ? h('div', { class: 'small muted' }, 'IQState yeni sürüme geçince gider') : null, e.st === 'rejected' ? h('div', { class: 'small' }, h('span', { class: 'notr' }, e.err || ''), ' ', iqsW() ? h('button', { class: 'small-btn', onclick: async () => { if (await iqsDo(z, 'POST', iqsZ(z) + '/outbox/' + e.id + '/retry')) render(); } }, 'Yeniden gönder') : null) : null) }], L.slice(0, 50), 'Gönderilecek kayıt yok')); }
const iqsCardR = (n, i, c, none, rows) => h('div', { class: 'olcard iqsr', style: '--oc:' + c }, h('span', { class: 'olhd2' }, h('span', { class: 'olic' }, icon(i, 20)), h('b', null, n)), rows ? h('span', { class: 'olsub' }, rows.filter(Boolean).map(r => h('span', null, h('span', { class: 'muted' }, r[0]), h('b', null, r[1])))) : h('span', { class: 'olno' }, none));
function iqsPage() {
  const z = Z(), I = iqsS(z), Q = iqsOpen(); iqsProbe(); if (Q.indexOf(S.iqPer) < 0) S.iqPer = Q[0]; const per = S.iqPer, V = iqsView(z, per), w = iqsW(), y = todayS.slice(0, 4), yp = String(y - 1), Ys = [y, yp];
  const bar = kids => h('div', { class: 'olbar' }, h('label', null, h('span', null, 'Çeyrek'), h('select', { 'aria-label': 'Çeyrek', class: 'notr', onchange: ev => { S.iqPer = ev.target.value; render(); } }, Q.map(p => h('option', { value: p, selected: p === per }, iqsPN(p))))), kids);
  if (!V.totals) return h('div', null, bar(null), V.wait ? h('p', { class: 'muted' }, 'Yükleniyor…') : h('div', { class: 'msg err' }, V.error));
  const T = V.totals, R = T.report, O = T.operations || {}, C = T.capacity, P = T.production, N = T.incentive, few = I.core.tenancy === 'private' && T.few, none = few ? 'Özel bölgede 3 firmadan az beyan varsa gitmez' : 'Bu çeyrek için yeterli beyan yok';
  return h('div', null, bar([iqsBad(V.status), h('span', { class: 'small muted olinfo' }, h('span', { class: 'notr' }, T.declared + ' / ' + Math.max(T.expected, T.declared)), ' ', h('span', null, 'firma beyan etti'), V.at ? h('span', { class: 'notr' }, ' · ' + V.at + ' · ' + V.by) : null), h('span', { class: 'olact' }, !w ? null : V.status === 'approved' ? h('button', { onclick: () => iqsReopen(z, per) }, 'Düzelt') : R ? h('button', { class: 'primary', onclick: () => iqsApprove(z, per) }, 'Çeyreği onayla ve gönder') : null)]),
    V.status === 'reopened' && V.why ? h('div', { class: 'msg warn' }, h('b', null, 'Düzeltme için açıldı'), ': ', h('span', { class: 'notr' }, V.why)) : null,
    h('div', { class: 'olgrid' },
      iqsCardR('Çeyrek raporu', 'target', '#7a5bd0', none, R && [['Rapordaki firma', iqsN(R.firms)], ['Bugüne kadar yapılan yatırım', iqsN(R.investUsd, 'USD')], ['Çeyreğin ihracatı', iqsN(R.exportUsd, 'USD')], ['Çalışan', iqsN(R.jobs, 'kişi')]]),
      iqsCardR('İşletme bilgileri', 'bolt', '#c98a00', none, T.operations && [['Kesinti süresi', iqsN(O.outageHours, 'saat')], ['Üretimdeki alan', iqsN(O.operatingHa, 'ha')], ['Toplam ücret', iqsN(O.wagesUzs == null ? null : O.wagesUzs / 1e6, 'mln soʻm')], ['Kadın çalışan', O.women == null ? iqsN(null) : h('span', { class: 'notr' }, olF(O.women) + ' / ' + olF(O.workforce))], ['İş kazası', iqsN(O.accidents)], ['Ortalama bağlantı süresi', iqsN(O.connectionDays, 'gün')]]),
      iqsCardR('Kapasite raporu', 'users', '#cf4f6c', none, C && [['Bilgi veren firma', iqsN(C.firms)], ['Planının %70’inin altında çalışan', iqsN(C.below)]].concat(Object.keys(C.reasons).map(k => [IQS_WHY[k], iqsN(C.reasons[k])]), [['Boş iş yeri', iqsN(C.vacantJobs)]])),
      iqsCardR('Üretim raporu', 'box', '#3f8f3a', none, P && [['Üretimin değeri', iqsN(P.outputUsd, 'USD')], ['Yerli bölümü', iqsN(P.localUsd, 'USD')]]),
      iqsCardR('İmtiyaz raporu', 'coins', '#2f6fb0', none, N && [['Vergi imtiyazı', iqsN(N.taxUsd, 'USD')], ['Gümrük imtiyazı', iqsN(N.customsUsd, 'USD')]]),
      h('div', { class: 'olcard iqsr', style: '--oc:#2c8a7a' }, h('span', { class: 'olhd2' }, h('span', { class: 'olic' }, icon('leaf', 20)), h('b', null, 'Yıllık rapor')), h('span', { class: 'olsub' }, Ys.map(k => { const a = I.ann[k]; return h('span', null, h('span', { class: 'notr muted' }, k), a ? badge('Onaylandı', 'st-vacant') : k === y ? h('span', { class: 'small muted' }, 'Yıl bitince onaylanır') : w ? h('button', { class: 'small-btn', onclick: () => iqsYearOK(z, k) }, 'Onayla ve gönder') : badge('Onay bekliyor', 'ps-talep')); })), h('span', { class: 'small muted' }, 'Firma memnuniyeti, arıtılan atık su ve yeniden kullanılan bölümü.'))),
    h('h3', { class: 'sp' }, 'Firmaların beyanları'),
    V.missing.length && V.status !== 'approved' ? h('div', { class: 'toolbar' }, h('span', { class: 'small muted' }, h('span', null, 'Beyan etmeyen'), ': ', h('span', { class: 'notr' }, V.missing.slice(0, 5).map(m => m.name).join(', ') + (V.missing.length > 5 ? ' +' + (V.missing.length - 5) : ''))), w ? h('button', { onclick: () => { V.missing.forEach(m => notify(z, 'Portal', +m.code, t('Çeyrek beyanınızı doldurun') + ': ' + iqsPN(per))); audit('create', 'beyan hatırlatması ' + per, V.missing.length + ' firma'); toast(V.missing.length + ' ' + t('firmaya hatırlatma gitti'), 'ok'); render(); } }, 'Hatırlat') : null) : null,
    table([{ label: 'Firma', render: r => h('b', { class: 'notr' }, r.name) }, { label: 'Yatırım (USD)', num: true, render: r => iqsN(r.d.invest) }, { label: 'Çalışan', num: true, render: r => iqsN(r.d.jobs) }, { label: 'İhracat (USD)', num: true, render: r => iqsN(r.d.exportUsd) }, { label: 'Üretim (USD)', num: true, render: r => iqsN(r.d.outputUsd) }, { label: 'Kapasite', render: r => r.d.below == null ? iqsN(null) : r.d.below ? h('span', null, IQS_WHY[r.d.reason]) : 'Planında' }, { label: 'Beyan günü', render: r => h('span', { class: 'notr' }, String(r.declaredAt).slice(0, 10)) }], V.declarations, 'Bu çeyrek için beyan yok'),
    iqsBox(z), h('p', { class: 'small muted olnote' }, 'IQState’e yalnız toplamlar ve aşamalar gider. Firma adı, kişi bilgisi ve serbest yazı gitmez; özel bölgede parsel ve kayıt numarası da gitmez.'));
}
{ const _ol = PAGES.olcum; PAGES.olcum = function () { if (S.olRep) return _ol.apply(this, arguments); const [tab, seg] = v8seg('olTab', [['ay', 'Aylık ölçümler'], ['iqs', 'IQState raporları']]); if (tab === 'ay') { const v = _ol.apply(this, arguments), b = v.querySelector('.olbar'); if (b) b.before(seg); return v; }
  return h('div', { class: 'olpg' }, opHead('Ölçüm raporları', 'Firmaların çeyrek beyanı burada toplanır. Bölge müdürü onaylayınca yalnız toplamlar IQState için gönderim listesine girer.'), seg, iqsPage()); }; }
// ----- Ayarlar: ortak bölge kodu, vilayet, mülkiyet ve sunucu
async function iqsCoreEdit(z) { const k = iqsS(z).core, v = await formDialog('IQState bağlantısı', [{ key: 'code', label: 'Ortak bölge kodu (IQState verir)', required: true, value: k.code }, { key: 'region', label: 'Vilayet', type: 'select', value: k.region, options: Object.keys(IQS_REG).map(x => ({ value: x, label: t(IQS_REG[x]) })) },
    { key: 'tenancy', label: 'Bölgenin türü', type: 'select', value: k.tenancy, options: [{ value: 'state', label: t('Devlet bölgesi') }, { value: 'private', label: t('Özel bölge') }] }, { key: 'sales', label: 'Başvuru ve satışı IQSales mi gönderiyor?', type: 'select', value: k.sales ? 'e' : 'h', options: [{ value: 'h', label: t('Hayır') }, { value: 'e', label: t('Evet') }] }],
    { check: v => /^[a-z]{1,4}\d{0,5}$/.test(String(v.code || '').trim()) ? null : t('Bölge kodu z1, zsa ya da m937 biçiminde olmalı'), live: v => h('p', { class: 'small muted' }, v.tenancy === 'private' ? 'Özel bölge parsel, firma ve kayıt numarası göndermez; 3 firmadan az beyan varsa rapor da gitmez.' : 'Devlet bölgesi parsel ve kayıt numarasını da gönderir. Firma adı hiçbir bölgeden gitmez.') }); if (!v) return;
  const n = { code: String(v.code).trim(), region: v.region, tenancy: v.tenancy, sales: v.sales === 'e' }; if (!(await iqsDo(z, 'PUT', iqsZ(z) + '/identity', { coreCode: n.code, region: n.region, tenancy: n.tenancy, salesByIqsales: n.sales }))) return;
  const I = z.iqs; if (n.tenancy === 'private') I.box = I.box.filter(e => e.type !== 'connection.completed').map(e => { const { ref, parcel, ...r } = e; return r; }); I.core = n; audit('update', 'IQState bağlantısı', n.code + ' · ' + IQS_REG[n.region], z.code); toast('Kaydedildi', 'ok'); render(); }
function iqsPanel(z) { iqsProbe(); const I = iqsS(z), k = I.core, w = iqsW(), net = iqsMe(z);
  return h('div', { class: 'panel sp lsoff' }, h('div', { class: 'toolbar nomargin' }, h('h3', { class: 'nomargin' }, 'IQState bağlantısı'), w ? h('button', { onclick: () => iqsCoreEdit(z) }, 'Düzenle') : null),
    kv([['Ortak bölge kodu', h('span', { class: 'mono notr' }, k.code)], ['Vilayet', IQS_REG[k.region]], ['Bölgenin türü', k.tenancy === 'state' ? 'Devlet bölgesi' : 'Özel bölge'], ['Başvuru ve satış', k.sales ? 'IQSales gönderir' : 'IQPark gönderir'], ['Sunucu', net ? 'Bağlı' : IQN.probe === 2 ? 'Giriş bekliyor' : 'Bu adreste kurulu değil; kayıtlar tarayıcıda durur']]),
    IQN.err ? h('div', { class: 'msg err' }, IQN.err) : null,
    IQN.probe === 2 && w ? h('div', { class: 'toolbar' }, net ? [h('button', { class: I.up ? '' : 'primary', disabled: IQN.busy ? true : null, onclick: () => iqsUpload(z) }, IQN.busy ? 'Aktarılıyor…' : 'Kayıtları sunucuya aktar'), h('button', { onclick: iqsLogout }, 'Sunucudan çık')] : h('button', { class: 'primary', onclick: iqsLogin }, 'Sunucuya gir')) : null); }
{ const _s = PAGES.settings; PAGES.settings = function () { const v = _s.apply(this, arguments), z = Z(); try { if (z && can('olcum', 'r')) { const H = v.querySelector('h2'), x = H && H.nextElementSibling; (x && x.tagName === 'P' ? x : H).after(iqsPanel(z)); } } catch (e) { if (window.console) console.warn('iqstate', e); } return v; }; }
{ const _rn = render; render = function () { iqsStamp(); return _rn.apply(this, arguments); }; }
{ const _dl = doLogin; doLogin = function () { S.iqCo = null; S.iqPer = null; S.olTab = null; return _dl.apply(this, arguments); }; }
document.head.appendChild(h('style', null, `
.iqsbar { display: flex; flex-wrap: wrap; align-items: center; gap: .7rem .9rem; margin: .8rem 0 1rem; padding: .85rem 1rem; border: 1px solid var(--line); border-radius: 14px; background: var(--surface); }
.iqsbar > div { flex: 1 1 20rem; } .olgrid .iqsr { display: flex; flex-direction: column; gap: .8rem; padding: 1.1rem 1.15rem; border: 1px solid var(--line); border-radius: 14px; background: var(--surface); box-shadow: var(--shadow); }
.iqsr .olsub > span { align-items: baseline; } .iqsr .olsub b { text-align: right; } .olpg .minseg { margin: .9rem 0 0; }`));
try { const pg = ((window.location && window.location.hash || '').split('~')); if (S.view === 'app' && pg[1] === 'olcum' && pg[2] === 'iqs') S.olTab = 'iqs'; } catch (e) { /* sessiz */ }
try { if (typeof AK_PREVIEW === 'string' && AK_PREVIEW.split('~')[2] === 'iqs' && !(((window.location && window.location.hash) || '').replace(/^#/, ''))) S.olTab = 'iqs'; } catch (e) { /* sessiz */ }
