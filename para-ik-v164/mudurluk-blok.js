// ===== v164 · 13.12.2026 · Müdürlük: karar defteri (olur), iç talimat, vekâlet (fabriq: "bölge müdürlüğünün yönetimi olur, kararları, karar defteri olur", kart: "Üçünü de ekle") =====
{
  NAV.push(['Genel', 'mudurluk', 'mudurluk', 'Müdürlük']);
  NAV_ICON.mudurluk = 'file';
  { const g = YP_GROUPS.find(x => x[0] === 'Genel'); if (g && g[1].indexOf('mudurluk') < 0) { g[1].push('mudurluk'); g[1].forEach((k, i) => { YP_KEY2G[k] = ['Genel', YP_GROUPS.indexOf(g), i]; }); } }
  const MD_OUT = ['company', 'contractor', 'investor', 'partner', 'co_staff'];
  const mdPermOf = b => b === 'zone_admin' ? 'rwa' : MD_OUT.indexOf(b) >= 0 ? null : 'r';
  function mdPerm() { try {
    TENANT_ROLES.concat(['energy_u', 'license', 'green', 'digitr', 'commerce', 'congress', 'social', 'cluster_c']).forEach(r => { const p = PERM[r], v = mdPermOf(r); if (p && typeof p === 'object' && v && p.mudurluk === undefined) p.mudurluk = v; });
    Object.keys(S.db.zones).forEach(c => { const rd = S.db.zones[c].roleDefs || {}; Object.keys(rd).forEach(k => { const d = rd[k], v = d && mdPermOf(d.base || k); if (v && d.perms && d.perms.mudurluk === undefined) d.perms.mudurluk = v; }); });
  } catch (e) { /* sessiz */ } }
  mdPerm();

  const mdUnits = z => Object.keys(z.roleDefs || {}).filter(k => { const d = z.roleDefs[k]; return d && MD_OUT.indexOf(d.base) < 0 && d.base !== 'zone_admin'; });
  const mdStaff = z => S.db.users.filter(u => u.zone === z.code && u.active && mdUnits(z).indexOf(u.role) >= 0);
  const mdBoss = z => S.db.users.find(u => u.zone === z.code && u.active && (z.roleDefs[u.role] || {}).base === 'zone_admin');
  function mdS(z) {
    z.ops = z.ops || {}; if (z.ops.mud && z.ops.mud.v === 1) return z.ops.mud;
    const b = mdBoss(z), st = mdStaff(z), pick = r => st.find(u => u.role === r) || st[0], dep = pick('dispatcher') || pick('engineer');
    const by = b ? b.name : 'Bölge müdürü', y = String(TODAY.getFullYear());
    z.ops.mud = { v: 1, seq: { k: 4, t: 4 },
      kar: [['Aidat borcu 90 günü geçen firmalara ikinci ihtar yazısı gönderilir.', 'Yönetim kurulu kararı', 'finance', 'uygulandi', -35, -12],
        ['Yangın tatbikatı 20 gün içinde bütün birimlerin katılımıyla yapılır.', 'Bölge nizomu', 'dispatcher', 'yururluk', -20, 0],
        ['Kış dönemi için yol tuzlama ve kar temizleme vardiya planı yürürlüğe konur.', 'Genel müdür talimatı', 'engineer', 'yururluk', -9, 0]]
        .map((d, i) => ({ no: 'MK-' + y + '/' + (i + 1), date: addDays(d[4]), text: d[0], basis: d[1], unit: d[2], due: addDays(d[4] + 30), status: d[3], by, sign: addDays(d[4]), done: d[5] ? { at: addDays(d[5]), by: (pick(d[2]) || {}).name || '', note: 'Yazılar gönderildi, alındı belgeleri evrakta.' } : null })),
      tal: [['Kuzey kapı aydınlatması', 'Kuzey kapıdaki 4 aydınlatma direği arızalı. Cuma gününe kadar onarılsın, fotoğrafla bildirin.', 'engineer', 3, 'acik', null],
        ['Aralık aidat tahsilatı', 'Ayın 25\'ine kadar ödenmeyen aidatları firma bazında bana listeleyin.', 'finance', 12, 'acik', null],
        ['Yangın tatbikatı hazırlığı', 'Tatbikat senaryosu ve toplanma noktaları hazırlansın.', 'dispatcher', -4, 'yanit', 'Senaryo hazır, toplanma noktaları haritada işaretlendi.']]
        .map((d, i) => ({ no: 'IT-' + y + '/' + (i + 1), date: addDays(-6 + i), subject: d[0], text: d[1], unit: d[2], due: addDays(d[3]), status: d[4], by, reads: d[4] === 'yanit' ? { [(pick(d[2]) || {}).id]: addDays(-5) } : {}, reply: d[5] ? { text: d[5], at: addDays(-2), by: (pick(d[2]) || {}).name || '' } : null })),
      vek: b && dep ? [{ id: 1, from: b.id, to: dep.id, start: addDays(-75), end: addDays(-68), reason: 'Yurtdışı görev', scope: 'Bütün onay yetkileri', status: 'bitti', by: b.name, at: addDays(-80) },
        { id: 2, from: b.id, to: dep.id, start: addDays(18), end: addDays(28), reason: 'Yıllık izin', scope: 'Bütün onay yetkileri', status: 'aktif', by: b.name, at: addDays(-1) }] : [] };
    return z.ops.mud;
  }
  const uName = id => (S.db.users.find(u => u.id === id) || {}).name || '—';
  const vekNow = (M, uid) => (M.vek || []).find(v => v.status === 'aktif' && v.to === uid && v.start <= todayS && v.end >= todayS);
  const mergeP = (a, b) => { const o = Object.assign({}, a); Object.keys(b || {}).forEach(k => { const s = (o[k] || '') + (b[k] || ''); o[k] = Array.from(new Set(s.split(''))).join(''); }); return o; };

  const vekMenu = (own, bd, r) => { const om = own ? (own.menu || menuDefault(own.base)) : menuDefault(r), bm = bd ? (bd.menu || menuDefault(bd.base)) : null;
    return !bm || !om ? NAV.map(n => n[1]) : Array.from(new Set(om.concat(bm))); };
  { const _mo = menuOK; menuOK = function (page) { return page === 'mudurluk' ? can('mudurluk', 'r') : _mo(page); }; }
  // Vekâlet: vekil girişte müdürün yetkilerini kendi yetkilerine ekler (kayda girmeyen geçici rol)
  { const _dl = doLogin; doLogin = function () { mdPerm(); S.vekFor = null; const e = _dl.apply(this, arguments); if (e) return e;
    try { const z = S.db.zones[S.zone], u = myUser(), M = z && u && z.ops && z.ops.mud, v = M && vekNow(M, u.id), boss = v && S.db.users.find(x => x.id === v.from);
      if (v && boss) { const own = z.roleDefs[u.role], bd = z.roleDefs[boss.role];
        Object.defineProperty(z.roleDefs, '_vekil', { value: { label: ((own && own.label) || u.role) + ' · ' + t('müdür vekili'), base: own ? own.base : u.role, builtin: true, locked: true, perms: mergeP(own && own.perms, bd && bd.perms), menu: vekMenu(own, bd, u.role) }, enumerable: false, configurable: true, writable: true });
        S.roleKey = '_vekil'; S.vekFor = { id: boss.id, name: boss.name, end: v.end }; audit('login', 'vekâlet', u.name + ' · ' + boss.name + ' adına vekâleten (' + v.start + ' – ' + v.end + ')');
        setTimeout(() => { try { toast(t('Bugün') + ' ' + boss.name + ' ' + t('adına vekâleten çalışıyorsunuz') + ' (' + v.end + ')', 'ok'); } catch (x) { /* sessiz */ } }, 300); }
    } catch (x) { /* sessiz */ } return e; }; }
  { const _au = audit; audit = function (action, entity, detail) { const a = Array.prototype.slice.call(arguments); if (S.vekFor && action !== 'login') a[2] = (detail || '') + ' · ' + t('vekâleten') + ': ' + S.vekFor.name; return _au.apply(this, a); }; }

  const KR_ST = { yururluk: ['Yürürlükte', 'ps-devam'], uygulandi: ['Uygulandı', 'is-paid'], iptal: ['İptal edildi', ''] };
  const IT_ST = { acik: ['Açık', 'ps-talep'], yanit: ['Yanıtlandı', 'ps-devam'], kapandi: ['Kapandı', 'is-paid'] };
  const VK_ST = { aktif: ['Geçerli', 'ps-devam'], bitti: ['Bitti', 'is-paid'], iptal: ['İptal edildi', ''] };
  const late = d => d && d < todayS;
  PAGES.mudurluk = function () {
    const z = Z(), M = mdS(z), u = myUser() || {}, myUnit = u.role, boss = can('mudurluk', 'a'), uid = u.id;
    const unitOpts = mdUnits(z).map(k => ({ value: k, label: roleLabel(k, z) })), staff = mdStaff(z);
    const myT = M.tal.filter(x => boss || x.unit === myUnit), unread = myT.filter(x => x.status === 'acik' && !(x.reads || {})[uid]).length;
    const myV = M.vek.filter(v => boss || v.to === uid || v.from === uid);
    const tabs = [['kar', 'Karar defteri'], ['tal', boss ? 'İç talimatlar' : 'Bana gelen talimatlar', boss ? M.tal.filter(x => x.status === 'yanit').length : unread]];
    if (myV.length || boss) tabs.push(['vek', 'Vekâlet']);
    const [tab, seg] = v8seg('mdTab', tabs);
    const unitB = k => h('span', { class: 'small' }, roleLabel(k, z));
    const newKar = async () => { const v = await formDialog('Müdürlük kararı (olur)', [{ key: 'text', label: 'Karar', type: 'textarea', required: true }, { key: 'basis', label: 'Dayanak', type: 'select', options: ['Bölge nizomu', 'Yönetim kurulu kararı', 'Genel müdür talimatı', 'Mevzuat (ZRU-604)', 'Müdürlük yetkisi'].map(x => ({ value: x, label: x })) },
        { key: 'unit', label: 'Uygulayacak birim', type: 'select', options: unitOpts }, { key: 'due', label: 'Uygulama tarihi', type: 'date', value: addDays(30) }], { submit: 'E-IMZO ile imzala ve kaydet' }); if (!v) return;
      const k = { no: 'MK-' + TODAY.getFullYear() + '/' + (M.seq.k++), date: todayS, text: v.text, basis: v.basis || 'Müdürlük yetkisi', unit: v.unit || unitOpts[0].value, due: v.due || addDays(30), status: 'yururluk', by: S.vekFor ? u.name + ' (' + t('vekâleten') + ')' : S.person, sign: todayS, done: null };
      M.kar.unshift(k); audit('create', 'müdürlük kararı ' + k.no, k.text.slice(0, 80)); toast(k.no + ' ' + t('karar defterine işlendi'), 'ok'); render(); };
    const doneKar = async k => { const v = await formDialog(t('Uygulandı') + ' · ' + k.no, [{ key: 'note', label: 'Ne yapıldı', type: 'textarea', required: true }], { submit: 'Kaydet' }); if (!v) return;
      k.status = 'uygulandi'; k.done = { at: todayS, by: S.person, note: v.note }; audit('update', 'müdürlük kararı ' + k.no, 'uygulandı'); toast(t('Karar uygulandı olarak işlendi'), 'ok'); render(); };
    const cancelKar = async k => { const v = await formDialog(t('Kararı iptal et') + ' · ' + k.no, [{ key: 'why', label: 'İptal gerekçesi', type: 'textarea', required: true }], { submit: 'İptal et' }); if (!v) return;
      k.status = 'iptal'; k.done = { at: todayS, by: S.person, note: v.why }; audit('update', 'müdürlük kararı ' + k.no, 'iptal: ' + v.why); render(); };
    const newTal = async () => { const v = await formDialog('İç talimat', [{ key: 'unit', label: 'Birim', type: 'select', options: unitOpts }, { key: 'subject', label: 'Konu', required: true }, { key: 'text', label: 'Talimat', type: 'textarea', required: true }, { key: 'due', label: 'Son tarih', type: 'date', value: addDays(7) }], { submit: 'Gönder' }); if (!v) return;
      const x = { no: 'IT-' + TODAY.getFullYear() + '/' + (M.seq.t++), date: todayS, subject: v.subject, text: v.text, unit: v.unit || unitOpts[0].value, due: v.due || addDays(7), status: 'acik', by: S.person, reads: {}, reply: null };
      M.tal.unshift(x); audit('create', 'iç talimat ' + x.no, roleLabel(x.unit, z) + ' · ' + x.subject); toast(t('Talimat birime gönderildi'), 'ok'); render(); };
    const readT = x => { x.reads = x.reads || {}; x.reads[uid] = todayS; audit('update', 'iç talimat ' + x.no, 'okundu'); render(); };
    const replyT = async x => { const v = await formDialog(t('Yanıtla') + ' · ' + x.no, [{ key: 'text', label: 'Yanıt', type: 'textarea', required: true }], { submit: 'Gönder' }); if (!v) return;
      x.reads = x.reads || {}; x.reads[uid] = x.reads[uid] || todayS; x.reply = { text: v.text, at: todayS, by: S.person }; x.status = 'yanit'; audit('update', 'iç talimat ' + x.no, 'yanıtlandı'); toast(t('Yanıt müdüre gitti'), 'ok'); render(); };
    const closeT = x => { x.status = 'kapandi'; audit('update', 'iç talimat ' + x.no, 'kapatıldı'); render(); };
    const newVek = async () => { const v = await formDialog('Vekâlet ver', [{ key: 'to', label: 'Vekil', type: 'select', options: staff.map(s => ({ value: String(s.id), label: s.name + ' · ' + roleLabel(s.role, z) })) }, { key: 'start', label: 'Başlangıç', type: 'date', value: todayS, required: true }, { key: 'end', label: 'Bitiş', type: 'date', value: addDays(7), required: true },
        { key: 'reason', label: 'Gerekçe', type: 'select', options: ['Yıllık izin', 'Hastalık izni', 'Yurtdışı görev', 'Eğitim', 'Diğer'].map(x => ({ value: x, label: x })) }], { submit: 'Vekâlet ver' }); if (!v) return;
      if (v.end < v.start) { toast(t('Bitiş tarihi başlangıçtan önce olamaz'), 'warn'); return; }
      const to = staff.find(s => String(s.id) === String(v.to)) || staff[0]; if (!to) return;
      const x = { id: M.vek.reduce((a, y) => Math.max(a, y.id), 0) + 1, from: uid, to: to.id, start: v.start, end: v.end, reason: v.reason || 'Yıllık izin', scope: 'Bütün onay yetkileri', status: 'aktif', by: S.person, at: todayS };
      M.vek.unshift(x); audit('create', 'vekâlet', to.name + ' · ' + x.start + ' – ' + x.end + ' · ' + x.reason); toast(t('Vekâlet verildi; vekil bu tarihlerde girişte müdür yetkileriyle çalışır'), 'ok'); render(); };
    const endVek = v => { v.status = v.start > todayS ? 'iptal' : 'bitti'; if (v.status === 'bitti') v.end = todayS; audit('update', 'vekâlet', uName(v.to) + ' · ' + (v.status === 'iptal' ? 'iptal edildi' : 'erken bitirildi')); render(); };
    let body;
    if (tab === 'kar') body = h('div', null, h('p', { class: 'muted small' }, 'Bölge müdürünün numaralı kararları (olur). Her karar E-IMZO ile imzalanır, dayanağı ve uygulayacak birimi yazılır; birim uygulayınca kapanır. Yönetim kurulu kararları Raporlar › Yönetim kurulu\'ndadır.'),
      can('mudurluk', 'w') ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: newKar }, '+ Karar')) : null,
      table([{ label: 'No', render: k => h('div', null, h('span', { class: 'mono notr' }, k.no), h('div', { class: 'small muted' }, k.date)) }, { label: 'Karar', render: k => h('div', { style: 'max-width:34rem;white-space:normal' }, h('b', null, k.text), h('div', { class: 'small muted' }, t('Dayanak') + ': ' + t(k.basis) + ' · ' + t('E-IMZO') + ': ' + k.by + ' · ' + k.sign), k.done ? h('div', { class: 'small' }, (k.status === 'iptal' ? t('İptal gerekçesi') : t('Uygulama')) + ': ' + k.done.note + ' (' + k.done.by + ', ' + k.done.at + ')') : null) },
        { label: 'Birim', render: k => unitB(k.unit) }, { label: 'Uygulama tarihi', render: k => h('span', { class: k.status === 'yururluk' && late(k.due) ? 'bad' : '' }, k.due) }, { label: 'Durum', render: k => badge(t(KR_ST[k.status][0]), KR_ST[k.status][1]) },
        { label: '', render: k => k.status !== 'yururluk' ? null : h('span', { class: 'toolbar nomargin' }, boss || k.unit === myUnit ? h('button', { class: 'small-btn primary', onclick: () => doneKar(k) }, 'Uygulandı') : null, boss ? h('button', { class: 'small-btn', onclick: () => cancelKar(k) }, 'İptal') : null) }], M.kar.slice().sort((a, b) => b.date.localeCompare(a.date) || b.no.localeCompare(a.no, undefined, { numeric: true })), 'Karar yok'));
    else if (tab === 'tal') body = h('div', null, h('p', { class: 'muted small' }, boss ? 'Birimlere süreli yazılı talimat. Birim "Okudum" der ve yanıt yazar; yanıtı görünce kapatırsınız.' : 'Bölge müdüründen biriminize gelen talimatlar. Okuduğunuzu işaretleyin, işi bitirince yanıt yazın.'),
      boss ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: newTal }, '+ Talimat')) : null,
      table([{ label: 'No', render: x => h('div', null, h('span', { class: 'mono notr' }, x.no), h('div', { class: 'small muted' }, x.date)) }, { label: 'Talimat', render: x => h('div', { style: 'max-width:30rem;white-space:normal' }, h('b', null, x.subject), h('div', { class: 'small' }, x.text), x.reply ? h('div', { class: 'small muted' }, t('Yanıt') + ' (' + x.reply.by + ', ' + x.reply.at + '): ' + x.reply.text) : null) },
        { label: 'Birim', render: x => unitB(x.unit) }, { label: 'Son tarih', render: x => h('span', { class: x.status === 'acik' && late(x.due) ? 'bad' : '' }, x.due) },
        { label: 'Durum', render: x => { const r = Object.keys(x.reads || {}); return h('div', null, badge(t(IT_ST[x.status][0]), IT_ST[x.status][1]), h('div', { class: 'small muted' }, r.length ? t('okudu') + ': ' + r.map(i => uName(+i)).join(', ') : t('okunmadı'))); } },
        { label: '', render: x => boss ? (x.status !== 'kapandi' ? h('button', { class: 'small-btn' + (x.status === 'yanit' ? ' primary' : ''), onclick: () => closeT(x) }, 'Kapat') : null)
          : x.status === 'acik' ? h('span', { class: 'toolbar nomargin' }, !(x.reads || {})[uid] ? h('button', { class: 'small-btn', onclick: () => readT(x) }, 'Okudum') : null, h('button', { class: 'small-btn primary', onclick: () => replyT(x) }, 'Yanıtla')) : null }], myT.slice().sort((a, b) => b.date.localeCompare(a.date)), 'Talimat yok'));
    else body = h('div', null, h('p', { class: 'muted small' }, 'Müdür izindeyken onay yetkisi tarih aralığıyla vekile geçer. Vekil bu tarihlerde girişte müdürün yetkilerini de alır; yaptığı her işlem denetim izine "vekâleten" diye yazılır.'),
      S.vekFor ? h('div', { class: 'msg ok' }, t('Bugün') + ' ' + S.vekFor.name + ' ' + t('adına vekâleten çalışıyorsunuz') + ' (' + S.vekFor.end + ')') : null,
      boss && !S.vekFor ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: newVek }, '+ Vekâlet ver')) : null,
      table([{ label: 'Vekâlet veren', render: v => uName(v.from) }, { label: 'Vekil', render: v => h('b', null, uName(v.to)) }, { label: 'Tarih', render: v => v.start + ' – ' + v.end }, { label: 'Gerekçe', render: v => t(v.reason) }, { label: 'Kapsam', render: v => h('span', { class: 'small' }, t(v.scope)) },
        { label: 'Durum', render: v => v.status === 'aktif' && v.start <= todayS && v.end >= todayS ? badge(t('Şu an geçerli'), 'ps-devam') : v.status === 'aktif' && v.start > todayS ? badge(t('Planlandı'), 'ps-talep') : v.status === 'aktif' ? badge(t('Bitti'), 'is-paid') : badge(t(VK_ST[v.status][0]), VK_ST[v.status][1]) },
        { label: '', render: v => boss && !S.vekFor && v.status === 'aktif' && v.end >= todayS ? h('button', { class: 'small-btn', onclick: () => endVek(v) }, v.start > todayS ? 'İptal' : 'Bitir') : null }], myV, 'Vekâlet yok'));
    return h('div', null, opHead('Müdürlük', z.name + ' · ' + t('müdürlük kararları, iç talimatlar ve vekâlet')), seg, body);
  };
  { const _nc = navCount; navCount = function (z, pg) { if (pg === 'mudurluk') { try { const zz = z || Z(), M = mdS(zz), u = myUser() || {};
      return can('mudurluk', 'a') ? M.tal.filter(x => x.status === 'yanit').length : M.tal.filter(x => x.unit === u.role && x.status === 'acik' && !(x.reads || {})[u.id]).length; } catch (e) { return 0; } } return _nc.apply(this, arguments); }; }
  const TR164M = {
    'Müdürlük': ['Directorate', 'Дирекция', 'Direksiya'], 'Karar defteri': ['Decision register', 'Книга решений', 'Qarorlar daftari'], 'İç talimatlar': ['Internal instructions', 'Внутренние распоряжения', 'Ichki koʻrsatmalar'], 'Bana gelen talimatlar': ['Instructions to me', 'Мои распоряжения', 'Menga kelgan koʻrsatmalar'], 'Vekâlet': ['Delegation', 'Замещение', 'Vakolat'],
    'müdürlük kararları, iç talimatlar ve vekâlet': ['directorate decisions, internal instructions and delegation', 'решения дирекции, внутренние распоряжения и замещение', 'direksiya qarorlari, ichki koʻrsatmalar va vakolat'],
    '+ Karar': ['+ Decision', '+ Решение', '+ Qaror'], '+ Talimat': ['+ Instruction', '+ Распоряжение', '+ Koʻrsatma'], '+ Vekâlet ver': ['+ Delegate', '+ Назначить замещающего', '+ Vakolat berish'], 'Vekâlet ver': ['Delegate', 'Назначить замещающего', 'Vakolat berish'],
    'Müdürlük kararı (olur)': ['Directorate decision', 'Решение дирекции', 'Direksiya qarori'], 'E-IMZO ile imzala ve kaydet': ['Sign with E-IMZO and save', 'Подписать E-IMZO и сохранить', 'E-IMZO bilan imzolash va saqlash'], 'Uygulayacak birim': ['Responsible unit', 'Исполнитель', 'Ijrochi boʻlim'], 'Uygulama tarihi': ['Due date', 'Срок исполнения', 'Ijro muddati'], 'Dayanak': ['Basis', 'Основание', 'Asos'],
    'Yürürlükte': ['In force', 'Действует', 'Amalda'], 'Uygulandı': ['Implemented', 'Исполнено', 'Bajarildi'], 'İptal edildi': ['Cancelled', 'Отменено', 'Bekor qilindi'], 'Yanıtlandı': ['Answered', 'Отвечено', 'Javob berildi'], 'Kapandı': ['Closed', 'Закрыто', 'Yopildi'], 'Okudum': ['Mark as read', 'Прочитано', 'Oʻqidim'], 'okudu': ['read by', 'прочитал', 'oʻqidi'], 'okunmadı': ['not read', 'не прочитано', 'oʻqilmagan'], 'Yanıtla': ['Reply', 'Ответить', 'Javob berish'],
    'Şu an geçerli': ['In effect now', 'Действует сейчас', 'Hozir amalda'], 'Planlandı': ['Scheduled', 'Запланировано', 'Rejalashtirildi'], 'Bitti': ['Ended', 'Завершено', 'Tugadi'], 'Bitir': ['End', 'Завершить', 'Tugatish'], 'Vekil': ['Deputy', 'Замещающий', 'Vakil'], 'Vekâlet veren': ['Delegated by', 'Кого замещает', 'Vakolat bergan'], 'Kapsam': ['Scope', 'Объём', 'Doira'],
    'Bütün onay yetkileri': ['All approval rights', 'Все права согласования', 'Barcha tasdiqlash huquqlari'], 'müdür vekili': ['acting director', 'и.о. директора', 'direktor vakili'], 'vekâleten': ['acting', 'временно исполняя', 'vakolatan'],
    'adına vekâleten çalışıyorsunuz': ['— you are acting on their behalf', '— вы замещаете', 'nomidan vakolatan ishlayapsiz'], 'Bugün': ['Today', 'Сегодня', 'Bugun'], 'karar defterine işlendi': ['entered in the decision register', 'внесено в книгу решений', 'qarorlar daftariga kiritildi'], 'Talimat birime gönderildi': ['Instruction sent to the unit', 'Распоряжение отправлено', 'Koʻrsatma boʻlimga yuborildi'], 'Yanıt müdüre gitti': ['Reply sent to the director', 'Ответ отправлен директору', 'Javob direktorga ketdi'],
    'Vekâlet verildi; vekil bu tarihlerde girişte müdür yetkileriyle çalışır': ['Delegation set; the deputy works with director rights on these dates', 'Замещение назначено; в эти даты замещающий работает с правами директора', 'Vakolat berildi; vakil shu sanalarda direktor huquqlari bilan ishlaydi'],
    'Bölge müdürünün numaralı kararları (olur). Her karar E-IMZO ile imzalanır, dayanağı ve uygulayacak birimi yazılır; birim uygulayınca kapanır. Yönetim kurulu kararları Raporlar › Yönetim kurulu\'ndadır.': ['Numbered decisions of the zone director. Each is signed with E-IMZO, with its basis and responsible unit; it closes when the unit implements it. Board decisions are under Reports › Board.', 'Нумерованные решения директора зоны. Каждое подписывается E-IMZO, с основанием и исполнителем; закрывается после исполнения. Решения совета — в Отчёты › Совет.', 'Hudud direktorining raqamli qarorlari. Har biri E-IMZO bilan imzolanadi, asosi va ijrochisi yoziladi; ijro etilgach yopiladi. Kengash qarorlari Hisobotlar › Kuzatuv kengashida.']
  }; Object.keys(TR164M).forEach(k => { I18N[k] = TR164M[k]; });
  // Önizleme kopyası v164 sayfalarıyla da açılsın (önizleme kısayolu bu bloklardan önce çalışıyor)
  try { if (typeof AK_PREVIEW === 'string' && S.userId && !(((window.location && window.location.hash) || '').replace(/^#/, ''))) { const pg = AK_PREVIEW.split('~')[1]; if (pg && S.page !== pg && pageOK(pg)) S.page = pg; } } catch (e) { /* sessiz */ }
}
