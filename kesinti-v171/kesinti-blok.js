// ===== v171 · 22.12.2026 · Kesinti bildirimi (geliştirme verileri belgesi 1. öneri; fabriq kartla onayladı: "Kesinti bildirimi") =====
// Enerji müdürlüğü › Kesintiler sekmesi bu blokla çizilir. Etkilenen firmalar seçilen hattan (analyze) bulunur, elle sayı yazılmaz.
// Planlı kesinti en az {wd} iş günü önce, acil kesinti {hrs} saat içinde bildirilir (süreler bölge ayarı; dayanak ID-12119 karar taslağı).
// Her firma için iletim kaydı: ne zaman, hangi kanaldan, firma gördü mü, telefonla bilgilendirildi mi. Kayıt: outs[].nt; arızadan gelen kesintide D.fn[arıza no].
const KS_HOL = ['01-01', '03-08', '03-21', '05-09', '09-01', '10-01', '12-08'];
const ksDow = d => new Date(d + 'T12:00:00').getDay();
// Sabit resmî tatiller; hafta sonuna denk gelen tatil izleyen pazartesiye geçer. Hayit günleri her yıl ayrıca ilan edilir, burada yoktur.
const ksOff = d => { const w = ksDow(d); if (w === 0 || w === 6 || KS_HOL.indexOf(d.slice(5)) >= 0) return true; return w === 1 && (KS_HOL.indexOf(addDays(-1, d).slice(5)) >= 0 || KS_HOL.indexOf(addDays(-2, d).slice(5)) >= 0); };
const ksWd = (a, b) => { let k = 0, d = a; for (let i = 0; i < 400 && d < b; i++) { d = addDays(1, d); if (!ksOff(d)) k++; } return k; };
const ksFirst = n => { let d = todayS, k = 0; while (k < n) { d = addDays(1, d); if (!ksOff(d)) k++; } return d; };
const ksMs = s => Date.parse(String(s || '').replace(' ', 'T'));
const ksH = (a, b) => (ksMs(b) - ksMs(a)) / 36e5;
const ksNum = n => (Math.round(n * 10) / 10).toString().replace('.', ',');
const ksCfg = D => (D.cfg = D.cfg || { wd: 3, hrs: 24 });
// Örnek kayıtların hattı: [neden, ana hat sırası]
const KS_SEED = { 'Trafo merkezi yıllık bakımı': 0, 'Kazı sırasında kablo hasarı': 2, 'Basınç düşürme istasyonu bakımı': 3, 'Ana hatta sızıntı': 1, 'Dağıtım şirketinden besleme kesintisi': 0, 'Yeni fider bağlantısı': 0 };
const KS_AREA = ['Kuzey sanayi hattı', 'Merkez trafo bölgesi', 'Güney genişleme alanı', 'Batı hattı'];
// Hattan etkilenenler: hattın aboneleri + aynı parseldeki ve ana firmasına bağlı kiracılar
function ksComps(z, segId) {
  if (!segId || !segOf(z, segId)) return []; const a = analyze(z, segId), ids = new Set(a.comps.map(c => c.id));
  z.companies.forEach(c => { if (c.status === 'active' && !ids.has(c.id) && ((c.parcelId && a.parcels.has(c.parcelId)) || (c.parentId && ids.has(c.parentId)))) ids.add(c.id); });
  return z.companies.filter(c => ids.has(c.id));
}
// Bu hizmette hiç hat kaydı olmayan faal kurumlar (bildirime elle eklenebilir)
function ksNoLine(z, kind) { const has = new Set(); netUsers(z).filter(x => x.kind === kind).forEach(x => { has.add(x.companyId); }); const pr = new Set(netUsers(z).filter(x => x.kind === kind).map(x => x.parcelId));
  return z.companies.filter(c => c.status === 'active' && !has.has(c.id) && !(c.parcelId && pr.has(c.parcelId)) && !(c.parentId && has.has(c.parentId))); }
