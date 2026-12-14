// ===== v165 · 14.12.2026 · İşletme adımı düzeltmeleri (fabriq kart: "Üçünü de yap") =====
// 1) Arızadaki "Çözüldü" artık iş emri onayına bağlı: iş emri varsa saha/operasyon onaya gönderir, mühendis ya da bölge müdürü onaylayıp kapatır; iş emri yoksa gerekçeyle kapanır.
// 2) Onay akışlarından teşvik uyum raporu ve işyeri ruhsatı satırları çıktı (v162/v163'te kaldırılan işler).
// 3) Aylık işletme raporu: operasyon merkezi hazırlar, bölge müdürü onaylar (arıza, iş emri, kazı, İSG, giriş, acil durum).
function faultCloseBtn(z, f) {
  const w = f.orderId && z.orders.find(o => o.id === f.orderId), adm = can('orders', 'a');
  if (w && w.status !== 'tamam') {
    if (adm) return h('button', { class: 'primary', onclick: () => { f.status = 'cozuldu'; w.status = 'tamam'; audit('approve', 'iş emri ' + w.id, 'onaylandı, kapatıldı · arıza ' + f.id + ' çözüldü'); toast(w.id + ' ' + t('onaylandı') + ', ' + f.id + ' ' + t('çözüldü'), 'ok'); S.sel = null; render(); } }, 'Onayla ve kapat');
    if (w.status === 'onay') return h('span', { class: 'small muted' }, t('Kapanış mühendis onayında'));
    return h('button', { onclick: () => { w.status = 'onay'; audit('update', 'iş emri ' + w.id, 'arıza ' + f.id + ' çözüldü bildirildi, onaya gönderildi'); toast(t('Kapanış mühendis onayına gönderildi'), 'ok'); render(); } }, 'Çözüldü, onaya gönder');
  }
  if (w) return h('button', { onclick: () => { f.status = 'cozuldu'; audit('update', 'arıza ' + f.id, 'çözüldü (iş emri ' + w.id + ' onaylı)'); toast(f.id + ' ' + t('çözüldü'), 'ok'); S.sel = null; render(); } }, 'Çözüldü olarak kapat');
  return h('button', { onclick: async () => {
    const v = await formDialog(t('İş emri olmadan kapat') + ' · ' + f.id, [{ key: 'why', label: 'Kapanış gerekçesi', type: 'select', options: ['Uzaktan giderildi', 'Asılsız bildirim', 'Dağıtım şirketi giderdi', 'Mükerrer kayıt'].map(x => ({ value: x, label: x })) }, { key: 'note', label: 'Not', type: 'textarea' }], { submit: 'Kapat' }); if (!v) return;
    f.status = 'cozuldu'; f.closeWhy = v.why || 'Uzaktan giderildi'; audit('update', 'arıza ' + f.id, 'çözüldü (iş emri yok) · ' + f.closeWhy + (v.note ? ' · ' + v.note : '')); toast(f.id + ' ' + t('kapatıldı'), 'ok'); S.sel = null; render(); } }, 'İş emri olmadan kapat');
}
{
  const OFF165 = ['ruhsat', 'r_tesvik'], ISL = { key: 'r_isletme', kind: 'rapor', doc: 'Aylık işletme raporu', prepRole: 'dispatcher', prepText: '', apprRole: 'zone_admin', apprText: '', sig: 'eri' };
  function v165Rules(z) { try { if (!z || !Array.isArray(z.apprRules)) return; z.apprRules = z.apprRules.filter(r => OFF165.indexOf(r.key) < 0);
    if (!z.apprRules.some(r => r.key === 'r_isletme')) { const i = z.apprRules.findIndex(r => r.key === 'r_bakim'); z.apprRules.splice(i >= 0 ? i + 1 : z.apprRules.length, 0, Object.assign({}, ISL)); } } catch (e) { /* sessiz */ } }
  { const _dl = doLogin; doLogin = function () { try { Object.values(S.db.zones || {}).forEach(v165Rules); } catch (e) { /* sessiz */ } return _dl.apply(this, arguments); }; }
  { const _rs = repSummary; repSummary = function (z, key) {
    if (key !== 'r_isletme') return _rs.apply(this, arguments);
    const cur = monthKey(0), inM = d => String(d || '').slice(0, 7) === cur, q = queues(z), parts = [];
    const fo = z.faults.filter(f => f.status !== 'cozuldu'), oo = z.orders.filter(o => ['acik', 'atandi', 'devam'].indexOf(o.status) >= 0);
    parts.push(t('Arıza') + ': ' + t('açık') + ' ' + fo.length + ', ' + t('toplam') + ' ' + z.faults.length);
    parts.push(t('İş emri') + ': ' + t('açık') + ' ' + oo.length + ', ' + t('geciken') + ' ' + oo.filter(o => o.due < todayS).length + ', ' + t('onay bekleyen') + ' ' + q.ordersOnay.length);
    parts.push(t('Kazı izni') + ': ' + t('talep') + ' ' + z.permits.filter(p => p.status === 'talep').length + ', ' + t('devam eden') + ' ' + z.permits.filter(p => p.status === 'devam').length);
    try { const O = osS(z), m = O.ev.filter(e => inM(e.date)); parts.push(t('İSG') + ': ' + t('bu ay olay') + ' ' + m.length + ' (' + t('kaza') + ' ' + m.filter(e => e.kind === 'kaza').length + '), ' + t('açık düzeltici faaliyet') + ' ' + O.ev.filter(e => e.status === 'acik').length + ', ' + t('aktif çalışma izni') + ' ' + O.pm.filter(p => p.status === 'aktif').length); } catch (e) { /* sessiz */ }
    try { const G = gtS(z); parts.push(t('Giriş') + ': ' + t('bu ay misafir ve yüklenici') + ' ' + G.passes.filter(p => inM(p.date)).length + ', ' + t('tır') + ' ' + G.trucks.filter(x => inM(x.date)).length); } catch (e) { /* sessiz */ }
    try { const o = opState(z), y = todayS.slice(0, 4); parts.push(t('Acil durum') + ': ' + t('aktif') + ' ' + o.incidents.filter(i => i.status === 'aktif').length + ', ' + t('bu yıl tatbikat') + ' ' + o.incidents.filter(i => /Tatbikat/.test(i.type) && String(i.at).slice(0, 4) === y).length); } catch (e) { /* sessiz */ }
    return parts.join(' · ');
  }; }
  const TR165 = {
    'Onayla ve kapat': ['Approve and close', 'Утвердить и закрыть', 'Tasdiqlash va yopish'], 'Çözüldü, onaya gönder': ['Resolved, send for approval', 'Устранено, на утверждение', 'Hal qilindi, tasdiqqa yuborish'],
    'Kapanış mühendis onayında': ['Closure awaiting engineer approval', 'Закрытие на утверждении у инженера', 'Yopish muhandis tasdigʻida'], 'Kapanış mühendis onayına gönderildi': ['Closure sent for engineer approval', 'Закрытие отправлено инженеру на утверждение', 'Yopish muhandis tasdigʻiga yuborildi'],
    'İş emri olmadan kapat': ['Close without work order', 'Закрыть без наряда', 'Ish buyurtmasisiz yopish'], 'Kapanış gerekçesi': ['Reason for closing', 'Причина закрытия', 'Yopish sababi'],
    'Uzaktan giderildi': ['Fixed remotely', 'Устранено удалённо', 'Masofadan bartaraf etildi'], 'Asılsız bildirim': ['False report', 'Ложное сообщение', 'Asossiz xabar'], 'Dağıtım şirketi giderdi': ['Fixed by the utility company', 'Устранила сетевая компания', 'Taqsimot kompaniyasi bartaraf etdi'], 'Mükerrer kayıt': ['Duplicate record', 'Дублирующая запись', 'Takroriy yozuv'],
    'Aylık işletme raporu': ['Monthly operations report', 'Ежемесячный отчёт по эксплуатации', 'Oylik ekspluatatsiya hisoboti'],
    'bu ay olay': ['incidents this month', 'происшествий за месяц', 'shu oy hodisa'], 'açık düzeltici faaliyet': ['open corrective actions', 'открытых корректирующих мер', 'ochiq tuzatuvchi chora'], 'aktif çalışma izni': ['active work permits', 'действующих нарядов-допусков', 'faol ish ruxsatnomasi'],
    'bu ay misafir ve yüklenici': ['visitors and contractors this month', 'посетителей и подрядчиков за месяц', 'shu oy mehmon va pudratchi'], 'bu yıl tatbikat': ['drills this year', 'учений за год', 'shu yil mashq'], 'onay bekleyen': ['awaiting approval', 'на утверждении', 'tasdiq kutilmoqda'], 'devam eden': ['in progress', 'в работе', 'davom etayotgan']
  }; Object.keys(TR165).forEach(k => { if (!I18N[k]) I18N[k] = TR165[k]; });
}
