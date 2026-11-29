// ===== Sadeleştirme (yapı) · v148 =====
// Menü her çizimde sayfa anahtarına göre yeniden gruplanır. Tekrar eden ekranlar tek menü girişinde birleşir, sayfanın üstünde sekme olarak açılır.
// PAGES fonksiyonları, sayfa anahtarları ve yetkiler değişmez; S.page = 'x' bağlantıları aynen çalışır.
const YP_GROUPS = [
  ['Platform', ['tenants']],
  ['Genel', ['home', 'sim', 'dashboard', 'ebys', 'reports', 'ai', 'zonecards']],
  ['Şirket', ['co_home', 'co_gl', 'co_bud', 'co_tax', 'co_hr', 'co_corp']],
  ['Yatırım ve yerleşim', ['leads', 'applications', 'onboarding', 'parcels', 'pdz', 'contracts', 'cproj', 'ruhsat', 'incentives', 'lease']],
  ['Firmalar ve hizmetler', ['tdo', 'companies', 'zmod', 'uyeler', 'tpark', 'requests', 'musteri', 'alter', 'svc', 'announce', 'share', 'ext', 'ortak', 'kongre']],
  ['Gelişim ofisleri', ['trade', 'miu', 'cluster', 'jobs', 'aday', 'egitim', 'dijdon', 'yesil', 'zw', 'carbon']],
  ['Operasyon', ['faults', 'orders', 'maint', 'dispatch', 'fleet', 'field', 'permits', 'ohs', 'gate', 'scada', 'emerg', 'digital', 'inspsite']],
  ['Harita ve varlıklar', ['map', 'assets', 'twin']],
  ['Enerji ve abonelik', ['billing', 'energy', 'enmud', 'guc', 'enbench']],
  ['Gelir ve tedarik', ['dues', 'gelirnok', 'ticari', 'atm', 'sarj', 'procure', 'supply', 'guar']],
  ['Yönetim', ['board', 'strategy', 'comply', 'kalite', 'consolidated', 'halkla', 'site', 'users', 'roles', 'settings', 'integrations', 'links', 'mobile', 'support', 'hr', 'minusers', 'audit']],
  ['Firmam', ['mytdo', 'myizin', 'mystaffhome', 'mycompany', 'mydocs', 'myruhsat', 'myusers']],
  ['Talepler ve hizmetler', ['myconst', 'myalter', 'mygate', 'netreq', 'myshare', 'mysupply', 'mykongre', 'myortak', 'myzw', 'mytp', 'myarge', 'myokul']],
  ['Ödemeler ve enerji', ['mydues', 'myenergy', 'myguar']]
];
// Eski grup adı → yeni grup (yeni eklenen ve listede olmayan sayfalar için)
const YP_OLD = { 'Yatırım ve hukuk': 'Yatırım ve yerleşim', 'Hizmet ve finans': 'Gelir ve tedarik', 'Harita ve ağ': 'Harita ve varlıklar', 'Sosyal tesisler': 'Firmalar ve hizmetler', 'Firma hizmetleri': 'Firmalar ve hizmetler', 'Dış ticaret ve kümelenme': 'Gelişim ofisleri', 'Firma': 'Talepler ve hizmetler' };
// Birleşen ekranlar: menüde ilk görünen tek giriş, sayfada sekmeler
const YP_MERGE = [
  ['companies', 'zmod', 'uyeler', 'tpark'],
  ['requests', 'alter', 'svc'],
  ['ortak', 'kongre'],
  ['trade', 'miu', 'cluster'],
  ['jobs', 'aday'],
  ['yesil', 'zw', 'carbon'],
  ['dispatch', 'fleet', 'field'],
  ['energy', 'enmud', 'guc', 'enbench'],
  ['gelirnok', 'ticari', 'atm', 'sarj'],
  ['procure', 'supply', 'guar'],
  ['board', 'strategy', 'comply', 'kalite'],
  ['integrations', 'links'],
  ['myizin', 'myruhsat'],
  ['invizin', 'invconst'],
  ['mykongre', 'myortak'],
  ['mytp', 'myarge']
];
const YP_KEY2G = {}; YP_GROUPS.forEach((g, gi) => g[1].forEach((k, i) => { YP_KEY2G[k] = [g[0], gi, i]; }));
const YP_KEY2M = {}; YP_MERGE.forEach(m => m.forEach(k => { YP_KEY2M[k] = m; }));
const ypGroupOf = n => (YP_KEY2G[n[1]] || [YP_OLD[n[0]] || n[0]])[0];
function ypRegroup() { NAV.forEach(n => { if (n[0] === 'Platform' || n[0] === 'Bakanlık' || n[0] === 'Ulusal görünüm' || n[0] === 'Bölge inceleme' || n[0] === 'Hokimlik') return; const g = ypGroupOf(n); if (n[0] !== g) n[0] = g; }); }
ypRegroup();
Object.assign(NAV_COLOR, { 'Şirket': '#74cbc2', 'Yatırım ve yerleşim': '#e2b45e', 'Firmalar ve hizmetler': '#ac98ea', 'Gelişim ofisleri': '#8fcf7a', 'Harita ve varlıklar': '#d78fb8', 'Enerji ve abonelik': '#e3c25a', 'Gelir ve tedarik': '#62c7a6', 'Firmam': '#74cbc2', 'Talepler ve hizmetler': '#ac98ea', 'Ödemeler ve enerji': '#62c7a6' });
if (typeof CLR_GRP !== 'undefined') Object.assign(CLR_GRP, { 'Yatırım ve yerleşim': '#b7791f', 'Firmalar ve hizmetler': '#8a63d2', 'Gelişim ofisleri': '#3d9a5f', 'Harita ve varlıklar': '#c05a93', 'Enerji ve abonelik': '#c08a12', 'Gelir ve tedarik': '#2c8a7a', 'Firmam': '#2c8a7a', 'Talepler ve hizmetler': '#8a63d2', 'Ödemeler ve enerji': '#2c8a7a' });
const ypVisible = () => NAV.filter(n => can(n[2], 'r') && menuOK(n[1]));
// Bir birleşik setin bu kullanıcıya görünen üyeleri
const ypMembers = (k, vis) => { const m = YP_KEY2M[k]; if (!m) return null; const v = m.filter(x => vis.some(n => n[1] === x)); return v.length > 1 ? v : null; };
function ypNav() {
  const vis = ypVisible(), seen = {}, rows = [];
  const cur = vis.some(n => n[1] === S.page) ? null : NAV.find(n => n[1] === S.page && can(n[2], 'r'));
  if (cur) vis.push(cur);
  vis.forEach(n => { const mem = ypMembers(n[1], vis);
    if (mem) { const id = mem.join('|'); if (seen[id]) return; seen[id] = 1; const host = vis.find(x => x[1] === mem[0]); const on = mem.indexOf(S.page) >= 0;
      rows.push({ n: [ypGroupOf(host), on ? S.page : host[1], host[2], host[3]], mem, host: host[1], on }); }
    else rows.push({ n: [ypGroupOf(n), n[1], n[2], n[3]], mem: null, host: n[1], on: n[1] === S.page }); });
  // Grup sırası: rolün menü listesinde ilk geçtiği yer; liste yoksa varsayılan sıra. Grup içi sıra herkes için aynı.
  const L = (typeof menuList === 'function' && menuList()) || null;
  const gIdx = name => { const d = YP_GROUPS.findIndex(g => g[0] === name); return d < 0 ? 99 : d; };
  const gRank = {}; rows.forEach(r => { const g = r.n[0]; let rk = gIdx(g); if (L) { const li = Math.min(...[r.host].concat(r.mem || []).map(k => { const i = L.indexOf(k); return i < 0 ? 999 : i; })); rk = Math.min(li, 998) * 100 + rk; if (g === 'Genel') rk = -1; } gRank[g] = gRank[g] == null ? rk : Math.min(gRank[g], rk); });
  const iIdx = k => (YP_KEY2G[k] || [0, 0, 500])[2];
  const groups = []; rows.forEach(r => { let g = groups.find(x => x.name === r.n[0]); if (!g) groups.push(g = { name: r.n[0], items: [], rows: [] }); g.rows.push(r); });
  groups.sort((a, b) => gRank[a.name] - gRank[b.name]); groups.forEach(g => { g.rows.sort((a, b) => iIdx(a.host) - iIdx(b.host)); g.items = g.rows.map(r => r.n); });
  const pill = r => { if (!r.mem) return navPill(r.host); let s = 0; r.mem.forEach(k => { try { s += navCount(Z(), k) || 0; } catch (e) { /* sessiz */ } }); return s ? h('span', { class: 'npill', title: 'Bekleyen iş', 'aria-label': s + ' bekleyen iş' }, String(s)) : null; };
  return h('nav', { class: 'snav', 'aria-label': 'Ana menü' }, groups.map(g => h('div', { class: 'ngroup' + navGrpCls(g, groups), style: '--gc:' + (NAV_COLOR[g.name] || '#9aa7bd') }, navGrpHead(g, groups),
    g.rows.map(r => h('button', { class: 'nitem' + (r.on ? ' on' : ''), 'aria-current': r.on ? 'page' : null, 'data-pg': r.host, onclick: () => { S.page = r.mem && r.on ? S.page : r.host; S.sel = null; render(); } }, icon(NAV_ICON[r.host] || 'grid', 18), h('span', null, r.n[3]), pill(r))))));
}
// Birleşik ekranın üstündeki sekmeler
function ypTabs() { const vis = ypVisible(), mem = ypMembers(S.page, vis); if (!mem) return null;
  return h('div', { class: 'tabs yptabs', role: 'tablist', 'aria-label': 'Bu ekranın bölümleri' }, mem.map(k => { const n = vis.find(x => x[1] === k); let c = 0; try { c = navCount(Z(), k) || 0; } catch (e) { c = 0; }
    return h('button', { type: 'button', role: 'tab', class: k === S.page ? 'on' : null, 'aria-selected': k === S.page ? 'true' : 'false', onclick: () => { if (S.page === k) return; S.page = k; S.sel = null; render(); } }, icon(NAV_ICON[k] || 'grid', 14), n[3], c ? h('span', { class: 'npill' }, String(c)) : null); })); }
{ const _sh = shell; shell = function () { ypRegroup(); const v = _sh.apply(this, arguments);
  try { if (S.view === 'app' || v.querySelector('nav.snav')) { const old = v.querySelector('nav.snav'); if (old && !(typeof isMin === 'function' && isMin())) old.replaceWith(ypNav());
      const m = v.querySelector('main.main'), tb = ypTabs(); if (m && tb) m.insertBefore(tb, m.firstChild);
      if (tb) { const c = v.querySelector('.crumbs b'), host = NAV.find(x => x[1] === YP_KEY2M[S.page].find(k => ypVisible().some(n => n[1] === k))); if (c && host && host[1] !== S.page) { c.textContent = ''; c.appendChild(document.createTextNode(t(host[3]) + ' › ' + t((NAV.find(x => x[1] === S.page) || [])[3] || ''))); } } } } catch (e) { if (window.console) console.warn('yapi', e); }
  return v; }; }
{ const TRY = {
  'Yatırım ve yerleşim': ['Investment and settlement', 'Инвестиции и размещение', 'Investitsiya va joylashuv'],
  'Firmalar ve hizmetler': ['Companies and services', 'Компании и услуги', 'Kompaniyalar va xizmatlar'],
  'Gelişim ofisleri': ['Development offices', 'Офисы развития', 'Rivojlanish ofislari'],
  'Harita ve varlıklar': ['Map and assets', 'Карта и активы', 'Xarita va aktivlar'],
  'Enerji ve abonelik': ['Energy and subscriptions', 'Энергия и абонементы', 'Energiya va obuna'],
  'Gelir ve tedarik': ['Revenue and procurement', 'Доходы и снабжение', 'Daromad va taʼminot'],
  'Talepler ve hizmetler': ['Requests and services', 'Заявки и услуги', 'Arizalar va xizmatlar'],
  'Ödemeler ve enerji': ['Payments and energy', 'Платежи и энергия', 'Toʻlovlar va energiya'],
  'Bu ekranın bölümleri': ['Sections of this screen', 'Разделы этого экрана', 'Ushbu ekran boʻlimlari']
}; Object.keys(TRY).forEach(k => { if (!I18N[k]) I18N[k] = TRY[k]; }); if (typeof TC !== 'undefined' && TC.clear) TC.clear(); }
{ const st = document.createElement('style'); st.textContent = '.tabs.yptabs { margin: -.2rem 0 1rem; } .tabs.yptabs button { display: inline-flex; align-items: center; gap: .4rem; } .tabs.yptabs .npill { margin-left: .15rem; font-size: .7rem; min-width: 1.2rem; height: 1.2rem; line-height: 1.2rem; padding: 0 .35rem; border-radius: 1rem; background: color-mix(in srgb, var(--accent) 16%, transparent); color: var(--accent); text-align: center; } @media (max-width: 760px) { .tabs.yptabs { flex-wrap: nowrap; overflow-x: auto; } .tabs.yptabs button { white-space: nowrap; } }'; document.head.appendChild(st); }
