// ===== v159 önizleme · Üst iş akışı + sade sol menü (fabriq, 10.12.2026, "önizleme yap") =====
// Üstte bölgenin ana süreci numaralı adımlar halinde; her adım açılır listedir. Solda yalnız Pano, Günlük plan, Kayıtlar, Raporlar, Ayarlar;
// sol altta Simülasyon alanı. Firma, yatırımcı, müteahhit ve çalışan kendi akışlarını görür. Hiçbir sayfa kaybolmaz: kataloğa girmeyen
// görünür sayfa "Kayıtlar"ın sonuna düşer. Telefonda (≤960 px) v157 menüsü olduğu gibi kalır.
{
  // Adım: n ad, i simge, c renk, it girişler. Giriş: k sayfa, m birlikte sayılan sekmeler (yoksa YP_MERGE seti), l giriş adı (yalnız k görünürken)
  const AK_ZONE = [
    { n: 'Yatırımcı', i: 'target', c: '#7a5bd0', it: [{ k: 'leads' }, { k: 'applications' }, { k: 'tdo' }, { k: 'incentives' }, { k: 'site' }] },
    { n: 'Parsel', i: 'layers', c: '#c27a2c', it: [{ k: 'parcels' }, { k: 'pdz' }, { k: 'lease' }, { k: 'contracts' }] },
    { n: 'Yerleşim', i: 'building', c: '#cf4f6c', it: [{ k: 'onboarding' }, { k: 'cproj' }, { k: 'ruhsat' }, { k: 'inspsite' }] },
    { n: 'İşletme', i: 'wrench', c: '#3f8f3a', it: [{ k: 'faults', l: 'Arıza ve bakım' }, { k: 'dispatch' }, { k: 'permits' }, { k: 'ohs' }, { k: 'gate' }, { k: 'scada' }, { k: 'emerg' }, { k: 'digital' }, { k: 'energy' }] },
    { n: 'Hizmetler', i: 'headset', c: '#d4612f', it: [{ k: 'requests' }, { k: 'musteri' }, { k: 'announce' }, { k: 'share' }, { k: 'ext' }, { k: 'ortak' }, { k: 'halkla' }] },
    { n: 'Gelişim', i: 'rocket', c: '#2f72c4', it: [{ k: 'trade' }, { k: 'jobs' }, { k: 'egitim' }, { k: 'dijdon' }, { k: 'yesil' }] },
    { n: 'Finans', i: 'coins', c: '#23877a', it: [{ k: 'dues' }, { k: 'billing' }, { k: 'gelirnok' }, { k: 'procure' }, { k: 'co_home' }, { k: 'co_gl' }, { k: 'co_bud' }, { k: 'co_tax' }, { k: 'co_hr' }, { k: 'co_corp' }, { k: 'hr' }] }
  ];
  const AK_FIRM = [
    { n: 'Yatırım', i: 'target', c: '#7a5bd0', it: [{ k: 'invest' }] },
    { n: 'Tek Durak Ofis', i: 'tdo', c: '#c27a2c', it: [{ k: 'mytdo' }, { k: 'invtdo' }] },
    { n: 'İzinler', i: 'file', c: '#cf4f6c', it: [{ k: 'myizin', m: ['myizin', 'myruhsat'] }, { k: 'invizin', m: ['invizin'] }] },
    { n: 'İnşaat', i: 'building', c: '#3f8f3a', it: [{ k: 'myconst' }, { k: 'invconst', m: ['invconst'] }, { k: 'permits' }, { k: 'ohs' }] },
    { n: 'Hizmetler', i: 'headset', c: '#d4612f', it: [{ k: 'myalter' }, { k: 'mygate' }, { k: 'netreq' }, { k: 'myshare' }, { k: 'mysupply' }, { k: 'mykongre' }, { k: 'myzw' }, { k: 'mytp' }, { k: 'myokul' }] },
    { n: 'Ödemeler', i: 'coins', c: '#23877a', it: [{ k: 'mydues' }, { k: 'myenergy' }, { k: 'myguar' }] }
  ];
  const AK_FIRM_ROLES = ['company', 'investor', 'contractor', 'co_staff'];
  // Sol menü
  const AK_REC = [{ k: 'companies' }, { k: 'map', l: 'Harita ve varlıklar' }, { k: 'ebys', m: ['ebys'] }, { k: 'mycompany' }, { k: 'mydocs' }, { k: 'myusers' }, { k: 'tenants' }, { k: 'partner' }];
  const AK_REP = [{ k: 'reports', m: ['reports'] }, { k: 'board' }, { k: 'consolidated' }, { k: 'zonecards' }];
  const AK_SET = { k: 'users', l: 'Ayarlar' };
  const AK_SKIP = ['home', 'sim', 'gplan', 'zincir'];

  // Günlük plan: herkese açık sayfa (Simülasyon alanı gibi)
  ICONS.gplan = ICONS.gplan || 'M5 5h14v15H5zM5 9h14M9 3v4M15 3v4M8.5 13.5l1.8 1.8 3.6-3.6';
  NAV_ICON.gplan = 'gplan';
  if (!NAV.some(n => n[1] === 'gplan')) { const k = NAV.findIndex(n => n[1] === 'dashboard'); NAV.splice(k >= 0 ? k + 1 : 0, 0, ['Genel', 'gplan', 'gplan', 'Günlük plan']); }
  { const g = YP_GROUPS.find(x => x[0] === 'Genel'); if (g && g[1].indexOf('gplan') < 0) { g[1].splice(1, 0, 'gplan'); g[1].forEach((k, i) => { YP_KEY2G[k] = ['Genel', YP_GROUPS.indexOf(g), i]; }); } }
  function akPerm() {
    try { Object.keys(PERM).forEach(r => { const p = PERM[r]; if (p && typeof p === 'object' && p.gplan === undefined) p.gplan = 'r'; });
      Object.keys(S.db.zones).forEach(c => { const rd = S.db.zones[c].roleDefs || {}; Object.keys(rd).forEach(k => { const d = rd[k]; if (d && d.perms && d.perms.gplan === undefined) d.perms.gplan = 'r'; }); }); } catch (e) { /* sessiz */ }
  }
  akPerm();
  { const _dl = doLogin; doLogin = function () { akPerm(); const e = _dl.apply(this, arguments); akPerm(); return e; }; }
  { const _mo = menuOK; menuOK = function (page) { return page === 'gplan' ? true : _mo(page); }; }

  const akLbl = k => (NAV.find(n => n[1] === k) || [])[3] || k;
  const akCnt = k => { try { return navCount(Z(), k) || 0; } catch (e) { return 0; } };
  const akPill = (s, cls) => s ? h('span', { class: 'npill' + (cls ? ' ' + cls : ''), title: 'Bekleyen iş', 'aria-label': s + ' bekleyen iş' }, String(s)) : null;
  const akVis = () => { const v = ypVisible().map(n => n[1]).filter(k => k !== 'home');
    if (S.page && v.indexOf(S.page) < 0 && pageOK(S.page) && S.page !== 'home') v.push(S.page); return v; };
  // Bir girişin bu kullanıcıdaki karşılığı
  function akRes(sp, V) {
    const m = sp.m || YP_KEY2M[sp.k] || [sp.k], keys = [sp.k].concat(m.filter(x => x !== sp.k)), tgt = keys.find(x => V.indexOf(x) >= 0);
    if (!tgt) return null; const vk = keys.filter(x => V.indexOf(x) >= 0);
    return { k: tgt, keys: vk, l: tgt === sp.k && sp.l ? sp.l : akLbl(tgt), on: vk.indexOf(S.page) >= 0, cnt: vk.reduce((a, x) => a + akCnt(x), 0) };
  }
  const akAll = sp => (sp.m || YP_KEY2M[sp.k] || [sp.k]).concat([sp.k]);
  // Kullanıcının bütün yapısı: ana sayfa, adımlar, kayıtlar, raporlar, ayarlar
  function akModel() {
    const V = akVis(), firm = AK_FIRM_ROLES.indexOf(S.role) >= 0, CAT = firm ? AK_FIRM : AK_ZONE;
    const steps = CAT.map(st => ({ n: st.n, i: st.i, c: st.c, it: st.it.map(sp => akRes(sp, V)).filter(Boolean) })).filter(st => st.it.length);
    // Bir sayfa iki yerde görünmesin: ilk gelen kazanır
    const used = {}; const take = r => { if (!r || used[r.k]) return null; r.keys.forEach(k => { used[k] = 1; }); return r; };
    let home = null;
    if (V.indexOf('dashboard') >= 0) home = { k: 'dashboard', keys: ['dashboard', 'ai'].filter(x => V.indexOf(x) >= 0), l: 'Pano', i: 'grid' };
    else { const lp = (typeof landingPage === 'function' && landingPage()) || null, inStep = steps.some(st => st.it.some(r => r.keys.indexOf(lp) >= 0));
      if (lp && V.indexOf(lp) >= 0 && !inStep) { const m = YP_KEY2M[lp] ? YP_KEY2M[lp].filter(x => V.indexOf(x) >= 0) : [lp]; home = { k: lp, keys: m.length ? m : [lp], l: akLbl(lp), i: NAV_ICON[lp] || 'home' }; } }
    if (home) { home.on = home.keys.indexOf(S.page) >= 0; home.cnt = home.keys.reduce((a, x) => a + akCnt(x), 0); home.keys.forEach(k => { used[k] = 1; }); }
    steps.forEach(st => { st.it = st.it.map(take).filter(Boolean); st.on = st.it.some(r => r.on); st.cnt = st.it.reduce((a, r) => a + r.cnt, 0); });
    const S2 = steps.filter(st => st.it.length);
    const rec = AK_REC.map(sp => take(akRes(sp, V))).filter(Boolean), rep = AK_REP.map(sp => take(akRes(sp, V))).filter(Boolean);
    const set = take(akRes(AK_SET, V));
    const gp = V.indexOf('gplan') >= 0 ? { k: 'gplan', keys: ['gplan'], l: 'Günlük plan', on: S.page === 'gplan' } : null;
    const sim = V.indexOf('sim') >= 0 ? { k: 'sim', keys: ['sim'], l: akLbl('sim'), on: S.page === 'sim' } : null;
    // Kataloğa girmeyen görünür sayfalar kaybolmasın
    const known = {}; [AK_ZONE, AK_FIRM].forEach(C => C.forEach(st => st.it.forEach(sp => akAll(sp).forEach(k => { known[k] = 1; }))));
    AK_REC.concat(AK_REP, [AK_SET]).forEach(sp => akAll(sp).forEach(k => { known[k] = 1; }));
    const rest = V.filter(k => !used[k] && AK_SKIP.indexOf(k) < 0 && !(YP_KEY2M[k] && YP_KEY2M[k].some(x => used[x])));
    rest.forEach(k => { const r = take(akRes({ k }, V)); if (r) rec.push(r); });
    return { firm, home, gp, steps: S2, rec, rep, set, sim, unknown: rest.filter(k => !known[k]) };
  }
  const akGo = k => { S.page = k; S.sel = null; S.akOpen = null; render(); };

  // ----- Sol menü -----
  S.akL = S.akL || {};
  const akItem = (r, icn, small) => h('button', { type: 'button', class: 'nitem' + (r.on ? ' on' : '') + (small ? ' aksub' : ''), 'aria-current': r.on ? 'page' : null, 'data-pg': r.k, onclick: () => { if (r.on && r.keys.indexOf(S.page) >= 0 && S.page !== r.k) { S.akOpen = null; render(); return; } akGo(r.k); } },
    icon(icn || NAV_ICON[r.k] || 'grid', small ? 16 : 18), h('span', null, r.l), akPill(r.cnt));
  function akGroup(id, name, icn, rows) {
    if (!rows.length) return null;
    const hasOn = rows.some(r => r.on), open = S.akL[id] != null ? S.akL[id] : hasOn;
    return h('div', { class: 'akgrp' + (open ? ' open' : '') },
      h('button', { type: 'button', class: 'nitem akhead' + (hasOn && !open ? ' onp' : ''), 'aria-expanded': open ? 'true' : 'false', onclick: () => { S.akL[id] = !open; render(); } },
        icon(icn, 18), h('span', null, name), akPill(rows.reduce((a, r) => a + (r.cnt || 0), 0)), h('i', { class: 'akchev', 'aria-hidden': 'true' })),
      open ? h('div', { class: 'aksubs' }, rows.map(r => akItem(r, null, true))) : null);
  }
  function akNav() {
    const M = akModel();
    const nav = h('nav', { class: 'snav aknav', 'aria-label': 'Ana menü' },
      M.home ? akItem(M.home, M.home.i) : null,
      M.gp ? akItem(M.gp, 'gplan') : null,
      (M.home || M.gp) && (M.rec.length || M.rep.length || M.set) ? h('div', { class: 'aksep', role: 'separator' }) : null,
      akGroup('rec', 'Kayıtlar', 'cabinet', M.rec), akGroup('rep', 'Raporlar', 'chart', M.rep),
      M.set ? akItem(M.set, 'sliders') : null);
    nav._akModel = M;
    return nav;
  }

  // ----- Üst iş akışı -----
  function akBar(M) {
    if (!M.steps.length) return null;
    const bar = h('div', { class: 'akbar', role: 'navigation', 'aria-label': 'İş akışı' });
    M.steps.forEach((st, i) => {
      const one = st.it.length === 1, open = S.akOpen === i && !one;
      const btn = h('button', { type: 'button', class: 'akstep' + (st.on ? ' on' : '') + (open ? ' open' : ''), style: '--sc:' + st.c, 'aria-expanded': one ? null : (open ? 'true' : 'false'), 'aria-haspopup': one ? null : 'true', 'data-step': st.n,
        'data-pg': one ? st.it[0].k : null, title: one ? st.it[0].l : null,
        onclick: ev => { ev.stopPropagation(); if (one) { akGo(st.it[0].k); return; } S.akOpen = open ? null : i; render(); } },
        h('b', { class: 'aknum notr' }, String(i + 1)), h('span', { class: 'akico' }, icon(st.i, 17)), h('span', { class: 'aklab' }, st.n),
        one ? null : h('i', { class: 'akdd', 'aria-hidden': 'true' }));
      const wrap = h('div', { class: 'akwrap' }, btn,
        open ? h('div', { class: 'akpop', role: 'menu', 'aria-label': st.n, onclick: ev => ev.stopPropagation() },
          st.it.map(r => h('button', { type: 'button', role: 'menuitem', class: 'akpi' + (r.on ? ' on' : ''), 'data-pg': r.k, onclick: () => akGo(r.k) },
            icon(NAV_ICON[r.k] || 'grid', 16), h('span', null, r.l), akPill(r.cnt)))) : null);
      if (i) bar.appendChild(h('i', { class: 'aksepar', 'aria-hidden': 'true' }));
      bar.appendChild(wrap);
    });
    return bar;
  }
  document.addEventListener('click', ev => { if (S.akOpen != null && !(ev.target.closest && ev.target.closest('.akpop'))) { S.akOpen = null; render(); } });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && S.akOpen != null) { S.akOpen = null; render(); } });

  // ----- Günlük plan sayfası -----
  const GP_RULES = [
    ['applications', 'Yeni ya da incelemedeki başvuru', z => akCnt('applications')],
    ['contracts', 'Onay bekleyen taslak sözleşme', z => akCnt('contracts')],
    ['contracts', '90 gün içinde biten sözleşme', (z, q) => q.expiring.length],
    ['incentives', 'Teşvik riski ya da ihlali', (z, q) => q.incRisk.length],
    ['onboarding', 'Adım bekleyen yerleşim', z => akCnt('onboarding')],
    ['faults', 'Yeni arıza', z => akCnt('faults')],
    ['orders', 'Onay bekleyen iş emri', z => akCnt('orders')],
    ['orders', 'Geciken iş emri', (z, q) => q.ordersLate.length],
    ['maint', 'Bakım günü gelen varlık', (z, q) => q.assetsDue.length],
    ['permits', 'Onay bekleyen kazı izni', z => akCnt('permits')],
    ['permits', 'Çakışan kazı izni', (z, q) => q.conflicts.length],
    ['requests', 'Açık firma talebi', z => akCnt('requests')],
    ['jobs', 'Bekleyen istihdam işi', z => akCnt('jobs')],
    ['trade', 'Açık dış ticaret talebi', z => akCnt('trade')],
    ['carbon', 'Bekleyen karbon beyanı', z => akCnt('carbon')],
    ['billing', 'Vadesi geçen fatura', (z, q) => q.overdue.length],
    ['invest', 'Cevaplanan talebiniz', z => akCnt('invest')],
    ['mycompany', 'Cevaplanan talebiniz', z => akCnt('mycompany')]
  ];
  PAGES.gplan = function () {
    const z = Z(), V = akVis(), M = akModel(), rows = [];
    let q = null; try { q = z && !isCentral() ? queues(z) : null; } catch (e) { q = null; }
    if (z && q) GP_RULES.forEach(([k, l, f]) => { if (V.indexOf(k) < 0) return; let n = 0; try { n = f(z, q) || 0; } catch (e) { n = 0; } if (n) rows.push({ k, l, n }); });
    const stepOf = k => { const i = M.steps.findIndex(st => st.it.some(r => r.keys.indexOf(k) >= 0)); return i; };
    rows.sort((a, b) => (stepOf(a.k) < 0 ? 99 : stepOf(a.k)) - (stepOf(b.k) < 0 ? 99 : stepOf(b.k)));
    let day = todayS; try { day = new Date(TODAY).toLocaleDateString(LOC(), { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) { /* sessiz */ }
    const stepTag = k => { const i = stepOf(k); return i < 0 ? null : h('span', { class: 'gpstep', style: '--sc:' + M.steps[i].c }, h('b', { class: 'notr' }, String(i + 1)), t(M.steps[i].n)); };
    return h('div', { class: 'gplan' },
      h('h2', null, 'Günlük plan'),
      h('p', { class: 'muted' }, h('span', { class: 'notr' }, day), ' · ', h('span', { class: 'notr' }, S.person || ''), ' · ', roleLabel(S.roleKey || S.role)),
      h('section', { class: 'panel gpbox' }, h('h3', null, 'Bekleyen işler'),
        rows.length ? h('div', { class: 'gpgrid' }, rows.map(r => h('button', { type: 'button', class: 'gprow', 'data-pg': r.k, onclick: () => akGo(r.k) },
          h('b', { class: 'gpn notr' }, String(r.n)), h('span', { class: 'gpl' }, r.l), stepTag(r.k), icon('chev', 14))))
          : h('div', { class: 'empty' }, 'Bugün sizi bekleyen iş yok.')),
      null);
  };

  // ----- Kabuk -----
  const _mbNav = ypNav;
  ypNav = function () { if (typeof isMin === 'function' && isMin()) return _mbNav(); const nav = akNav(); if (nav._akModel.sim) nav._mbFoot = h('div', { class: 'mbfoot akfoot', role: 'group', 'aria-label': 'Ara sıra kullanılanlar' }, akItem(nav._akModel.sim, 'sim', true)); return nav; };
  const _sh = shell; shell = function () {
    const v = _sh.apply(this, arguments);
    try {
      if (S.view !== 'app' || (typeof isMin === 'function' && isMin())) return v;
      const nav = v.querySelector('nav.aknav'), M = nav && nav._akModel; if (!M) return v;
      // Telefon: v157 menüsü olduğu gibi
      const old = _mbNav(), side = v.querySelector('aside.sidebar');
      if (side) { const wrap = h('div', { class: 'aknarrow' }, old, old._mbFoot || null); const after = side.querySelector('.akfoot') || nav; after.parentNode.insertBefore(wrap, after.nextSibling); }
      const bar = akBar(M), main = v.querySelector('main.main');
      if (bar && main) main.parentNode.insertBefore(bar, main);
      const c = v.querySelector('.crumbs b');
      if (c && S.page === 'gplan') c.textContent = t('Günlük plan');
    } catch (e) { if (window.console) console.warn('akis', e); }
    return v;
  };
  window.__akModel = () => akModel();

  const TR = {
    'Günlük plan': ['Daily plan', 'План на день', 'Kunlik reja'],
    'Kayıtlar': ['Records', 'Записи', 'Yozuvlar'],
    'Raporlar': ['Reports', 'Отчёты', 'Hisobotlar'],
    'İş akışı': ['Workflow', 'Рабочий процесс', 'Ish oqimi'],
    'Yatırımcı': ['Investor', 'Инвестор', 'Investor'],
    'Parsel': ['Plot', 'Участок', 'Uchastka'],
    'Yerleşim': ['Settlement', 'Размещение', 'Joylashuv'],
    'İşletme': ['Operations', 'Эксплуатация', 'Ekspluatatsiya'],
    'Hizmetler': ['Services', 'Услуги', 'Xizmatlar'],
    'Gelişim': ['Development', 'Развитие', 'Rivojlanish'],
    'Finans': ['Finance', 'Финансы', 'Moliya'],
    'Yatırım': ['Investment', 'Инвестиции', 'Investitsiya'],
    'İzinler': ['Permits', 'Разрешения', 'Ruxsatlar'],
    'İnşaat': ['Construction', 'Строительство', 'Qurilish'],
    'Ödemeler': ['Payments', 'Платежи', 'Toʻlovlar'],
    'Arıza ve bakım': ['Faults and maintenance', 'Аварии и обслуживание', 'Nosozlik va texnik xizmat'],
    'Bekleyen işler': ['Pending work', 'Ожидающие задачи', 'Kutilayotgan ishlar'],
    'İş akışınız': ['Your workflow', 'Ваш рабочий процесс', 'Ish oqimingiz'],
    'Bugün sizi bekleyen iş yok.': ['Nothing is waiting for you today.', 'Сегодня вас ничего не ждёт.', 'Bugun sizni kutayotgan ish yoʻq.'],
    'Üstteki adımlar işin sırasını gösterir. Her adımın altında o adımın ekranları vardır.': ['The steps at the top show the order of work. Each step holds its own screens.', 'Шаги вверху показывают порядок работы. В каждом шаге свои экраны.', 'Yuqoridagi qadamlar ish tartibini koʻrsatadi. Har bir qadam ostida oʻz ekranlari bor.'],
    'Yeni ya da incelemedeki başvuru': ['New or in-review application', 'Новая или рассматриваемая заявка', 'Yangi yoki koʻrib chiqilayotgan ariza'],
    'Onay bekleyen taslak sözleşme': ['Draft contract awaiting approval', 'Проект договора ждёт утверждения', 'Tasdiq kutayotgan shartnoma loyihasi'],
    '90 gün içinde biten sözleşme': ['Contract ending within 90 days', 'Договор истекает в течение 90 дней', '90 kun ichida tugaydigan shartnoma'],
    'Teşvik riski ya da ihlali': ['Incentive risk or breach', 'Риск или нарушение по льготам', 'Imtiyoz xavfi yoki buzilishi'],
    'Adım bekleyen yerleşim': ['Settlement waiting for a step', 'Размещение ждёт шага', 'Qadam kutayotgan joylashuv'],
    'Yeni arıza': ['New fault', 'Новая авария', 'Yangi nosozlik'],
    'Onay bekleyen iş emri': ['Work order awaiting approval', 'Наряд ждёт утверждения', 'Tasdiq kutayotgan ish buyrugʻi'],
    'Geciken iş emri': ['Overdue work order', 'Просроченный наряд', 'Kechikkan ish buyrugʻi'],
    'Bakım günü gelen varlık': ['Asset due for maintenance', 'Актив, которому пора на обслуживание', 'Texnik xizmat vaqti kelgan aktiv'],
    'Onay bekleyen kazı izni': ['Excavation permit awaiting approval', 'Разрешение на раскопки ждёт утверждения', 'Tasdiq kutayotgan qazish ruxsati'],
    'Çakışan kazı izni': ['Conflicting excavation permit', 'Пересекающееся разрешение на раскопки', 'Toʻqnashgan qazish ruxsati'],
    'Açık firma talebi': ['Open company request', 'Открытая заявка компании', 'Ochiq kompaniya soʻrovi'],
    'Bekleyen istihdam işi': ['Pending employment task', 'Ожидающая задача по занятости', 'Kutilayotgan bandlik ishi'],
    'Açık dış ticaret talebi': ['Open foreign trade request', 'Открытая внешнеторговая заявка', 'Ochiq tashqi savdo soʻrovi'],
    'Bekleyen karbon beyanı': ['Pending carbon declaration', 'Ожидающая углеродная декларация', 'Kutilayotgan uglerod deklaratsiyasi'],
    'Vadesi geçen fatura': ['Overdue invoice', 'Просроченный счёт', 'Muddati oʻtgan hisob-faktura'],
    'Cevaplanan talebiniz': ['Your answered request', 'Ваша заявка с ответом', 'Javob berilgan soʻrovingiz']
  };
  Object.keys(TR).forEach(k => { if (!I18N[k]) I18N[k] = TR[k]; }); if (typeof TC !== 'undefined' && TC.clear) TC.clear();

  const css = document.createElement('style');
  css.textContent = [
    // sol menü
    'nav.snav.aknav{display:flex;flex-direction:column;gap:.2rem!important;padding-top:.6rem}',
    'nav.snav.aknav .aksep{flex:none;height:1px;background:var(--line);margin:.5rem .4rem}',
    '.aknav .akhead{width:100%}',
    '.aknav .akhead .akchev{margin-left:auto;width:7px;height:7px;border-right:1.6px solid currentColor;border-bottom:1.6px solid currentColor;transform:rotate(-45deg);opacity:.55;transition:transform .18s}',
    '.aknav .akhead .npill{margin-left:auto}.aknav .akhead .npill+.akchev{margin-left:.5rem}',
    '.aknav .akgrp.open .akchev{transform:rotate(45deg)}',
    '.aknav .akhead.onp{color:var(--accent,#1f6fb2)}',
    '.aknav .aksubs{display:flex;flex-direction:column;gap:.1rem;margin:.1rem 0 .35rem 1.15rem;padding-left:.55rem;border-left:1px solid var(--line)}',
    '.aknav .nitem.aksub{padding:.38rem .6rem;font-size:.88rem}',
    // üst akış
    '.akbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.1rem;margin:14px 20px 0;padding:.45rem .55rem;background:var(--card,#fff);border:1px solid var(--line);border-radius:16px;box-shadow:0 6px 18px -14px rgba(20,60,100,.35)}',
    '.akwrap{position:relative;flex:0 0 auto;display:flex}',
    '.akstep{position:relative;display:inline-flex;align-items:center;gap:.4rem;max-width:100%;padding:.42rem .55rem;border:1px solid transparent;border-radius:11px;background:none;color:var(--ink);font:inherit;font-size:.95rem;font-weight:500;cursor:pointer;white-space:nowrap}',
    '.akstep:hover{background:color-mix(in srgb,var(--sc) 7%,transparent)}',
    '.akstep.on{background:color-mix(in srgb,var(--sc) 11%,transparent);border-color:color-mix(in srgb,var(--sc) 28%,transparent)}',
    '.akstep.open{background:color-mix(in srgb,var(--sc) 9%,#fff);border-color:color-mix(in srgb,var(--sc) 35%,transparent)}',
    '.akstep .aknum,.gpfs .aknum{display:inline-grid;place-items:center;flex:none;width:1.45rem;height:1.45rem;border-radius:50%;border:1.5px solid color-mix(in srgb,var(--sc) 55%,transparent);color:var(--sc);font-size:.78rem;font-weight:600}',
    '.akstep.on .aknum{background:var(--sc);border-color:var(--sc);color:#fff}',
    '.akstep .akico{display:inline-flex;color:var(--sc)}',
    '.akstep .aklab{overflow:hidden;text-overflow:ellipsis}',
    '.akstep .akdot{position:absolute;top:.25rem;left:1.75rem;width:.5rem;height:.5rem;border-radius:50%;background:#e0533d;box-shadow:0 0 0 2px var(--card,#fff)}',
    '.akstep .akdd{flex:none;width:6px;height:6px;margin:0 .1rem 0 .05rem;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:translateY(-2px) rotate(45deg);opacity:.5}',
    '.aksepar{flex:none;width:6px;height:6px;border-right:1.5px solid var(--line-strong,#b9c6d3);border-top:1.5px solid var(--line-strong,#b9c6d3);transform:rotate(45deg);margin:0 .1rem}',
    '.akpop{position:absolute;top:calc(100% + 8px);left:50%;transform:translateX(-50%);z-index:60;min-width:250px;max-width:320px;padding:.35rem;background:var(--card,#fff);border:1px solid var(--line);border-radius:14px;box-shadow:0 18px 40px -18px rgba(20,60,100,.45);display:flex;flex-direction:column;gap:.1rem}',
    '.akwrap:first-of-type .akpop{left:0;transform:none}.akwrap:last-child .akpop{left:auto;right:0;transform:none}',
    '.akpi{display:flex;align-items:center;gap:.6rem;width:100%;padding:.55rem .65rem;border:0;border-radius:9px;background:none;color:var(--ink);font:inherit;font-size:.92rem;text-align:left;cursor:pointer}',
    '.akpi:hover,.akpi:focus-visible{background:var(--hover,#eef5fb)}.akpi.on{background:var(--hover,#eef5fb);font-weight:600}',
    '.akpi .ico{color:var(--muted,#6b7a90);flex:none}.akpi .npill{margin-left:auto}',
    '@media (max-width:1300px){.akstep .akico,.aksepar{display:none}.akstep{gap:.35rem;padding:.42rem .45rem}}',
    '@media (max-width:1180px){.akstep{font-size:.9rem}}',
    // telefon: v157 menüsü
    '@media (min-width:961px){.aknarrow{display:none}}',
    '@media (max-width:960px){.aknav,.akfoot,.akbar{display:none!important}}',
    // günlük plan
    '.gplan .gpbox{margin-top:1rem}',
    '.gpgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:0 1.5rem}',
    '.gprow{display:flex;align-items:center;gap:.8rem;padding:.7rem .4rem;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:inherit;text-align:left;cursor:pointer}',
    '.gprow:hover{background:var(--hover,#eef5fb)}',
    '.gprow .gpn{min-width:1.9rem;padding:.15rem .4rem;border-radius:7px;background:var(--hover,#eef5fb);text-align:center;color:var(--accent,#1f6fb2)}',
    '.gprow .gpl{flex:1}.gprow .ico{color:var(--muted,#6b7a90)}',
    '.gpstep{display:inline-flex;align-items:center;gap:.3rem;font-size:.75rem;color:var(--sc)}.gpstep b{display:inline-grid;place-items:center;width:1.05rem;height:1.05rem;border-radius:50%;border:1.3px solid var(--sc);font-size:.65rem}',
    '.gpflow{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:.8rem;margin-top:.6rem}',
    '.gpfs{border:1px solid var(--line);border-radius:12px;padding:.65rem .75rem}',
    '.gpfh{display:flex;align-items:center;gap:.45rem;font-weight:600;color:var(--ink)}.gpfh .ico{color:var(--sc)}',
    '.gpfl{display:flex;flex-direction:column;align-items:flex-start;gap:.15rem;margin-top:.45rem}.gpfl .linkbtn{display:inline-flex;align-items:center;gap:.35rem;text-align:left}'
  ].join('\n');
  document.head.appendChild(css);
}
// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa' tanımlıysa doğrudan o ekranla açılır
try { if (typeof AK_PREVIEW === 'string' && !(((window.location && window.location.hash) || '').replace(/^#/, ''))) { const pv = AK_PREVIEW.split('~'), cur = S.userId && S.db.users.find(u => u.id === S.userId);
    if (!cur || cur.username !== pv[0]) { if (S.userId) logout(); doLogin(pv[0], DEMO_PASS); }
    if (S.userId && pv[1] && pageOK(pv[1])) S.page = pv[1]; S.view = S.userId ? 'app' : S.view; } } catch (e) { /* önizleme kısayolu çalışmazsa normal açılış */ }
