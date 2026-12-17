// ===== v170 · 17.12.2026 · Yönetim kurulu: üyeler ve görev süresi, gündeme önceden görüş, gündem-karar bağı ve konu geçmişi, denetim kurulu (OSBİM karşılaştırması; fabriq kartla onayladı: "Kurul eksiklerini ekle (1-4)") =====
// Yönetim kurulu sayfası (board) bu blokla yeniden çizilir; toplantı ve karar verisi eskisi gibi opState(z).meetings / decisions.
// Ek veri z.ops.yk170: üyeler (yk ve dk), katılım, gündem maddesi bilgisi (konu, sonuç), görüşler, denetim raporları.
const YK_GORUS = { uygun: ['Uygun görüş', 'is-paid'], degisiklik: ['Değişiklik önerisi', 'ps-talep'], bilgi: ['Ek bilgi istiyor', 'ps-devam'], karsi: ['Karşı', 'is-overdue'] };
const YK_RP = { bekliyor: ['Bekleniyor', 'ps-talep'], teslim: ['Teslim edildi', 'ps-devam'], iletildi: ['Yönetim kuruluna iletildi', 'is-paid'] };
const YK_KONU0 = { 'Ağustos mali tablolar': 'Bütçe ve mali tablolar', 'Eylül bütçe gerçekleşmesi': 'Bütçe ve mali tablolar', '2027 bütçe taslağı': 'Bütçe ve mali tablolar', 'Yeni parsel fiyat tarifesi': 'Parsel kira bedeli',
  'Atıksu arıtma kapasite artırımı': 'Atıksu arıtma tesisi', 'Atıksu arıtma fizibilite ihalesi sonucu': 'Atıksu arıtma tesisi', 'Aidat borcu 90 günü geçen firmalar': 'Aidat alacakları', 'Acil durum planı güncellemesi': 'Acil durum planı',
  'Fiber altyapı ihalesi': 'Fiber altyapı', 'Personel alımı': 'Personel alımı' };
