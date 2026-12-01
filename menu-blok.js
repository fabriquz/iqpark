// ===== v157 Sade menü (fabriq, 01.12.2026) =====
// Ölçü bölge müdürü. Masam + Pano tek "Pano" (Karar destek sekmesi), Evraklar + Raporlar = "Belgeler ve imzalar",
// 5 iş grubu, Simülasyon alanı ve Ayarlar sol altta. Bütün rollere uygulanır; yetkisiz giriş görünmez.
{
  const MB_GROUPS = [
    ['Platform', ['tenants']],
    ['Genel', ['dashboard', 'ai', 'ebys', 'reports']],
    ['Şirket', ['co_home', 'co_gl', 'co_bud', 'co_tax', 'co_hr', 'co_corp']],
    ['Yatırım ve yerleşim', ['leads', 'applications', 'onboarding', 'parcels', 'pdz', 'contracts', 'cproj', 'ruhsat', 'incentives', 'lease']],
    ['Firmalar ve hizmetler', ['tdo', 'companies', 'zmod', 'uyeler', 'tpark', 'requests', 'musteri', 'alter', 'svc', 'announce', 'share', 'ext', 'ortak', 'kongre']],
    ['Operasyon ve altyapı', ['faults', 'orders', 'maint', 'dispatch', 'fleet', 'field', 'permits', 'ohs', 'gate', 'scada', 'emerg', 'digital', 'inspsite', 'map', 'assets', 'twin', 'billing', 'energy', 'enmud', 'guc', 'enbench']],
    ['Gelişim ofisleri', ['trade', 'miu', 'cluster', 'jobs', 'aday', 'egitim', 'dijdon', 'yesil', 'zw', 'carbon']],
    ['Finans ve yönetim', ['dues', 'gelirnok', 'ticari', 'atm', 'sarj', 'procure', 'supply', 'guar', 'board', 'strategy', 'comply', 'kalite', 'consolidated', 'halkla', 'site', 'hr']],
    ['Firmam', ['mytdo', 'myizin', 'mystaffhome', 'mycompany', 'mydocs', 'myruhsat', 'myusers']],
    ['Talepler ve hizmetler', ['myconst', 'myalter', 'mygate', 'netreq', 'myshare', 'mysupply', 'mykongre', 'myortak', 'myzw', 'mytp', 'myarge', 'myokul']],
    ['Ödemeler ve enerji', ['mydues', 'myenergy', 'myguar']]
  ];
  // Sol altta duran, her gün kullanılmayan girişler
  const MB_SET = ['users', 'roles', 'settings', 'integrations', 'links', 'mobile', 'support', 'minusers', 'audit'];
  const MB_FOOT = ['sim'].concat(MB_SET);
  // Menüde hiç görünmeyen (başka ekrana katılan) girişler
  const MB_HIDE = ['home'];
  // Sekmeli tek girişlerin menü adı
  const MB_TITLE = { dashboard: 'Pano', ai: 'Pano', ebys: 'Belgeler ve imzalar', reports: 'Belgeler ve imzalar', faults: 'Arıza ve bakım', orders: 'Arıza ve bakım', maint: 'Arıza ve bakım', map: 'Harita ve varlıklar', assets: 'Harita ve varlıklar', twin: 'Harita ve varlıklar' };
  MB_SET.forEach(k => { MB_TITLE[k] = 'Ayarlar'; });

  YP_GROUPS.length = 0; MB_GROUPS.forEach(g => YP_GROUPS.push(g));
  Object.keys(YP_KEY2G).forEach(k => delete YP_KEY2G[k]);
  YP_GROUPS.forEach((g, gi) => g[1].forEach((k, i) => { YP_KEY2G[k] = [g[0], gi, i]; }));
  Object.assign(YP_OLD, { 'Operasyon': 'Operasyon ve altyapı', 'Harita ve varlıklar': 'Operasyon ve altyapı', 'Harita ve ağ': 'Operasyon ve altyapı', 'Enerji ve abonelik': 'Operasyon ve altyapı', 'Gelir ve tedarik': 'Finans ve yönetim', 'Hizmet ve finans': 'Finans ve yönetim', 'Yönetim': 'Finans ve yönetim' });
  // Birleşen ekranlar: eski "Entegrasyonlar + Bağlantılar" seti Ayarlar'ın içine girer
  for (let i = YP_MERGE.length - 1; i >= 0; i--) if (YP_MERGE[i].some(k => MB_SET.indexOf(k) >= 0)) YP_MERGE.splice(i, 1);
  YP_MERGE.push(['dashboard', 'ai'], ['ebys', 'reports'], ['faults', 'orders', 'maint'], ['map', 'assets', 'twin'], MB_SET.slice());
  Object.keys(YP_KEY2M).forEach(k => delete YP_KEY2M[k]);
  YP_MERGE.forEach(m => m.forEach(k => { YP_KEY2M[k] = m; }));
  Object.assign(NAV_COLOR, { 'Operasyon ve altyapı': NAV_COLOR['Operasyon'] || '#7fb2e5', 'Finans ve yönetim': '#62c7a6' });
  if (typeof CLR_GRP !== 'undefined') Object.assign(CLR_GRP, { 'Operasyon ve altyapı': CLR_GRP['Operasyon'] || '#2f6fb0', 'Finans ve yönetim': '#2c8a7a' });
  // Firma hesabında grup adı ile giriş adı çakışmasın
  NAV.forEach(n => { if (n[1] === 'mycompany' && n[3] === 'Firmam') n[3] = 'Firma bilgilerim'; });
  NAV_ICON.sim = NAV_ICON.sim || 'grid';

  const mbLabel = r => MB_TITLE[r.host] || r.n[3];
  const mbBtn = r => h('button', { class: 'nitem' + (r.on ? ' on' : ''), 'aria-current': r.on ? 'page' : null, 'data-pg': r.host, onclick: () => { S.page = r.mem && r.on ? S.page : r.host; S.sel = null; render(); } },
    icon(r.icon || NAV_ICON[r.host] || 'grid', r.small ? 16 : 18), h('span', null, mbLabel(r)), r.pill ? r.pill(r) : null);

  ypNav = function () {
    const vis = ypVisible().filter(n => MB_HIDE.indexOf(n[1]) < 0), seen = {}, rows = [];
    const cur = vis.some(n => n[1] === S.page) ? null : NAV.find(n => n[1] === S.page && can(n[2], 'r') && MB_HIDE.indexOf(n[1]) < 0);
    if (cur) vis.push(cur);
    vis.forEach(n => { const mem = ypMembers(n[1], vis);
      if (mem) { const id = mem.join('|'); if (seen[id]) return; seen[id] = 1; const host = vis.find(x => x[1] === mem[0]); const on = mem.indexOf(S.page) >= 0;
        rows.push({ n: [ypGroupOf(host), on ? S.page : host[1], host[2], host[3]], mem, host: host[1], on }); }
      else rows.push({ n: [ypGroupOf(n), n[1], n[2], n[3]], mem: null, host: n[1], on: n[1] === S.page }); });
    const foot = rows.filter(r => MB_FOOT.indexOf(r.host) >= 0), main = rows.filter(r => MB_FOOT.indexOf(r.host) < 0);
    const L = (typeof menuList === 'function' && menuList()) || null;
    const gIdx = name => { const d = YP_GROUPS.findIndex(g => g[0] === name); return d < 0 ? 99 : d; };
    const gRank = {}; main.forEach(r => { const g = r.n[0]; let rk = gIdx(g); if (L) { const li = Math.min(...[r.host].concat(r.mem || []).map(k => { const i = L.indexOf(k); return i < 0 ? 999 : i; })); rk = Math.min(li, 998) * 100 + rk; if (g === 'Genel') rk = -1; } gRank[g] = gRank[g] == null ? rk : Math.min(gRank[g], rk); });
    const iIdx = k => (YP_KEY2G[k] || [0, 0, 500])[2];
    const groups = []; main.forEach(r => { let g = groups.find(x => x.name === r.n[0]); if (!g) groups.push(g = { name: r.n[0], items: [], rows: [] }); g.rows.push(r); });
    groups.sort((a, b) => gRank[a.name] - gRank[b.name]); groups.forEach(g => { g.rows.sort((a, b) => iIdx(a.host) - iIdx(b.host)); g.items = g.rows.map(r => r.n); });
    const pill = r => { if (!r.mem) return navPill(r.host); let s = 0; r.mem.forEach(k => { try { s += navCount(Z(), k) || 0; } catch (e) { /* sessiz */ } }); return s ? h('span', { class: 'npill', title: 'Bekleyen iş', 'aria-label': s + ' bekleyen iş' }, String(s)) : null; };
    const nav = h('nav', { class: 'snav', 'aria-label': 'Ana menü' }, groups.map(g => h('div', { class: 'ngroup' + navGrpCls(g, groups), style: '--gc:' + (NAV_COLOR[g.name] || '#9aa7bd') }, navGrpHead(g, groups),
      g.rows.map(r => mbBtn(Object.assign(r, { pill }))))));
    if (foot.length) {
      foot.sort((a, b) => MB_FOOT.indexOf(a.host) - MB_FOOT.indexOf(b.host));
      nav._mbFoot = h('div', { class: 'mbfoot', role: 'group', 'aria-label': 'Ara sıra kullanılanlar' }, foot.map(r => mbBtn(Object.assign(r, { small: true, icon: r.host === 'sim' ? (NAV_ICON.sim || 'grid') : 'sliders', pill: r.host === 'sim' ? null : pill }))));
    }
    return nav;
  };

  // Pano: yönetici masası (onay ve dikkat isteyenler) üstte, bölge sayıları altta
  const _dash = PAGES.dashboard;
  PAGES.dashboard = function () {
    const d = _dash.apply(this, arguments);
    if (!pageOK('home')) return d;
    let top = null; try { top = PAGES.home(); } catch (e) { top = null; }
    if (!top) return d;
    const z = Z(), hd = top.querySelector('h2');
    if (hd) hd.textContent = 'Pano · ' + z.name;
    const dh = d.querySelector('h2'); if (dh) { const sub = dh.nextElementSibling; dh.textContent = 'Bölge sayıları'; dh.classList.add('mbsec'); if (sub && sub.tagName === 'P') sub.remove(); }
    return h('div', { class: 'mbpano' }, top, d);
  };
  // Eski "Masam" bağlantıları Pano'ya gider
  { const _lp = landingPage; landingPage = function () { const p = _lp(); return p === 'home' && pageOK('dashboard') ? 'dashboard' : p; }; }

  const _sh = shell; shell = function () {
    if (S.page === 'home' && pageOK('dashboard')) S.page = 'dashboard';
    const v = _sh.apply(this, arguments);
    try {
      const nav = v.querySelector('nav.snav');
      if (nav && nav._mbFoot) nav.parentNode.insertBefore(nav._mbFoot, nav.nextSibling);
      const c = v.querySelector('.crumbs b'), title = MB_TITLE[S.page];
      if (c && title) { const n = NAV.find(x => x[1] === S.page), tabs = v.querySelector('.yptabs'); c.textContent = ''; c.appendChild(document.createTextNode(t(title) + (tabs && n && n[3] !== title ? ' › ' + t(n[3]) : ''))); }
    } catch (e) { if (window.console) console.warn('menu', e); }
    return v;
  };

  const TR = {
    'Operasyon ve altyapı': ['Operations and infrastructure', 'Эксплуатация и инфраструктура', 'Operatsiya va infratuzilma'],
    'Finans ve yönetim': ['Finance and management', 'Финансы и управление', 'Moliya va boshqaruv'],
    'Belgeler ve imzalar': ['Documents and signatures', 'Документы и подписи', 'Hujjatlar va imzolar'],
    'Harita ve varlıklar': ['Map and assets', 'Карта и активы', 'Xarita va aktivlar'],
    'Ayarlar': ['Settings', 'Настройки', 'Sozlamalar'],
    'Firma bilgilerim': ['My company details', 'Данные моей компании', 'Kompaniyam maʼlumotlari'],
    'Bölge sayıları': ['Zone figures', 'Показатели зоны', 'Hudud koʻrsatkichlari'],
    'Ara sıra kullanılanlar': ['Used occasionally', 'Используется иногда', 'Vaqti-vaqti bilan ishlatiladi']
  };
  Object.keys(TR).forEach(k => { if (!I18N[k]) I18N[k] = TR[k]; }); if (typeof TC !== 'undefined' && TC.clear) TC.clear();

  const st = document.createElement('style');
  st.textContent = '.mbfoot{display:flex;flex-direction:column;gap:.1rem;padding:.55rem 0 0;border-top:1px solid var(--line)}'
    + '.mbfoot .nitem{padding:.4rem .65rem;font-size:.86rem;color:var(--muted,#6b7a90)}'
    + '.mbfoot .nitem.on{color:var(--ink)}'
    + '.mbpano>div+div{margin-top:1.6rem}'
    + 'h2.mbsec{font-size:1.15rem;margin-top:.4rem}';
  document.head.appendChild(st);
}