const ksSegName = (z, o) => o.segId && segOf(z, o.segId) ? segLabel(segOf(z, o.segId)) : '';
const ksEntry = (cid, at, ch) => ({ cid, at, ch: ch || ['Portal', 'SMS', 'E-posta'], ok: '', how: '', who: '' });
function ksS(z) {
  const D = enmS(z); ksCfg(D); D.fn = D.fn || {};
  D.outs.forEach(o => { if (!o.segId && KS_AREA.indexOf(o.area) >= 0 && KS_SEED[o.cause] != null) { const L = z.segs.filter(g => g.kind === o.kind && g.type === 'trunk').sort((a, b) => a.k - b.k), g = L[KS_SEED[o.cause]] || L[0]; if (g) { o.segId = g.id; o.seed = 1; } }
    if (o.seed === 1) { o.seed = 2; const C = ksComps(z, o.segId); o.firms = C.length; o.tel = '+998 71 200 11 22'; o.con = 'Farrux Aliev';
      const day = o.start.slice(0, 10), at = o.type === 'planli' ? (o.st === 'bitti' ? addDays(-7, day) : addDays(-1)) + ' 10:15' : day + ' ' + String(Math.min(23, +o.start.slice(11, 13) + 1)).padStart(2, '0') + ':20';
      o.nt = { at, by: 'Farrux Aliev', list: C.map((c, i) => { const e = ksEntry(c.id, at); if (o.st === 'bitti' || i % 3 !== 0) { e.ok = at.slice(0, 11) + (i % 4 === 3 ? '16:05' : '11:' + String(10 + i * 4 % 50)); e.how = i % 5 === 4 ? 'tel' : 'portal'; } return e; }), log: [{ at, by: 'Farrux Aliev', text: 'Bildirim gönderildi' }] }; }
    if (o.st === 'planlandi' && ksMs(o.start) <= Date.now()) o.st = 'devam'; });
  // Arıza ekranından daha önce bilgilendirilmiş örnek arıza
  z.faults.forEach(f => { if (f.id === 'AR-102' && f.notified && !D.fn[f.id] && isOpenFault(f)) { const at = f.at.slice(0, 11) + '15:55'; D.fn[f.id] = { at, by: 'Javlon Mirzayev', list: ksComps(z, f.segId).map(c => Object.assign(ksEntry(c.id, at), { ok: f.at.slice(0, 11) + '16:20', how: 'tel', who: '' })), log: [{ at, by: 'Javlon Mirzayev', text: 'Bildirim gönderildi' }] }; } });
  return D;
}
const ksNt = (D, o) => o.fault ? (D.fn || {})[o.id] : o.nt;
const ksPlan = o => o.type === 'planli';
const ksFind = (z, D, id) => enmLive(z).concat(D.outs).find(o => o.id === id);
enmLive = (function (_l) { return function (z) { const L = _l.apply(this, arguments); L.forEach(o => { const f = z.faults.find(x => x.id === o.id); if (f) { o.segId = f.segId; o.firms = ksComps(z, f.segId).length; } }); return L; }; })(enmLive);
// Kime gidecek: gönderilmişse kayıttaki liste, değilse hattan hesap
const ksRec = (z, D, o) => { const n = ksNt(D, o); return n ? n.list.map(e => coOf(z, e.cid)).filter(Boolean) : ksComps(z, o.segId).concat((o.extra || []).map(id => coOf(z, id)).filter(Boolean)); };
// Bildirim durumu
function ksState(z, D, o) {
  const n = ksNt(D, o), C = (n && n.lim) || ksCfg(D);
  if (n) { const seen = n.list.filter(e => e.ok).length, tot = n.list.length;
    if (ksPlan(o)) { const w = ksWd(n.at.slice(0, 10), o.start.slice(0, 10)); return { k: w >= C.wd ? 'ok' : 'gec', seen, tot, text: w + ' ' + t('iş günü önce') }; }
    const g = Math.max(0, ksH(o.start, n.at)); return { k: g <= C.hrs ? 'ok' : 'gec', seen, tot, text: g < 1 ? t('1 saat içinde') : Math.round(g) + ' ' + t('saatte') }; }
  if (o.st === 'bitti' || o.st === 'iptal') return { k: 'yok', seen: 0, tot: 0, text: t('Kayıt yok') };
  if (ksPlan(o)) return { k: 'bekle', seen: 0, tot: 0, left: null, text: t('Bildirilmedi') };
  const left = C.hrs - Math.max(0, ksH(o.start, nowStr())); return { k: left < 0 ? 'asti' : 'bekle', left, seen: 0, tot: 0, text: left < 0 ? t('Süre aşıldı') + ' · ' + Math.round(-left) + ' ' + t('saat') : Math.floor(left) + ' ' + t('saat kaldı') };
}
const KS_CLS = { ok: 'is-paid', gec: 'is-overdue', asti: 'is-overdue', bekle: 'ps-talep', yok: '' };
const ksBadge = s => s.k === 'yok' ? h('span', { class: 'small muted' }, s.text) : badge(s.text, KS_CLS[s.k]);
const ksOver = o => !o.fault && o.st === 'devam' && ksH(o.start, nowStr()) > o.hours;
const ksEnd = o => { const d = new Date(ksMs(o.start) + o.hours * 36e5); if (isNaN(d)) return ''; return iso(d) + ' ' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
// Firmaya giden kısa metin
const ksMsg = (z, o, ev) => { const a = KINDS[o.kind].label, w = o.start + ' · ' + ksNum(o.hours) + ' ' + t('saat');
  if (ev === 'iptal') return o.id + ' · ' + a + ' ' + t('kesintisi iptal edildi') + ': ' + o.start; if (ev === 'bitti') return o.id + ' · ' + a + ' ' + t('hizmeti geri geldi');
  if (ev === 'tarih') return o.id + ' · ' + a + ' ' + t('kesintisinin yeni zamanı') + ': ' + w; if (o.fault) return o.id + ' · ' + a + ' ' + t('arızası nedeniyle kesinti') + ': ' + o.start + ' · ' + o.cause;
  return o.id + ' · ' + a + ' ' + t(ksPlan(o) ? 'planlı kesintisi' : 'acil kesintisi') + ': ' + w + ' · ' + t('Neden') + ': ' + o.cause + (o.con ? ' · ' + t('İlgili kişi') + ': ' + o.con + ' ' + (o.tel || '') : ''); };
function ksSend(z, D, o, ev) {
  const at = nowStr(), old = ksNt(D, o), C = ksRec(z, D, o); if (!C.length) { toast(t('Bu hatta firma yok; bildirim gerekmiyor'), ''); return null; }
  const n = old || { at, by: S.person || '', list: [], log: [] };
  if (!old || ev === 'tarih') { n.at = at; n.lim = Object.assign({}, ksCfg(D)); n.by = S.person || ''; n.list = C.map(c => ksEntry(c.id, at)); }
  n.log.push({ at, by: S.person || '', text: { tarih: 'Yeni tarih bildirildi', iptal: 'İptal bildirildi', bitti: 'Hizmetin geri geldiği bildirildi' }[ev] || 'Bildirim gönderildi' });
  if (o.fault) { D.fn[o.id] = n; const f = z.faults.find(x => x.id === o.id); if (f) f.notified = true; } else { o.nt = n; o.firms = n.list.length; }
  const tx = ksMsg(z, o, ev); C.forEach(c => ['Portal', 'SMS', 'E-posta'].forEach(ch => notify(z, ch, c.id, tx)));
  audit('notify', 'kesinti ' + o.id, C.length + ' firmaya bildirim · ' + (ev || 'ilk'), z.code); return n;
}
// Arıza ekranındaki "Etkilenenleri bilgilendir" de iletim kaydı açar (build.py bu çağrıyı faultActions'a ekler)
function ksFaultSent(z, f) { try { if (EN_K.indexOf(f.kind) < 0) return; const D = ksS(z), at = nowStr(); if (D.fn[f.id]) { D.fn[f.id].log.push({ at, by: S.person || '', text: 'Bildirim tekrarlandı' }); return; }
  D.fn[f.id] = { at, by: S.person || '', list: ksComps(z, f.segId).map(c => ksEntry(c.id, at, ['Portal', 'SMS', 'Telegram'])), log: [{ at, by: S.person || '', text: 'Bildirim gönderildi' }] }; } catch (e) { /* sessiz */ } }
const ksSegOpts = (z, kind) => z.segs.filter(g => g.kind === kind).map(g => ({ g, n: ksComps(z, g.id).length })).filter(x => x.n).sort((a, b) => (a.g.type === 'trunk' ? 0 : 1) - (b.g.type === 'trunk' ? 0 : 1) || a.g.id.localeCompare(b.g.id, 'tr', { numeric: true })).map(x => ({ value: x.g.id, label: segLabel(x.g) + ' · ' + x.n + ' ' + t('firma') }));
const ksKinds = () => EN_K.map(k => ({ value: k, label: KINDS[k].label }));
const ksWho = (z, segId) => { const C = ksComps(z, segId); return h('p', { class: 'msg info' }, h('b', null, C.length + ' ' + t('firma etkilenecek')), C.length ? h('span', { class: 'notr' }, ': ' + C.slice(0, 6).map(c => c.name).join(', ') + (C.length > 6 ? ' +' + (C.length - 6) : '')) : null); };
const ksTime = v => /^\d{2}:\d{2}/.test(v || '') ? v.slice(0, 5) : '09:00';
const ksDateErr = (D, d) => { const C = ksCfg(D), w = d ? ksWd(todayS, d) : 0; return !d || w < C.wd || d <= todayS ? t('Planlı kesinti en az') + ' ' + C.wd + ' ' + t('iş günü önce bildirilir. En erken tarih') + ': ' + ksFirst(C.wd) + '. ' + t('Beklemeyecekse “Acil kesinti gir” ile kaydedin.') : null; };
async function ksPlanForm(z, D, pre) {
  pre = pre || {}; const C = ksCfg(D), k0 = pre.kind || 'electric';
  const v = await formDialog('Planlı kesinti', [{ key: 'kind', label: 'Hizmet', type: 'select', options: ksKinds(), value: k0 }, { key: 'segId', label: 'Kesilecek hat', type: 'select', required: true, value: pre.segId, optionsFn: x => ksSegOpts(z, x.kind || k0) },
    { key: 'date', label: 'Tarih', type: 'date', value: ksFirst(C.wd), min: addDays(1), required: true }, { key: 'time', label: 'Başlangıç saati', type: 'time', value: '09:00', required: true }, { key: 'hours', label: 'Süre (saat)', type: 'number', min: 0.5, value: 2, required: true },
    { key: 'cause', label: 'Neden', required: true }, { key: 'con', label: 'İlgili kişi', required: true, value: S.person || '' }, { key: 'tel', label: 'İlgili telefon', type: 'tel', required: true, value: D.tel || '' },
    { key: 'ann', label: 'Bölge sitesinde de duyur', type: 'select', options: [{ value: 'evet', label: 'Evet' }, { value: 'hayir', label: 'Hayır, yalnız etkilenen firmalara' }] }],
    { submit: 'Kaydet ve firmalara bildir', check: x => ksDateErr(D, x.date), live: x => { const er = ksDateErr(D, x.date); return h('div', null, ksWho(z, x.segId), er ? h('p', { class: 'msg err' }, er) : h('p', { class: 'msg ok' }, ksWd(todayS, x.date) + ' ' + t('iş günü önce bildiriliyor') + ' ✓')); } });
  if (!v) return null; const o = { id: 'KS-' + (z.seq++), kind: v.kind || k0, type: 'planli', start: v.date + ' ' + ksTime(v.time), hours: v.hours || 1, area: '', segId: v.segId, cause: v.cause, con: v.con, tel: v.tel, firms: 0, st: 'planlandi' };
  D.outs.unshift(o); D.tel = v.tel; audit('create', 'planlı kesinti ' + o.id, KINDS[o.kind].label + ' · ' + o.start, z.code); const n = ksSend(z, D, o);
  if (v.ann !== 'hayir') ksAnn(z, o);
  toast(t('Kesinti kaydedildi') + ' · ' + (n ? n.list.length : 0) + ' ' + t('firmaya bildirildi'), 'ok'); return o;
}
function ksAnn(z, o) { z.announcements = (z.announcements || []).filter(a => a.ref !== o.id); if (o.st === 'iptal') return;
  z.announcements.unshift({ id: 'DY-' + (z.seq++), kind: 'planli', ref: o.id, title: KINDS[o.kind].label + ' ' + t('kesintisi') + ' · ' + o.start, body: ksSegName(z, o) + ' · ' + ksNum(o.hours) + ' ' + t('saat') + ' · ' + o.cause, at: todayS, until: o.start.slice(0, 10) }); }
async function ksEmgForm(z, D) {
  const v = await formDialog('Acil kesinti', [{ key: 'kind', label: 'Hizmet', type: 'select', options: ksKinds() }, { key: 'segId', label: 'Kesilen hat', type: 'select', required: true, optionsFn: x => ksSegOpts(z, x.kind || 'electric') },
    { key: 'at', label: 'Kesilme zamanı', type: 'datetime-local', value: nowStr().replace(' ', 'T'), required: true }, { key: 'hours', label: 'Tahminî süre (saat)', type: 'number', min: 0.5, value: 2, required: true }, { key: 'cause', label: 'Neden', required: true },
    { key: 'con', label: 'İlgili kişi', required: true, value: S.person || '' }, { key: 'tel', label: 'İlgili telefon', type: 'tel', required: true, value: D.tel || '' }],
    { submit: 'Kaydet ve firmalara bildir', live: x => ksWho(z, x.segId), check: x => ksMs(x.at) > Date.now() + 6e5 ? t('Kesilme zamanı gelecekte olamaz; ileri tarihli iş için planlı kesinti girin.') : null });
  if (!v) return null; const o = { id: 'KS-' + (z.seq++), kind: v.kind || 'electric', type: 'ariza', start: String(v.at).replace('T', ' ').slice(0, 16), hours: v.hours || 1, area: '', segId: v.segId, cause: v.cause, con: v.con, tel: v.tel, firms: 0, st: 'devam' };
  D.outs.unshift(o); D.tel = v.tel; audit('create', 'acil kesinti ' + o.id, KINDS[o.kind].label + ' · ' + o.start, z.code); const n = ksSend(z, D, o);
  toast(t('Kesinti kaydedildi') + ' · ' + (n ? n.list.length : 0) + ' ' + t('firmaya bildirildi'), 'ok'); return o;
}
async function ksMove(z, D, o) { const v = await formDialog(t('Yeni tarih') + ' · ' + o.id, [{ key: 'date', label: 'Tarih', type: 'date', value: ksFirst(ksCfg(D).wd), required: true }, { key: 'time', label: 'Başlangıç saati', type: 'time', value: o.start.slice(11, 16), required: true }, { key: 'hours', label: 'Süre (saat)', type: 'number', min: 0.5, value: o.hours, required: true }, { key: 'why', label: 'Değişiklik nedeni', required: true }],
    { submit: 'Kaydet ve yeniden bildir', check: x => ksDateErr(D, x.date) }); if (!v) return; const old = o.start; o.start = v.date + ' ' + ksTime(v.time); o.hours = v.hours || o.hours; o.st = 'planlandi'; ksSend(z, D, o, 'tarih'); o.nt.log[o.nt.log.length - 1].note = old + ' → ' + o.start + ' · ' + v.why;
  if ((z.announcements || []).some(a => a.ref === o.id)) ksAnn(z, o); audit('update', 'kesinti ' + o.id, old + ' → ' + o.start + ' · ' + v.why, z.code); toast(t('Yeni tarih firmalara bildirildi'), 'ok'); render(); }
async function ksCancel(z, D, o) { const v = await formDialog(t('Kesintiyi iptal et') + ' · ' + o.id, [{ key: 'why', label: 'İptal nedeni', type: 'textarea', required: true }], { submit: 'İptal et ve bildir' }); if (!v) return; o.st = 'iptal'; if (o.nt) { ksSend(z, D, o, 'iptal'); o.nt.log[o.nt.log.length - 1].note = v.why; } ksAnn(z, o); audit('update', 'kesinti ' + o.id, 'iptal · ' + v.why, z.code); toast(t('Kesinti iptal edildi, firmalara bildirildi'), 'ok'); render(); }
async function ksDone(z, D, o) { const g = Math.max(0.5, Math.round(ksH(o.start, nowStr()) * 2) / 2), v = await formDialog(t('Kesinti bitti') + ' · ' + o.id, [{ key: 'hours', label: 'Gerçekleşen süre (saat)', type: 'number', min: 0.5, value: isFinite(g) && g < 200 && o.st === 'devam' ? g : o.hours, required: true }], { submit: 'Kaydet' }); if (!v) return; o.planH = o.hours; o.hours = v.hours || o.hours; o.st = 'bitti'; if (o.nt) ksSend(z, D, o, 'bitti'); audit('update', 'kesinti ' + o.id, 'bitti', z.code); toast(t('Kesinti kapatıldı, firmalara hizmetin geri geldiği bildirildi'), 'ok'); render(); }
async function ksCall(z, D, o, e) { const v = await formDialog(t('Telefonla bildirildi') + ' · ' + v8nm(z, e.cid), [{ key: 'who', label: 'Konuşulan kişi', required: true }, { key: 'at', label: 'Arama saati', type: 'datetime-local', value: nowStr().replace(' ', 'T'), required: true }], { submit: 'Kaydet' }); if (!v) return; e.ok = String(v.at).replace('T', ' ').slice(0, 16); e.how = 'tel'; e.who = v.who; e.by = S.person || ''; audit('update', 'kesinti ' + o.id, v8nm(z, e.cid) + ' · telefonla · ' + v.who, z.code); render(); }
async function ksAdd(z, D, o) { const n = ksNt(D, o), in0 = new Set(ksRec(z, D, o).map(c => c.id)), L = ksNoLine(z, o.kind).filter(c => !in0.has(c.id)).concat(z.companies.filter(c => c.status === 'active' && !in0.has(c.id) && ksNoLine(z, o.kind).indexOf(c) < 0)); if (!L.length) { toast(t('Eklenecek firma kalmadı'), ''); return; }
  const v = await formDialog(t('Bildirime firma ekle') + ' · ' + o.id, [{ key: 'cid', label: 'Firma', type: 'select', options: L.map(c => ({ value: c.id, label: c.name })) }], { submit: 'Ekle ve bildir' }); if (!v) return; const id = +(v.cid || L[0].id), at = nowStr();
  if (n) { n.list.push(ksEntry(id, at)); if (!o.fault) o.firms = n.list.length; ['Portal', 'SMS', 'E-posta'].forEach(ch => notify(z, ch, id, ksMsg(z, o))); n.log.push({ at, by: S.person || '', text: 'Firma eklendi', note: v8nm(z, id) }); } else if (!o.fault) (o.extra = o.extra || []).push(id); audit('update', 'kesinti ' + o.id, 'firma eklendi · ' + v8nm(z, id), z.code); render(); }
async function ksCfgForm(z, D) { const C = ksCfg(D), v = await formDialog('Bildirim süreleri', [{ key: 'wd', label: 'Planlı kesinti: en az kaç iş günü önce', type: 'number', min: 1, max: 30, value: C.wd, required: true }, { key: 'hrs', label: 'Acil kesinti: en çok kaç saat içinde', type: 'number', min: 1, max: 72, value: C.hrs, required: true }], { submit: 'Kaydet' }); if (!v) return; C.wd = Math.max(1, Math.round(v.wd)); C.hrs = Math.max(1, Math.round(v.hrs)); audit('update', 'kesinti bildirim süreleri', C.wd + ' iş günü · ' + C.hrs + ' saat', z.code); render(); }
const ksBasis = o => { try { const b = window.__dyOf && window.__dyOf(o.id); return o.fault ? t('Arıza kaydı') + ' ' + o.id : b ? window.__dyLabel(b) : '—'; } catch (e) { return '—'; } };
const ksPairs = (z, o) => [['Bildirim no', o.id], ['Hizmet', t(KINDS[o.kind].label)], ['Tür', t(ksPlan(o) ? 'Planlı' : 'Acil')], ['Kesilecek hat', ksSegName(z, o) || t(o.area)], ['Başlangıç', o.start], o.fault ? ['Süre', t('Onarım bitince bildirilir')] : ['Süre', ksNum(o.hours) + ' ' + t('saat') + ' (' + t('bitiş') + ' ' + ksEnd(o) + ')'], ['Neden', o.cause], o.con ? ['İlgili kişi', o.con + ' · ' + (o.tel || '')] : null].filter(Boolean);
function ksCsv(z, D, o) { const n = ksNt(D, o); if (!n) return; const q = s => '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"', rows = [['Firma', 'STIR', 'Gönderildi', 'Kanal', 'Gördü', 'Nasıl', 'Konuşulan kişi'].map(t)].concat(n.list.map(e => { const c = coOf(z, e.cid) || {}; return [c.name, c.stir, e.at, e.ch.join(', '), e.ok, e.ok ? t(e.how === 'tel' ? 'telefonla' : 'portaldan') : '', e.who]; }));
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.map(q).join(';')).join('\r\n')], { type: 'text/csv' })); a.download = 'kesinti-' + o.id + '.csv'; document.body.appendChild(a); a.click(); a.remove(); }
// ----- Tek kesinti: bildirim metni, firmalar, iletim kaydı
function ksDetail(z, D, o, w) {
  const n = ksNt(D, o), s = ksState(z, D, o), C = ksRec(z, D, o), open = o.st === 'planlandi' || o.st === 'devam', B = [], nol = open ? ksNoLine(z, o.kind).filter(c => C.indexOf(c) < 0) : [];
  if (w && open && !n) B.push(h('button', { class: 'primary', onclick: () => { const r = ksSend(z, D, o); if (r) toast(r.list.length + ' ' + t('firmaya bildirildi'), 'ok'); render(); } }, 'Firmalara bildir'));
  if (w && !o.fault && o.st === 'planlandi') B.push(h('button', { onclick: () => ksMove(z, D, o) }, 'Tarihi değiştir'), h('button', { onclick: () => ksCancel(z, D, o) }, 'İptal et'));
  if (w && !o.fault && o.st === 'devam') B.push(h('button', { class: n ? 'primary' : '', onclick: () => ksDone(z, D, o) }, 'Kesinti bitti'));
  if (w && open) B.push(h('button', { onclick: () => ksAdd(z, D, o) }, '+ Firma ekle'));
  if (n) B.push(h('button', { onclick: () => ksCsv(z, D, o) }, 'İletim kaydını indir (CSV)'));
  B.push(h('button', { onclick: () => v169Doc(t('Kesinti bildirimi') + ' · ' + z.name, ksPairs(z, o).concat([['Dayanak', ksBasis(o)], n ? ['Gönderildi', n.at + ' · ' + n.by + ' · ' + n.list.length + ' ' + t('firma')] : null]).filter(Boolean), t('Sorularınız için ilgili kişiyi arayın.')) }, 'Bildirimi yazdır'));
  if (o.fault) B.push(v10go('faults', 'Arıza kaydı'));
  { const O = S.secOpen = S.secOpen || {}, k = S.page + '|s|' + t('Etkilenen firmalar') + '#1'; if (O[k] === undefined) O[k] = true; }
  const row = c => { const e = n && n.list.find(x => x.cid === c.id); return { c, e }; };
  return h('div', { class: 'ksdet' }, h('div', { class: 'toolbar' }, h('button', { class: 'ghost', onclick: () => { S.ksId = null; render(); } }, '← ' + t('Kesintiler'))),
    h('div', { class: 'grid2' },
      h('div', { class: 'panel' }, h('h4', null, t('Firmaya giden bildirim')), kv(ksPairs(z, o).map(p => [p[0], h('span', { class: p[0] === 'Neden' || p[0] === 'İlgili kişi' ? 'notr' : '' }, p[1])])), h('p', { class: 'small muted' }, t('Dayanak') + ': ' + ksBasis(o))),
      h('div', { class: 'panel' }, h('h4', null, t('İletim durumu')), kv([['Durum', v8st(EN_OST, o.st)], ['Bildirim', ksBadge(s)], n ? ['Gönderen', h('span', { class: 'notr' }, n.by + ' · ' + n.at)] : null, ['Etkilenen firma', String(C.length || (!o.segId && o.firms) || 0)], n ? ['Bildirimi gören', s.seen + ' / ' + s.tot] : null]), n ? h('div', { class: 'prog' }, bar(s.tot ? 100 * s.seen / s.tot : 0, s.seen === s.tot ? 'ok' : 'watch')) : null,
        n && open && s.seen < s.tot ? h('p', { class: 'small muted' }, t('Görmeyen firmayı arayın ve “Telefonla bildirildi” ile kaydedin.')) : null)),
    h('div', { class: 'toolbar' }, B),
    h('h3', null, 'Etkilenen firmalar'),
    table([{ label: 'Firma', render: r => h('b', { class: 'notr' }, r.c.name) }, { label: 'Parsel', render: r => (r.c.parcelId && parcelOf(z, r.c.parcelId) || {}).code || '—' }, { label: 'Çalışan', num: true, render: r => fmt(r.c.employees) },
      { label: 'Gönderildi', render: r => r.e ? h('div', null, r.e.at, h('div', { class: 'small muted' }, r.e.ch.join(', '))) : h('span', { class: 'muted' }, '—') },
      { label: 'Gördü', render: r => !r.e ? '—' : r.e.ok ? h('div', null, badge(t(r.e.how === 'tel' ? 'Telefonla' : 'Portaldan'), 'is-paid'), h('div', { class: 'small muted notr' }, r.e.ok + (r.e.who ? ' · ' + r.e.who : ''))) : badge(t('Henüz görmedi'), 'ps-talep') },
      { label: '', render: r => w && open && r.e && !r.e.ok ? h('button', { class: 'small-btn', onclick: () => ksCall(z, D, o, r.e) }, 'Telefonla bildirildi') : null }], C.map(row).sort((a, b) => (a.e && a.e.ok ? 1 : 0) - (b.e && b.e.ok ? 1 : 0)), o.segId || !o.firms ? 'Bu hatta firma yok' : 'Eski kayıt: hat seçilmediği için firma listesi yok'),
    nol.length ? h('details', { class: 'sp' }, h('summary', { class: 'small' }, t('Bu hizmette hat kaydı olmayan kurumlar') + ' (' + nol.length + ')'), h('p', { class: 'small' }, h('span', { class: 'notr' }, nol.map(c => c.name).join(', '))), h('p', { class: 'small muted' }, t('Bunlar hattan bulunamaz. Etkileniyorsa “+ Firma ekle” ile bildirime ekleyin.'))) : null,
    n ? h('div', null, h('h3', null, 'Bildirim geçmişi'), h('ul', { class: 'plain small' }, n.log.slice().reverse().map(l => h('li', null, h('span', { class: 'mono' }, l.at), ' · ' + t(l.text), l.note ? h('span', { class: 'notr' }, ' · ' + l.note) : null, l.by ? h('span', { class: 'muted notr' }, ' · ' + l.by) : null)))) : null);
}
// ----- Kesintiler sekmesi
function ksPage() {
  const z = Z(), D = ksS(z), w = can('enmud', 'w'), adm = can('enmud', 'a'), live = enmLive(z), all = live.concat(D.outs), C = ksCfg(D), pend = D.tar.filter(x => x.st === 'onay');
  const isOpen = o => o.st === 'planlandi' || o.st === 'devam', openL = all.filter(isOpen), seg = v8seg('enmTab', [['ozet', 'Özet'], ['kesinti', 'Kesintiler', openL.length], ['tarife', 'Tarifeler', pend.length]])[1];
  const head = opHead('Enerji müdürlüğü', 'Bölgenin elektrik, doğalgaz ve su hizmetini yönetir: tüketim, kesintiler ve tarifeler. Sayaçlar, GES ve firma enerji kıyası bu birimin ekranlarıdır.'), foot = h('p', { class: 'small muted sp' }, t('Bütün sayılar örnektir.'));
  const cur = S.ksId && ksFind(z, D, S.ksId); if (cur) return h('div', null, head, seg, ksDetail(z, D, cur, w), foot); S.ksId = null;
  const done = D.outs.filter(o => o.st === 'bitti' && o.start >= addDays(-90)), hrs = done.reduce((a, o) => a + o.hours, 0), wn = done.concat(openL).filter(o => ksNt(D, o)), okN = wn.filter(o => ksState(z, D, o).k === 'ok').length, un = openL.reduce((a, o) => { const s = ksState(z, D, o); return a + s.tot - s.seen; }, 0);
  const wait = openL.filter(o => !ksNt(D, o) && ksRec(z, D, o).length), go = o => { S.ksId = o.id; render(); window.scrollTo(0, 0); };
  const cols = [{ label: 'No', mono: true, render: o => o.id }, { label: 'Hizmet', render: o => h('div', { class: 'ksk' }, kindChip(o.kind), badge(t(ksPlan(o) ? 'Planlı' : o.fault ? 'Arıza' : 'Acil'), ksPlan(o) ? 'ps-talep' : 'as-fault')) },
    { label: 'Hat ve neden', render: o => h('div', null, h('b', null, ksSegName(z, o) || t(o.area) || '—'), h('div', { class: 'small muted' }, o.cause)) },
    { label: 'Zaman', render: o => h('div', null, o.start, h('div', { class: 'small muted' }, o.fault ? ksNum(o.hours) + ' ' + t('saattir sürüyor') : ksNum(o.hours) + ' ' + t('saat'))) },
    { label: 'Etkilenen', num: true, render: o => String(ksRec(z, D, o).length || o.firms || 0) },
    { label: 'Bildirim', render: o => { const s = ksState(z, D, o); return h('div', null, ksBadge(s), s.tot ? h('div', { class: 'small muted' }, s.seen + ' / ' + s.tot + ' ' + t('gördü')) : null); } },
    { label: 'Durum', render: o => h('div', null, v8st(EN_OST, o.st), ksOver(o) ? h('div', { class: 'small tdlate' }, t('Süre aşıldı')) : null) },
    { label: '', render: o => h('button', { class: 'small-btn', onclick: () => go(o) }, 'Görüntüle') }];
  const past = all.filter(o => !isOpen(o)).sort((a, b) => String(b.start).localeCompare(String(a.start)));
  return h('div', null, head, seg,
    wait.length ? h('div', { class: 'panel kswait' }, h('h4', null, t('Firmalara bildirilmeyi bekleyen kesinti')), wait.map(o => { const s = ksState(z, D, o); return h('div', { class: 'ksrow' }, kindChip(o.kind), h('span', null, h('b', null, ksSegName(z, o)), ' · ' + ksRec(z, D, o).length + ' ' + t('firma') + ' · ' + o.cause), ksBadge(s), w ? h('button', { class: 'primary small-btn', onclick: () => { const r = ksSend(z, D, o); if (r) toast(r.list.length + ' ' + t('firmaya bildirildi'), 'ok'); render(); } }, 'Firmalara bildir') : null); })) : null,
    h('div', { class: 'exk' }, exKpi('#1f7fb8', String(done.length), t('Son 90 günde kesinti')), exKpi('#b7791f', done.length ? ksNum(hrs / done.length) : '0', t('Ortalama süre (saat)')), exKpi('#2c8a7a', okN + ' / ' + wn.length, t('Süresinde bildirilen')), exKpi(un ? '#c0392b' : '#2c8a7a', String(un), t('Bildirimi görmeyen firma'))),
    w ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: async () => { const o = await ksPlanForm(z, D); if (o) go(o); } }, '+ Planlı kesinti gir'), h('button', { onclick: async () => { const o = await ksEmgForm(z, D); if (o) go(o); } }, '+ Acil kesinti gir')) : null,
    h('p', { class: 'small muted' }, t('Planlı kesinti en az') + ' ' + C.wd + ' ' + t('iş günü önce, acil kesinti') + ' ' + C.hrs + ' ' + t('saat içinde bildirilir. Etkilenen firmalar seçilen hattan bulunur. Açık arızalar listeye kendiliğinden gelir.') + ' ', adm ? h('button', { class: 'small-btn', onclick: () => ksCfgForm(z, D) }, 'Süreleri değiştir') : null),
    h('h3', null, 'Süren ve planlanan'), table(cols, openL.sort((a, b) => (a.st === 'devam' ? 0 : 1) - (b.st === 'devam' ? 0 : 1) || String(a.start).localeCompare(String(b.start))), 'Süren ya da planlanan kesinti yok'),
    h('h3', null, 'Geçmiş'), table(cols, past, 'Kesinti kaydı yok'), foot);
}
EN_OST.iptal = ['İptal edildi', ''];
enmOutForm = async function (z, D) { return !!(await ksPlanForm(z, D)); };
{ const _em = PAGES.enmud; PAGES.enmud = function () { return (S.enmTab || 'ozet') === 'kesinti' ? ksPage() : _em.apply(this, arguments); }; }
// Güç ve kapasite › Kesinti göstergeleri: eski örneklerde etkilenen firma sayısı hizmetin toplam abonesini geçemez
{ const _pw = tdPwS; tdPwS = function (z) { const P = _pw.apply(this, arguments); if (P && P.hist && !P.ks171) { P.ks171 = 1; const m = {}; EN_K.forEach(k => { m[k] = new Set(netUsers(z).filter(x => x.kind === k).map(x => x.companyId)).size; }); P.hist.forEach(o => { if (m[o.kind] != null) o.firms = Math.min(o.firms || 0, m[o.kind]); }); } return P; }; }
{ const _ok = tdOutKpi; tdOutKpi = function (z) { try { ksS(z); } catch (e) { /* sessiz */ } return _ok.apply(this, arguments); }; }
// Haritada hat seçilince: bu hatta planlı kesinti
{ const _sp = sidePanel; sidePanel = function (z, sel) { const v = _sp.apply(this, arguments); try { const g = sel && sel.type === 'segment' && segOf(z, sel.id); if (g && EN_K.indexOf(g.kind) >= 0 && can('enmud', 'w') && Array.isArray(v)) { const a = v[v.length - 1]; if (a && a.classList && a.classList.contains('actions')) a.insertBefore(h('button', { onclick: async () => { const o = await ksPlanForm(z, ksS(z), { kind: g.kind, segId: g.id }); if (o) { S.enmTab = 'kesinti'; S.ksId = o.id; S.page = 'enmud'; render(); } } }, 'Bu hatta planlı kesinti gir'), a.lastElementChild); } } catch (e) { /* sessiz */ } return v; }; }
// ----- Firma portalı: gelen kesinti bildirimi ve "Bildirimi aldım"
function ksMine(z, cid) { const D = ksS(z), L = []; enmLive(z).concat(D.outs).forEach(o => { const n = ksNt(D, o), e = n && n.list.find(x => x.cid === cid); if (e) L.push({ o, e, n }); }); return L; }
const ksMineOpen = (z, cid) => ksMine(z, cid).filter(x => x.o.st === 'planlandi' || x.o.st === 'devam' || (x.o.st === 'iptal' && x.o.start >= todayS));
const ksAck = (z, x) => { x.e.ok = nowStr(); x.e.how = 'portal'; x.e.who = S.person || ''; audit('update', 'kesinti ' + x.o.id, v8nm(z, x.e.cid) + ' · portaldan gördü', z.code); toast(t('Bildirimi aldığınız kaydedildi'), 'ok'); render(); };
function ksCard(z, x) { const o = x.o, w = can('mycompany', 'w'); return h('div', { class: 'panel kscard ' + (o.st === 'iptal' ? 'ip' : ksPlan(o) ? 'pl' : 'ac') },
  h('div', { class: 'ksrow' }, kindChip(o.kind), h('b', null, t(o.st === 'iptal' ? 'Kesinti iptal edildi' : ksPlan(o) ? 'Planlı kesinti' : 'Acil kesinti')), v8st(EN_OST, o.st), h('span', { class: 'mono small muted' }, o.id)),
  kv([['Başlangıç', o.start], o.fault ? ['Süre', t('Onarım bitince bildirilir')] : ['Süre', ksNum(o.hours) + ' ' + t('saat') + ' (' + t('bitiş') + ' ' + ksEnd(o) + ')'], ['Hat', ksSegName(z, o)], ['Neden', h('span', { class: 'notr' }, o.cause)], o.con ? ['İlgili kişi', h('span', { class: 'notr' }, o.con + ' · ' + (o.tel || ''))] : null]),
  x.e.ok ? h('p', { class: 'small muted' }, t(x.e.how === 'tel' ? 'Telefonla bilgilendirildiniz' : 'Aldığınızı bildirdiniz') + ' · ' + x.e.ok) : w ? h('button', { class: 'primary', onclick: () => ksAck(z, x) }, 'Bildirimi aldım') : null); }
{ const _cn = coNotices; coNotices = function (z, c) { const v = _cn.apply(this, arguments); try { const L = ksMineOpen(z, c.id); if (L.length) v.insertBefore(h('div', null, h('h3', null, 'Size gelen kesinti bildirimleri'), h('div', { class: 'grid2' }, L.map(x => ksCard(z, x)))), v.firstChild); } catch (e) { /* sessiz */ } return v; }; }
{ const _mm = myCompanyMain; myCompanyMain = function () { const v = _mm.apply(this, arguments); try { const z = Z(), L = ksMineOpen(z, S.companyId).filter(x => !x.e.ok); if (L.length) v.insertBefore(h('div', { class: 'sp' }, L.slice(0, 2).map(x => ksCard(z, x))), v.children[1] || null); } catch (e) { /* sessiz */ } return v; }; }
// ----- Bildirim kuralları
RB_RULES.push({ k: 'ksacil', label: 'Kesinti firmalara bildirilmedi', cond: 'Başlayalı {n} saati geçen, firmalara bildirilmemiş kesinti', thr: 6, unit: 'saat', to: ['energy_u', 'dispatcher', 'zone_admin'], page: 'enmud', tg: true, ev: 'fault',
  run: (z, n) => { const D = ksS(z); return enmLive(z).concat(D.outs).filter(o => o.st === 'devam' && !ksNt(D, o) && ksRec(z, D, o).length && ksH(o.start, nowStr()) >= n).map(o => ({ key: o.id, text: o.id + ' · ' + t(KINDS[o.kind].label) + ' · ' + ksRec(z, D, o).length + ' ' + t('firma') + ' · ' + ksState(z, D, o).text })); } },
{ k: 'ksgor', label: 'Kesintiyi görmeyen firma var', cond: 'Başlamasına {n} iş günü ya da daha az kalan kesintide bildirimi görmeyen firma', thr: 1, unit: 'iş günü', to: ['energy_u', 'zone_admin'], page: 'enmud', tg: false, ev: 'fault',
  run: (z, n) => { const D = ksS(z); return D.outs.filter(o => o.st === 'planlandi' && o.nt && ksWd(todayS, o.start.slice(0, 10)) <= n && o.nt.list.some(e => !e.ok)).map(o => ({ key: o.id + '-' + o.start, text: o.id + ' · ' + o.start + ' · ' + o.nt.list.filter(e => !e.ok).length + ' ' + t('firma görmedi, arayın') })); } });
{ const st = document.createElement('style'); st.textContent = '.ksrow{display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;padding:.35rem 0}.ksrow>span:nth-child(2){flex:1 1 16rem}.kscard .ksrow>span{flex:none}.panel.kswait{border-left:4px solid #c0392b!important;margin-bottom:.9rem}.ksk{display:flex;flex-direction:column;gap:.3rem;align-items:flex-start}.panel.kscard{border-left:4px solid #b7791f;margin-bottom:.8rem}.panel.kscard.ac{border-left-color:#c0392b}.panel.kscard.ip{border-left-color:#7a8794}.ksdet .prog{margin-top:.5rem}'; document.head.appendChild(st); }