const YK_DEC0 = [['YK-2026/09', 'Boş parsel m²', 1], ['YK-2026/09', 'Atıksu arıtma tesisi için fizibilite', 2], ['YK-2026/10', 'Aidat borcu 90', 1], ['YK-2026/10', 'Eylül bütçe', 0], ['YK-2026/10', 'Acil durum planı', 2]];
const ykQ = d => { const x = new Date(d), y = x.getFullYear(), q = Math.floor(x.getMonth() / 3); return { y, q }; };
const ykQEnd = (y, q) => { const e = new Date(Date.UTC(y, q * 3 + 3, 0)); return e.toISOString().slice(0, 10); };
const ykPlus = (d, n) => { const x = new Date(d); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
function ykS(z) {
  const o = opState(z);
  return v169Ops(z, 'yk170', () => {
    const co = (z.companies || []).filter(c => c.status === 'active'), cn = i => (co[i] || {}).name || 'Örnek LLC';
    const D = { v: 1, seq: 20, mem: [], att: {}, item: {}, gr: {}, rp: [] };
    const M = (id, kurul, name, role, rep, s, e, past) => D.mem.push({ id, kurul, name, role, rep, start: addDays(s), end: addDays(e), past: past || null, ext: [] });
    M('U1', 'yk', 'Bahodir Qosimov', 'Başkan', 'İşletmeci şirket', -700, 395);
    M('U2', 'yk', 'Sardor Yusupov', 'Üye', 'İşletmeci şirket (finans)', -1105, -10);
    M('U3', 'yk', 'Dilnoza Karimova', 'Üye', 'Firmalar temsilcisi · ' + cn(0), -705, 25);
    M('U4', 'yk', 'Jasur Tursunov', 'Üye', 'Firmalar temsilcisi · ' + cn(1), -200, 530);
    M('U5', 'yk', 'Nigora Alimova', 'Üye', 'Bağımsız üye (sanayi uzmanı)', -500, 230);
    M('U0', 'yk', 'Rustam Nazarov', 'Üye', 'Firmalar temsilcisi · ' + cn(2), -1100, -380, 'Görev süresi doldu; yerine Jasur Tursunov seçildi');
    M('D1', 'dk', 'Akmal Rahimov', 'Başkan', 'Bağımsız denetçi', -420, 675);
    M('D2', 'dk', 'Feruza Sobirova', 'Üye', 'Firmalar temsilcisi · ' + cn(3), -420, 675);
    M('D3', 'dk', 'Shavkat Ergashev', 'Üye', 'İşletmeci şirket (iç denetim)', -60, 1035);
    D.att['YK-2026/09'] = ['U1', 'U2', 'U3', 'U4']; D.att['YK-2026/10'] = ['U1', 'U3', 'U4', 'U5'];
    // Denetim raporu dönemleri: son iki biten çeyrek + içinde bulunulan çeyrek; teslim süresi dönem sonundan 20 gün sonra
    const c0 = ykQ(todayS), per = k => { let y = c0.y, q = c0.q + k; while (q < 0) { q += 4; y--; } return { y, q }; };
    [-2, -1, 0].forEach((k, i) => { const p = per(k), end = ykQEnd(p.y, p.q);
      D.rp.push({ id: 'DR-' + p.y + '/' + (p.q + 1), y: p.y, q: p.q + 1, start: ykPlus(ykQEnd(p.q === 0 ? p.y - 1 : p.y, p.q === 0 ? 3 : p.q - 1), 1), end, due: ykPlus(end, 20),
        st: i === 2 ? 'bekliyor' : 'iletildi', at: i === 2 ? '' : ykPlus(end, 16 + i), find: i === 0 ? 2 : i === 1 ? 3 : 0,
        sum: i === 0 ? 'Kasa ve banka mutabakatı uygun; 2 satınalma dosyasında teklif sayısı eksik.' : i === 1 ? 'Aidat alacaklarında 90 günü geçenler artmış; depo sayımında 1 fark; teminat mektubu süresi biten 1 firma.' : '',
        meeting: i === 0 ? 'YK-2026/07' : i === 1 ? 'YK-2026/11' : '' }); });
    const pl = o.meetings.find(m => m.no === 'YK-2026/11' && m.status === 'planli');
    if (pl) { const r1 = D.rp[1]; ['Atıksu arıtma fizibilite ihalesi sonucu', t('Denetim kurulu raporu') + ' · ' + r1.y + ' ' + r1.q + '. ' + t('çeyrek')].forEach(a => { if (pl.agenda.indexOf(a) < 0) pl.agenda.push(a); });
      D.item['YK-2026/11#' + (pl.agenda.length - 1)] = { konu: 'Denetim raporları' };
      D.gr['YK-2026/11'] = { sent: addDays(-2), due: addDays(5), list: [{ mid: 'U1', i: 0, tur: 'uygun', note: '', at: addDays(-1) }, { mid: 'U4', i: 0, tur: 'uygun', note: '', at: addDays(-1) },
        { mid: 'U4', i: 1, tur: 'degisiklik', note: 'Şartnameye 5 yıllık bakım yükümlülüğü eklensin.', at: addDays(-1) }, { mid: 'U1', i: 3, tur: 'bilgi', note: 'Fizibilite raporunun özeti toplantıdan önce gönderilsin.', at: todayS }] }; }
    if (!pl) D.rp[1].meeting = '';
    D.item['YK-2026/09#0'] = { st: 'bilgi' };
    (o.decisions || []).forEach(d => { const m = YK_DEC0.find(x => x[0] === d.meeting && String(d.text || '').indexOf(x[1]) === 0); if (m && d.item == null) d.item = m[2]; });
    return D; });
}
const ykMem = (D, k) => D.mem.filter(m => m.kurul === k && !m.past);
const ykLeft = m => daysBetween(todayS, m.end);
const ykLeftB = m => { const n = ykLeft(m); return n < 0 ? badge(t('Süresi doldu') + ' · ' + (-n) + ' ' + t('gün önce'), 'is-overdue') : n <= 60 ? badge(n + ' ' + t('gün kaldı'), 'ps-talep') : h('span', { class: 'small muted' }, n + ' ' + t('gün')); };
const ykKonu = (D, m, i) => ((D.item[m.no + '#' + i] || {}).konu) || YK_KONU0[m.agenda[i]] || m.agenda[i];
const ykMName = (D, id) => (D.mem.find(m => m.id === id) || {}).name || '—';
function ykItemSt(o, D, m, i) {
  const ds = o.decisions.filter(d => d.meeting === m.no && d.item === i), st = (D.item[m.no + '#' + i] || {}).st;
  if (ds.length) return { k: 'karar', ds, b: badge(t('Karara bağlandı') + ' · ' + ds.map(d => d.no).join(', '), 'is-paid') };
  if (st === 'ertelendi') return { k: 'ertelendi', b: badge(t('Ertelendi'), 'ps-talep') };
  if (st === 'bilgi') return { k: 'bilgi', b: badge(t('Bilgi verildi'), 'st-vacant') };
  return m.status === 'planli' ? { k: 'gundem', b: badge(t('Gündemde'), 'ps-devam') } : { k: 'yok', b: badge(t('Sonuç yazılmadı'), 'ps-talep') };
}
function ykDlg(title, body, onOk, okLabel) {
  const dlg = h('dialog', null, h('h3', null, title), body, h('div', { class: 'row' }, h('button', { type: 'button', onclick: () => dlg.close() }, 'Vazgeç'),
    h('button', { type: 'button', class: 'primary', onclick: () => { if (onOk() !== false) dlg.close(); } }, okLabel || 'Kaydet')));
  dlg.addEventListener('close', () => dlg.remove()); document.body.appendChild(dlg); if (dlg.showModal) dlg.showModal();
}
// Gelecek planlı toplantının gündemine madde ekler (yoksa yeni toplantı planlar)
function ykToAgenda(z, o, D, text, konu) {
  let m = o.meetings.filter(x => x.status === 'planli').sort((a, b) => a.date.localeCompare(b.date))[0];
  if (!m) { m = { id: o.meetings.length + 1, no: 'YK-2026/' + String(o.meetings.length + 9).padStart(2, '0'), date: addDays(14), status: 'planli', agenda: [] }; o.meetings.push(m); }
  m.agenda.push(text); if (konu) D.item[m.no + '#' + (m.agenda.length - 1)] = { konu };
  return m;
}

PAGES.board = function () {
  const z = Z(), o = opState(z), D = ykS(z), w = can('board', 'w'), adm = can('board', 'a');
  const yk = ykMem(D, 'yk'), dk = ykMem(D, 'dk'), act = yk.filter(m => ykLeft(m) >= 0);
  const open = o.decisions.filter(d => d.status !== 'tamam');
  const termBad = yk.concat(dk).filter(m => ykLeft(m) < 0), termSoon = yk.concat(dk).filter(m => ykLeft(m) >= 0 && ykLeft(m) <= 60);
  const rpDue = D.rp.filter(r => r.st === 'bekliyor' && daysBetween(todayS, r.due) <= 45);
  const [tab, tabs] = opTabs('ykTab', [['karar', 'Kararlar ve takip'], ['toplanti', 'Toplantılar'], ['uye', 'Üyeler ve görev süreleri'], ['konu', 'Konu geçmişi'], ['dk', 'Denetim kurulu']]);
  const go = k => { S.ykTab = k; render(); };
  // ----- toplantı işlemleri
  const newMeeting = async () => { const v = await formDialog('Toplantı planla', [{ key: 'date', label: 'Tarih', type: 'date', value: addDays(14), required: true }, { key: 'agenda', label: 'Gündem (her satır bir madde)', type: 'textarea', required: true }], { submit: 'Planla' }); if (!v) return;
    const no = 'YK-2026/' + String(o.meetings.length + 9).padStart(2, '0'); o.meetings.push({ id: o.meetings.length + 1, no, date: v.date, status: 'planli', agenda: v.agenda.split('\n').map(x => x.trim()).filter(Boolean) }); audit('create', 'yönetim kurulu', no + ' planlandı', z.code);
    toast(no + ' ' + t('planlandı. Gündemi üyelere gönderip görüş isteyebilirsiniz.'), 'ok'); S.ykTab = 'toplanti'; render(); };
  const konuOpts = () => { const s = {}; o.meetings.forEach(m => m.agenda.forEach((a, i) => { s[ykKonu(D, m, i)] = 1; })); return Object.keys(s).sort().map(k => ({ value: k, label: k })); };
  const addItem = async m => { const v = await formDialog(t('Gündeme madde ekle') + ' · ' + m.no, [{ key: 'text', label: 'Gündem maddesi', required: true }, { key: 'konu', label: 'Daha önce görüşülen bir konunun devamı mı?', type: 'select', options: [{ value: '', label: 'Hayır, yeni konu' }].concat(konuOpts()) }], { submit: 'Ekle' }); if (!v) return;
    m.agenda.push(v.text); if (v.konu) D.item[m.no + '#' + (m.agenda.length - 1)] = { konu: v.konu }; audit('update', 'yönetim kurulu', m.no + ' · ' + t('gündeme madde') + ': ' + v.text, z.code); render(); };
  const sendAgenda = async m => { const v = await formDialog(t('Gündemi üyelere gönder') + ' · ' + m.no, [{ key: 'due', label: 'Görüşler için son tarih', type: 'date', value: addDays(Math.max(1, Math.min(7, daysBetween(todayS, m.date) - 2))), required: true }],
      { submit: 'Gönder', live: () => h('p', { class: 'small muted' }, t('Gündem ve ekleri görev süresi devam eden') + ' ' + act.length + ' ' + t('üyeye gider') + (termBad.filter(x => x.kurul === 'yk').length ? '; ' + t('görev süresi dolan üye davet edilmez') : '') + '.') }); if (!v) return;
    D.gr[m.no] = { sent: todayS, due: v.due, list: [] }; audit('update', 'yönetim kurulu', m.no + ' · ' + t('gündem üyelere gönderildi, görüş isteniyor'), z.code); toast(t('Gündem') + ' ' + act.length + ' ' + t('üyeye gönderildi'), 'ok'); render(); };
  const addGorus = async m => { const G = D.gr[m.no]; const v = await formDialog(t('Görüş kaydet') + ' · ' + m.no, [{ key: 'mid', label: 'Üye', type: 'select', options: act.map(x => ({ value: x.id, label: x.name })) },
      { key: 'i', label: 'Gündem maddesi', type: 'select', options: m.agenda.map((a, i) => ({ value: i, label: (i + 1) + '. ' + a })) }, { key: 'tur', label: 'Görüş', type: 'select', options: Object.keys(YK_GORUS).map(k => ({ value: k, label: YK_GORUS[k][0] })) },
      { key: 'note', label: 'Not', type: 'textarea' }], { submit: 'Kaydet' }); if (!v) return;
    G.list.push({ mid: v.mid || act[0].id, i: +(v.i || 0), tur: v.tur || 'uygun', note: v.note || '', at: todayS }); audit('create', 'yönetim kurulu görüşü', m.no + ' · ' + ykMName(D, v.mid || act[0].id) + ' · ' + YK_GORUS[v.tur || 'uygun'][0], z.code); render(); };
  const hold = m => { const cb = {}; ykDlg(t('Toplantıyı yap') + ' · ' + m.no, h('div', null, h('p', { class: 'small muted' }, t('Toplantıya katılan üyeleri işaretleyin. Kararlar bundan sonra gündem maddesine bağlanarak yazılır.')),
      act.map(x => h('label', { style: 'display:flex;gap:.5rem;align-items:center;margin:.3rem 0' }, cb[x.id] = h('input', { type: 'checkbox', checked: true }), h('span', { class: 'notr' }, x.name), h('span', { class: 'small muted' }, ' · ' + t(x.role))))),
    () => { D.att[m.no] = act.filter(x => cb[x.id].checked).map(x => x.id); m.status = 'yapildi'; audit('update', 'yönetim kurulu', m.no + ' · ' + t('toplantı yapıldı') + ' · ' + t('katılım') + ' ' + D.att[m.no].length + '/' + act.length, z.code); render(); }, 'Toplantı yapıldı'); };
  const addDecision = async (m, i0) => { const v = await formDialog('Karar ekle · ' + m.no, [{ key: 'item', label: 'Gündem maddesi', type: 'select', value: i0 == null ? '' : i0, options: m.agenda.map((a, i) => ({ value: i, label: (i + 1) + '. ' + a })) },
      { key: 'text', label: 'Karar metni', type: 'textarea', required: true }, { key: 'unit', label: 'Uygulayacak birim', type: 'select', options: ['zone_admin', 'finance', 'legal', 'engineer', 'investment', 'procure', 'parcel'].map(k => ({ value: k, label: unitName(k) })) },
      { key: 'yes', label: 'Kabul', type: 'number', value: (D.att[m.no] || act).length }, { key: 'no', label: 'Ret', type: 'number', value: 0 }, { key: 'abs', label: 'Çekimser', type: 'number', value: 0 }, { key: 'due', label: 'Uygulama son tarihi', type: 'date', value: addDays(30) }], { submit: 'Kararı yaz' }); if (!v) return;
    const d = { no: 'K-2026/' + (40 + o.decisions.length), meeting: m.no, item: +(v.item || 0), text: v.text, unit: v.unit || 'zone_admin', status: 'takipte', votes: [v.yes || 0, v.no || 0, v.abs || 0], due: v.due, signed: false };
    o.decisions.unshift(d); m.status = 'yapildi'; audit('create', 'karar ' + d.no, d.text, z.code); toast('Karar ' + d.no + ' yazıldı; imza bekliyor.', 'ok'); render(); };
  const itemRes = async (m, i) => { const v = await formDialog(t('Madde sonucu') + ' · ' + m.no + ' · ' + (i + 1) + '. ' + t('madde'), [{ key: 'st', label: 'Sonuç', type: 'select', options: [{ value: 'bilgi', label: 'Bilgi verildi (karar gerekmedi)' }, { value: 'ertelendi', label: 'Ertelendi (sonraki toplantının gündemine alınır)' }] }], { submit: 'Kaydet' }); if (!v) return;
    const k = m.no + '#' + i, konu = ykKonu(D, m, i); D.item[k] = Object.assign(D.item[k] || {}, { konu, st: v.st || 'bilgi' });
    let msg = ''; if (v.st === 'ertelendi') { const n = ykToAgenda(z, o, D, m.agenda[i], konu); msg = ' · ' + t('gündeme alındı') + ': ' + n.no; }
    audit('update', 'yönetim kurulu', m.no + ' · ' + (i + 1) + '. ' + t('madde') + ' · ' + (v.st === 'ertelendi' ? t('Ertelendi') : t('Bilgi verildi')) + msg, z.code); if (msg) toast(t('Madde ertelendi') + msg, 'ok'); render(); };
  const sign = async d => { const v = await formDialog('Kararı imzala · ' + d.no, [{ key: 'pin', label: 'E-IMZO PIN', type: 'password', required: true }], { submit: 'İmzala' }); if (!v) return; d.signed = true; audit('approve', 'karar ' + d.no, 'imzalandı', z.code); toast(d.no + ' imzalandı ve ilgili birime iletildi.', 'ok'); render(); };
  // ----- üye işlemleri
  const addMem = async kurul => { const v = await formDialog(kurul === 'dk' ? 'Denetim kurulu üyesi' : 'Yönetim kurulu üyesi', [{ key: 'name', label: 'Ad soyad', required: true }, { key: 'role', label: 'Görevi', type: 'select', options: v169Sel(['Üye', 'Başkan', 'Başkan yardımcısı']) },
      { key: 'rep', label: 'Temsil ettiği', required: true, value: 'Firmalar temsilcisi' }, { key: 'start', label: 'Göreve başlama', type: 'date', value: todayS, required: true }, { key: 'end', label: 'Görev bitişi', type: 'date', value: addDays(1095), required: true },
      { key: 'basis', label: 'Seçim dayanağı (karar no)', required: true }], { submit: 'Kaydet' }); if (!v) return;
    const m = { id: 'M' + (D.seq++), kurul, name: v.name, role: v.role || 'Üye', rep: v.rep, start: v.start, end: v.end, past: null, ext: [], basis: v.basis }; D.mem.push(m); audit('create', kurul === 'dk' ? 'denetim kurulu üyesi' : 'yönetim kurulu üyesi', m.name + ' · ' + m.end, z.code); render(); };
  const extend = async m => { const v = await formDialog(t('Görev süresini uzat') + ' · ' + m.name, [{ key: 'end', label: 'Yeni görev bitişi', type: 'date', value: ykPlus(m.end < todayS ? todayS : m.end, 1095), required: true }, { key: 'basis', label: 'Dayanak (karar no)', required: true }], { submit: 'Uzat' }); if (!v) return;
    m.ext.push({ from: m.end, to: v.end, basis: v.basis, at: todayS }); m.end = v.end; audit('update', 'kurul üyesi', m.name + ' · ' + t('görev süresi uzatıldı') + ' → ' + v.end + ' · ' + v.basis, z.code); render(); };
  const replace = async m => { const v = await formDialog(t('Yerine üye seç') + ' · ' + m.name, [{ key: 'name', label: 'Yeni üye ad soyad', required: true }, { key: 'rep', label: 'Temsil ettiği', value: m.rep, required: true },
      { key: 'start', label: 'Göreve başlama', type: 'date', value: todayS, required: true }, { key: 'end', label: 'Görev bitişi', type: 'date', value: addDays(1095), required: true }, { key: 'basis', label: 'Seçim dayanağı (karar no)', required: true }], { submit: 'Kaydet' }); if (!v) return;
    m.past = t('Görev süresi doldu; yerine') + ' ' + v.name + ' ' + t('seçildi'); if (m.end > todayS) m.end = todayS;
    D.mem.push({ id: 'M' + (D.seq++), kurul: m.kurul, name: v.name, role: m.role, rep: v.rep, start: v.start, end: v.end, past: null, ext: [], basis: v.basis }); audit('update', 'kurul üyesi', m.name + ' → ' + v.name + ' · ' + v.basis, z.code); render(); };
  const memTable = (L, kurul) => table([{ label: 'Üye', render: m => h('div', null, h('b', { class: 'notr' }, m.name), h('div', { class: 'small muted' }, t(m.role))) }, { label: 'Temsil ettiği', render: m => h('span', { class: 'small' }, m.rep) },
    { label: 'Görev süresi', render: m => h('div', { class: 'small' }, m.start + ' → ' + m.end, m.ext.length ? h('div', { class: 'muted' }, t('Uzatıldı') + ': ' + m.ext.map(e => e.basis).join(', ')) : null) }, { label: 'Kalan', render: ykLeftB },
    kurul === 'yk' ? { label: 'Katılım', render: m => { const L2 = o.meetings.filter(x => x.status === 'yapildi' && D.att[x.no] && x.date >= m.start); const n = L2.filter(x => D.att[x.no].indexOf(m.id) >= 0).length; return L2.length ? n + ' / ' + L2.length : '—'; } } : null,
    kurul === 'yk' ? { label: 'Görüş', num: true, render: m => String(Object.values(D.gr).reduce((s, G) => s + G.list.filter(x => x.mid === m.id).length, 0)) } : null,
    { label: '', render: m => w && ykLeft(m) <= 60 ? h('span', { class: 'toolbar nomargin' }, h('button', { class: 'small-btn primary', onclick: () => extend(m) }, 'Süreyi uzat'), h('button', { class: 'small-btn', onclick: () => replace(m) }, 'Yerine üye seç')) : null }], L, 'Üye yok');
  const pastTable = kurul => { const P = D.mem.filter(m => m.kurul === kurul && m.past); return P.length ? h('details', { class: 'panel gmod' }, h('summary', null, h('b', null, t('Geçmiş dönem üyeleri') + ' (' + P.length + ')')),
    table([{ label: 'Üye', render: m => h('b', { class: 'notr' }, m.name) }, { label: 'Temsil ettiği', render: m => h('span', { class: 'small' }, m.rep) }, { label: 'Görev süresi', render: m => h('span', { class: 'small' }, m.start + ' → ' + m.end) }, { label: 'Ayrılış', render: m => h('span', { class: 'small' }, t(m.past)) }], P, '')) : null; };
  // ----- denetim raporları
  const rpSave = async r => { const v = await formDialog(t('Denetim raporu') + ' · ' + r.y + ' ' + r.q + '. ' + t('çeyrek'), [{ key: 'sum', label: 'Rapor özeti', type: 'textarea', required: true }, { key: 'find', label: 'Bulgu sayısı', type: 'number', min: 0, value: 0 }], { submit: 'Raporu kaydet' }); if (!v) return;
    r.sum = v.sum; r.find = v.find || 0; r.st = 'teslim'; r.at = todayS; audit('create', 'denetim raporu ' + r.id, r.find + ' bulgu', z.code); render(); };
  const rpSend = r => { const m = ykToAgenda(z, o, D, t('Denetim kurulu raporu') + ' · ' + r.y + ' ' + r.q + '. ' + t('çeyrek'), 'Denetim raporları'); r.st = 'iletildi'; r.meeting = m.no; audit('update', 'denetim raporu ' + r.id, t('yönetim kuruluna iletildi') + ' · ' + m.no, z.code); toast(t('Rapor') + ' ' + m.no + ' ' + t('gündemine alındı'), 'ok'); render(); };

  // ----- dikkat şeridi
  const warn = [];
  if (termBad.length) warn.push(h('div', null, h('b', null, termBad.length + ' ' + t('kurul üyesinin görev süresi doldu') + ': '), h('span', { class: 'notr' }, termBad.map(m => m.name).join(', ')), ' · ', h('a', { href: '#', onclick: e => { e.preventDefault(); go(termBad[0].kurul === 'dk' ? 'dk' : 'uye'); } }, t('Üyelere git'))));
  if (termSoon.length) warn.push(h('div', null, h('b', null, termSoon.length + ' ' + t('üyenin görev süresi 60 gün içinde doluyor') + ': '), h('span', { class: 'notr' }, termSoon.map(m => m.name + ' (' + ykLeft(m) + ' ' + t('gün') + ')').join(', '))));
  rpDue.forEach(r => warn.push(h('div', null, h('b', null, t('Denetim raporu') + ' · ' + r.y + ' ' + r.q + '. ' + t('çeyrek') + ': '), t('teslim tarihi') + ' ' + r.due + ' (' + daysBetween(todayS, r.due) + ' ' + t('gün') + ') · ', h('a', { href: '#', onclick: e => { e.preventDefault(); go('dk'); } }, t('Denetim kuruluna git')))));
  Object.keys(D.gr).forEach(no => { const m = o.meetings.find(x => x.no === no), G = D.gr[no]; if (!m || m.status !== 'planli') return; const resp = {}; G.list.forEach(x => { resp[x.mid] = 1; }); const miss = act.filter(x => !resp[x.id]);
    if (miss.length) warn.push(h('div', null, h('b', null, no + ': '), t('görüş bildirmeyen') + ' ' + miss.length + ' ' + t('üye') + ' (' + t('son tarih') + ' ' + G.due + ') · ', h('a', { href: '#', onclick: e => { e.preventDefault(); go('toplanti'); } }, t('Toplantıya git')))); });

  let body;
  if (tab === 'karar') body = h('div', { class: 'opwrap' }, table([{ label: 'Karar no', key: 'no', mono: true }, { label: 'Toplantı', key: 'meeting' },
    { label: 'Karar', render: d => { const m = o.meetings.find(x => x.no === d.meeting); return h('div', null, d.text, m && d.item != null && m.agenda[d.item] ? h('div', { class: 'small muted' }, t('Gündem') + ' ' + (d.item + 1) + '. ' + t('madde') + ': ' + m.agenda[d.item] + ' · ' + t('Konu') + ': ' + ykKonu(D, m, d.item)) : null,
      h('div', { class: 'small muted' }, 'Oylama: ' + d.votes[0] + ' kabul, ' + d.votes[1] + ' ret, ' + d.votes[2] + ' çekimser')); } },
    { label: 'Uygulayan', render: d => unitName(d.unit) }, { label: 'Son tarih', key: 'due' }, { label: 'Durum', render: d => h('div', null, badge(d.status === 'tamam' ? 'Uygulandı' : d.due < todayS ? 'Gecikti' : 'Takipte', d.status === 'tamam' ? 'st-vacant' : 'ps-talep'), d.signed ? null : h('div', { class: 'small', style: 'color:var(--warn)' }, 'İmza bekliyor')) },
    { label: '', render: d => h('span', { class: 'toolbar nomargin' }, !d.signed && adm ? h('button', { class: 'primary', onclick: () => sign(d) }, 'E-IMZO ile imzala') : null, d.signed && d.status !== 'tamam' && (w || d.unit === S.role) ? h('button', { onclick: () => { d.status = 'tamam'; audit('update', 'karar ' + d.no, 'uygulandı', z.code); render(); } }, 'Uygulandı') : null) }], o.decisions, 'Karar yok'));
  else if (tab === 'toplanti') body = h('div', null, h('p', { class: 'muted small' }, 'Gündem toplantıdan önce üyelere gönderilir, görüşleri maddeye göre kaydedilir. Toplantıda katılım yazılır; her karar bir gündem maddesine bağlanır, karar çıkmayan madde "bilgi verildi" ya da "ertelendi" olarak kapanır.'),
    w ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: newMeeting }, '+ Toplantı planla')) : null,
    h('div', { class: 'opgrid2' }, o.meetings.slice().reverse().map(m => { const G = D.gr[m.no], att = D.att[m.no], resp = {}; (G ? G.list : []).forEach(x => { resp[x.mid] = 1; });
      const stB = m.status === 'yapildi' ? badge('Yapıldı', 'st-vacant') : G ? badge(t('Görüş toplanıyor'), 'ps-devam') : badge('Planlandı', 'ps-talep');
      return h('div', { class: 'oppanel' }, h('h4', null, m.no + ' · ' + m.date), stB,
        G && m.status === 'planli' ? h('div', { class: 'small muted', style: 'margin-top:.3rem' }, t('Gündem gönderildi') + ': ' + G.sent + ' · ' + t('görüş son tarihi') + ': ' + G.due + ' · ' + Object.keys(resp).length + '/' + act.length + ' ' + t('üye görüş bildirdi')) : null,
        att ? h('div', { class: 'small muted', style: 'margin-top:.3rem' }, t('Katılım') + ': ' + att.length + '/' + yk.filter(x => x.start <= m.date).length + (yk.filter(x => x.start <= m.date && att.indexOf(x.id) < 0).length ? ' · ' + t('katılmayan') + ': ' + yk.filter(x => x.start <= m.date && att.indexOf(x.id) < 0).map(x => x.name).join(', ') : '')) : null,
        h('ol', { class: 'small' }, m.agenda.map((a, i) => { const s = ykItemSt(o, D, m, i), kn = ykKonu(D, m, i), gl = G ? G.list.filter(x => x.i === i) : [];
          return h('li', { style: 'margin:.35rem 0' }, h('span', null, a), ' ', s.k === 'gundem' ? null : s.b, kn !== a ? h('div', { class: 'small muted' }, t('Konu') + ': ' + kn) : null,
            gl.length ? h('div', { class: 'small' }, gl.map(x => h('div', null, badge(t(YK_GORUS[x.tur][0]), YK_GORUS[x.tur][1]), ' ', h('span', { class: 'notr' }, ykMName(D, x.mid)), x.note ? h('span', { class: 'muted' }, ': ' + x.note) : null))) : null,
            w && m.status === 'yapildi' && (s.k === 'yok') ? h('div', { class: 'toolbar nomargin', style: 'margin-top:.2rem' }, h('button', { class: 'small-btn', onclick: () => addDecision(m, i) }, 'Karar yaz'), h('button', { class: 'small-btn', onclick: () => itemRes(m, i) }, 'Karar gerekmedi')) : null); })),
        h('div', { class: 'small muted' }, o.decisions.filter(d => d.meeting === m.no).length + ' ' + t('karar')),
        w ? h('div', { class: 'toolbar' }, m.status === 'planli' ? [h('button', { onclick: () => addItem(m) }, '+ Madde'), !G ? h('button', { class: 'primary', onclick: () => sendAgenda(m) }, 'Gündemi üyelere gönder') : h('button', { onclick: () => addGorus(m) }, 'Görüş kaydet'),
          h('button', { class: G ? 'primary' : '', onclick: () => hold(m) }, 'Toplantıyı yap')] : h('button', { onclick: () => addDecision(m) }, 'Karar ekle')) : null); })));
  else if (tab === 'uye') body = h('div', null, h('p', { class: 'muted small' }, 'Yönetim kurulu üyeleri, temsil ettikleri, görev süreleri, toplantılara katılımları ve gündemlere bildirdikleri görüş sayısı. Görev süresinin bitmesine 60 gün kala bölge müdürü ve hukuk birimi uyarılır; süresi dolan üye gündeme davet edilmez.'),
    w ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: () => addMem('yk') }, '+ Üye')) : null, memTable(yk, 'yk'), pastTable('yk'));
  else if (tab === 'konu') { const K = {}; o.meetings.slice().sort((a, b) => a.date.localeCompare(b.date)).forEach(m => m.agenda.forEach((a, i) => { const k = ykKonu(D, m, i); (K[k] = K[k] || []).push({ m, i, a, s: ykItemSt(o, D, m, i) }); }));
    const rows = Object.keys(K).map(k => ({ k, L: K[k] })).sort((x, y) => y.L.length - x.L.length || y.L[y.L.length - 1].m.date.localeCompare(x.L[x.L.length - 1].m.date));
    body = h('div', null, h('p', { class: 'muted small' }, 'Bir konunun hangi toplantılarda görüşüldüğü ve hangi kararlarla sonuçlandığı. Yeni gündem maddesi eklerken önceki konuya bağlanabilir.'),
      table([{ label: 'Konu', render: r => h('b', null, r.k) }, { label: 'Görüşüldü', num: true, render: r => r.L.length + ' ' + t('kez') },
        { label: 'Toplantılar ve sonuç', render: r => h('div', { class: 'small' }, r.L.map(x => h('div', { style: 'margin:.15rem 0' }, h('span', { class: 'mono' }, x.m.no), ' · ' + x.m.date + ' · ' + x.a + ' ', x.s.b,
          x.s.ds ? x.s.ds.map(d => h('div', { class: 'muted' }, d.no + ': ' + d.text + ' (' + (d.status === 'tamam' ? t('Uygulandı') : t('Takipte')) + ')')) : null))) },
        { label: 'Son durum', render: r => r.L[r.L.length - 1].s.b }], rows, 'Konu yok')); }
  else { const rpRows = D.rp.slice().reverse();
    body = h('div', null, h('p', { class: 'muted small' }, 'Denetim kurulu üyeleri ve her çeyrek için denetim raporu. Rapor dönem bitiminden sonra 20 gün içinde teslim edilir; teslime 45 gün kala hatırlatma gider. Teslim edilen rapor tek tuşla yönetim kurulunun gündemine alınır.'),
      h('h3', null, t('Denetim raporları')),
      table([{ label: 'Dönem', render: r => h('b', null, r.y + ' ' + r.q + '. ' + t('çeyrek')) }, { label: 'Kapsadığı', render: r => h('span', { class: 'small' }, r.start + ' → ' + r.end) },
        { label: 'Teslim tarihi', render: r => h('div', null, r.due, r.st === 'bekliyor' ? h('div', { class: 'small ' + (r.due < todayS ? 'bad' : 'muted') }, r.due < todayS ? t('Gecikti') + ' · ' + (-daysBetween(todayS, r.due)) + ' ' + t('gün') : daysBetween(todayS, r.due) + ' ' + t('gün kaldı')) : null) },
        { label: 'Rapor', render: r => r.sum ? h('div', { class: 'small', style: 'max-width:26rem;white-space:normal' }, r.sum, h('div', { class: 'muted' }, r.find + ' ' + t('bulgu') + (r.at ? ' · ' + t('teslim') + ' ' + r.at : ''))) : h('span', { class: 'small muted' }, '—') },
        { label: 'Durum', render: r => h('div', null, badge(t(YK_RP[r.st][0]), YK_RP[r.st][1]), r.meeting ? h('div', { class: 'small muted' }, r.meeting) : null) },
        { label: '', render: r => w ? (r.st === 'bekliyor' ? h('button', { class: 'small-btn primary', onclick: () => rpSave(r) }, 'Raporu kaydet') : r.st === 'teslim' ? h('button', { class: 'small-btn primary', onclick: () => rpSend(r) }, 'Yönetim kuruluna ilet') : null) : null }], rpRows, 'Rapor yok'),
      h('h3', null, t('Denetim kurulu üyeleri')), w ? h('div', { class: 'toolbar' }, h('button', { onclick: () => addMem('dk') }, '+ Üye')) : null, memTable(dk, 'dk'), pastTable('dk')); }
  return h('div', null, opHead('Yönetim kurulu', 'Üyeler ve görev süreleri, toplantı gündemi ve üyelerin görüşleri, karar defteri, oylama, E-IMZO ile karar imzası, kararların uygulanma takibi ve denetim kurulu.'),
    h('div', { class: 'cards' }, opCard(o.meetings.filter(m => m.status === 'planli').length, 'Planlı toplantı'), opCard(o.decisions.length, 'Karar (2026)'), opCard(open.length, 'Takipte', open.length ? 'warn' : ''), opCard(open.filter(d => d.due < todayS).length, 'Gecikmiş karar')),
    warn.length ? h('div', { class: 'msg warn' }, warn) : null, tabs, body);
};

