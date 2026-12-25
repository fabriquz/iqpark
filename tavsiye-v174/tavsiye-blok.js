// ===== v174 · 25.12.2026 · Çeyrek raporuna sektör, ürün ve ülke, sayaç, kesinti, aranan meslek ve yeşil belgeler (fabriq: "tavsiyeleri gönder yoksa yapsınlar") =====
// Yalnız ölçüm: puan, yorum ve tavsiye yok. Yeni sayılar öbürleriyle aynı onayla kilitlenir ve gönderim listesine girer.
// Olay ve alan adları IQIndustry'nin 25.12.2026 önerisidir (iq-core 0.9.0'dan sonraki sürüm); sözleşme kesinleşince denetlenir.
// Kodlar uluslararası: sektör ISIC iki hane (OKED'in ilk iki hanesiyle aynı), ürün HS6, meslek ISCO-08 iki hane, ülke ISO 3166. Bilinmeyen sayı boş kalır, sıfır yazılmaz.
// Kayıt: z.iqs.decl[dönem][firma].trade = [{ dir, hs6, country, usd }], z.iqs.env[firma] = { at, by, d: { belge: { v: 0|1, until } } }, z.jobs[].isco
const IQX_ISCO = { 12: 'İdari ve ticari yöneticiler', 13: 'Üretim ve lojistik yöneticileri', 21: 'Mühendisler ve teknik uzmanlar', 24: 'Finans ve iş uzmanları', 25: 'Bilişim uzmanları', 31: 'Teknisyenler ve teknikerler', 33: 'Muhasebe, satış ve dış ticaret elemanları', 35: 'Bilişim teknisyenleri', 41: 'Büro elemanları', 43: 'Depo ve kayıt elemanları', 51: 'Aşçı ve hizmet elemanları', 52: 'Satış elemanları', 54: 'Güvenlik görevlileri', 71: 'İnşaat ustaları', 72: 'Metal ve makine ustaları (CNC, kaynak)', 73: 'Baskı ve el sanatı ustaları', 74: 'Elektrik ve elektronik ustaları', 75: 'Gıda, ağaç ve giyim ustaları', 81: 'Tesis ve makine operatörleri', 82: 'Montaj işçileri', 83: 'Sürücüler ve forklift operatörleri', 91: 'Temizlik elemanları', 93: 'Üretim ve depo yardımcı işçileri', 96: 'Öbür yardımcı işler' };
const IQX_DOC = { green: 'Yeşil sertifika', irec: 'Yenilenebilir enerji sertifikası (I-REC)', iso14001: 'ISO 14001 çevre yönetimi', iso50001: 'ISO 50001 enerji yönetimi', carbonVerified: 'Doğrulanmış karbon raporu (ISO 14064)' };
const IQX_UT = { electric: 'power', gas: 'gas', water: 'water' };
const IQX_HS = { '07': 'Sebze', '08': 'Meyve ve kuruyemiş', 11: 'Un ve nişasta', 15: 'Yağlar', 17: 'Şeker ürünleri', 19: 'Unlu mamuller', 20: 'Meyve ve sebze konserveleri', 25: 'Taş, çimento ve tuz', 27: 'Yakıtlar', 28: 'Kimyasallar', 29: 'Organik kimyasallar', 30: 'İlaç', 32: 'Boya ve pigment', 38: 'Çeşitli kimyasallar', 39: 'Plastik ve ürünleri', 40: 'Kauçuk ve ürünleri', 41: 'Deri', 44: 'Ağaç ürünleri', 48: 'Kâğıt ve karton', 52: 'Pamuk ve iplik', 54: 'Sentetik iplik', 60: 'Örme kumaş', 61: 'Örme giyim', 62: 'Dokuma giyim', 63: 'Ev tekstili', 64: 'Ayakkabı', 69: 'Seramik', 70: 'Cam', 72: 'Demir ve çelik', 73: 'Demir çelik ürünleri', 74: 'Bakır', 76: 'Alüminyum', 84: 'Makineler', 85: 'Elektrikli cihazlar', 87: 'Motorlu taşıtlar', 90: 'Ölçü ve tıp aletleri', 94: 'Mobilya' };
const IQX_CC = 'AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FR GA GB GD GE GH GM GN GQ GR GT GW GY HK HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KI KM KN KP KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NR NZ OM PA PE PG PH PK PL PS PT PW PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY VA VC VE VN VU WS YE ZA ZM ZW'.split(' ');
const iqxCC = k => { try { return new Intl.DisplayNames([LOC()], { type: 'region' }).of(k); } catch (e) { return k; } };
Object.assign(IQS_EV, { 'export.approved': 'İhracat: ürün ve ülke', 'import.approved': 'İthal girdi: ürün ve ülke', 'utility.metered': 'Sayaç tüketimi', 'utility.outage': 'Kesinti', 'workforce.demand': 'Aranan meslek', 'green.approved': 'Yeşil sanayi' });
const iqxOpts = () => [{ value: '', label: '—' }].concat(Object.keys(IQX_ISCO).map(k => ({ value: k, label: k + ' · ' + t(IQX_ISCO[k]) })));
const iqxField = () => ({ key: 'isco', label: 'Meslek grubu', type: 'select', required: true, options: iqxOpts() });
const iqxSec = c => { const k = String((c && c.oked) || '').slice(0, 2); return /^\d{2}$/.test(k) ? k : ''; };
const iqxSecN = k => k ? OL_OKED[k] || 'Diğer' : 'OKED kodu girilmemiş';
// ----- Örnek veri bir kez eklenir; onaylanmış dönemlerin kilitli sayıları değişmez
const IQX_SEED = { 'CNC operatörü': '72', 'Kalite kontrol mühendisi': '21', 'Depo sorumlusu': '43', 'Elektrik teknisyeni': '31', 'Kaynakçı': '72' };
const IQX_JOBS = [['CNC operatörü', '72', 3], ['Üretim hattı operatörü', '81', 6], ['Elektrik bakım ustası', '74', 2], ['Forklift operatörü', '83', 2], ['Kalite kontrol mühendisi', '21', 1], ['Paketleme işçisi', '93', 5], ['Kaynakçı', '72', 2]];
const IQX_HX = { 10: ['200290', '481910'], 13: ['520512', '320416'], 14: ['610910', '520852'], 20: ['340250', '290511'], 22: ['392321', '390120'], 23: ['690721', '320710'], 25: ['730890', '720839'], 27: ['854449', '853400'], 28: ['841370', '848210'] };
function iqxS(z) {
  const I = z.iqs; if (!I || I.x) return; I.x = 1; I.env = I.env || {}; z.jobs = z.jobs || []; z.jobApps = z.jobApps || [];
  z.jobs.forEach(j => { if (!j.isco && IQX_SEED[j.title]) j.isco = IQX_SEED[j.title]; });
  const P = iqsOpen(), L = iqsCos(z).filter(c => I.prod[c.id]);
  if (L.length) [P[1], P[0]].forEach((per, k) => IQX_JOBS.forEach((x, i) => { if (k && i === 4) return; const c = L[(i * 3 + k) % L.length], id = 'IL-' + (z.seq++), at = addDays(-12 - i * 9, iqsEnd(per)); z.jobs.push({ id, companyId: c.id, title: x[0], type: 'Tam zamanlı', kind: 'tam', depts: '', univIds: [], count: Math.max(1, x[2] - k), status: 'kapali', at, isco: x[1] });
    if (i % 3 === 0) z.jobApps.push({ id: 'JA-' + (z.seq++), jobId: id, name: 'Örnek aday ' + (k * 7 + i + 1), phone: '', note: '', univId: '', dept: '', status: 'iletildi', outcome: 'yerlesti', at: addDays(6, at) }); }));
  // Beyanın ürün ve ülke dökümü: ihracat beyan edilen tutarın tamamı, ithal girdi üretim ile yerli bölüm arasındaki farktan
  [P[1], P[0]].forEach(per => { const D = I.decl[per] || {}; Object.keys(D).forEach(id => { const d = D[id], c = coOf(z, +id), X = IQX_HX[iqxSec(c)], r = ozHash(id + per); if (d.trade || !X || r % 5 === 0) return; const T = d.trade = [], add = (dir, hs6, usd, CC) => { if (usd <= 0) return; const a = Math.round(usd * 0.6); T.push({ dir, hs6, country: CC[r % CC.length], usd: a }, { dir, hs6, country: CC[(r + 1) % CC.length], usd: usd - a }); };
    add('exp', X[0], d.exportUsd, ['KZ', 'RU', 'TR']); if (d.outputUsd != null) add('imp', X[1], Math.round((d.outputUsd - d.localUsd) * 0.9 / 100) * 100, ['CN', 'RU', 'TR']); }); });
  // Geçmiş iki çeyreğin kesintileri: çeyrek başına bir planlı (4 saat), bir arıza (1,5 saat)
  try { const D = enmS(z); [P[1], P[0]].forEach(per => [['electric', 'planli', -40, 9, 4, 'Merkez trafo bölgesi', 'Trafo merkezi yıllık bakımı'], ['water', 'ariza', -18, 7, 1.5, 'Batı hattı', 'Ana hatta sızıntı']].forEach(x => D.outs.push({ id: 'KS-' + (z.seq++), kind: x[0], type: x[1], start: addDays(x[2], iqsEnd(per)) + ' 0' + x[3] + ':00', hours: x[4], area: x[5], cause: x[6], firms: 6, st: 'bitti' }))); } catch (e) { /* kesinti kaydı yok */ }
  L.forEach(c => { const r = ozHash('cevre' + c.name), q = n => ozHash(n + c.name) % 10; if (I.env[c.id] || r % 9 > 6) return; const y = (on, days) => on ? { v: 1, until: addDays(days) } : { v: 0 };
    I.env[c.id] = { at: addDays(-20 - r % 60), by: c.name, d: { green: y(q('yesil') < 2, 60 + r % 500), irec: y(q('irec') < 1, 200), iso14001: y(q('cevre') < 4, 40 + r % 700), iso50001: y(q('enerji') < 2, 300 + r % 400), carbonVerified: y(q('karbon') < 2, 90 + r % 250) } }; });
}
// ----- Toplama. Özel bölgede bir kırılım en az `min` firmadan oluşur; gizlenen firmalar toplamdan çıkarılıp bulunamasın diye gerekirse en küçük grup da gizlenir.
function iqxGroup(rows, min, key) {
  const G = {}, N = k => new Set(G[k].map(r => r.id)).size, H = new Set(), hide = k => { G[k].forEach(r => H.add(r.id)); delete G[k]; };
  rows.forEach(r => { (G[r[key]] = G[r[key]] || []).push(r); });
  Object.keys(G).forEach(k => { if (!k || N(k) < min) hide(k); });
  while (H.size && H.size < min && Object.keys(G).length) hide(Object.keys(G).sort((a, b) => N(a) - N(b))[0]);
  return G;
}
const iqxDoc = x => !x || !x.v ? 'yok' : x.until && x.until < todayS ? 'bitti' : 'var';
const iqxPct = (a, b) => b > 0 ? olR(100 * a / b, 1) : null;
function iqxTotals(z, per, inp) {
  const I = z.iqs, min = I.core.tenancy === 'private' ? IQS_FEW : 1, end = iqsEnd(per), M = iqsMonths(per), D = I.decl[per] || {}, S1 = (l, k) => iqsSum(l.map(r => r[k])), on = id => I.prod[id] && I.prod[id] <= end, up = iqsCos(z).filter(c => on(c.id)), ev = [];
  const R = Object.keys(D).map(id => ({ c: coOf(z, +id), d: D[id] })).filter(x => x.c).map(x => Object.assign({ id: x.c.id, sec: iqxSec(x.c) }, x.d));
  // Ürün ve ülke
  const W = R.filter(r => r.trade), imp = W.map(r => ({ id: r.id, sec: r.sec, usd: iqsSum(r.trade.filter(x => x.dir === 'imp').map(x => x.usd)) })), trade = { firms: 0, importUsd: null, rows: [], restExp: 0, restImp: 0 };
  if (W.length >= min) { trade.firms = W.length; trade.importUsd = S1(imp, 'usd'); ['exp', 'imp'].forEach(dir => { const all = []; W.forEach(r => r.trade.forEach(x => { if (x.dir === dir) all.push({ id: r.id, k: x.hs6 + '|' + x.country, usd: x.usd }); })); const G = iqxGroup(all, min, 'k'), K = Object.keys(G).map(k => ({ dir, hs6: k.slice(0, 6), country: k.slice(7), firms: new Set(G[k].map(x => x.id)).size, usd: S1(G[k], 'usd') })).sort((a, b) => b.usd - a.usd);
      K.forEach(k => { trade.rows.push(k); ev.push([dir === 'exp' ? 'export.approved' : 'import.approved', { period: per, hs6: k.hs6, country: k.country, valueUsd: k.usd }]); }); trade[dir === 'exp' ? 'restExp' : 'restImp'] = iqsSum([S1(all, 'usd'), -iqsSum(K.map(k => k.usd))]); }); }
  // Sektör: çeyrek, üretim ve kapasite raporlarının sektör kırılımı; her sayı için eşik ayrı aranır
  const pr = R.filter(r => r.outputUsd != null && r.localUsd != null), cp = R.filter(r => r.below != null && r.vacantJobs != null && on(r.id)), G = iqxGroup(R, min, 'sec'), Gp = iqxGroup(pr, min, 'sec'), Gc = iqxGroup(cp, min, 'sec'), Gi = W.length >= min ? iqxGroup(imp, min, 'sec') : {};
  const sectors = Object.keys(G).sort((a, b) => G[b].length - G[a].length || a - b).map(k => { const s = { sector: k, firms: G[k].length, investUsd: S1(G[k], 'invest'), exportUsd: S1(G[k], 'exportUsd'), jobs: S1(G[k], 'jobs') }; ev.push(['report.approved', { period: per, sector: k, firms: s.firms, investUsd: s.investUsd, exportUsd: s.exportUsd, jobs: s.jobs }]);
    if (Gp[k]) { s.outputUsd = S1(Gp[k], 'outputUsd'); ev.push(['production.approved', { period: per, sector: k, outputUsd: s.outputUsd, localUsd: S1(Gp[k], 'localUsd') }]); }
    if (Gc[k]) { const why = {}; Gc[k].forEach(r => { if (r.below) why[r.reason] = (why[r.reason] || 0) + 1; }); s.below = Gc[k].filter(r => r.below).length; ev.push(['capacity.approved', { period: per, sector: k, firms: Gc[k].length, below: s.below, reasons: why, vacantJobs: S1(Gc[k], 'vacantJobs') }]); }
    if (Gi[k]) s.importUsd = S1(Gi[k], 'usd'); return s; });
  // Sayaç: üç ayı da okunmuş sayaçların tüketimi. Atık su sayacı yok, alan gönderilmez.
  const by = {}; z.readings.forEach(r => { if (M.indexOf(r.period) >= 0) { const b = by[r.subId] = by[r.subId] || {}; b[r.period] = (b[r.period] || 0) + r.value; } });
  const all = z.subs.filter(s => IQX_UT[s.kind]), ok = all.filter(s => M.every(m => by[s.id] && by[s.id][m] != null)), U = { period: per };
  [['electric', 'powerKwh'], ['gas', 'gasM3'], ['water', 'waterM3']].forEach(q => { const L = ok.filter(s => s.kind === q[0]); if (L.length && new Set(L.map(s => s.companyId)).size >= min) U[q[1]] = iqsSum(L.map(s => iqsSum(M.map(m => by[s.id][m])))); });
  const metered = Object.keys(U).length > 1 ? Object.assign(U, { meteredFirms: new Set(ok.map(s => s.companyId)).size, firms: new Set(all.map(s => s.companyId)).size }) : null; if (metered) ev.push(['utility.metered', metered]);
  // Kesinti: kayıt dönemden sonra tutulmaya başlandıysa sayı bilinmiyor, sıfır değil. Bölge müdürü toplam saati elle değiştirdiyse hizmet kırılımı toplamla tutmaz, gönderilmez.
  let outage = null; const O = M.reduce((a, m) => a.concat(olOuts(z, m)), []), h0 = olR(sum(O, 'hours'), 1);
  if (enmS(z).outs.some(o => o.start.slice(0, 10) <= end) && inp.outageHours != null && Math.abs(inp.outageHours - h0) < 0.11) { outage = Object.keys(IQX_UT).map(k => { const L = O.filter(o => o.kind === k); return { period: per, kind: IQX_UT[k], count: L.length, hours: olR(sum(L, 'hours'), 1) }; }); outage.forEach(o => ev.push(['utility.outage', o])); }
  // Meslek: çeyrekte yayınlanan iş ilanlarındaki kadro ve bu ilanlardan işe yerleşen aday; staj, dual eğitim ve proje sayılmaz. İlanlar bölge sitesinde herkese açıktır.
  const J = (z.jobs || []).filter(j => ['yayinda', 'kapali'].indexOf(j.status) >= 0 && ['tam', 'mezun'].indexOf(j.kind || 'tam') >= 0 && M.indexOf(String(j.at).slice(0, 7)) >= 0), jf = new Set(J.map(j => j.companyId)).size, fil = j => (z.jobApps || []).filter(a => a.jobId === j.id && a.outcome === 'yerlesti').length, N = {}; let demand = null;
  if (J.length && jf >= min) { J.forEach(j => { const k = IQX_ISCO[j.isco] ? j.isco : ''; N[k] = N[k] || { period: per, isco: k, open: 0, filled: 0 }; N[k].open += +j.count || 1; N[k].filled += fil(j); }); const L = Object.values(N); demand = { open: S1(L, 'open'), filled: S1(L, 'filled'), rows: L.filter(x => x.isco).sort((a, b) => b.open - a.open || a.isco - b.isco) }; demand.rows.forEach(x => ev.push(['workforce.demand', x])); }
  // Yeşil sanayi: belge onay günü geçerliyse sayılır, bilgi vermeyen firma sayılmaz. Arıtılan ve yeniden kullanılan su çeyrekte ölçülmediği için boştur (yıllık rapordadır).
  const g = { period: per }, A = M.reduce((a, m) => a.concat(olWaste(z, m)), []), sol = M.every(m => z.carbon) ? z.carbon.decls.filter(d => d.fuel === 'solar' && d.status === 'onay' && M.indexOf(d.period) >= 0) : [], kwh = iqsSum(sol.map(d => +d.qty)), E = up.filter(c => I.env[c.id]);
  if (A.length && new Set(A.map(d => d.companyId)).size >= min) g.recycledWastePct = iqxPct(sum(A.filter(d => d.fate !== 'bertaraf'), 'kg'), sum(A, 'kg'));
  if (kwh > 0 && U.powerKwh != null && new Set(sol.map(d => d.companyId)).size >= min) g.renewablePct = iqxPct(kwh, kwh + U.powerKwh);
  if (E.length >= min) { g.certs = {}; Object.keys(IQX_DOC).forEach(k => { g.certs[k] = E.filter(c => iqxDoc(I.env[c.id].d[k]) === 'var').length; }); g.expiring = E.reduce((n, c) => n + Object.keys(IQX_DOC).filter(k => { const x = I.env[c.id].d[k]; return iqxDoc(x) === 'var' && x.until && x.until <= addDays(90); }).length, 0); }
  const green = Object.keys(g).length > 1 ? g : null; if (green) ev.push(['green.approved', green]);
  return { trade, sectors, metered, outage, demand, green, greenFirms: E.length, more: ev };
}
{ const _s = iqsS; iqsS = function (z) { const I = _s(z); iqxS(z); return I; }; }
{ const _t = iqsTotals; iqsTotals = function (z, per, inp) { iqxS(z); const T = _t(z, per, inp); return T.few ? T : Object.assign(T, iqxTotals(z, per, inp)); }; }
const iqxWhat = d => d.sector ? ' · ' + d.sector + ' ' + t(iqxSecN(d.sector)) : d.hs6 ? ' · ' + d.hs6 + ' · ' + iqxCC(d.country) : d.isco ? ' · ' + t(IQX_ISCO[d.isco]) : d.kind ? ' · ' + t(IQX_UN[d.kind]) : '';
const IQX_UN = { power: 'Elektrik', gas: 'Doğalgaz', water: 'Su' };
// ----- Rapor kartları ve iki tablo
const IQX_OLD = 'Bu dönem onaylanırken bu bilgi toplanmıyordu';
const iqxNo = (T, none, was) => was && T.report && !T.more ? IQX_OLD : none;
function iqxCards(T, none, was) {
  const no = iqxNo(T, none, was), U = T.metered || {}, O = T.outage, D = T.demand, G = T.green || {}, C = G.certs, pct = v => iqsN(v, '%'), L = D ? D.rows : [], rest = D ? D.open - iqsSum(L.slice(0, 5).map(x => x.open)) : 0;
  return [iqsCardR('Sayaç ve kesinti', 'bolt', '#d0702a', no, (T.metered || O) && [['Elektrik', iqsN(U.powerKwh == null ? null : U.powerKwh / 1000, 'MWh')], ['Doğalgaz', iqsN(U.gasM3, 'm³')], ['Su', iqsN(U.waterM3, 'm³')], ['Sayacı okunan firma', T.metered ? h('span', { class: 'notr' }, olF(U.meteredFirms) + ' / ' + olF(U.firms)) : iqsN(null)]].concat(O ? O.map(o => [t(IQX_UN[o.kind]) + ' · ' + t('kesinti'), h('span', { class: 'notr' }, olF(o.count) + ' ' + t('kez') + ' · ' + olF(o.hours) + ' ' + t('saat'))]) : [['Hizmete göre kesinti', iqsN(null)]])),
    iqsCardR('Aranan meslekler', 'users', '#7a5bd0', no, D && [['İlanlardaki kadro', iqsN(D.open, 'kişi')], ['İlanlardan işe yerleşen', iqsN(D.filled, 'kişi')]].concat(L.slice(0, 5).map(x => [IQX_ISCO[x.isco], iqsN(x.open)]), rest > 0 ? [['Öbür meslekler', iqsN(rest)]] : [])),
    iqsCardR('Yeşil sanayi', 'leaf', '#3f8f3a', no, T.green && [['Geri kazanılan atık', pct(G.recycledWastePct)], ['Güneşten üretilen elektrik', pct(G.renewablePct)], ['Belge bilgisi veren firma', C ? iqsN(T.greenFirms) : iqsN(null)]].concat(C ? Object.keys(IQX_DOC).map(k => [IQX_DOC[k], iqsN(C[k])]).concat([['90 günde süresi bitecek belge', iqsN(G.expiring)]]) : []))];
}
function iqxTables(T, none, was, priv) {
  const no = iqxNo(T, none, was), L = (T.sectors || []).slice(), num = k => r => r[k] == null ? '—' : iqsN(r[k]), X = T.trade || { rows: [] }, rest = (k, tot) => tot == null ? null : iqsSum([tot, -iqsSum(L.map(r => r[k]))]);
  if (T.sectors && T.report) { const f = rest('firms', T.report.firms); if (f > 0) L.push({ sector: '', firms: f, investUsd: rest('investUsd', T.report.investUsd), outputUsd: rest('outputUsd', T.production && T.production.outputUsd) || null, exportUsd: rest('exportUsd', T.report.exportUsd), importUsd: rest('importUsd', X.importUsd) || null, jobs: rest('jobs', T.report.jobs) }); }
  const K = X.rows.concat(X.restExp > 0 ? [{ dir: 'exp', usd: X.restExp }] : [], X.restImp > 0 ? [{ dir: 'imp', usd: X.restImp }] : []), hid = priv ? 'Özel bölgede 3 firmadan az olan satır ayrı yazılmaz.' : 'Firma adı yazılmaz ve gönderilmez.';
  return [h('h3', { class: 'sp iqxsec' }, 'Sektörlere göre'), h('p', { class: 'small muted' }, h('span', null, 'Sektör, firmanın OKED kodunun ilk iki hanesidir.'), ' ', h('span', null, hid)),
    table([{ label: 'Kod', render: r => h('span', { class: 'mono notr' }, r.sector || '—') }, { label: 'Sektör', render: r => r.sector ? h('b', null, iqxSecN(r.sector)) : h('span', { class: 'muted' }, 'Ayrı yazılmayan ya da kodu girilmemiş') }, { label: 'Firma', num: true, render: num('firms') }, { label: 'Yatırım (USD)', num: true, render: num('investUsd') }, { label: 'Üretim (USD)', num: true, render: num('outputUsd') }, { label: 'İhracat (USD)', num: true, render: num('exportUsd') }, { label: 'İthal girdi (USD)', num: true, render: num('importUsd') }, { label: 'Çalışan', num: true, render: num('jobs') }], L, no),
    h('h3', { class: 'sp' }, 'Ürün ve ülkeye göre'), h('p', { class: 'small muted' }, h('span', { class: 'notr' }, String(X.firms || 0)), ' ', h('span', null, 'firma dökümünü yazdı.'), ' ', h('span', null, hid)),
    table([{ label: 'Yön', render: r => r.dir === 'exp' ? 'İhracat' : 'İthal girdi' }, { label: 'Ürün kodu (HS6)', render: r => r.hs6 ? [h('span', { class: 'mono notr' }, r.hs6), IQX_HS[r.hs6.slice(0, 2)] ? h('div', { class: 'small muted' }, IQX_HS[r.hs6.slice(0, 2)]) : null] : h('span', { class: 'muted' }, 'Ayrı yazılmayan') }, { label: 'Ülke', render: r => r.country ? h('span', { class: 'notr' }, iqxCC(r.country)) : '—' }, { label: 'Firma', num: true, render: num('firms') }, { label: 'Tutar (USD)', num: true, render: num('usd') }], K, was && T.report && !T.more ? IQX_OLD : 'Bu çeyrek için döküm yok')];
}
// ----- Firma hesabı: ihracatın ve ithal girdinin ürün ve ülke dökümü
const iqxSumT = (d, dir) => iqsSum((d.trade || []).filter(x => x.dir === dir).map(x => x.usd));
function iqxTrade(z, c, per) {
  const d = (iqsS(z).decl[per] || {})[c.id]; if (!d) return; let L = (d.trade || []).map(x => Object.assign({}, x));
  const add = async (dir, draw) => { const CC = IQX_CC.map(k => [k, iqxCC(k)]).sort((a, b) => a[1].localeCompare(b[1], LOC()));
    const v = await formDialog(t(dir === 'exp' ? 'İhracat satırı' : 'İthal girdi satırı') + ' · ' + iqsPN(per), [{ key: 'hs6', label: 'Ürün kodu (HS, ilk 6 hane)', required: true }, { key: 'country', label: dir === 'exp' ? 'Satılan ülke' : 'Alınan ülke', type: 'select', required: true, options: [{ value: '', label: '—' }].concat(CC.map(x => ({ value: x[0], label: x[1] }))) }, { key: 'usd', label: 'Çeyrekteki tutar (USD)', type: 'number', min: 1, required: true }],
      { submit: 'Satırı ekle', live: () => h('p', { class: 'small muted' }, 'Ürün kodu gümrük beyannamesinde yazar; ilk 6 hanesini yazın.'), check: v => !/^\d{6}$/.test(String(v.hs6 || '').trim()) ? t('Ürün kodu 6 rakam olmalı') : L.some(x => x.dir === dir && x.hs6 === String(v.hs6).trim() && x.country === v.country) ? t('Bu ürün ve ülke zaten yazılı') : dir === 'exp' && iqxSumT({ trade: L }, 'exp') + v.usd > d.exportUsd + 0.5 ? t('Döküm, beyan ettiğiniz ihracattan büyük olamaz') + ': ' + olF(d.exportUsd) + ' USD' : null }); if (!v) return;
    L.push({ dir, hs6: String(v.hs6).trim(), country: v.country, usd: v.usd }); draw(); };
  evrModal((draw, close) => [h('div', { class: 'dh' }, h('div', null, h('div', { class: 'k notr' }, iqsPN(per)), h('h3', null, 'Ürün ve ülke dökümü')), h('button', { type: 'button', class: 'small-btn', onclick: close }, 'Kapat')),
    h('div', { class: 'db' }, h('p', { class: 'small muted' }, 'Çeyrekte neyi hangi ülkeye sattığınızı ve hangi hammadde ile parçayı nereden aldığınızı yazın. İsteğe bağlıdır.', ' ', h('span', null, z.iqs.core.tenancy === 'state' ? 'Bölge ürün ve ülke toplamlarını gönderir; adınız yazılmaz, ama bir toplamda tek firma olabilirsiniz.' : 'Özel bölgede 3 firmadan az olan satır gönderilmez.')),
      table([{ label: 'Yön', render: r => r.dir === 'exp' ? 'İhracat' : 'İthal girdi' }, { label: 'Ürün kodu (HS6)', render: r => h('span', { class: 'mono notr' }, r.hs6) }, { label: 'Ülke', render: r => h('span', { class: 'notr' }, iqxCC(r.country)) }, { label: 'Tutar (USD)', num: true, render: r => iqsN(r.usd) }, { label: '', render: r => h('button', { type: 'button', class: 'small-btn', onclick: () => { L = L.filter(x => x !== r); draw(); } }, 'Sil') }], L, 'Henüz satır yok'),
      h('p', { class: 'small' }, h('span', null, 'İhracat dökümü'), ': ', h('b', { class: 'notr' }, olF(iqxSumT({ trade: L }, 'exp')) + ' / ' + olF(d.exportUsd) + ' USD'))),
    h('div', { class: 'df' }, h('div', null, h('button', { type: 'button', onclick: () => add('exp', draw) }, '+ İhracat satırı'), h('button', { type: 'button', onclick: () => add('imp', draw) }, '+ İthal girdi satırı')), h('button', { type: 'button', class: 'primary', onclick: () => { d.trade = L; audit('update', 'ürün ve ülke dökümü ' + per, c.name + ' · ' + L.length + ' satır'); toast('Kaydedildi', 'ok'); close(); } }, 'Dökümü kaydet'))]);
}
// ----- Firmanın yeşil belgeleri: firma kendi hesabından, bölge yönetimi firma kartından yazar
async function iqxDocEdit(z, c) {
  const I = iqsS(z); iqxS(z); const d = (I.env[c.id] || {}).d || {}, F = [];
  Object.keys(IQX_DOC).forEach(k => { const x = d[k]; F.push({ key: k, label: t(IQX_DOC[k]), type: 'select', required: true, value: x ? x.v ? 'e' : 'h' : '', options: [{ value: '', label: '—' }, { value: 'e', label: t('Var') }, { value: 'h', label: t('Yok') }] }, { key: k + 'D', label: t('Geçerli olduğu son gün'), type: 'date', value: x && x.until }); });
  const v = await formDialog(t('Yeşil sanayi belgeleri') + ' · ' + c.name, F, { live: () => h('p', { class: 'small muted' }, 'Belge süresizse son günü boş bırakın. Belgenin kendisi gönderilmez; rapora yalnız kaç firmada bulunduğu girer.'), check: v => Object.keys(IQX_DOC).some(k => v[k] === 'h' && v[k + 'D']) ? t('Olmayan belgeye son gün yazılmaz') : null }); if (!v) return;
  const n = {}; Object.keys(IQX_DOC).forEach(k => { n[k] = v[k] === 'e' ? Object.assign({ v: 1 }, v[k + 'D'] ? { until: v[k + 'D'] } : {}) : { v: 0 }; });
  I.env[c.id] = { at: todayS, by: S.person, d: n }; audit('update', 'yeşil belgeler ' + c.name, Object.keys(n).filter(k => n[k].v).length + ' belge'); toast('Kaydedildi', 'ok'); render();
}
function iqxDocPanel(z, c) {
  iqxS(z); const e = (z.iqs.env || {})[c.id], ST = { var: ['Geçerli', 'st-vacant'], bitti: ['Süresi bitti', 'as-fault'], yok: ['Yok', ''] };
  return h('div', { class: 'panel sp lsoff' }, h('h4', null, 'Yeşil sanayi belgeleri'), e ? table([{ label: 'Belge', render: k => h('b', null, IQX_DOC[k]) }, { label: 'Durum', render: k => { const s = ST[iqxDoc(e.d[k])]; return badge(s[0], s[1]); } }, { label: 'Son gün', render: k => h('span', { class: 'notr' }, (e.d[k] || {}).until || '—') }], Object.keys(IQX_DOC), '') : h('p', { class: 'olno' }, 'Firma henüz bilgi vermedi'),
    iqsW() ? h('div', { class: 'toolbar' }, h('button', { onclick: () => iqxDocEdit(z, c) }, e ? 'Düzenle' : 'Belgeleri yaz')) : null);
}
{ const _k = iqsCard; iqsCard = function (z, c) { const v = _k(z, c); if (iqsFirm(c)) v.appendChild(iqxDocPanel(z, c)); return v; }; }
document.head.appendChild(h('style', null, '.evdlg td.num { white-space: nowrap; }'));
try { if (typeof AK_PREVIEW === 'string' && AK_PREVIEW.split('~')[3] === 'yeni') { let n = 0; const f = () => { const c = document.querySelectorAll('.olgrid .iqsr')[6]; if (c) window.scrollTo(0, c.getBoundingClientRect().top + window.scrollY - 150); if (n++ < 6) setTimeout(f, 250); }; setTimeout(f, 300); } } catch (e) { /* sessiz */ }
