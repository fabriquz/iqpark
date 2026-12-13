// ===== v164 · 13.12.2026 · Bölge müdürüne bölge gelir-gider özeti ve işe alım (fabriq: "bölge yönetimine para gelmez mi, gitmez mi, İK işe insan almaz mı", kart: "İkisini de ekle") =====
// zfin: bölgenin kendi kâr merkezi (şirket muhasebesinden salt okunur). isealim: kadro talebi → genel müdür onayı → aday → mülakat → teklif → işe giriş (İK ve bordro personeline düşer).
{
  NAV.push(['Finans ve yönetim', 'zfin', 'zfin', 'Bölge gelir-gider'], ['Finans ve yönetim', 'isealim', 'isealim', 'İşe alım']);
  Object.assign(NAV_ICON, { zfin: 'coins', isealim: 'users' });
  { const g = YP_GROUPS.find(x => x[0] === 'Finans ve yönetim'); if (g) { ['zfin', 'isealim'].forEach(k => { if (g[1].indexOf(k) < 0) g[1].unshift(k); }); g[1].forEach((k, i) => { YP_KEY2G[k] = ['Finans ve yönetim', YP_GROUPS.indexOf(g), i]; }); } }
  { const m = YP_MERGE.find(x => x.indexOf('co_hr') >= 0); if (m) { if (m.indexOf('isealim') < 0) m.push('isealim'); } else YP_MERGE.push(['co_hr', 'isealim']);
    Object.keys(YP_KEY2M).forEach(k => { delete YP_KEY2M[k]; }); YP_MERGE.forEach(x => x.forEach(k => { YP_KEY2M[k] = x; })); }
  const V164_P = { zone_admin: { zfin: 'r', isealim: 'rw' }, finance: { zfin: 'r' }, operator: { isealim: 'rwa' }, co_acc: { isealim: 'rw' } };
  function v164Perm() { try {
    Object.keys(V164_P).forEach(r => { if (PERM[r] && typeof PERM[r] === 'object') Object.keys(V164_P[r]).forEach(k => { if (PERM[r][k] === undefined) PERM[r][k] = V164_P[r][k]; }); });
    Object.keys(S.db.zones).forEach(c => { const rd = S.db.zones[c].roleDefs || {}; Object.keys(rd).forEach(k => { const d = rd[k], p = d && V164_P[d.base || k]; if (p && d.perms) Object.keys(p).forEach(x => { if (d.perms[x] === undefined) d.perms[x] = p[x]; }); }); });
  } catch (e) { /* sessiz */ } }
  v164Perm();
  { const _dl164 = doLogin; doLogin = function () { v164Perm(); const e = _dl164.apply(this, arguments); v164Perm(); return e; }; }

  // Kayıtlı veride yönetim kurulu örneklerindeki teşvik izleri (v162'de teşvik takibi çıktı)
  function v164Migrate(db) { if (!db || db.v164flag) return; db.v164flag = 1;
    try { Object.values(db.zones || {}).forEach(z => { const o = z.ops || {}; (o.decisions || []).forEach(d => { if (d.text === 'Teşvik yükümlülüğünü yerine getirmeyen 2 firmaya ihtar yazısı gönderilir.') d.text = 'Aidat borcu 90 günü geçen 2 firmaya ihtar yazısı gönderilir.'; });
      (o.meetings || []).forEach(m => { m.agenda = (m.agenda || []).map(a => a === 'Teşvik ihlali olan firmalar' ? 'Aidat borcu 90 günü geçen firmalar' : a); }); }); } catch (e) { /* sessiz */ } }
  { const _dl164m = doLogin; doLogin = function () { try { v164Migrate(S.db); } catch (e) { /* sessiz */ } return _dl164m.apply(this, arguments); }; }

  // ----- Bölge gelir-gider -----
  PAGES.zfin = function () {
    const b = coS(); if (!b) return coNoOp(); const cc = S.zone, M = coMonths(), cur = monthKey(0);
    const f = e => e.cc === cc && e.src !== 'acilis', mon = coPL(b, e => f(e) && e.date.slice(0, 7) === cur), tot = coPL(b, f), all = coBal(b, e => e.cc === cc);
    const R = coBal(b, f), rows = CO_ACC.filter(a => a[2] === 'R' || a[2] === 'X').map(a => ({ a, v: coNet(R, a[0]) })).filter(x => Math.abs(x.v) > 0.004);
    const last = b.je.filter(f).slice(-10).reverse(), amt = e => coR2(e.lines.reduce((s, l) => s + (l[1] || 0), 0));
    return h('div', null, opHead('Bölge gelir-gider', coCCName(cc) + ' · ' + t('bölgenin kendi kâr merkezi. Kira, aidat, tahsilat, tedarikçi faturaları ve personel giderleri şirket muhasebesinden okunur; düzeltme muhasebede yapılır.')),
      h('div', { class: 'cards' }, opCard(coM(mon.rev), 'Bu ay gelir', 'ok'), opCard(coM(mon.exp), mon.exp ? 'Bu ay gider' : 'Bu ay gider (ay sonu)'), opCard(coM(mon.pr), 'Bu ay kâr', mon.pr >= 0 ? 'ok' : 'bad'),
        opCard(coM(tot.pr), '6 aylık kâr', tot.pr >= 0 ? 'ok' : 'bad'), opCard(tot.rev ? Math.round(tot.pr / tot.rev * 100) + '%' : '—', 'Kâr marjı'), opCard(coM(coNet(all, '4010')), 'Alıcılardan alacak', 'warn', () => { S.page = 'dues'; render(); })),
      h('h3', null, 'Aylık sonuç'), table([{ label: 'Ay', render: r => monthLabel(r.m) }, { label: 'Gelir', num: true, render: r => coM(r.p.rev) }, { label: 'Gider', num: true, render: r => coM(r.p.exp) }, { label: 'Kâr', num: true, render: r => coM(r.p.pr) }],
        M.map(m => ({ m, p: coPL(b, e => f(e) && e.date.slice(0, 7) === m) }))),
      h('h3', null, 'Gelir ve gider kalemleri (6 ay)'), table([{ label: 'Kalem', render: x => h('b', null, t(x.a[1])) }, { label: 'Tür', render: x => x.a[2] === 'R' ? badge('Gelir', 'is-paid') : badge('Gider', 'ps-talep') }, { label: 'Tutar', num: true, render: x => coM(x.v) }], rows, 'Kayıt yok'),
      h('h3', null, 'Son para hareketleri'), table([{ label: 'Tarih', key: 'date' }, { label: 'Fiş', render: e => h('span', { class: 'mono notr' }, e.no) }, { label: 'Açıklama', render: e => e.desc }, { label: 'Kaynak', render: e => coSrcB(e.src) }, { label: 'Tutar', num: true, render: e => coM2(amt(e)) }], last, 'Hareket yok'));
  };

  // ----- İşe alım -----
  const HR_ST = { onay: ['Genel müdür onayında', 'ps-talep'], ilan: ['İlanda', 'ps-devam'], red: ['Reddedildi', 'is-overdue'], kapandi: ['Tamamlandı', 'is-paid'] };
  const HC_ST = { basvuru: ['Başvurdu', 'ps-talep'], mulakat: ['Mülakatta', 'ps-devam'], teklif: ['Teklif verildi', 'ps-devam'], ise: ['İşe başladı', 'is-paid'], elendi: ['Elendi', ''] };
  function hrS(b) {
    if (b.hire && b.hire.v === 1) return b.hire;
    const z0 = coZones()[0] || S.zone, z1 = coZones()[1] || z0;
    b.hire = { v: 1, seq: 4, req: [
      { id: 'KT-1', cc: z0, title: 'Bakım teknisyeni', count: 1, gross: 950, reason: 'Arıza sayısı arttı; vardiyada bir teknisyen eksik.', by: 'Bölge müdürü', at: addDays(-12), start: addDays(20), status: 'ilan', approvedAt: addDays(-10),
        cands: [{ id: 'A-1', name: 'Aziz Karimov', phone: '+998 90 111 22 33', src: 'İlan', st: 'mulakat', date: addDays(2), at: addDays(-7) }, { id: 'A-2', name: 'Bekzod Tursunov', phone: '+998 93 444 55 66', src: 'Tavsiye', st: 'basvuru', at: addDays(-4) }] },
      { id: 'KT-2', cc: z0, title: 'Güvenlik görevlisi', count: 2, gross: 800, reason: 'Gece vardiyası ve kuzey kapı için.', by: 'Bölge müdürü', at: addDays(-2), start: addDays(30), status: 'onay', cands: [] },
      { id: 'KT-3', cc: z1, title: 'Temizlik görevlisi', count: 1, gross: 650, reason: 'Ortak alan temizliği.', by: 'Bölge müdürü', at: addDays(-60), start: addDays(-30), status: 'kapandi', approvedAt: addDays(-58),
        cands: [{ id: 'A-3', name: 'Gulnora Saidova', phone: '+998 97 777 88 99', src: 'İstihdam ofisi', st: 'ise', at: addDays(-50), hired: addDays(-30) }] }] };
    return b.hire;
  }
  const hrMine = (b, H) => coOp() && (isPlatform() || ['operator', 'co_acc', 'super_admin'].indexOf(S.role) >= 0) ? H.req : H.req.filter(r => r.cc === S.zone);
  const hrDone = r => r.cands.filter(c => c.st === 'ise').length;
  PAGES.isealim = function () {
    const b = coS(); if (!b) return coNoOp(); const H = hrS(b), w = can('isealim', 'w'), a = can('isealim', 'a'), L = hrMine(b, H), zoneOnly = L !== H.req;
    const open = L.filter(r => r.status === 'onay' || r.status === 'ilan'), C = [].concat(...L.map(r => r.cands.map(c => ({ c, r })))), act = C.filter(x => ['basvuru', 'mulakat', 'teklif'].indexOf(x.c.st) >= 0);
    const [tab, seg] = v8seg('hrTab', [['talep', 'Kadro talepleri', open.length], ['aday', 'Adaylar', act.length], ['kapali', 'Kapananlar']]);
    const newReq = async () => { const f = [{ key: 'title', label: 'Görev', required: true }, { key: 'count', label: 'Kişi sayısı', type: 'number', min: 1, value: 1, required: true }, { key: 'gross', label: 'Brüt maaş (USD)', type: 'number', min: 1, required: true },
        { key: 'start', label: 'İstenen başlama tarihi', type: 'date', value: addDays(30) }, { key: 'reason', label: 'Gerekçe', type: 'textarea', required: true }];
      if (!zoneOnly) f.unshift({ key: 'cc', label: 'Çalışacağı yer', type: 'select', options: coCC().map(c => ({ value: c, label: coCCName(c) })) });
      const v = await formDialog('Kadro talebi', f, { submit: 'Genel müdüre gönder' }); if (!v) return;
      const r = { id: 'KT-' + (H.seq++), cc: zoneOnly ? S.zone : (v.cc || S.zone), title: v.title, count: Math.max(1, v.count || 1), gross: v.gross, reason: v.reason, by: S.person, at: todayS, start: v.start || addDays(30), status: a ? 'ilan' : 'onay', cands: [] };
      if (a) r.approvedAt = todayS; H.req.unshift(r); audit('create', 'kadro talebi ' + r.id, coCCName(r.cc) + ' · ' + r.title + ' × ' + r.count);
      toast(a ? t('Kadro açıldı, ilana çıktı') : t('Kadro talebi genel müdür onayına gönderildi'), 'ok'); render(); };
    const decide = (r, ok) => { r.status = ok ? 'ilan' : 'red'; if (ok) r.approvedAt = todayS; audit('update', 'kadro talebi ' + r.id, ok ? 'onaylandı' : 'reddedildi'); toast(ok ? t('Kadro onaylandı, ilana çıktı') : t('Kadro talebi reddedildi'), ok ? 'ok' : ''); render(); };
    const addCand = async r => { const v = await formDialog(t('Aday ekle') + ' · ' + r.title, [{ key: 'name', label: 'Ad soyad', required: true }, { key: 'phone', label: 'Telefon' }, { key: 'src', label: 'Kaynak', type: 'select', options: ['İlan', 'Tavsiye', 'İstihdam ofisi', 'Web sitesi'].map(x => ({ value: x, label: x })) }], { submit: 'Kaydet' }); if (!v) return;
      r.cands.push({ id: 'A-' + (H.seq++), name: v.name, phone: v.phone || '', src: v.src || 'İlan', st: 'basvuru', at: todayS }); audit('create', 'aday', r.id + ' · ' + v.name); toast(t('Aday eklendi'), 'ok'); render(); };
    const step = async (x, st) => { const c = x.c, r = x.r;
      if (st === 'mulakat') { const v = await formDialog(t('Mülakata çağır') + ' · ' + c.name, [{ key: 'date', label: 'Mülakat tarihi', type: 'date', value: addDays(3), required: true }], { submit: 'Kaydet' }); if (!v) return; c.date = v.date; }
      if (st === 'ise') { if (hrDone(r) >= r.count) { toast(t('Bu kadro dolu'), 'warn'); return; }
        const p = { id: 'P' + (101 + b.staff.length), name: c.name, title: r.title, cc: r.cc, gross: r.gross, hired: todayS, active: true }; b.staff.push(p); c.hired = todayS; c.staffId = p.id; }
      c.st = st; if (st === 'ise' && hrDone(r) >= r.count) r.status = 'kapandi';
      audit('update', 'aday ' + c.id, c.name + ' → ' + HC_ST[st][0]); toast(st === 'ise' ? t('Personel kaydı açıldı; özlük dosyası ve bordro İK ve bordroda') : t(HC_ST[st][0]), 'ok'); render(); };
    let body;
    if (tab === 'talep') body = h('div', null, h('p', { class: 'muted small' }, zoneOnly ? 'Bölgenize personel gerekince kadro talebi açın. Genel müdür onaylayınca ilana çıkar; adayları siz değerlendirirsiniz. İşe başlayan kişi İK ve bordroya kendiliğinden düşer.' : 'Bölgelerden gelen kadro talepleri. Onaylanan kadro ilana çıkar; işe başlayan kişi personel listesine ve bordroya kendiliğinden düşer.'),
      w ? h('div', { class: 'toolbar' }, h('button', { class: 'primary', onclick: newReq }, '+ Kadro talebi')) : null,
      table([{ label: 'No', key: 'id', mono: true }, { label: 'Kadro', render: r => h('div', null, h('b', null, r.title + ' × ' + r.count), h('div', { class: 'small muted' }, coCCName(r.cc) + ' · ' + t('başlama') + ' ' + r.start)) },
        { label: 'Gerekçe', render: r => h('span', { class: 'small' }, r.reason) }, { label: 'Brüt maaş', num: true, render: r => coM(r.gross) }, { label: 'Aday', num: true, render: r => hrDone(r) + ' / ' + r.count + ' · ' + r.cands.length },
        { label: 'Durum', render: r => badge(t(HR_ST[r.status][0]), HR_ST[r.status][1]) },
        { label: '', render: r => r.status === 'onay' && a ? h('span', { class: 'toolbar nomargin' }, h('button', { class: 'small-btn primary', onclick: () => decide(r, true) }, 'Onayla'), h('button', { class: 'small-btn', onclick: () => decide(r, false) }, 'Reddet'))
          : r.status === 'ilan' && w ? h('button', { class: 'small-btn', onclick: () => addCand(r) }, '+ Aday') : null }], open, 'Açık kadro talebi yok'));
    else if (tab === 'aday') body = h('div', null, h('p', { class: 'muted small' }, 'Başvuru, mülakat, teklif ve işe giriş. "İşe başlat" kişiyi İK ve bordroya personel olarak ekler.'),
      table([{ label: 'Aday', render: x => h('div', null, h('b', { class: 'notr' }, x.c.name), h('div', { class: 'small muted notr' }, x.c.phone || '—')) }, { label: 'Kadro', render: x => x.r.title + ' · ' + coCCName(x.r.cc) }, { label: 'Kaynak', render: x => t(x.c.src) },
        { label: 'Durum', render: x => h('span', null, badge(t(HC_ST[x.c.st][0]), HC_ST[x.c.st][1]), x.c.st === 'mulakat' && x.c.date ? h('div', { class: 'small muted' }, t('mülakat') + ' ' + x.c.date) : null) },
        { label: '', render: x => !w ? null : h('span', { class: 'toolbar nomargin' },
          x.c.st === 'basvuru' ? h('button', { class: 'small-btn primary', onclick: () => step(x, 'mulakat') }, 'Mülakata çağır') : null,
          x.c.st === 'mulakat' ? h('button', { class: 'small-btn primary', onclick: () => step(x, 'teklif') }, 'Teklif ver') : null,
          x.c.st === 'teklif' ? h('button', { class: 'small-btn primary', onclick: () => step(x, 'ise') }, 'İşe başlat') : null,
          h('button', { class: 'small-btn', onclick: () => step(x, 'elendi') }, 'Ele')) }], act, 'Süreçte aday yok'));
    else body = table([{ label: 'No', key: 'id', mono: true }, { label: 'Kadro', render: r => r.title + ' × ' + r.count + ' · ' + coCCName(r.cc) }, { label: 'İşe başlayan', render: r => r.cands.filter(c => c.st === 'ise').map(c => c.name + (c.hired ? ' (' + c.hired + ')' : '')).join(', ') || '—' },
      { label: 'Durum', render: r => badge(t(HR_ST[r.status][0]), HR_ST[r.status][1]) }], L.filter(r => r.status === 'kapandi' || r.status === 'red'), 'Kapanan kadro yok');
    return h('div', null, opHead('İşe alım', 'Kadro talebinden işe girişe: genel müdür onayı, ilan, aday, mülakat, teklif.'), seg, body);
  };
  { const _nc164 = navCount; navCount = function (z, pg) { if (pg === 'isealim') { try { const b = coS(); if (!b) return 0; const H = hrS(b), L = hrMine(b, H);
      return can('isealim', 'a') ? L.filter(r => r.status === 'onay').length : [].concat(...L.map(r => r.cands)).filter(c => c.st === 'basvuru').length; } catch (e) { return 0; } } return _nc164.apply(this, arguments); }; }
  const TR164 = {
    'Aidat borcu 90 günü geçen 2 firmaya ihtar yazısı gönderilir.': ['Warning letters are sent to 2 companies with service-charge debt over 90 days.', 'Двум компаниям с долгом по взносам более 90 дней направляется предупреждение.', 'Badal qarzi 90 kundan oshgan 2 firmaga ogohlantirish xati yuboriladi.'],
    'Aidat borcu 90 günü geçen firmalar': ['Companies with service-charge debt over 90 days', 'Компании с долгом по взносам более 90 дней', 'Badal qarzi 90 kundan oshgan firmalar'],
    'Bölge gelir-gider': ['Zone income and expenses', 'Доходы и расходы зоны', 'Hudud daromad va xarajatlari'],
    'bölgenin kendi kâr merkezi. Kira, aidat, tahsilat, tedarikçi faturaları ve personel giderleri şirket muhasebesinden okunur; düzeltme muhasebede yapılır.': ['the zone’s own profit centre. Rent, service charges, collections, supplier invoices and staff costs are read from the company ledger; corrections are made in accounting.', 'собственный центр прибыли зоны. Аренда, взносы, поступления, счета поставщиков и расходы на персонал берутся из бухгалтерии компании; исправления — в бухгалтерии.', 'hududning oʻz foyda markazi. Ijara, badal, tushum, yetkazib beruvchi hisob-fakturalari va xodim xarajatlari kompaniya buxgalteriyasidan olinadi; tuzatish buxgalteriyada qilinadi.'],
    'Bu ay gider (ay sonu)': ['Expenses this month (month end)', 'Расходы за месяц (в конце месяца)', 'Shu oy xarajati (oy oxirida)'],
    'Bu ay kâr': ['Profit this month', 'Прибыль за месяц', 'Shu oy foydasi'], 'Kâr marjı': ['Profit margin', 'Маржа прибыли', 'Foyda marjasi'],
    'Gelir ve gider kalemleri (6 ay)': ['Income and expense lines (6 months)', 'Статьи доходов и расходов (6 мес.)', 'Daromad va xarajat moddalari (6 oy)'], 'Son para hareketleri': ['Latest money movements', 'Последние движения денег', 'Soʻnggi pul harakatlari'],
    'İşe alım': ['Recruitment', 'Подбор персонала', 'Ishga qabul'], 'Kadro talepleri': ['Staffing requests', 'Заявки на штат', 'Shtat soʻrovlari'], 'Adaylar': ['Candidates', 'Кандидаты', 'Nomzodlar'], 'Kapananlar': ['Closed', 'Закрытые', 'Yopilganlar'],
    '+ Kadro talebi': ['+ Staffing request', '+ Заявка на штат', '+ Shtat soʻrovi'], 'Kadro talebi': ['Staffing request', 'Заявка на штат', 'Shtat soʻrovi'], 'Genel müdüre gönder': ['Send to general manager', 'Отправить гендиректору', 'Bosh direktorga yuborish'],
    'Genel müdür onayında': ['Awaiting general manager', 'У гендиректора', 'Bosh direktor tasdigʻida'], 'İlanda': ['Advertised', 'Объявлено', 'Eʼlonda'], 'Tamamlandı': ['Completed', 'Завершено', 'Yakunlandi'],
    'Başvurdu': ['Applied', 'Подал заявку', 'Ariza berdi'], 'Mülakatta': ['Interviewing', 'На собеседовании', 'Suhbatda'], 'Teklif verildi': ['Offer made', 'Сделано предложение', 'Taklif berildi'], 'İşe başladı': ['Started work', 'Вышел на работу', 'Ishga tushdi'], 'Elendi': ['Rejected', 'Отклонён', 'Rad etildi'],
    'Mülakata çağır': ['Invite to interview', 'Пригласить на собеседование', 'Suhbatga chaqirish'], 'Teklif ver': ['Make offer', 'Сделать предложение', 'Taklif berish'], 'İşe başlat': ['Start employment', 'Принять на работу', 'Ishga qabul qilish'], 'Ele': ['Reject', 'Отклонить', 'Rad etish'], '+ Aday': ['+ Candidate', '+ Кандидат', '+ Nomzod'], 'Aday ekle': ['Add candidate', 'Добавить кандидата', 'Nomzod qoʻshish'],
    'Kadro talebi genel müdür onayına gönderildi': ['Staffing request sent to the general manager', 'Заявка отправлена гендиректору', 'Shtat soʻrovi bosh direktorga yuborildi'], 'Kadro onaylandı, ilana çıktı': ['Position approved and advertised', 'Штат утверждён и объявлен', 'Shtat tasdiqlandi va eʼlon qilindi'], 'Kadro açıldı, ilana çıktı': ['Position opened and advertised', 'Штат открыт и объявлен', 'Shtat ochildi va eʼlon qilindi'],
    'Personel kaydı açıldı; özlük dosyası ve bordro İK ve bordroda': ['Staff record created; personnel file and payroll are in HR and payroll', 'Карточка сотрудника создана; личное дело и зарплата — в разделе «Кадры и зарплата»', 'Xodim yozuvi ochildi; shaxsiy ish va ish haqi Kadrlar va ish haqida'],
    'Kadro talebinden işe girişe: genel müdür onayı, ilan, aday, mülakat, teklif.': ['From staffing request to start date: general manager approval, advert, candidates, interview, offer.', 'От заявки до выхода на работу: согласование гендиректора, объявление, кандидаты, собеседование, предложение.', 'Shtat soʻrovidan ishga kirishgacha: bosh direktor tasdigʻi, eʼlon, nomzod, suhbat, taklif.']
  }; Object.keys(TR164).forEach(k => { I18N[k] = TR164[k]; });
}