// ----- Bildirim kuralları: görev süresi ve denetim raporu
RB_RULES.push({ k: 'ykgorev', label: 'Kurul üyesinin görev süresi doluyor', cond: 'Görev süresinin bitmesine {n} günden az kalan ya da süresi dolan kurul üyesi', thr: 60, unit: 'gün', to: ['zone_admin', 'legal'], page: 'board', tg: false, ev: 'doc',
  run: (z, n) => ykS(z).mem.filter(m => !m.past && ykLeft(m) <= n).map(m => ({ key: m.id + '-' + m.end, text: m.name + ' · ' + (m.kurul === 'dk' ? t('Denetim kurulu') : t('Yönetim kurulu')) + ' · ' + (ykLeft(m) < 0 ? t('görev süresi doldu') : ykLeft(m) + ' ' + t('gün kaldı')) + ' (' + m.end + ')' })) },
{ k: 'dkrapor', label: 'Denetim raporu dönemi', cond: 'Teslim tarihine {n} günden az kalan ya da geciken denetim raporu', thr: 45, unit: 'gün', to: ['zone_admin', 'legal'], page: 'board', tg: false, ev: 'doc',
  run: (z, n) => ykS(z).rp.filter(r => r.st === 'bekliyor' && daysBetween(todayS, r.due) <= n).map(r => ({ key: r.id, text: t('Denetim raporu') + ' · ' + r.y + ' ' + r.q + '. ' + t('çeyrek') + ' · ' + t('teslim tarihi') + ' ' + r.due })) });
