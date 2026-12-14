// ===== v167 · 14.12.2026 · Telefonla bildirim ve her işte dayanak (fabriq: "firma her zaman sistemden haber vermez telefonla arar... neye istinaden iş emri açıldığı belli olmalı", "diğer yapılacak işlerde de dayanak olmalı"; kart: "İkisini de yap") =====
// Telefon: arayan kişi, numara, arama saati, kaydı alan, acil işareti; acil kayıt listenin başında, zil kuralı, firmaya kayıt bildirimi, firma portalında "Telefonla bildirdikleriniz".
// Dayanak: iş emri, kazı izni, çalışma izni, satınalma talebi, iç talimat, duyuru ve acil durum ilanı bir kaynağa bağlanır (z.dy[kayıt no]); otomatik açılanların dayanağı kaynağından çıkarılır.
{
  const DY_T = {
    ariza: ['Arıza kaydı', 'faults'], talep: ['Firma talebi', 'requests'], isemri: ['İş emri', 'orders'], bakim: ['Bakım planı / varlık', 'maint'], kazi: ['Kazı izni', 'permits'],
    karar: ['Müdürlük kararı', 'mudurluk'], ykkarar: ['Yönetim kurulu kararı', 'board'], talimat: ['İç talimat', 'mudurluk'], proje: ['İnşaat projesi', 'cproj'], alarm: ['Canlı izleme alarmı', 'scada'],
    sayac: ['Sayaç ve kayıp-kaçak', 'energy'], dijital: ['Dijital altyapı', 'digital'], hizmet: ['Hizmet talebi', null], tatbikat: ['Tatbikat planı', 'emerg'], elle: ['Elle (gerekçeli)', null] };
  const DY_FORMS = {
    'Yeni iş emri': ['ariza', 'talep', 'bakim', 'kazi', 'karar', 'talimat', 'alarm', 'elle'],
    'Kazı izni başvurusu': ['ariza', 'isemri', 'bakim', 'proje', 'karar', 'elle'],
    'Çalışma izni talebi': ['isemri', 'kazi', 'ariza', 'bakim', 'proje', 'elle'],
    'Satınalma talebi': ['isemri', 'ariza', 'bakim', 'karar', 'talimat', 'elle'],
    'İç talimat': ['ariza', 'talep', 'isemri', 'karar', 'ykkarar', 'elle'],
    'Yeni duyuru': ['ariza', 'kazi', 'isemri', 'karar', 'ykkarar', 'elle'],
    'Acil durum ilan et': ['ariza', 'alarm', 'tatbikat', 'elle'] };
  const DY_NEEDTXT = ['elle', 'alarm', 'tatbikat'];
  const short = (s, n) => { s = String(s || ''); return s.length > (n || 46) ? s.slice(0, (n || 46) - 1) + '…' : s; };
  // Seçilebilir kayıtlar
  function dyOpts(z, k) {
    try {
      if (k === 'ariza') return z.faults.slice(0, 30).map(f => ({ value: f.id, label: f.id + ' · ' + KINDS[f.kind].label + ' · ' + short(f.desc, 34) + (f.status === 'cozuldu' ? ' (' + t('çözüldü') + ')' : '') }));
      if (k === 'talep') return (z.requests || []).slice(0, 30).map(r => ({ value: r.id, label: r.id + ' · ' + short(r.subject, 40) }));
      if (k === 'isemri') return z.orders.filter(o => o.status !== 'tamam').slice(0, 40).map(o => ({ value: o.id, label: o.id + ' · ' + short(o.title, 40) }));
      if (k === 'bakim') return (z.assets || []).filter(a => a.next && a.next <= addDays(30)).slice(0, 40).map(a => ({ value: a.id, label: a.type + ' ' + a.id + ' · ' + t('bakım') + ' ' + a.next }));
      if (k === 'kazi') return z.permits.filter(p => p.status !== 'tamam' && p.status !== 'red').map(p => ({ value: p.id, label: p.id + ' · ' + short(p.purpose || '', 40) }));
      if (k === 'karar') { const z0 = z.ops && z.ops.mud; return z0 ? z0.kar.filter(x => x.status === 'yururluk').map(x => ({ value: x.no, label: x.no + ' · ' + short(x.text, 40) })) : []; }
      if (k === 'ykkarar') return ((z.ops || {}).decisions || []).map(d => ({ value: d.no, label: d.no + ' · ' + short(d.text, 40) }));
      if (k === 'talimat') { const z0 = z.ops && z.ops.mud; return z0 ? z0.tal.filter(x => x.status !== 'kapandi').map(x => ({ value: x.no, label: x.no + ' · ' + short(x.subject, 40) })) : []; }
      if (k === 'proje') { const L = (typeof isS === 'function' ? [] : []).concat((z.cproj || z.insaat || []).slice ? (z.cproj || z.insaat || []) : []); return L.slice(0, 30).map(p => ({ value: p.id, label: p.id + ' · ' + short(p.name || p.title || '', 40) })); }
    } catch (e) { /* sessiz */ }
    return [];
  }
  const dyFields = (z, keys) => [
    { key: 'dyT', label: 'Dayanak', type: 'select', options: keys.map(k => ({ value: k, label: t(DY_T[k][0]) })) },
    { key: 'dyR', label: 'Dayanak kaydı', type: 'select', optionsFn: v => { const k = v.dyT || keys[0]; if (DY_NEEDTXT.indexOf(k) >= 0) return [{ value: '', label: t('Kayıt seçilmez, açıklama yazın') }]; const o = dyOpts(z, k); return o.length ? o : [{ value: '', label: t('Bu türde kayıt yok') }]; } },
    { key: 'dyN', label: 'Dayanak açıklaması (elle ve alarmda zorunlu)', type: 'textarea' }];
  const dyCheck = (keys, prev) => v => { const m = prev ? prev(v) : null; if (m) return m; const k = v.dyT || keys[0];
    if (DY_NEEDTXT.indexOf(k) >= 0 && !(v.dyN && String(v.dyN).trim().length >= 10)) return t('Bu dayanak türünde en az 10 karakterlik açıklama zorunlu.');
    if (DY_NEEDTXT.indexOf(k) < 0 && !v.dyR) return t('Dayanak kaydını seçin ya da dayanak türünü "Elle (gerekçeli)" yapıp gerekçe yazın.'); return null; };
  let DY_NEXT = null;
  { const _fd = formDialog; formDialog = async function (title, fields, opts) {
    const key = Object.keys(DY_FORMS).find(k => title === k || title === t(k)); const z = key && Z();
    if (!key || !z) return _fd(title, fields, opts);
    const keys = DY_FORMS[key], o2 = Object.assign({}, opts || {}); o2.check = dyCheck(keys, opts && opts.check);
    const v = await _fd(title, fields.concat(dyFields(z, keys)), o2); if (!v) return v;
    const k = v.dyT || keys[0]; DY_NEXT = { t: k, ref: DY_NEEDTXT.indexOf(k) >= 0 ? '' : (v.dyR || ''), text: v.dyN || '', by: S.person, at: nowStr(), ts: Date.now() };
    delete v.dyT; delete v.dyR; delete v.dyN; setTimeout(() => { if (DY_NEXT && Date.now() - DY_NEXT.ts > 1500) DY_NEXT = null; }, 2000); return v;
  }; }
  const dyStore = z => (z.dy = z.dy || {});
  const DY_ID = /\b((?:IE|KZ|CI|ST|IT|DY|AD|OL)-[0-9A-Za-z/]+)/;
  { const _au = audit; audit = function (action, entity, detail, zc) {
    if (DY_NEXT && action === 'create') { try { const z = zc && S.db.zones[zc] ? S.db.zones[zc] : Z(); let id = (String(entity).match(DY_ID) || [])[1];
      if (!id && /^duyuru$/.test(String(entity)) && z.announcements && z.announcements[0]) id = z.announcements[0].id;
      if (id && z) { const b = DY_NEXT; DY_NEXT = null; delete b.ts; dyStore(z)[id] = b; const a = Array.prototype.slice.call(arguments); a[2] = (detail || '') + ' · ' + t('dayanak') + ': ' + dyLabel(z, b, true); return _au.apply(this, a); } } catch (e) { /* sessiz */ } }
    return _au.apply(this, arguments); }; }
  // Otomatik açılan kayıtların dayanağı kaynağından çıkarılır
  function dyDerive(z, id) {
    try {
      const o = id.indexOf('IE-') === 0 && z.orders.find(x => x.id === id);
      if (o) { if (o.faultId) return { t: 'ariza', ref: o.faultId }; const rq = (z.requests || []).find(r => r.orderId === id); if (rq) return { t: 'talep', ref: rq.id };
        if (o.type === 'periyodik' || o.type === 'kontrol' || /bakım/i.test(o.title)) return { t: 'bakim', ref: o.ref || '', text: o.type === 'kontrol' && !o.ref ? o.title : '' }; if (/^Alarm/.test(o.title)) return { t: 'alarm', ref: '', text: o.title };
        if (/OSOS|Kaçak/i.test(o.title)) return { t: 'sayac', ref: '', text: o.title }; if (/[Ff]iber|IOT-|bağlantı/i.test(o.title)) return { t: 'dijital', ref: '', text: o.title };
        if (o.type === 'talep' || /Kongre|Şarj|şarj/.test(o.title)) return { t: 'hizmet', ref: '', text: o.title }; return null; }
      const p = id.indexOf('KZ-') === 0 && z.permits.find(x => x.id === id); if (p) return p.insProj ? { t: 'proje', ref: p.insProj } : null;
      if (id.indexOf('CI-') === 0) { const c = osS(z).pm.find(x => x.id === id); return c && c.insProj ? { t: 'proje', ref: c.insProj } : null; }
      if (id.indexOf('DY-') === 0) { const a = (z.announcements || []).find(x => x.id === id); return a && a.ref ? { t: /^KZ-/.test(a.ref) ? 'kazi' : /^IE-/.test(a.ref) ? 'isemri' : 'elle', ref: /^(KZ|IE)-/.test(a.ref) ? a.ref : '', text: /^(KZ|IE)-/.test(a.ref) ? '' : a.ref } : null; }
    } catch (e) { /* sessiz */ }
    return null;
  }
  const dyOf = (z, id) => dyStore(z)[id] || dyDerive(z, id);
  function dyLabel(z, b, plain) { const T = DY_T[b.t] || DY_T.elle; return t(T[0]) + (b.ref ? ' ' + b.ref : '') + (b.text ? ' · ' + short(b.text, plain ? 80 : 40) : ''); }
  const dyGo = b => { const T = DY_T[b.t]; if (!T || !T[1] || !pageOK(T[1]) || !menuOK(T[1])) return null; return () => { if (b.t === 'talimat') S.mdTab = 'tal'; if (b.t === 'karar') S.mdTab = 'kar'; S.page = T[1]; S.sel = null; render(); }; };
  window.__dyOf = (id) => { const z = Z(); return z ? dyOf(z, id) : null; };
  // Ekranda kayıt numarasının altına dayanak satırı
  const DY_SHOW = /^(?:\d+\.\s*)?((?:IE|KZ|CI|ST|IT|DY|AD)-[0-9A-Za-z/]+)$/;
  function dyDecorate(root) {
    const z = Z(); if (!z || !root) return;
    root.querySelectorAll('.mono').forEach(el => { const m = el.textContent.trim().match(DY_SHOW); if (!m) return; const host = el.tagName === 'TD' ? el : el.parentElement; if (!host || host.querySelector(':scope > .dyline') || (host.nextElementSibling && host.nextElementSibling.classList.contains('dyline'))) return;
      const b = dyOf(z, m[1]), go = b && dyGo(b);
      const line = h('div', { class: 'dyline small ' + (b ? '' : 'muted') }, h('span', null, t('Dayanak') + ': '), b ? (go ? h('a', { href: '#', onclick: ev => { ev.preventDefault(); go(); } }, dyLabel(z, b)) : h('span', null, dyLabel(z, b))) : h('span', null, t('kayıtlı değil (v167 öncesi)')));
      if (el.tagName === 'TD' || el.tagName === 'SPAN' && el.parentElement && el.parentElement.tagName === 'DIV' && el.parentElement.parentElement && el.parentElement.parentElement.tagName === 'TD') (el.tagName === 'TD' ? el : el.parentElement).appendChild(line);
      else host.insertAdjacentElement('afterend', line); });
  }
  { const _r = render; render = function () { const x = _r.apply(this, arguments); try { if (S.view === 'app') dyDecorate(document.querySelector('main')); } catch (e) { /* sessiz */ } return x; }; }
  { const st = document.createElement('style'); st.textContent = '.dyline { margin-top: .15rem; color: var(--muted); font-size: .78rem; line-height: 1.25; } .dyline a { color: var(--accent, #1f6fb2); text-decoration: none; } .dyline a:hover { text-decoration: underline; } .wo .dyline { margin: .1rem 0 .2rem; }'; document.head.appendChild(st); }
  // İş emri: elle açılanda dayanak formdan; diğerlerinde kaynaktan
  { const _co = createOrder; createOrder = function (z, o) { const w = _co.apply(this, arguments); try { if (!dyStore(z)[w.id]) { const b = dyDerive(z, w.id); if (b) dyStore(z)[w.id] = Object.assign({ by: S.person, at: nowStr() }, b); } } catch (e) { /* sessiz */ } return w; }; }

  // ----- Telefonla bildirim -----
  { const _cf = createFault; createFault = function (z, o) { const f = _cf.apply(this, arguments); const c = o && o.call;
    if (c) { f.reporterId = c.reporter ? +c.reporter : null; f.takenBy = S.person; f.urgent = c.urgent === 'acil';
      if (f.channel === 'Telefon') { f.caller = c.caller || ''; f.phone = c.phone || ''; if (c.callAt) { f.callAt = String(c.callAt).replace('T', ' ').slice(0, 16); f.at = f.callAt; } }
      audit('update', 'arıza ' + f.id, (f.channel === 'Telefon' ? t('telefonla') + ': ' + (f.caller || '—') + ' ' + (f.phone || '') + ' · ' : '') + t('kaydı alan') + ': ' + S.person + (f.urgent ? ' · ' + t('ACİL') : ''), z.code);
      if (f.reporterId) try { notify(z, 'Portal', f.reporterId, t('Bildiriminiz kayda alındı') + ': ' + f.id + (f.channel === 'Telefon' ? ' (' + t('telefonla') + ')' : '') + ' · ' + short(f.desc, 60)); } catch (e) { /* sessiz */ }
      if (f.urgent) setTimeout(() => { try { toast(f.id + ' ' + t('ACİL olarak kaydedildi; operasyon merkezi, mühendis ve bölge müdürü uyarıldı'), 'warn'); } catch (e) { /* sessiz */ } }, 50); }
    return f; }; }
  RB_RULES.unshift({ k: 'acil', label: 'Acil arıza bildirimi', cond: 'Acil işaretli, kapanmamış arıza', thr: null, unit: '', to: ['dispatcher', 'engineer', 'zone_admin'], page: 'faults', tg: true, ev: 'fault',
    run: z => (z.faults || []).filter(f => f.urgent && f.status !== 'cozuldu').map(f => ({ key: f.id + '-acil', text: f.id + ' · ' + t('ACİL') + ' · ' + (f.reporter || '') + (f.caller ? ' · ' + f.caller + ' ' + (f.phone || '') : '') + ' · ' + short(f.desc, 50) })) });
  // Firma portalında telefonla bildirdikleri
  { const _cr = coRequests; coRequests = function (z, c, rows) { const v = _cr.apply(this, arguments);
    try { const L = z.faults.filter(f => f.reporterId === c.id || (!f.reporterId && f.reporter === c.name)); if (L.length) v.appendChild(h('div', null, h('h3', null, t('Telefonla ve diğer kanallardan bildirdiğiniz arızalar')),
      table([{ label: 'No', key: 'id', mono: true }, { label: 'Zaman', key: 'at' }, { label: 'Kanal', render: f => f.channel + (f.caller ? ' · ' + f.caller : '') }, { label: 'Konu', render: f => short(f.desc, 60) },
        { label: 'Durum', render: f => h('span', null, badge(FAULT_ST[f.status], 'fs-' + f.status), f.urgent ? badge(t('Acil'), 'is-overdue') : null) }, { label: 'İş emri', render: f => f.orderId || '—' }], L))); } catch (e) { /* sessiz */ }
    return v; }; }

  // ----- Kayıtlı veri: telefon örneği ve iş emirlerinin dayanağı geriye dönük -----
  function v167Migrate(db) { if (!db || db.v167flag) return; db.v167flag = 1;
    try { Object.values(db.zones || {}).forEach(z => {
      const f = (z.faults || []).find(x => x.id === 'AR-101' && x.channel === 'Telefon'), c = (z.companies || []).find(x => x.status === 'active');
      if (f && c && !f.caller) { f.reporter = c.name; f.reporterId = c.id; f.caller = 'Rustam Aliyev (' + t('vardiya amiri') + ')'; f.phone = '+998 90 312 45 67'; f.takenBy = 'Javlon Mirzayev'; f.urgent = true; }
      (z.orders || []).forEach(o => { const s = z.dy = z.dy || {}; if (!s[o.id]) { const b = dyDerive(z, o.id); if (b) s[o.id] = Object.assign({ by: 'v167', at: '' }, b); } }); }); } catch (e) { /* sessiz */ } }
  { const _dl = doLogin; doLogin = function () { try { v167Migrate(S.db); } catch (e) { /* sessiz */ } return _dl.apply(this, arguments); }; }
  try { v167Migrate(S.db); } catch (e) { /* sessiz */ }

  const TR167 = {
    'Arayan kişi': ['Caller', 'Звонивший', 'Qoʻngʻiroq qilgan'], 'Arayan telefon': ['Caller phone', 'Телефон звонившего', 'Qoʻngʻiroq qilgan telefon'], 'Arama saati': ['Call time', 'Время звонка', 'Qoʻngʻiroq vaqti'],
    'Aciliyet': ['Urgency', 'Срочность', 'Shoshilinchlik'], 'Normal': ['Normal', 'Обычная', 'Oddiy'], 'Acil: can veya mal güvenliği': ['Urgent: life or property at risk', 'Срочно: угроза жизни или имуществу', 'Shoshilinch: hayot yoki mulk xavfi'],
    'Telefonla gelen bildirimde arayan kişi ve telefon numarası zorunlu.': ['For a phone report, caller name and phone number are required.', 'Для звонка обязательны имя и номер звонившего.', 'Telefon xabarida qoʻngʻiroq qilgan kishi va raqam majburiy.'],
    'Dayanak': ['Basis', 'Основание', 'Asos'], 'Dayanak kaydı': ['Basis record', 'Запись-основание', 'Asos yozuvi'], 'Dayanak açıklaması (elle ve alarmda zorunlu)': ['Basis note (required for manual and alarm)', 'Пояснение основания (обязательно для ручного и тревоги)', 'Asos izohi (qoʻlda va signalda majburiy)'],
    'Arıza kaydı': ['Fault record', 'Запись аварии', 'Nosozlik yozuvi'], 'Firma talebi': ['Company request', 'Запрос компании', 'Firma soʻrovi'], 'Bakım planı / varlık': ['Maintenance plan / asset', 'План ТО / актив', 'Texnik xizmat rejasi / aktiv'],
    'Müdürlük kararı': ['Directorate decision', 'Решение дирекции', 'Direksiya qarori'], 'Yönetim kurulu kararı': ['Board decision', 'Решение совета', 'Kengash qarori'], 'İnşaat projesi': ['Construction project', 'Строительный проект', 'Qurilish loyihasi'],
    'Canlı izleme alarmı': ['Live monitoring alarm', 'Тревога мониторинга', 'Jonli kuzatuv signali'], 'Sayaç ve kayıp-kaçak': ['Meters and losses', 'Счётчики и потери', 'Hisoblagich va yoʻqotish'], 'Hizmet talebi': ['Service request', 'Заявка на услугу', 'Xizmat soʻrovi'],
    'Tatbikat planı': ['Drill plan', 'План учений', 'Mashq rejasi'], 'Elle (gerekçeli)': ['Manual (with reason)', 'Вручную (с обоснованием)', 'Qoʻlda (asosli)'], 'Kayıt seçilmez, açıklama yazın': ['No record; write a note', 'Без записи; напишите пояснение', 'Yozuv tanlanmaydi; izoh yozing'],
    'Bu türde kayıt yok': ['No records of this type', 'Нет записей этого типа', 'Bu turda yozuv yoʻq'], 'Bu dayanak türünde en az 10 karakterlik açıklama zorunlu.': ['This basis type needs a note of at least 10 characters.', 'Для этого основания нужно пояснение не короче 10 символов.', 'Bu asos turida kamida 10 belgilik izoh majburiy.'],
    'Dayanak kaydını seçin ya da dayanak türünü "Elle (gerekçeli)" yapıp gerekçe yazın.': ['Choose the basis record, or set the type to "Manual (with reason)" and write the reason.', 'Выберите запись-основание или укажите «Вручную» и напишите обоснование.', 'Asos yozuvini tanlang yoki turini “Qoʻlda (asosli)” qilib sabab yozing.'],
    'kayıtlı değil (v167 öncesi)': ['not recorded (before v167)', 'не указано (до v167)', 'kiritilmagan (v167 dan oldin)'], 'dayanak': ['basis', 'основание', 'asos'], 'telefonla': ['by phone', 'по телефону', 'telefon orqali'], 'kaydı alan': ['taken by', 'принял', 'qabul qilgan'],
    'ACİL': ['URGENT', 'СРОЧНО', 'SHOSHILINCH'], 'Acil': ['Urgent', 'Срочно', 'Shoshilinch'], 'Acil arıza bildirimi': ['Urgent fault report', 'Срочное сообщение об аварии', 'Shoshilinch nosozlik xabari'], 'Acil işaretli, kapanmamış arıza': ['Open fault marked urgent', 'Открытая авария с отметкой «срочно»', 'Shoshilinch belgilangan ochiq nosozlik'],
    'ACİL olarak kaydedildi; operasyon merkezi, mühendis ve bölge müdürü uyarıldı': ['recorded as URGENT; operations centre, engineer and zone director alerted', 'записано как СРОЧНОЕ; оповещены диспетчерская, инженер и директор зоны', 'SHOSHILINCH deb yozildi; operatsiya markazi, muhandis va hudud direktori ogohlantirildi'],
    'Bildiriminiz kayda alındı': ['Your report has been recorded', 'Ваше сообщение зарегистрировано', 'Xabaringiz qayd etildi'], 'Telefonla ve diğer kanallardan bildirdiğiniz arızalar': ['Faults you reported by phone and other channels', 'Аварии, о которых вы сообщили по телефону и другим каналам', 'Telefon va boshqa kanallar orqali bildirgan nosozliklaringiz'],
    'vardiya amiri': ['shift supervisor', 'начальник смены', 'smena boshligʻi'], 'kaydı alan:': ['taken by:', 'принял:', 'qabul qilgan:']
  }; Object.keys(TR167).forEach(k => { if (!I18N[k]) I18N[k] = TR167[k]; });
}
