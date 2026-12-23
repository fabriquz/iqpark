// ===== v172 · 23.12.2026 · Ölçüm raporları (fabriq kartla onayladı: "6 raporu ekle") =====
// Altı rapor platform kayıtlarından sayı üretir; puan, yorum, tavsiye yoktur (değerlendirme IQState'in işi). Kaydı olmayan ölçüm null kalır, ekranda "veri yok" yazar.
// tur 'akis': dönem içinde olan (başvuru, tüketim, kesinti). tur 'stok': hesap anındaki durum (dolu alan, çalışan). Geçmiş bir ayın stok değeri sonradan bilinemez;
// bu yüzden stok yalnız içinde olunan ay ve son biten ay için hesaplanır, onayla kilitlenir. Veri: z.olc = { v, per: { 'YYYY-AA': kilitli dönem }, log }.
const OL_SCHEMA = 'iqpark-olcum/1';
const olIn = (d, per) => String(d || '').slice(0, 7) === per;
const olR = (n, k) => { const m = Math.pow(10, k || 0); return Math.round(n * m) / m; };
const olAvg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
const olCos = z => z.companies.filter(c => c.status === 'active' && liveCo(c, z));
const olHa = m2 => olR(m2 / 10000, 2);
const olArea = (z, st) => z.parcels.filter(p => !st || p.status === st);
const olM = (v, n) => ({ v: v == null || !isFinite(v) ? null : v, n: n || 0 });
// Ekonomik faaliyet kodu (OKED/NACE iki hane) adları
const OL_OKED = { 10: 'Gıda ürünleri', 11: 'İçecek', 13: 'Tekstil', 14: 'Giyim eşyası', 15: 'Deri ve ayakkabı', 16: 'Ağaç ürünleri', 17: 'Kâğıt ürünleri', 20: 'Kimya', 21: 'İlaç', 22: 'Kauçuk ve plastik', 23: 'Yapı malzemesi', 24: 'Ana metal', 25: 'Metal ürünler', 26: 'Elektronik', 27: 'Elektrikli teçhizat', 28: 'Makine', 29: 'Motorlu taşıt', 31: 'Mobilya', 52: 'Depolama ve lojistik', 62: 'Yazılım', 68: 'Gayrimenkul', 71: 'Test ve mühendislik', 72: 'Ar-Ge' };
// Kesintiler: kesinti kayıtları ile firmalara kesinti olarak bildirilen arızalar
function olOuts(z, per) {
  const D = enmS(z), L = D.outs.filter(o => olIn(o.start, per) && (o.st === 'bitti' || o.st === 'devam')).map(o => ({ type: o.type, hours: +o.hours || 0, firms: +o.firms || 0 }));
  z.faults.forEach(f => { const n = (D.fn || {})[f.id]; if (!n || !olIn(f.at, per)) return; const end = f.solvedAt || (isOpenFault(f) ? nowStr() : null); if (!end) return;
    L.push({ type: 'ariza', hours: Math.max(0, (Date.parse(end.replace(' ', 'T')) - Date.parse(String(f.at).replace(' ', 'T'))) / 36e5), firms: n.list.length }); });
  return L;
}
function olUse(z, per, kind) { const ids = {}; z.subs.forEach(x => { if (x.kind === kind) ids[x.id] = 1; }); const R = z.readings.filter(r => r.period === per && ids[r.subId]); return olM(R.length ? sum(R, 'value') : null, R.length); }
// Aidat ve hizmet bedeli, tüketim faturası, gelir noktası kiraları: tahakkuk ve o dönemin tahakkukundan tahsil edilen
function olMoney(z, per) {
  const L = [], du = duS(z).items.filter(i => i.period === per);
  L.push({ k: 'aidat', l: 'Aidat ve hizmet bedelleri', n: du.length, a: sum(du, 'amount'), p: du.reduce((s, i) => s + Math.min(i.amount, sum(i.pays, 'amt')), 0) });
  if (z.settings.billing) { const F = z.invoices.filter(i => i.period === per); L.push({ k: 'fatura', l: 'Elektrik, gaz ve su faturaları', n: F.length, a: sum(F, 'amount'), p: sum(F.filter(i => i.status === 'paid'), 'amount') }); }
  else L.push({ k: 'fatura', l: 'Elektrik, gaz ve su faturaları', n: 0, a: null, p: null, off: true });
  const C = tcS(z).charges.filter(c => c.period === per); L.push({ k: 'gelirnok', l: 'Gelir noktası kiraları', n: C.length, a: sum(C, 'total'), p: sum(C.filter(c => c.paid), 'total') });
  L.forEach(x => { if (!x.off && !x.n) { x.a = null; x.p = null; } }); return L;
}
function olLate(z) {
  const co = new Set(); let v = 0, n = 0;
  duS(z).items.forEach(i => { const r = duRem(i); if (i.due < todayS && r > 0) { v += r; n++; co.add(i.companyId); } });
  if (z.settings.billing) z.invoices.filter(invOverdue).forEach(i => { v += i.amount; n++; co.add(i.companyId); });
  const T = new Set(); tcS(z).charges.forEach(c => { if (!c.paid && c.due < todayS) { v += c.total; n++; T.add(c.leaseId || c.id); } });
  return { v, n, firms: co.size + T.size };
}
const olWaste = (z, per) => zwS(z).decls.filter(d => d.period === per && d.status === 'onayli');
const olIns = z => insS(z).list;
const olInsOpen = p => (p.steps.uretim || {}).st !== 'onay';
// ----- Ölçüm sözlüğü: [kod, ad, birim, tür, kaynak, kaynak sayfa, hesap]. Kod IQState dosyasında değişmeden kalır.
const OL_REP = [
  { k: 'arazi', n: 'Arazi ve doluluk', i: 'map', c: '#3f8f3a', top: ['ARZ-05', 'ARZ-03', 'ARZ-07'], m: [
    ['ARZ-01', 'Toplam alan', 'ha', 'stok', 'Parseller', 'parcels', z => { const L = olArea(z); return olM(L.length ? olHa(sum(L, 'area')) : null, L.length); }],
    ['ARZ-02', 'Tahsisli alan', 'ha', 'stok', 'Parseller', 'parcels', z => { const L = olArea(z, 'allocated'); return olM(olHa(sum(L, 'area')), L.length); }],
    ['ARZ-03', 'Boş alan', 'ha', 'stok', 'Parseller', 'parcels', z => { const L = olArea(z, 'vacant'); return olM(olHa(sum(L, 'area')), L.length); }],
    ['ARZ-04', 'Rezerve alan', 'ha', 'stok', 'Parseller', 'parcels', z => { const L = olArea(z, 'reserved'); return olM(olHa(sum(L, 'area')), L.length); }],
    ['ARZ-05', 'Doluluk oranı', '%', 'stok', 'Parseller', 'parcels', z => olM(z.parcels.length ? kpis(z).occ : null, z.parcels.length)],
    ['ARZ-06', 'Boş parsel', 'adet', 'stok', 'Parseller', 'parcels', z => { const n = olArea(z, 'vacant').length; return olM(n, n); }],
    ['ARZ-07', 'Süren inşaat', 'adet', 'stok', 'İnşaat projeleri', 'cproj', z => { const n = olIns(z).filter(olInsOpen).length; return olM(n, n); }],
    ['ARZ-08', 'Süren inşaatların kapalı alanı', 'm²', 'stok', 'İnşaat projeleri', 'cproj', z => { const L = olIns(z).filter(olInsOpen); return olM(sum(L, 'area'), L.length); }],
    ['ARZ-09', 'Planlanan bitişi geçen inşaat', 'adet', 'stok', 'İnşaat projeleri', 'cproj', z => { const L = olIns(z).filter(p => olInsOpen(p) && p.planEnd < todayS); return olM(L.length, L.length); }],
    ['ARZ-10', 'Tamamlanan inşaat', 'adet', 'akis', 'İnşaat projeleri', 'cproj', (z, per) => { const n = olIns(z).filter(p => !olInsOpen(p) && olIn(p.steps.uretim.done, per)).length; return olM(n, n); }]],
    d: { n: 'Parsel durumu', c: ['Durum', 'Parsel', 'Alan (ha)'], stok: 1, f: z => [['allocated', 'Tahsisli'], ['vacant', 'Boş'], ['reserved', 'Rezerve'], ['infrastructure', 'Altyapı']].map(x => { const L = olArea(z, x[0]); return { k: x[0], l: x[1], v: [L.length, olHa(sum(L, 'area'))] }; }).filter(x => x.v[0]) } },
  { k: 'yatirim', n: 'Yatırım ve yerleşim', i: 'target', c: '#7a5bd0', top: ['YAT-08', 'YAT-01', 'YAT-06'], m: [
    ['YAT-01', 'Yeni başvuru', 'adet', 'akis', 'Başvurular', 'applications', (z, per) => { const n = z.applications.filter(a => olIn(a.created, per)).length; return olM(n, n); }],
    ['YAT-02', 'Başvurularda istenen alan', 'ha', 'akis', 'Başvurular', 'applications', (z, per) => { const L = z.applications.filter(a => olIn(a.created, per)); return olM(olHa(sum(L, 'area')), L.length); }],
    ['YAT-03', 'Sonuçlanan başvuru', 'adet', 'akis', 'Başvurular', 'applications', (z, per) => { const n = z.applications.filter(a => olIn(a.decAt, per)).length; return olM(n, n); }],
    ['YAT-04', 'Ortalama sonuçlanma süresi', 'gün', 'akis', 'Başvurular', 'applications', (z, per) => { const L = z.applications.filter(a => a.created && olIn(a.decAt, per)).map(a => Math.max(0, daysBetween(a.created, a.decAt))); return olM(L.length ? olR(olAvg(L), 1) : null, L.length); }],
    ['YAT-05', 'Başlayan sözleşme', 'adet', 'akis', 'Sözleşmeler', 'contracts', (z, per) => { const n = z.contracts.filter(c => c.status === 'active' && olIn(c.start, per)).length; return olM(n, n); }],
    ['YAT-06', 'Yürürlükteki sözleşme', 'adet', 'stok', 'Sözleşmeler', 'contracts', z => { const n = z.contracts.filter(c => c.status === 'active').length; return olM(n, n); }],
    ['YAT-07', 'Taahhüt edilen yatırım', 'USD', 'stok', 'Firma listesi', 'companies', z => { const L = z.companies.filter(c => c.status === 'active' && c.incentive && c.incentive.minInvest > 0); return olM(L.length ? L.reduce((s, c) => s + c.incentive.minInvest, 0) : null, L.length); }],
    ['YAT-08', 'Gerçekleşen yatırım', 'USD', 'stok', 'Firma listesi', 'companies', z => { const L = z.companies.filter(c => c.status === 'active' && c.incentive && c.incentive.actualInvest > 0); return olM(L.length ? L.reduce((s, c) => s + c.incentive.actualInvest, 0) : null, L.length); }],
    ['YAT-09', 'Yerleşim sürecindeki firma', 'adet', 'stok', 'Yerleşim süreci', 'onboarding', z => { const n = z.companies.filter(c => c.status === 'active' && c.stage && c.stage !== 'tamam' && !liveCo(c, z)).length; return olM(n, n); }]] },
  { k: 'firma', n: 'Firma, istihdam ve ihracat', i: 'users', c: '#cf4f6c', top: ['FRM-02', 'FRM-01', 'FRM-04'], m: [
    ['FRM-01', 'Faal firma', 'adet', 'stok', 'Firma listesi', 'companies', z => { const n = olCos(z).length; return olM(n, n); }],
    ['FRM-02', 'Çalışan sayısı', 'kişi', 'stok', 'Firma listesi', 'companies', z => { const L = olCos(z).filter(c => c.employees != null); return olM(L.length ? sum(L, 'employees') : null, L.length); }],
    ['FRM-03', 'İhracat yapan firma', 'adet', 'akis', 'İhracat beyanları', 'trade', (z, per) => { const X = olExp(z, per); return olM(X ? X.filter(v => v > 0).length : null, X ? X.length : 0); }],
    ['FRM-04', 'Aylık ihracat', 'USD', 'akis', 'İhracat beyanları', 'trade', (z, per) => { const X = olExp(z, per); return olM(X ? X.reduce((a, b) => a + b, 0) : null, X ? X.length : 0); }],
    ['FRM-05', 'Yılbaşından beri ihracat', 'USD', 'akis', 'İhracat beyanları', 'trade', (z, per) => { let s = 0, n = 0, ok = false; for (let i = 1; i <= +per.slice(5); i++) { const X = olExp(z, per.slice(0, 5) + String(i).padStart(2, '0')); if (X) { ok = true; n += X.length; s += X.reduce((a, b) => a + b, 0); } } return olM(ok ? s : null, n); }]],
    d: { n: 'Sektör dağılımı', c: ['OKED', 'Sektör', 'Faal firma'], stok: 1, f: z => { const G = {}; olCos(z).forEach(c => { const k = String(c.oked || '').slice(0, 2); G[k] = (G[k] || 0) + 1; }); return Object.keys(G).sort((a, b) => (!a) - (!b) || G[b] - G[a]).map(k => ({ k: k || '-', l: k ? OL_OKED[k] || 'Diğer' : 'Kodu girilmemiş', v: [G[k]] })); } } },
  { k: 'altyapi', n: 'Enerji, su ve altyapı', i: 'bolt', c: '#c98a00', top: ['ALT-01', 'ALT-04', 'ALT-06'], m: [
    ['ALT-01', 'Elektrik tüketimi', 'kWh', 'akis', 'Sayaç okumaları', 'energy', (z, per) => olUse(z, per, 'electric')],
    ['ALT-02', 'Doğalgaz tüketimi', 'm³', 'akis', 'Sayaç okumaları', 'energy', (z, per) => olUse(z, per, 'gas')],
    ['ALT-03', 'Su tüketimi', 'm³', 'akis', 'Sayaç okumaları', 'energy', (z, per) => olUse(z, per, 'water')],
    ['ALT-04', 'Planlı kesinti', 'adet', 'akis', 'Kesintiler', 'enmud', (z, per) => { const n = olOuts(z, per).filter(o => o.type === 'planli').length; return olM(n, n); }],
    ['ALT-05', 'Arıza kaynaklı kesinti', 'adet', 'akis', 'Kesintiler', 'enmud', (z, per) => { const n = olOuts(z, per).filter(o => o.type !== 'planli').length; return olM(n, n); }],
    ['ALT-06', 'Toplam kesinti süresi', 'saat', 'akis', 'Kesintiler', 'enmud', (z, per) => { const L = olOuts(z, per); return olM(olR(sum(L, 'hours'), 1), L.length); }],
    ['ALT-07', 'Firma başına kesinti süresi', 'saat', 'akis', 'Kesintiler', 'enmud', (z, per) => { const L = olOuts(z, per), n = olCos(z).length; return olM(n ? olR(L.reduce((s, o) => s + o.hours * o.firms, 0) / n, 2) : null, L.length); }],
    ['ALT-08', 'Bildirilen arıza', 'adet', 'akis', 'Arıza kayıtları', 'faults', (z, per) => { const n = z.faults.filter(f => olIn(f.at, per)).length; return olM(n, n); }],
    ['ALT-09', 'Ortalama arıza giderme süresi', 'saat', 'akis', 'Arıza kayıtları', 'faults', (z, per) => { const L = z.faults.filter(f => olIn(f.solvedAt, per)).map(f => Math.max(0, (Date.parse(f.solvedAt.replace(' ', 'T')) - Date.parse(String(f.at).replace(' ', 'T'))) / 36e5)); return olM(L.length ? olR(olAvg(L), 1) : null, L.length); }],
    ['ALT-10', 'Açık arıza', 'adet', 'stok', 'Arıza kayıtları', 'faults', z => { const n = z.faults.filter(isOpenFault).length; return olM(n, n); }]] },
  { k: 'cevre', n: 'Çevre ve iş güvenliği', i: 'leaf', c: '#2c8a7a', top: ['CEV-01', 'CEV-05', 'CEV-07'], m: [
    ['CEV-01', 'Toplam atık', 'ton', 'akis', 'Onaylı atık beyanları', 'zw', (z, per) => { const L = olWaste(z, per); return olM(L.length ? olR(sum(L, 'kg') / 1000, 2) : null, L.length); }],
    ['CEV-02', 'Geri kazanılan atık', 'ton', 'akis', 'Onaylı atık beyanları', 'zw', (z, per) => { const A = olWaste(z, per), L = A.filter(d => d.fate !== 'bertaraf'); return olM(A.length ? olR(sum(L, 'kg') / 1000, 2) : null, L.length); }],
    ['CEV-03', 'Bertaraf edilen atık', 'ton', 'akis', 'Onaylı atık beyanları', 'zw', (z, per) => { const A = olWaste(z, per), L = A.filter(d => d.fate === 'bertaraf'); return olM(A.length ? olR(sum(L, 'kg') / 1000, 2) : null, L.length); }],
    ['CEV-04', 'Günlük ortalama atık su', 'm³/gün', 'akis', 'Arıtma tesisi ölçümleri', 'ext', (z, per) => { const L = z.ext.wwtp.readings.filter(r => olIn(r.date, per)); return olM(L.length ? Math.round(sum(L, 'flow') / L.length) : null, L.length); }],
    ['CEV-05', 'Alınan atık su numunesi', 'adet', 'akis', 'Atık su numuneleri', 'lab', (z, per) => { const n = olSmp(z, per).length; return olM(n, n); }],
    ['CEV-06', 'Sınırı aşan numune', 'adet', 'akis', 'Atık su numuneleri', 'lab', (z, per) => { const L = olSmp(z, per); return olM(L.length ? L.filter(x => x.bad).length : null, L.length); }],
    ['CEV-07', 'İş kazası', 'adet', 'akis', 'İSG olay kayıtları', 'ohs', (z, per) => { const n = olEv(z, per, 'kaza').length; return olM(n, n); }],
    ['CEV-08', 'Yaralanan kişi', 'kişi', 'akis', 'İSG olay kayıtları', 'ohs', (z, per) => { const L = olEv(z, per, 'kaza'); return olM(sum(L, 'injured'), L.length); }],
    ['CEV-09', 'Kayıp iş günü', 'gün', 'akis', 'İSG olay kayıtları', 'ohs', (z, per) => { const L = olEv(z, per, 'kaza'); return olM(sum(L, 'lost'), L.length); }],
    ['CEV-10', 'Ramak kala ve tehlike bildirimi', 'adet', 'akis', 'İSG olay kayıtları', 'ohs', (z, per) => { const n = olEv(z, per).filter(e => e.kind !== 'kaza').length; return olM(n, n); }]] },
  { k: 'mali', n: 'Mali durum', i: 'coins', c: '#2f6fb0', top: ['MAL-01', 'MAL-02', 'MAL-04'], m: [
    ['MAL-01', 'Tahakkuk', 'USD', 'akis', 'Aidat, fatura ve kira kayıtları', 'dues', (z, per) => { const L = olMoney(z, per).filter(x => x.a != null); return olM(L.length ? olR(sum(L, 'a')) : null, sum(L, 'n')); }],
    ['MAL-02', 'Bu tahakkuktan tahsil edilen', 'USD', 'akis', 'Aidat, fatura ve kira kayıtları', 'dues', (z, per) => { const L = olMoney(z, per).filter(x => x.a != null); return olM(L.length ? olR(sum(L, 'p')) : null, sum(L, 'n')); }],
    ['MAL-03', 'Tahsilat oranı', '%', 'akis', 'Aidat, fatura ve kira kayıtları', 'dues', (z, per) => { const L = olMoney(z, per).filter(x => x.a != null), a = sum(L, 'a'); return olM(a ? olR(100 * sum(L, 'p') / a, 1) : null, sum(L, 'n')); }],
    ['MAL-04', 'Geciken alacak', 'USD', 'stok', 'Aidat, fatura ve kira kayıtları', 'dues', z => { const x = olLate(z); return olM(olR(x.v), x.n); }],
    ['MAL-05', 'Borcu geciken firma ve kiracı', 'adet', 'stok', 'Aidat, fatura ve kira kayıtları', 'dues', z => { const x = olLate(z); return olM(x.firms, x.firms); }]],
    d: { n: 'Tahakkuk kalemleri', c: ['Kalem', 'Tahakkuk (USD)', 'Tahsil edilen (USD)'], f: (z, per) => olMoney(z, per).map(x => ({ k: x.k, l: x.l, v: [x.a == null ? null : olR(x.a), x.p == null ? null : olR(x.p)], off: x.off })) } }
];
const OL_BY = {}; OL_REP.forEach(r => r.m.forEach(m => { OL_BY[m[0]] = m; }));
function olExp(z, per) { if (per.slice(0, 4) !== todayS.slice(0, 4)) return null; const E = exS(z), i = +per.slice(5) - 1, X = olCos(z).map(c => (E.f[c.id] || { m: [] }).m[i]).filter(v => v != null); return X.length ? X : null; }
const olEv = (z, per, kind) => osS(z).ev.filter(e => olIn(e.date, per) && (!kind || e.kind === kind));
// Numuneler: arıtma sayfasında girilenler ile laboratuvarın sonuçlanan atık su analizleri (laboratuvar sonucu 'NM-<no>' ile arıtma listesine de düşer, iki kez sayılmaz)
function olSmp(z, per) {
  const A = z.ext.wwtp.samples, ids = {}; A.forEach(s => { ids[s.id] = 1; });
  const L = A.filter(s => olIn(s.date, per)).map(s => ({ bad: s.bad.length > 0 }));
  try { lbS(z).req.forEach(r => { if (r.sample === 'Atık su' && r.status === 'sonuc' && olIn(r.at, per) && !ids['NM-' + r.no]) L.push({ bad: r.bad.length > 0 }); }); } catch (e) { /* laboratuvar kaydı yok */ }
  return L;
}
// ----- Dönem hesabı
const olPers = () => [0, -1, -2, -3, -4, -5].map(monthKey);
const olPN = per => { const p = per.split('-'), M = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık']; return t(M[+p[1] - 1]) + ' ' + p[0]; };
const olPrev = per => { const y = +per.slice(0, 4), m = +per.slice(5); return m === 1 ? (y - 1) + '-12' : y + '-' + String(m - 1).padStart(2, '0'); };
const olStokOK = per => per === monthKey(0) || per === monthKey(-1);
function olCalc(z, per, first) {
  const V = {}, D = {}, sk = olStokOK(per) || first;
  OL_REP.forEach(r => { r.m.forEach(m => { let x = olM(null, 0); if (m[3] === 'akis' || sk) try { x = m[6](z, per); } catch (e) { if (window.console) console.warn('olcum', m[0], e); } V[m[0]] = x; });
    if (r.d && (!r.d.stok || sk)) try { D[r.k] = r.d.f(z, per); } catch (e) { /* dağılım yok */ } });
  return { V, D };
}
function olS(z) {
  if (!z.olc || z.olc.v !== 1) { z.olc = { v: 1, per: {} };
    // Örnek veri: iki ay önceki dönem onaylı görünsün; sayılar aynı hesapla bugünkü kayıtlardan çıkar
    const per = monthKey(-2), C = olCalc(z, per, true), at = monthKey(-1) + '-05', u = S.db.users.find(x => x.role === 'zone_admin' && x.zone === z.code) || {};
    z.olc.per[per] = olPack(z, per, C, { at: at + ' 10:20', asof: at, by: u.name || '', role: 'Bölge müdürü', rev: 1 }); }
  return z.olc;
}
function olPack(z, per, C, x) { const p = Object.assign({ st: 'onayli', V: C.V, D: C.D, no: 'OLC-' + z.code + '-' + per + '-' + x.rev, files: [] }, x); p.hash = digest(olBody(z, per, p)); return p; }
const olGet = (z, per) => { const L = olS(z).per[per]; return L && L.st === 'onayli' ? L : Object.assign({ st: per === monthKey(0) ? 'suruyor' : 'acik', asof: todayS }, olCalc(z, per)); };
// IQState dosyasının gövdesi: firma adı, kişi, parsel numarası girmez; yalnız toplamlar
function olDoc(z, per, p) {
  return { sema: OL_SCHEMA, kaynak: 'IQPark', dosya_no: p.no, bolge: { kod: z.code, ad: z.name, tur: z.type || '' }, donem: per, surum: p.rev, durum_tarihi: p.asof, onay: { tarih: p.at, onaylayan: p.role || '' },
    raporlar: OL_REP.map(r => ({ kod: r.k, ad: r.n, olcumler: r.m.map(m => { const x = p.V[m[0]] || { v: null, n: 0 }; return { kod: m[0], ad: m[1], birim: m[2], tur: m[3], deger: x.v, durum: x.v == null ? 'veri_yok' : 'var', kaynak: m[4], kayit: x.n }; }),
      dagilim: r.d && p.D[r.k] ? { ad: r.d.n, sutunlar: r.d.c, satirlar: p.D[r.k].map(d => ({ kod: d.k, ad: d.l, degerler: d.v })) } : null })) };
}
const olBody = (z, per, p) => JSON.stringify(olDoc(z, per, p));
async function olFile(z, per, p, kind) {
  let ok; const base = p.no.toLowerCase();
  if (kind === 'csv') { const q = v => { let s = v == null ? '' : typeof v === 'number' ? String(v).replace('.', ',') : t(String(v)); if (/^[=+@]/.test(s)) s = "'" + s; return /[";\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const rows = [['Kod', 'Rapor', 'Ölçüm', 'Değer', 'Birim', 'Tür', 'Kaynak', 'Kayıt sayısı', 'Dönem']]; OL_REP.forEach(r => r.m.forEach(m => { const x = p.V[m[0]] || {}; rows.push([m[0], r.n, m[1], x.v == null ? 'veri yok' : x.v, m[2], m[3] === 'stok' ? 'Durum' : 'Dönem içi', m[4], x.n || 0, per]); }));
    ok = await ikSave(base + '.csv', '\ufeff' + rows.map(r => r.map(q).join(';')).join('\r\n')); }
  else { const doc = olDoc(z, per, p); doc.ozet_kodu = p.hash; ok = await ikSave(base + '.json', JSON.stringify(doc, null, 1)); }
  if (ok === 'declined') return; if (ok !== 'saved') { toast(t('İndirme bu görünümde açılamadı'), 'err'); return; }
  if (kind !== 'csv') { p.files.unshift({ at: nowStr(), by: S.person }); audit('export', 'ölçüm dosyası ' + p.no, 'IQState veri dosyası indirildi'); }
  toast(t('Dosya hazır') + ': ' + base + (kind === 'csv' ? '.csv' : '.json'), 'ok'); render();
}
async function olApprove(z, per) {
  const cur = olS(z).per[per], rev = cur ? cur.rev + 1 : 1, C0 = olCalc(z, per), miss = Object.values(C0.V).filter(x => x.v == null).length, tot = Object.keys(C0.V).length;
  const v = await formDialog(t('Ölçümleri onayla') + ' · ' + olPN(per), [{ key: 'note', label: 'Not (isteğe bağlı)', type: 'textarea' }], { submit: 'E-IMZO ile imzala ve kilitle', live: () => h('p', { class: 'small muted' }, (tot - miss) + ' ' + t('ölçümde sayı var') + ', ' + miss + ' ' + t('ölçümde veri yok') + '. ' + t('Onaydan sonra sayılar değişmez; düzeltme gerekirse dönem gerekçeyle yeniden açılır.')) });
  if (!v) return;
  const p = olPack(z, per, olCalc(z, per), { at: nowStr(), asof: todayS, by: S.person, role: roleLabel(S.roleKey || S.role), rev, note: v.note || '', old: cur ? (cur.old || []).concat([{ no: cur.no, at: cur.at, by: cur.by, hash: cur.hash, why: cur.why, reAt: cur.reAt, reBy: cur.reBy }]) : [] });
  olS(z).per[per] = p; recordSig(z, { doc: 'Ölçüm raporları' }, p.no, 'E-IMZO (ERI)', p.hash); toast(p.no + ' ' + t('onaylandı, sayılar kilitlendi'), 'ok'); render();
}
async function olReopen(z, per) {
  const p = olS(z).per[per], v = await formDialog(t('Düzeltme için yeniden aç') + ' · ' + olPN(per), [{ key: 'why', label: 'Gerekçe (en az 10 karakter)', type: 'textarea', required: true }], { submit: 'Dönemi aç' }); if (!v) return;
  const why = String(v.why || '').trim(); if (why.length < 10) { toast(t('Gerekçe en az 10 karakter olmalı'), 'err'); return; }
  p.st = 'acik'; p.why = why; p.reAt = nowStr(); p.reBy = S.person; audit('update', 'ölçüm dönemi ' + p.no, 'düzeltme için açıldı · ' + why); toast(olPN(per) + ' ' + t('düzeltme için açıldı'), 'ok'); render();
}
// ----- Gösterim
const olF = (v, u) => v == null ? null : new Intl.NumberFormat(LOC(), { maximumFractionDigits: 2 }).format(v);
const olV = (x, u, big) => x == null || x.v == null ? h('span', { class: 'olno' }, 'veri yok') : h('span', { class: 'notr' }, olF(x.v), ' ', h('small', null, t(u)));
function olDiff(a, b, u) { if (!a || !b || a.v == null || b.v == null) return h('span', { class: 'muted' }, '—'); const d = olR(a.v - b.v, 2); return h('span', { class: 'notr' }, d === 0 ? '0' : (d > 0 ? '+' : '−') + olF(Math.abs(d)) + (u === '%' ? ' ' + t('puan') : '')); }
const OL_ST = { suruyor: ['Dönem sürüyor', ''], acik: ['Onay bekliyor', 'ps-talep'], onayli: ['Onaylandı ve kilitlendi', 'st-vacant'] };
const olGo = pg => () => { if (pg === 'enmud') S.enmTab = 'kesinti'; if (pg === 'ext') S.extTab = 'wwtp'; S.page = pg; S.sel = null; render(); };
function olReport(z, per, r, P, Q) {
  const canGo = pg => { try { return pageOK(pg); } catch (e) { return false; } }, D = P.D && P.D[r.k];
  return h('div', null, h('button', { class: 'olback', onclick: () => { S.olRep = null; render(); } }, 'Bütün raporlara dön'),
    h('div', { class: 'olhd', style: '--oc:' + r.c }, h('span', { class: 'olic' }, icon(r.i, 22)), h('div', { class: 'olh', role: 'heading', 'aria-level': '2' }, r.n), h('span', { class: 'muted' }, olPN(per)), badge(OL_ST[P.st][0], OL_ST[P.st][1])),
    h('div', { class: 'tablewrap lsoff olt' }, h('table', { class: 'lsoff' }, h('thead', null, h('tr', null, h('th', null, 'Ölçüm'), h('th', { class: 'num' }, 'Değer'), h('th', { class: 'num notr' }, olPN(olPrev(per))), h('th', { class: 'num' }, 'Değişim'), h('th', null, 'Kaynak'))),
      h('tbody', null, r.m.map(m => { const x = P.V[m[0]], y = Q && Q.V[m[0]]; return h('tr', null, h('td', null, h('b', null, m[1]), h('div', { class: 'small muted' }, h('span', { class: 'mono notr' }, m[0]), ' · ', h('span', null, m[3] === 'stok' ? 'Durum' : 'Dönem içi'))),
        h('td', { class: 'num olval' }, olV(x, m[2])), h('td', { class: 'num' }, olV(y, m[2])), h('td', { class: 'num' }, olDiff(x, y, m[2])),
        h('td', { class: 'small' }, canGo(m[5]) ? h('a', { href: '#', onclick: ev => { ev.preventDefault(); olGo(m[5])(); } }, m[4]) : h('span', null, m[4]), x && x.n ? h('span', { class: 'muted' }, ' · ', h('span', { class: 'notr' }, fmt(x.n)), ' ', h('span', null, 'kayıt')) : null)); })))),
    r.d ? h('section', { class: 'olds' }, h('h3', null, r.d.n), D && D.length ? h('div', { class: 'tablewrap olt' }, h('table', null, h('thead', null, h('tr', null, r.d.c.map((c, i) => h('th', { class: i > (r.k === 'firma' ? 1 : 0) ? 'num' : '' }, c)))),
      h('tbody', null, D.map(d => h('tr', null, r.k === 'firma' ? h('td', { class: 'mono notr' }, d.k === '-' ? '—' : d.k) : null, h('td', null, d.l), d.v.map(v => h('td', { class: 'num' }, v == null ? h('span', { class: 'olno' }, d.off ? 'faturalama kapalı' : 'veri yok') : h('span', { class: 'notr' }, olF(v))))))))) : h('p', { class: 'olno' }, 'veri yok')) : null,
    h('p', { class: 'small muted olnote' }, t('"Durum" ölçümleri şu günkü kayıtlardan alındı') + ': ' + P.asof + '. ' + t('"Dönem içi" yalnız seçilen ayın kayıtlarını sayar.')));
}
PAGES.olcum = function () {
  const z = Z(), o = olS(z), PS = olPers(); if (PS.indexOf(S.olPer) < 0) S.olPer = monthKey(-1);
  const per = S.olPer, P = olGet(z, per), pv = olPrev(per), L = o.per[pv], Q = L && L.st === 'onayli' ? L : olCalc(z, pv), a = can('olcum', 'a'), r = OL_REP.find(x => x.k === S.olRep);
  if (r) return olReport(z, per, r, P, Q);
  const all = Object.values(P.V), miss = all.filter(x => x.v == null).length, prevLock = o.per[per];
  const files = Object.keys(o.per).sort().reverse();
  return h('div', { class: 'olpg' }, opHead('Ölçüm raporları', 'Bölgenin sayıları platformdaki kayıtlardan kendiliğinden hesaplanır. Değerlendirme ve tavsiye burada yapılmaz; onaylanan dönem IQState için veri dosyası olur.'),
    h('div', { class: 'olbar' }, h('label', null, h('span', null, 'Dönem'), h('select', { 'aria-label': 'Dönem', class: 'notr', onchange: ev => { S.olPer = ev.target.value; render(); } }, PS.map(p => h('option', { value: p, selected: p === per }, olPN(p))))),
      badge(OL_ST[P.st][0], OL_ST[P.st][1]),
      h('span', { class: 'small muted olinfo' }, P.st === 'onayli' ? [h('span', { class: 'notr' }, P.at + ' · ' + P.by)] : P.st === 'suruyor' ? 'Ay bitince onaylanır.' : [h('span', { class: 'notr' }, String(all.length - miss)), ' ', h('span', null, 'ölçüm hazır'), miss ? [', ', h('span', { class: 'notr' }, String(miss)), ' ', h('span', null, 'ölçümde veri yok')] : null]),
      h('span', { class: 'olact' }, P.st === 'onayli' ? [h('button', { class: 'primary', onclick: () => olFile(z, per, P) }, 'IQState dosyasını indir'), h('button', { onclick: () => olFile(z, per, P, 'csv') }, 'Excel (CSV)'), a ? h('button', { onclick: () => olReopen(z, per) }, 'Düzelt') : null]
        : P.st === 'acik' && a ? h('button', { class: 'primary', onclick: () => olApprove(z, per) }, 'Onayla ve kilitle') : null)),
    prevLock && prevLock.st === 'acik' ? h('div', { class: 'msg warn' }, h('b', null, 'Düzeltme için açıldı'), ': ', h('span', { class: 'notr' }, prevLock.why + ' · ' + prevLock.reBy + ' · ' + prevLock.reAt)) : null,
    h('div', { class: 'olgrid' }, OL_REP.map(R => { const no = R.m.filter(m => P.V[m[0]].v == null).length;
      return h('button', { type: 'button', class: 'olcard', style: '--oc:' + R.c, onclick: () => { S.olRep = R.k; render(); try { window.scrollTo(0, 0); } catch (e) { /* yok */ } } },
        h('span', { class: 'olhd2' }, h('span', { class: 'olic' }, icon(R.i, 20)), h('b', null, R.n)),
        h('span', { class: 'olmain' }, h('span', { class: 'olbig' }, olV(P.V[R.top[0]], OL_BY[R.top[0]][2])), h('span', { class: 'small muted' }, OL_BY[R.top[0]][1])),
        h('span', { class: 'olsub' }, R.top.slice(1).map(k => h('span', null, h('span', { class: 'muted' }, OL_BY[k][1]), h('b', null, olV(P.V[k], OL_BY[k][2]))))),
        h('span', { class: 'olft small muted' }, h('span', { class: 'notr' }, String(R.m.length)), ' ', h('span', null, 'ölçüm'), no ? [' · ', h('span', { class: 'notr' }, String(no)), ' ', h('span', null, 'veri yok')] : null)); })),
    h('h3', { class: 'sp' }, 'Onaylanan dönemler'),
    table([{ label: 'Dönem', render: k => h('b', { class: 'notr' }, olPN(k)) }, { label: 'Dosya no', render: k => h('span', { class: 'mono notr' }, o.per[k].no) }, { label: 'Onaylayan', render: k => h('span', { class: 'notr' }, o.per[k].by + ' · ' + o.per[k].at) }, { label: 'Özet kodu', render: k => h('span', { class: 'mono notr' }, o.per[k].hash) },
      { label: 'Durum', render: k => badge(o.per[k].st === 'onayli' ? 'Kilitli' : 'Düzeltme için açıldı', o.per[k].st === 'onayli' ? 'st-vacant' : 'ps-talep') }, { label: 'IQState dosyası', render: k => o.per[k].files.length ? h('span', { class: 'small' }, h('span', null, 'İndirildi'), ' · ', h('span', { class: 'notr' }, o.per[k].files[0].at)) : h('span', { class: 'small muted' }, 'Henüz indirilmedi') }], files, 'Onaylanan dönem yok'),
    h('p', { class: 'small muted olnote' }, 'Dosyada yalnız toplam sayılar vardır; firma adı ve kişi bilgisi girmez. IQState ile canlı bağlantı, IQState hazır olunca kurulur.'));
};
// ----- Karar ve kapanış zamanı: başvuru sonuçlandığında ve arıza çözüldüğünde an kaydedilir (hangi ekrandan yapılırsa yapılsın)
function olStamp() { try { const z = S.db && S.zone && S.db.zones[S.zone]; if (!z || !z.faults || !z.applications) return;
  z.faults.forEach(f => { if (isOpenFault(f)) { if (!f.olw) f.olw = 1; if (f.solvedAt) f.solvedAt = null; } else if (f.olw) { f.solvedAt = nowStr(); f.olw = 0; }
    // Örnek kayıtların kapanış saati
    else if (!f.solvedAt && (f.id === 'AR-090' || f.id === 'AR-091')) f.solvedAt = f.at.slice(0, 11) + (f.id === 'AR-090' ? '15:50' : '17:35'); });
  z.applications.forEach(a => { const op = a.status !== 'approved' && a.status !== 'rejected'; if (op) { a.olw = 1; a.decAt = null; } else if (a.olw) { a.decAt = todayS; a.olw = 0; } else if (!a.decAt && a.id === 3 && a.note === 'Parsel teklifi gönderildi') { const d = addDays(12, a.created); a.decAt = d < todayS ? d : todayS; } });
} catch (e) { /* sessiz */ } }
{ const _r172 = render; render = function () { olStamp(); return _r172.apply(this, arguments); }; }
// ----- Yetki, menü, stil
const V172_P = { zone_admin: 'rwa', operator: 'r' };
function v172Perm() { try { Object.keys(V172_P).forEach(r => { if (PERM[r] && typeof PERM[r] === 'object' && PERM[r].olcum === undefined) PERM[r].olcum = V172_P[r]; });
  Object.keys(S.db.zones).forEach(c => { const rd = S.db.zones[c].roleDefs || {}; Object.keys(rd).forEach(k => { const d = rd[k], v = d && V172_P[d.base || k]; if (v && d.perms && d.perms.olcum === undefined) d.perms.olcum = v; }); }); } catch (e) { /* sessiz */ } }
{
  ICONS.olcum = 'M4 20h16M6 16v-4M11 16V6M16 16v-7M4 4v16'; NAV_ICON.olcum = 'olcum';
  { const i = NAV.findIndex(n => n[1] === 'gplan'); NAV.splice(i + 1, 0, ['Genel', 'olcum', 'olcum', 'Ölçüm raporları']); }
  { const g = YP_GROUPS.find(x => x[0] === 'Genel'); if (g && g[1].indexOf('olcum') < 0) { g[1].splice(g[1].indexOf('gplan') + 1, 0, 'olcum'); g[1].forEach((k, i) => { YP_KEY2G[k] = ['Genel', YP_GROUPS.indexOf(g), i]; }); } }
  v172Perm();
  { const _dl = doLogin; doLogin = function () { v172Perm(); const e = _dl.apply(this, arguments); v172Perm(); S.olRep = null; return e; }; }
  { const _mo = menuOK; menuOK = function (page) { return page === 'olcum' ? can('olcum', 'r') : _mo(page); }; }
  document.head.appendChild(h('style', null, `
.olbar { display: flex; flex-wrap: wrap; align-items: center; gap: .6rem .9rem; margin: .9rem 0 1.1rem; }
.olbar label { display: inline-flex; align-items: center; gap: .5rem; font-weight: 600; } .olbar select { min-width: 9.5rem; }
.olact { margin-left: auto; display: inline-flex; flex-wrap: wrap; gap: .5rem; }
.olgrid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; } @media (max-width: 1080px) { .olgrid { grid-template-columns: repeat(2, minmax(0, 1fr)); } } @media (max-width: 640px) { .olgrid { grid-template-columns: 1fr; } }
button.olcard { display: flex; flex-direction: column; align-items: stretch; gap: .8rem; text-align: left; white-space: normal; padding: 1.1rem 1.15rem; border: 1px solid var(--line); border-radius: 14px; background: var(--surface); color: var(--ink); box-shadow: var(--shadow); font-weight: 400; cursor: pointer; height: auto; }
button.olcard:hover, button.olcard:focus-visible { border-color: var(--oc); background: var(--surface); }
.olhd2, .olhd { display: flex; align-items: center; gap: .65rem; } .olhd { flex-wrap: wrap; margin: .6rem 0 1rem; } .olhd2 b { font-size: 1rem; } .olh { font-size: 1.35rem; font-weight: 700; }
.olic { display: inline-grid; place-items: center; flex: none; width: 2.2rem; height: 2.2rem; border-radius: 10px; color: var(--oc); background: color-mix(in srgb, var(--oc) 13%, var(--surface)); }
.olmain { display: flex; flex-direction: column; gap: .1rem; } .olbig { font-size: 1.65rem; font-weight: 700; line-height: 1.2; font-variant-numeric: tabular-nums; } .olbig small { font-size: .9rem; font-weight: 500; color: var(--muted); }
.olsub { display: flex; flex-direction: column; gap: .3rem; border-top: 1px solid var(--line2); padding-top: .7rem; } .olsub > span { display: flex; justify-content: space-between; gap: .8rem; } .olsub b small { font-weight: 500; color: var(--muted); }
.olft { margin-top: auto; } .olno { color: var(--muted); font-style: italic; font-weight: 400; } .olbig .olno { font-size: 1.15rem; }
.olback { margin-bottom: .2rem; } .olt td { vertical-align: middle; } .olt .olval { font-weight: 700; font-size: 1.02rem; } .olt small { color: var(--muted); font-weight: 500; } .olds { margin-top: 1.4rem; } .olds .tablewrap { max-width: 640px; } .olnote { margin-top: .9rem; max-width: 78ch; }`));
}
try { if (typeof AK_PREVIEW === 'string' && S.userId && !(((window.location && window.location.hash) || '').replace(/^#/, ''))) { const pg = AK_PREVIEW.split('~')[1]; if (pg && S.page !== pg && pageOK(pg)) S.page = pg; } } catch (e) { /* sessiz */ }
try { const pg = ((window.location && window.location.hash || '').split('~')[1] || ''); if (S.view === 'app' && pg === 'olcum' && pageOK(pg)) S.page = pg; } catch (e) { /* sessiz */ }
