// ===== v185: Saha takip S1. Alanlar, ekipler ve arızanın alanın ekibine kendiliğinden gitmesi =====
// Alan = parsel kümesi + elektrik, su ve yol ekibi (z.fld.area). Ekipler z.fld.tm'de; FL_TEAMS ve FL_UNITS bulunulan bölgeye göre yerinde güncellenir.
// Arıza kaydedilince iş emri açılır ve arızanın olduğu alanın ekibine gider. O alanın o işe bakan ekibi yoksa iş operasyon merkezinde bekler.
const SA = (() => {
  const { hero, facts, xBtn, zoneMap } = NBX, WHO = 'IQPark', RED = '#ff7d72', PAL = ['#4fb4ff', '#4fe0b0', '#ffc861', '#a897ff', '#ff9fc0', '#5ff0ff', '#d9a77a', '#b8e35c'];
  const DEF = [['Ekip-1', 'elk'], ['Ekip-4', 'elk'], ['Ekip-2', 'su'], ['Ekip-5', 'su'], ['Ekip-3', 'yol']];
  const UN = [['elk', 'Elektrik', 'bolt', 'Elektrik ve aydınlatma'], ['su', 'Su', 'drop', 'Su, kanalizasyon ve yağmur suyu'], ['yol', 'Yol', 'route', 'Yol, gaz, fiber ve genel bakım']];
  const SKILL = { elk: 'Elektrik ve aydınlatma', su: 'Su ve kanalizasyon', yol: 'Yol, peyzaj ve genel bakım' };
  const unitOf = k => k === 'electric' ? 'elk' : ['water', 'sewer', 'storm'].indexOf(k) >= 0 ? 'su' : 'yol', unName = k => UN.find(u => u[0] === k)[1];
  const OPEN = ['acik', 'atandi', 'devam'], isOpen = w => OPEN.indexOf(w.status) >= 0, mayEdit = () => can('dispatch', 'a'), mayMove = () => can('dispatch', 'w');

  // ----- Ekip listesi: bölgenin kaydından
  let mark = '';
  function put(tm) { const k = tm.map(x => x.n + '|' + x.u).join(';'); if (k === mark) return; mark = k;
    FL_UNITS.forEach(u => { u.teams = tm.filter(x => x.u === u.key).map(x => x.n); }); FL_TEAMS.length = 0; FL_UNITS.forEach(u => FL_TEAMS.push(...u.teams));
    const C = { elk: ['bolt', '#d39b18'], su: ['drop', '#2f7fd1'], yol: ['leaf', '#3d9a5f'] }; if (typeof VIS_TYPE !== 'undefined') { tm.forEach(x => { VIS_TYPE[x.n] = C[x.u]; }); VIS_TMAP = null; } }
  function init(z, F) {
    if (!F.tm) F.tm = Object.keys(F.crew).map(n => ({ n, u: F.crew[n].unit })).sort((a, b) => DEF.findIndex(d => d[0] === a.n) - DEF.findIndex(d => d[0] === b.n));
    if (!F.area) { const P = z.parcels || [], n = P.length ? Math.max(...P.map(p => p.col)) + 1 : 0, step = Math.max(1, Math.ceil(n / 3)), ok = x => F.crew[x] ? x : null;
      F.area = [['Alan A', 'Ekip-1', 'Ekip-2', 'Ekip-3'], ['Alan B', 'Ekip-4', 'Ekip-5', 'Ekip-3'], ['Alan C', 'Ekip-1', 'Ekip-2', null]].map((a, i) => ({ id: 'AL-' + (i + 1), name: a[0], c: PAL[i], pc: P.filter(p => Math.min(2, Math.floor(p.col / step)) === i).map(p => p.id), t: { elk: ok(a[1]), su: ok(a[2]), yol: ok(a[3]) } })).filter(a => a.pc.length); F.an = 4; }
  }
  { const _f = flS; flS = function (z) { if (!(z.fld && z.fld.v === 2)) put(DEF.map(d => ({ n: d[0], u: d[1] }))); const F = _f(z); if (!F.tm || !F.area) init(z, F); put(F.tm); return F; }; }
  const areas = z => flS(z).area, teamsOf = (z, u) => flS(z).tm.filter(x => x.u === u).map(x => x.n);
  const def = x => FL_TEAMS.indexOf(x) >= 0 ? x : FL_TEAMS[0];
  const tag = tm => { const m = String(tm).match(/\d+/); return m ? 'E' + m[0] : String(tm).slice(0, 2).toUpperCase(); };
  const opts = () => FL_TEAMS.map(x => ({ value: x, label: x }));

  // ----- Yer: arızanın, varlığın ya da firmanın bulunduğu parsel ve alan
  function parcelAt(z, o) {
    const P = z.parcels || []; if (!P.length) return null; const near = (x, y) => { let b = null, bd = 1e9; P.forEach(p => { const dx = Math.max(p.x - x, 0, x - p.x - p.w), dy = Math.max(p.y - y, 0, y - p.y - p.h), d = Math.hypot(dx, dy); if (d < bd) { bd = d; b = p; } }); return b; };
    const f = o.faultId ? z.faults.find(x => x.id === o.faultId) : o.segId ? o : null, sg = segOf(z, f ? f.segId : o.ref);
    if (f && sg && sg.col != null) { const c = z.companies.find(x => f.reporterId ? x.id === f.reporterId : x.name === f.reporter), p = c && P.find(x => x.companyId === c.id); if (p && p.col === sg.col && (!sg.side || p.side === sg.side)) return p; }
    if (sg) return near((sg.x1 + sg.x2) / 2, (sg.y1 + sg.y2) / 2);
    const a = o.ref && z.assets.find(x => x.id === o.ref); if (a) { const g = a.x != null ? a : segOf(z, a.segId); if (g) return a.x != null ? near(a.x, a.y) : near((g.x1 + g.x2) / 2, (g.y1 + g.y2) / 2); }
    if (o.pc != null && P[o.pc]) return P[o.pc]; if (o.companyId) return P.find(x => x.companyId === o.companyId) || null; return null;
  }
  const areaOf = (z, o) => { const p = parcelAt(z, o); return p ? areas(z).find(a => a.pc.indexOf(p.id) >= 0) || null : null; };
  function teamAt(z, o, unit) { const F = flS(z), a = areaOf(z, o), tm = a && a.t[unit || unitOf(o.kind)]; return { a, tm: tm && F.crew[tm] ? tm : null }; }
  const gaps = z => { const L = []; areas(z).forEach(a => UN.forEach(u => { if (!a.t[u[0]]) L.push({ a, u: u[0] }); })); return L; };
  const loose = z => { const s0 = new Set([].concat(...areas(z).map(a => a.pc))); return z.parcels.filter(p => !s0.has(p.id)); };
  const waiting = z => z.faults.filter(f => !f.orderId && isOpenFault(f));

  // ----- Arıza → iş emri: kayıt bir kişi adına değil platform adına açılır
  function asRule(fn) { const w = S.person, n = S.db.seq; S.person = WHO; try { return fn(); } finally { S.person = w; for (const a of S.db.audit) { if (a.id < n) break; a.role = WHO; } } }
  const vehOf = (F, tm) => (F.veh.find(v => v.team === tm && v.st === 'aktif') || {}).plate || '';
  function give(z, f, auto) {
    const F = flS(z), { a, tm } = teamAt(z, f); if (!tm || f.orderId) return null;
    const run = () => { const w = createOrder(z, { title: KINDS[f.kind].label + ' arıza onarımı (' + f.id + ')', type: 'ariza', kind: f.kind, ref: f.segId, team: tm, priority: 'yuksek', due: addDays(1), faultId: f.id, pick: 1 }), dp = flDepot(z);
      f.orderId = w.id; f.status = 'atandi'; w.veh = vehOf(F, tm); F.trail[w.id] = [{ st: 'alan', at: nowStr(), who: S.person, veh: w.veh, dev: '', x: dp.x, y: dp.y, note: a.name + ' · ' + tm }];
      if (flRouteOn(z) && F.plans[tm]) flPlan(z, tm, true); return w; };
    return auto ? asRule(run) : run();
  }
  let tmr = null;
  { const _cf = createFault; createFault = function (z, o) { const f = _cf.apply(this, arguments); let w = null; try { w = give(z, f, true); } catch (e) { if (window.console) console.warn('alan', e); }
    if (o && o.call && S.view === 'app') { clearTimeout(tmr); tmr = setTimeout(() => { if (w) toast(w.id + ' ' + t('açıldı ve') + ' ' + w.team + ' ' + t('ekibine gitti'), 'ok'); else toast(f.id + ': ' + t('bu alanda bu işe bakan ekip yok, iş operasyon merkezinde bekliyor'), 'warn'); }, 900); }
    return f; }; }
  // Ekip elle seçilmediyse iş emri de alanın ekibine gider (alan bilinmiyorsa birimin ilk ekibine)
  const first = (z, k) => { flS(z); const u = FL_UNITS.find(x => x.key === unitOf(k)); return (u && u.teams[0]) || FL_TEAMS[0]; };
  const pickFor = (z, o) => teamAt(z, o).tm || first(z, o.kind);
  { const _co = createOrder; createOrder = function (z, o) { if (!o || o.pick || !z.parcels) return _co.apply(this, arguments); const tm = pickFor(z, o), w = _co.call(this, z, Object.assign({}, o, o.team ? { team: tm } : {})); w.team = tm; return w; }; }
  { const _y = yzTriage; yzTriage = function (z, r) { const y = _y(z, r), u = r.fault ? unitOf(r.kind) : (FL_UNITS.find(x => x.name === y.unit) || {}).key || unitOf(r.kind), x = teamAt(z, r.fault || { companyId: (r.req || {}).companyId, kind: r.kind }, u);
    y.unit = (FL_UNITS.find(q => q.key === u) || {}).name || y.unit; y.area = x.a; y.gap = !x.tm; y.team = x.tm || (FL_UNITS.find(q => q.key === u) || { teams: [] }).teams[0] || FL_TEAMS[0]; return y; }; }
  { const _c = yzTriCell; yzTriCell = function (z, r) { const c = _c(z, r); if (c && r.yz && r.yz.gap) c.appendChild(h('div', { class: 'sagap' }, r.yz.area ? [h('span', { class: 'notr' }, r.yz.area.name), ': '] : null, h('span', null, r.yz.area ? 'bu işe bakan ekip seçilmemiş' : 'Bu yer hiçbir alana girmiyor'))); return c; }; }

  // Arıza ekranındaki düğmeler
  function faultBtn(z, f) { return h('button', { class: 'primary', onclick: () => { const w = give(z, f, false); if (w) { toast(w.id + ' · ' + w.team, 'ok'); render(); return; } const r = flIntake(z).find(x => x.fault === f); if (r) flDispatch(z, r); } }, 'İş emri oluştur ve ekibe ata'); }
  { const _fa = faultActions; faultActions = function (z, f) { const A = _fa.apply(this, arguments), w = f.orderId && z.orders.find(x => x.id === f.orderId); if (w && isOpenFault(f) && can('orders', 'r')) A.splice(Math.min(1, A.length), 0, h('button', { onclick: () => flTrailDlg(z, w) }, 'İş emrini gör')); return A; }; }

  // ----- Başka ekibe aktarma: gerekçe zorunlu
  async function move(z, w) {
    const F = flS(z), old = w.team, un = unitOf(w.kind), L = FL_TEAMS.filter(x => x !== old).sort((a, b) => (F.crew[b].unit === un) - (F.crew[a].unit === un)); if (!L.length) { toast('Başka ekip yok', 'err'); return; }
    const v = await formDialog(t('Başka ekibe aktar') + ' · ' + w.id, [{ key: 'team', label: 'Yeni ekip', type: 'select', value: L[0], options: L.map(x => ({ value: x, label: x + ' · ' + t(F.crew[x].skill) + ' · ' + flOpenJobs(z, x).length + ' ' + t('açık iş') })) }, { key: 'why', label: 'Gerekçe', type: 'textarea', required: true }],
      { submit: 'Aktar', live: () => h('p', { class: 'small muted' }, h('span', null, 'Şimdiki ekip'), ': ', h('b', { class: 'notr' }, old), w.status === 'devam' ? [' · ', h('span', null, 'işe başlamış; yeni ekip baştan kabul eder')] : null), check: x => String(x.why || '').trim().length < 5 ? t('Gerekçeyi yazın.') : null });
    if (!v) return; const T = F.trail[w.id] = F.trail[w.id] || [], dp = flDepot(z); w.team = v.team; w.veh = vehOf(F, v.team); w.status = 'atandi'; const f = w.faultId && z.faults.find(x => x.id === w.faultId); if (f && isOpenFault(f)) f.status = 'atandi';
    T.push({ st: 'aktar', at: nowStr(), who: S.person, veh: w.veh, dev: '', x: dp.x, y: dp.y, note: old + ' → ' + v.team + ' · ' + v.why.trim() }); audit('update', 'iş emri ' + w.id, 'ekip değişti: ' + old + ' → ' + v.team + ' · ' + v.why.trim(), z.code);
    if (flRouteOn(z)) [old, v.team].forEach(x => { if (F.plans[x]) { if (flOpenJobs(z, x).length) flPlan(z, x, true); else delete F.plans[x]; } });
    document.querySelectorAll('dialog.fldlg').forEach(d => d.close()); toast(w.id + ' ' + v.team + ' ' + t('ekibine aktarıldı'), 'ok'); render();
  }
  FL_STEP.push(['alan', 'Alanın ekibine kendiliğinden gitti', 'route'], ['aktar', 'Başka ekibe aktarıldı', 'users']);
  // Yeni ekip adımlara baştan başlar
  const steps = (z, w) => { const T = flTrail(z, w); let i = -1; T.forEach((e, j) => { if (['atama', 'alan', 'aktar'].indexOf(e.st) >= 0) i = j; }); return T.slice(i + 1); };
  const how = (z, w) => { const e = flTrail(z, w).filter(x => ['atama', 'alan', 'aktar'].indexOf(x.st) >= 0).pop(); return !e ? 'Operasyon merkezi' : e.st === 'alan' ? 'Kendiliğinden' : e.st === 'aktar' ? 'Aktarıldı' : 'Operasyon merkezi'; };
  { const _t = flTrailDlg; flTrailDlg = function (z, w) { _t(z, w); S.flSeen = w.id; const D = [...document.querySelectorAll('dialog.fldlg')].pop(); if (!D) return; const a = areaOf(z, w), f = w.faultId && z.faults.find(x => x.id === w.faultId), b = f && z.dy && z.dy[f.id];
    const L = [a ? ['Sorumlu alan', h('b', { class: 'notr' }, a.name)] : null, ['Ekip', h('b', { class: 'notr' }, w.team)], ['Durum', h('b', null, (ORDER_ST.find(x => x[0] === w.status) || ['', ''])[1])], f ? ['Bildiren', h('b', null, h('span', null, f.channel), ' · ', h('span', { class: 'notr' }, f.caller || f.reporter))] : null, b && window.__dyLabel ? ['Dayanak', h('b', { class: 'notr' }, window.__dyLabel(b))] : null].filter(Boolean);
    D.querySelector('.body').before(h('div', { class: 'sainfo' }, L.map(x => h('div', null, h('span', null, x[0]), x[1])))); if (mayMove() && isOpen(w)) D.querySelector('.row').prepend(h('button', { onclick: () => move(z, w) }, 'Başka ekibe aktar')); }; }
  // Saha takip ekranında ekiplere giden arıza işleri
  function sent(z) { const L = z.orders.filter(w => w.faultId && isOpen(w));
    return [h('h3', { class: 'sp' }, 'Ekiplere giden arıza işleri'), table([{ label: 'İş emri', render: w => h('span', { class: 'mono' }, w.id) }, { label: 'Konu', render: w => h('div', null, h('b', null, KINDS[w.kind] ? KINDS[w.kind].label : w.title), h('div', { class: 'small muted' }, (z.faults.find(f => f.id === w.faultId) || {}).desc || '')) }, { label: 'Sorumlu alan', render: w => { const a = areaOf(z, w); return a ? h('span', { class: 'notr' }, a.name) : '—'; } },
      { label: 'Ekip', render: w => h('b', { class: 'notr' }, w.team) }, { label: 'Nasıl gitti', render: w => h('span', null, how(z, w)) }, { label: 'Durum', render: w => badge((ORDER_ST.find(x => x[0] === w.status) || ['', ''])[1], w.status === 'devam' ? 'ps-devam' : 'ps-talep') },
      { label: '', render: w => h('button', { onclick: () => flTrailDlg(z, w) }, 'İş emrini gör') }], L, 'Ekiplerde açık arıza işi yok')]; }
  { const _r = render; render = function () { try { if (S.view === 'app' && S.zone && S.db.zones[S.zone] && S.db.zones[S.zone].fld) flS(S.db.zones[S.zone]); } catch (e) { /* bölge yok */ } const out = _r.apply(this, arguments);
    try { if (S.page === 'orders' && S.zone && mayMove()) { const z = Z(); document.querySelectorAll('.kanban .wo').forEach(c => { const id = (c.querySelector('b.mono') || {}).textContent, w = z.orders.find(o => o.id === id); if (w && isOpen(w) && !c.querySelector('.saiz')) c.appendChild(h('button', { class: 'ghost small-btn saiz', onclick: () => move(z, w) }, 'Başka ekibe aktar')); }); } } catch (e) { /* pano süslemesi */ } return out; }; }

  // ===== Alanlar ve ekipler ekranı
  let D = null; // çizilen alan taslağı {id, name, pc:{}, t:{}}
  const nextName = z => { const N = areas(z).map(a => a.name.toLowerCase()); for (let i = 0; i < 26; i++) { const n = 'Alan ' + String.fromCharCode(65 + i); if (N.indexOf(n.toLowerCase()) < 0) return n; } return 'Alan ' + (N.length + 1); };
  const nextCol = z => PAL.find(c => !areas(z).some(a => a.c === c)) || PAL[areas(z).length % PAL.length];
  const teamSel = (z, unit, cur, on) => h('select', { 'aria-label': t(unName(unit)) + ' · ' + t('Ekip'), class: cur ? '' : 'sared', onchange: ev => on(ev.target.value || null) }, h('option', { value: '' }, t('Ekip yok')), teamsOf(z, unit).map(x => h('option', { value: x, selected: x === cur ? true : null }, x + ' · ' + flS(z).crew[x].chief)));
  async function flush(z, a) { const L = waiting(z).filter(f => { const x = teamAt(z, f); return x.tm && x.a === a; }); if (!L.length) return; if (!await confirmDialog(a.name + ': ' + L.length + ' ' + t('arıza ekip bekliyor. Şimdi ekibine gönderilsin mi?'), t('Ekibe gönder'))) return; L.forEach(f => give(z, f, false)); toast(L.length + ' ' + t('arıza ekibine gitti'), 'ok'); render(); }
  function setTeam(z, a, unit, tm) { audit('update', 'alan ' + a.name, unName(unit) + ': ' + (a.t[unit] || 'ekip yok') + ' → ' + (tm || 'ekip yok'), z.code); a.t[unit] = tm; render(); if (tm) flush(z, a); }
  async function rename(z, a) { const v = await formDialog(t('Alanın adı'), [{ key: 'n', label: 'Alan adı', required: true, value: a.name }], { check: x => bad(z, x.n, a.id) }); if (!v) return; audit('update', 'alan ' + a.name, 'yeni adı: ' + v.n.trim(), z.code); a.name = v.n.trim(); render(); }
  const bad = (z, n, id) => { n = String(n || '').trim(); return !n ? t('Alan adını yazın.') : areas(z).some(a => a.id !== id && a.name.toLowerCase() === n.toLowerCase()) ? t('Bu adda bir alan var.') : null; };
  async function drop(z, a) { if (!await confirmDialog(a.name + ' ' + t('silinsin mi? Parselleri alansız kalır; oradaki yeni arızalar operasyon merkezine düşer.'), t('Sil'))) return; const L = areas(z); L.splice(L.indexOf(a), 1); S.saSel = null; audit('delete', 'alan ' + a.name, a.pc.length + ' parsel', z.code); render(); }
  function save(z) {
    const L = areas(z), ids = Object.keys(D.pc).map(Number), m = bad(z, D.name, D.id) || (!ids.length ? t('Haritada en az bir parsel seçin.') : null); if (m) { toast(m, 'err'); return; }
    const gone = []; L.forEach(a => { if (a.id === D.id) return; a.pc = a.pc.filter(i => !D.pc[i]); if (!a.pc.length) gone.push(a); }); gone.forEach(a => { L.splice(L.indexOf(a), 1); audit('delete', 'alan ' + a.name, 'bütün parselleri ' + D.name.trim() + ' alanına geçti', z.code); });
    let a = L.find(x => x.id === D.id); const F = flS(z); if (!a) { a = { id: 'AL-' + (F.an = (F.an || L.length + 1) + 1), c: nextCol(z) }; L.push(a); audit('create', 'alan ' + D.name.trim(), ids.length + ' parsel', z.code); } else audit('update', 'alan ' + D.name.trim(), ids.length + ' parsel', z.code);
    a.name = D.name.trim(); a.pc = ids; a.t = Object.assign({ elk: null, su: null, yol: null }, D.t); D = null; S.saSel = a.id; toast(a.name + ' ' + t('kaydedildi'), 'ok'); render(); flush(z, a);
  }
  const draft = (z, a) => { D = { z: z.code, id: a ? a.id : null, name: a ? a.name : nextName(z), pc: {}, t: a ? Object.assign({}, a.t) : { elk: null, su: null, yol: null } }; if (a) a.pc.forEach(i => { D.pc[i] = 1; }); };

  function mapHero(z) {
    const ed = mayEdit(), L = areas(z), G = gaps(z), LO = loose(z), wrap = h('div', { class: 'nbmapw' }), side = h('div', { class: 'nbside' }); if (D && (D.z !== z.code || !ed)) D = null; if (!L.some(a => a.id === S.saSel)) S.saSel = null;
    let skip = false; const own = {}; L.forEach(a => a.pc.forEach(i => { own[i] = a; }));
    const unitRow = (u, body) => h('div', { class: 'saun' }, icon(u[2], 18), h('b', { title: t(u[3]) }, u[1]), body);
    const pick = p => { if (skip) return; if (D) { if (D.pc[p.id]) delete D.pc[p.id]; else D.pc[p.id] = 1; } else { const a = own[p.id]; S.saSel = a && a.id !== S.saSel ? a.id : null; } fill(p.id); };
    // Basılı tutup çevreleme: çizginin içinde kalan parseller alana girer
    const lasso = svg => { const pt = ev => { const m = svg.getScreenCTM(), q = svg.createSVGPoint(); q.x = ev.clientX; q.y = ev.clientY; return q.matrixTransform(m.inverse()); };
      svg.addEventListener('pointerdown', ev => { if (ev.button) return; const P = [pt(ev)], ln = s('path', { class: 'salas' }); svg.appendChild(ln);
        const mv = e => { P.push(pt(e)); ln.setAttribute('d', 'M' + P.map(q => q.x.toFixed(1) + ' ' + q.y.toFixed(1)).join('L') + 'Z'); };
        const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); ln.remove();
          const X = P.map(q => q.x), Y = P.map(q => q.y); if (Math.max(...X) - Math.min(...X) < 12 && Math.max(...Y) - Math.min(...Y) < 12) return; skip = true; setTimeout(() => { skip = false; }, 0);
          const inn = (x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i].y > y) !== (P[j].y > y) && x < (P[j].x - P[i].x) * (y - P[i].y) / (P[j].y - P[i].y) + P[i].x) c = !c; return c; };
          const hit = z.parcels.filter(p => inn(p.x + p.w / 2, p.y + p.h / 2)); hit.forEach(p => { D.pc[p.id] = 1; }); if (hit.length) fill(); };
        window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); }); };
    const draw = () => { const sel = L.find(a => a.id === S.saSel), pad = 7;
      const under = s('g', null, L.map(a => s('g', { opacity: D || (sel && sel !== a) ? 0.25 : 1 }, z.parcels.filter(p => own[p.id] === a).map(p => s('rect', { x: p.x - pad - 5, y: p.y - pad, width: p.w + 24 - 0 , height: p.h + pad * 2, rx: 9, fill: a.c, 'fill-opacity': 0.13 })))));
      const over = s('g', null, L.map(a => { const Q = z.parcels.filter(p => own[p.id] === a).sort((p, q) => p.y - q.y || p.x - q.x)[0]; if (!Q) return null; const miss = UN.some(u => !a.t[u[0]]); return s('text', { class: 'salab notr', x: Q.x, y: Q.y - 9, fill: miss ? RED : a.c, opacity: D || (sel && sel !== a) ? 0.35 : 1 }, a.name + (miss ? ' (!)' : '')); }));
      const svg = zoneMap(z, { label: 'Alan haritası', pick, under, over, parcel: p => { const a = own[p.id], on = D ? D.pc[p.id] : sel && a === sel; return { c: D ? (on ? '#ffffff' : a ? a.c : '#93a9bf') : a ? a.c : RED, cls: (on ? 'on' : '') + (!D && sel && !on ? ' dim' : '') + (D && !on ? ' quiet' : '') + (!a ? ' saout' : ''), aria: t('Parsel') + ' ' + p.code + ', ' + (a ? a.name : t('alansız')) + (D && on ? ', ' + t('seçili') : '') }; } });
      if (D) { svg.classList.add('sadraw'); lasso(svg); }
      wrap.replaceChildren(...(D ? [h('p', { class: 'sahint' }, 'Basılı tutup çevreleyin; tek parsel eklemek ya da çıkarmak için parsele basın')] : []), svg, h('div', { class: 'nbleg' }, D ? null : [L.slice(0, 8).map(a => h('span', { style: '--rc:' + a.c }, h('i'), h('span', { class: 'notr' }, a.name))), LO.length || G.length ? h('span', { style: '--rc:' + RED }, h('i'), 'Ekibi ya da alanı eksik') : null])); };
    const card = a => { const go = () => { S.saSel = a.id; fill(); }; return h('button', { type: 'button', class: 'nbcard saar', style: '--cc:' + a.c, 'data-a': a.id, onclick: go }, h('span', { class: 'nbhd' }, h('b', { class: 'nbt notr' }, a.name), h('span', { class: 'nbout notr' }, a.pc.length + ' ' + t('parsel'))),
      h('span', { class: 'satri' }, UN.map(u => h('span', { class: a.t[u[0]] ? '' : 'no', title: t(u[1]) }, icon(u[2], 15), h('span', { class: 'notr' }, a.t[u[0]] || t('Ekip yok')))))); };
    const detail = a => { const jobs = z.orders.filter(w => isOpen(w) && w.faultId && areaOf(z, w) === a).length; return h('div', { class: 'nbcard nbdet', style: '--cc:' + a.c }, h('div', { class: 'nbhd' }, h('b', { class: 'nbt notr' }, a.name), xBtn(() => { S.saSel = null; fill(); })), facts([['Parsel', fmt(a.pc.length)], ['Açık arıza işi', fmt(jobs)]]),
      h('div', { class: 'saform' }, UN.map(u => unitRow(u, ed ? teamSel(z, u[0], a.t[u[0]], v => setTeam(z, a, u[0], v)) : h('b', { class: 'notr' + (a.t[u[0]] ? '' : ' sano') }, a.t[u[0]] || t('Ekip yok'))))), h('p', { class: 'sanote' }, 'Değişiklik yeni arızalar için geçerlidir; açık işler şimdiki ekibinde kalır.'),
      ed ? h('div', { class: 'nbacts' }, h('button', { class: 'primary', onclick: () => { draft(z, a); fill(); } }, 'Parselleri değiştir'), h('button', { onclick: () => rename(z, a) }, 'Adını değiştir'), h('button', { class: 'danger', onclick: () => drop(z, a) }, 'Sil')) : null); };
    const form = () => { const n = Object.keys(D.pc).length, from = L.filter(a => a.id !== D.id).map(a => [a, a.pc.filter(i => D.pc[i]).length]).filter(x => x[1]);
      return h('div', { class: 'nbcard nbdet', style: '--cc:#5cc6ff' }, h('div', { class: 'nbhd' }, h('b', { class: 'nbt' }, D.id ? 'Alanı yeniden çiz' : 'Yeni alan'), h('span', { class: 'nbout notr sacnt' }, n + ' ' + t('parsel seçili'))),
        from.map(x => h('p', { class: 'sanote' }, h('span', { class: 'notr' }, x[0].name + ': ' + x[1] + ' '), h('span', null, x[1] === x[0].pc.length ? 'parselin hepsi bu alana geçer ve o alan silinir' : 'parsel bu alana geçer'))),
        h('div', { class: 'saform' }, h('label', null, h('span', null, 'Alan adı'), h('input', { value: D.name, maxlength: 24, autocomplete: 'off', oninput: ev => { D.name = ev.target.value; } })), UN.map(u => unitRow(u, teamSel(z, u[0], D.t[u[0]], v => { D.t[u[0]] = v; fill(); })))),
        h('div', { class: 'nbacts' }, h('button', { class: 'primary', onclick: () => save(z) }, 'Alanı kaydet'), n ? h('button', { onclick: () => { D.pc = {}; fill(); } }, 'Seçimi temizle') : null, h('button', { onclick: () => { D = null; fill(); } }, 'Vazgeç'))); };
    const warn = () => { const W = waiting(z).filter(f => !teamAt(z, f).tm).length; return h('div', { class: 'nbcard sawarn', style: '--cc:' + RED, role: 'status' }, h('b', { class: 'nbt' }, icon('alert', 18), h('span', null, 'Ekibi olmayan yer var')),
      G.slice(0, 4).map(g => h('button', { type: 'button', class: 'sagb', onclick: () => { S.saSel = g.a.id; D = null; fill(); } }, h('span', null, h('span', { class: 'notr' }, g.a.name), ' · ', h('span', null, unName(g.u))), ed ? h('small', null, 'Ekip seç') : icon('arrow', 14))), G.length > 4 ? h('small', { class: 'notr' }, '+' + (G.length - 4)) : null,
      LO.length ? h('p', null, h('span', { class: 'notr' }, LO.length + ' '), h('span', null, 'parsel hiçbir alanda değil')) : null, h('p', null, 'Buralardaki arıza operasyon merkezine düşer.', W ? [' ', h('b', { class: 'notr' }, W + ' ' + t('arıza bekliyor'))] : null)); };
    const fill = foc => { draw(); const a = L.find(x => x.id === S.saSel); btn.style.display = D ? 'none' : ''; side.replaceChildren(...(D ? [form()] : a ? [detail(a)] : [G.length || LO.length ? warn() : null, ...L.slice(0, 6).map(card), L.length > 6 ? h('details', { class: 'samore' }, h('summary', null, h('span', { class: 'notr' }, '+' + (L.length - 6) + ' '), h('span', null, 'alan daha')), L.slice(6).map(card)) : null, L.length ? null : h('div', { class: 'nbcard', style: '--cc:#5cc6ff' }, h('b', { class: 'nbt' }, 'Henüz alan yok'), h('p', { class: 'nbdesc' }, 'Alan çizilene kadar bütün arızalar operasyon merkezine düşer.'))].filter(Boolean)));
      if (foc != null) { const e = wrap.querySelector('[data-p="' + foc + '"]'); if (e && document.activeElement === document.body) e.focus({ preventScroll: true }); } };
    const btn = h('div', { class: 'satop' }, ed ? h('button', { class: 'primary', onclick: () => { S.saSel = null; draft(z); fill(); } }, icon('plus', 16), h('span', null, 'Alan çiz')) : null); fill();
    return hero('Alanlar ve ekipler', 'Arıza kaydedilince iş emri açılır ve o alanın ekibine kendiliğinden gider', btn, h('div', { class: 'nbbody' }, wrap, side));
  }

  // ----- Ekipler
  function teamHero(z) {
    const F = flS(z), ed = mayEdit(), card = tm => { const c = F.crew[tm], A = F.area.filter(a => a.t[c.unit] === tm), n = flOpenJobs(z, tm).length;
      return h('div', { class: 'nbcard satm', style: '--cc:' + { elk: '#ffc861', su: '#4fb4ff', yol: '#4fe0b0' }[c.unit], 'data-t': tm }, h('div', { class: 'nbhd' }, h('b', { class: 'nbt notr' }, tm), h('span', { class: 'nbout notr' }, n + ' ' + t('açık iş'))),
        h('ul', null, c.members.map(m => h('li', null, icon(m.name === c.chief ? 'crown' : 'user', 14), h('span', { class: 'notr' }, m.name), m.name === c.chief ? h('small', null, 'Ekip şefi') : null))),
        h('div', { class: 'satg' }, A.length ? A.map(a => h('button', { type: 'button', style: '--rc:' + a.c, onclick: () => { D = null; S.saSel = a.id; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); } }, h('i'), h('span', { class: 'notr' }, a.name))) : h('small', null, 'Bir alana verilmemiş')), ed ? h('div', { class: 'nbacts' }, h('button', { onclick: () => teamDlg(z, tm) }, 'Ekibi düzenle')) : null); };
    return hero('Ekipler', 'Her ekip bir birime bağlıdır; şefini ve üyelerini buradan seçersiniz', ed ? h('div', { class: 'satop' }, h('button', { class: 'primary', onclick: () => teamDlg(z, null) }, icon('plus', 16), h('span', null, 'Ekip ekle'))) : null,
      h('div', { class: 'sacols' }, UN.map(u => { const L = teamsOf(z, u[0]); return h('div', null, h('div', { class: 'sauh' }, icon(u[2], 20), h('div', null, h('b', null, u[1]), h('small', null, u[3]))), L.slice(0, 3).map(card), L.length > 3 ? h('details', { class: 'samore' }, h('summary', null, h('span', { class: 'notr' }, '+' + (L.length - 3) + ' '), h('span', null, 'ekip daha')), L.slice(3).map(card)) : null, L.length ? null : h('div', { class: 'nbcard sawarn', style: '--cc:' + RED }, h('p', null, 'Bu birimde ekip yok'))); })));
  }
  function teamDlg(z, tm) {
    const F = flS(z), c = tm && F.crew[tm]; let mem = c ? c.members.map(m => Object.assign({}, m)) : [], chief = c ? c.chief : '';
    const ppl = []; FL_TEAMS.forEach(x => F.crew[x].members.forEach(m => ppl.push({ name: m.name, user: m.user, tm: x }))); S.db.users.filter(u => u.zone === z.code && u.role === 'field' && u.active !== false).forEach(u => { if (!ppl.some(p => p.user === u.username)) ppl.push({ name: u.name.replace(/ \(Ekip-\d\)$/, ''), user: u.username, tm: null }); });
    const err = h('div', { class: 'live' }), list = h('div', { class: 'samem' }), sel = h('select', { id: 'sa_add', 'aria-label': t('Kişi ekle') }), nw = h('input', { id: 'sa_new', placeholder: t('ya da yeni kişinin adı'), 'aria-label': t('ya da yeni kişinin adı'), autocomplete: 'off' });
    const name = h('input', { id: 'sa_name', required: true, maxlength: 24, autocomplete: 'off', value: tm || 'Ekip-' + (Math.max(0, ...FL_TEAMS.map(x => +(x.match(/\d+/) || [0])[0])) + 1) }), unit = h('select', { id: 'sa_unit' }, UN.map(u => h('option', { value: u[0], selected: c && c.unit === u[0] ? true : null }, t(u[1]) + ' · ' + t(u[3]))));
    const say = m => { err.replaceChildren(h('p', { class: 'msg err' }, m)); };
    const paint = () => { if (!mem.some(m => m.name === chief)) chief = mem[0] ? mem[0].name : ''; list.replaceChildren(...(mem.length ? mem.map(m => h('div', { class: 'samr' }, h('label', null, h('input', { type: 'radio', name: 'sa_chief', checked: m.name === chief ? true : null, onchange: () => { chief = m.name; paint(); } }), h('span', { class: 'notr' }, m.name), m.name === chief ? h('small', null, 'Ekip şefi') : null), h('button', { type: 'button', class: 'ghost', 'aria-label': t('Çıkar') + ' ' + m.name, onclick: () => { mem = mem.filter(x => x !== m); paint(); } }, 'Çıkar'))) : [h('p', { class: 'small muted' }, 'Henüz üye yok')]));
      sel.replaceChildren(h('option', { value: '' }, t('Listeden seçin')), ...ppl.filter(p => !mem.some(m => m.name === p.name)).map(p => h('option', { value: p.name }, p.name + (p.tm ? ' · ' + p.tm : '')))); };
    const add = () => { const n = (nw.value.trim() || sel.value).replace(/\s+/g, ' '); if (!n) { say(t('Listeden bir kişi seçin ya da adını yazın.')); return; } if (mem.some(m => m.name.toLowerCase() === n.toLowerCase())) { say(t('Bu kişi zaten ekipte.')); return; } const p = ppl.find(x => x.name.toLowerCase() === n.toLowerCase()); mem.push(p ? { name: p.name, user: p.user } : { name: n }); nw.value = ''; err.replaceChildren(); paint(); };
    const close = () => dlg.close();
    const ok = () => { const n = name.value.trim(), u = unit.value; if (!n) return say(t('Ekip adını yazın.')); if (FL_TEAMS.some(x => x !== tm && x.toLowerCase() === n.toLowerCase())) return say(t('Bu adda bir ekip var.')); if (!mem.length) return say(t('Ekibe en az bir kişi ekleyin.'));
      const used = tm ? F.area.filter(a => a.t[c.unit] === tm) : []; if (tm && u !== c.unit && used.length) return say(tm + ': ' + used.map(a => a.name).join(', ') + '. ' + t('Birimi değiştirmeden önce bu alanlara başka ekip seçin.'));
      const from = {}; mem.forEach(m => { const p = ppl.find(x => x.name === m.name); if (p && p.tm && p.tm !== tm) from[p.tm] = (from[p.tm] || 0) + 1; }); const empty = Object.keys(from).find(x => F.crew[x].members.length <= from[x]); if (empty) return say(empty + ' ' + t('ekibi boş kalır; önce oraya başka kişi ekleyin.'));
      Object.keys(from).forEach(x => { const q = F.crew[x]; q.members = q.members.filter(m => !mem.some(y => y.name === m.name)); if (!q.members.some(m => m.name === q.chief)) q.chief = q.members[0].name; });
      if (tm && n !== tm) { F.crew[n] = F.crew[tm]; delete F.crew[tm]; if (F.plans[tm]) { F.plans[n] = F.plans[tm]; F.plans[n].team = n; delete F.plans[tm]; } z.orders.forEach(w => { if (w.team === tm) w.team = n; }); F.veh.forEach(v => { if (v.team === tm) v.team = n; }); F.area.forEach(a => UN.forEach(q => { if (a.t[q[0]] === tm) a.t[q[0]] = n; })); S.db.users.forEach(x => { if (x.zone === z.code && x.team === tm) x.team = n; }); if (S.flTeam === tm) S.flTeam = n; if (S.team === tm) S.team = n; }
      mem.sort((a, b) => (b.name === chief) - (a.name === chief)); F.crew[n] = { chief, members: mem, skill: SKILL[u], unit: u }; const r = F.tm.find(x => x.n === tm); if (r) { r.n = n; r.u = u; } else F.tm.push({ n, u });
      mem.forEach(m => { const x = m.user && S.db.users.find(q => q.username === m.user); if (x) x.team = n; }); audit(tm ? 'update' : 'create', 'ekip ' + n, unName(u) + ' · şef ' + chief + ' · ' + mem.length + ' kişi' + (tm && tm !== n ? ' · eski adı ' + tm : ''), z.code); flS(z); close(); toast(n + ' ' + t('kaydedildi'), 'ok'); render(); };
    const del = async () => { const used = F.area.filter(a => a.t[c.unit] === tm), n = flOpenJobs(z, tm).length; if (used.length) return say(tm + ': ' + used.map(a => a.name).join(', ') + '. ' + t('Silmeden önce bu alanlara başka ekip seçin.')); if (n) return say(tm + ': ' + n + ' ' + t('açık iş var; önce başka ekibe aktarın.')); if (F.tm.length < 2) return say(t('Son ekip silinemez.')); if (c.members.some(m => m.user)) return say(t('Bu ekipte saha uygulamasını kullanan kişi var; önce onu başka ekibe alın.'));
      close(); if (!await confirmDialog(tm + ' ' + t('silinsin mi? Eski iş kayıtları durur.'), t('Sil'))) return; F.tm = F.tm.filter(x => x.n !== tm); delete F.crew[tm]; delete F.plans[tm]; F.veh.forEach(v => { if (v.team === tm) v.team = null; }); audit('delete', 'ekip ' + tm, 'silindi', z.code); flS(z); render(); };
    const dlg = h('dialog', { class: 'sadlg' }, h('h3', null, tm ? [h('span', null, 'Ekibi düzenle'), ' · ', h('span', { class: 'notr' }, tm)] : 'Yeni ekip'), h('label', { for: 'sa_name' }, 'Ekip adı'), name, h('label', { for: 'sa_unit' }, 'Birim'), unit,
      h('label', null, 'Üyeler (şefi işaretleyin)'), list, h('div', { class: 'saadd' }, sel, nw, h('button', { type: 'button', onclick: add }, 'Kişi ekle')), err, h('div', { class: 'row' }, tm ? h('button', { type: 'button', class: 'danger sadel', onclick: del }, 'Ekibi sil') : null, h('button', { type: 'button', onclick: close }, 'Vazgeç'), h('button', { type: 'button', class: 'primary', onclick: ok }, 'Kaydet')));
    nw.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); add(); } }); dlg.addEventListener('close', () => dlg.remove()); paint(); document.body.appendChild(dlg); if (dlg.showModal) dlg.showModal();
  }
  PAGES.alanlar = () => { const z = Z(); flS(z); return h('div', { class: 'olcpage lsoff sapage' }, mapHero(z), teamHero(z)); };

  // ----- Menü: Saha takip ile aynı yetki, aynı sekme grubu
  ICONS.alanlar = 'M4 5l6-2 5 2 5-2v15l-5 2-5-2-6 2zM10 3v15M15 5v15'; NAV_ICON.alanlar = 'alanlar';
  { const i = NAV.findIndex(n => n[1] === 'dispatch'); NAV.splice(i + 1, 0, ['Operasyon', 'alanlar', 'dispatch', 'Alanlar ve ekipler']); } if (typeof ypRegroup === 'function') ypRegroup();
  { const _mo = menuOK; menuOK = function (page) { return _mo(page === 'alanlar' ? 'dispatch' : page); }; }
  RB_RULES.push({ k: 'alanekip', label: 'Ekibi olmayan alan', cond: 'Elektrik, su ya da yol ekibi seçilmemiş alan', thr: null, unit: '', to: ['zone_admin', 'dispatcher'], page: 'alanlar', tg: false, ev: 'order', run: z => z.fld && z.fld.area ? gaps(z).map(g => ({ key: g.a.id + g.u, text: g.a.name + ' · ' + t(unName(g.u)) + ': ' + t('Ekip yok') })) : [] });

  const st = document.createElement('style'); st.id = 'saha-css'; st.textContent = `
.nb .satop { display: flex; gap: 10px; } .nb .satop button, .sapage .nb .nbacts button { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 8px 16px; border-radius: 8px; } .nb .satop button.primary { background: #5cc6ff; color: #06203a; border-color: transparent; font-weight: 650; }
.nb .nbpar.saout rect { stroke-dasharray: 6 5; stroke-width: 2.4; } .nb .salab { font-size: 15px; font-weight: 700; paint-order: stroke; stroke: #08203a; stroke-width: 5px; stroke-linejoin: round; pointer-events: none; }
.nb .sahint { margin: 0 0 12px; padding: 10px 14px; border-radius: 8px; background: rgba(92,198,255,.16); color: #fff; }
.nb svg.sadraw { cursor: crosshair; touch-action: none; user-select: none; -webkit-user-select: none; } .nb .salas { fill: rgba(92,198,255,.18); stroke: #fff; stroke-width: 2.5; stroke-dasharray: 7 5; pointer-events: none; }
.nb button.saar { gap: 10px; cursor: pointer; border-radius: 12px; } .nb button.saar:hover { border-color: var(--cc); } .nb .saar .nbhd, .nb .satm .nbhd { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; } .nb .satri { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; font-size: .88rem; font-weight: 500; } .nb .satri > span { display: flex; align-items: center; gap: 6px; min-width: 0; } .nb .satri > span > span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .nb .satri .no, .nb .sano { color: #ffa79f; font-weight: 700; } .nb .satri svg { flex: none; }
.nb .sawarn { gap: 8px; background: linear-gradient(165deg, rgba(120,38,40,.72), rgba(60,20,34,.86)); border-color: ${RED}; } .nb .sawarn .nbt { display: flex; align-items: center; gap: 8px; } .nb .sawarn p { margin: 0; color: #ffe1de; font-size: .92rem; } .nb button.sagb { display: flex; justify-content: space-between; align-items: center; gap: 10px; min-height: 44px; padding: 8px 14px; border-radius: 8px; border: 1px solid rgba(255,255,255,.34); background: rgba(255,255,255,.1); color: #fff; font: inherit; font-weight: 600; box-shadow: none; cursor: pointer; } .nb button.sagb:hover { background: rgba(255,255,255,.2); } .nb .sagb small { color: #ffe1de; font-weight: 500; font-size: .86rem; }
.nb .saform { display: grid; grid-template-columns: 20px auto minmax(0, 1fr); gap: 12px 10px; align-items: center; margin-top: 14px; } .nb .saform label { grid-column: 1 / -1; display: flex; flex-direction: column; gap: 6px; font-size: .92rem; color: #cfe2f0; } .nb .saun { display: contents; } .nb .saun b { color: #fff; } .nb .saun > b:last-child { text-align: right; }
.nb .saform select, .nb .saform input { width: 100%; min-height: 44px; padding: 8px 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,.34); background-color: #0c2c4c; color: #fff; font: inherit; } .nb .saform select.sared { border-color: ${RED}; color: #ffc4be; } .nb .saform select option { background: #0c2c4c; color: #fff; } .nb .sanote { margin: 12px 0 0; color: #cfe2f0; font-size: .86rem; } .nb .sacnt { white-space: nowrap; }
.nb .sacols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; margin-top: 16px; align-items: start; } .nb .sacols > div { display: flex; flex-direction: column; gap: 12px; min-width: 0; } .nb .sauh { display: flex; align-items: center; gap: 10px; color: #fff; min-height: 44px; } .nb .sauh small { display: block; color: #a9cbe4; font-size: .84rem; } .nb .satm { border-radius: 12px; }
.nb .satm ul { list-style: none; margin: 10px 0; padding: 0; display: flex; flex-direction: column; gap: 6px; font-size: .92rem; } .nb .satm li { display: flex; align-items: center; gap: 8px; } .nb .satm li small, .nb .satg small { color: #a9cbe4; font-size: .84rem; } .nb .satg { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; min-height: 44px; } .nb .satg button { display: inline-flex; align-items: center; gap: 7px; min-height: 44px; padding: 6px 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,.24); background: rgba(255,255,255,.06); color: #fff; font: inherit; font-size: .88rem; box-shadow: none; cursor: pointer; } .nb .satg i { width: 11px; height: 11px; border-radius: 3px; background: var(--rc); }
.nb .samore { display: flex; flex-direction: column; gap: 12px; } .nb .samore summary { min-height: 44px; display: flex; align-items: center; gap: 5px; color: #cfe2f0; cursor: pointer; } .nb .samore > .nbcard { margin-bottom: 12px; width: 100%; }
dialog.sadlg { width: min(600px, 94vw); } .sadlg > label { display: block; margin: 14px 0 6px; font-weight: 600; } .sadlg > input, .sadlg > select { width: 100%; } .samem { border: 1px solid var(--line); border-radius: 8px; max-height: 260px; overflow: auto; } .samem > p { margin: 0; padding: 12px; } .samr { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 4px 8px 4px 12px; border-top: 1px solid var(--line); } .samr:first-child { border-top: 0; } .samr label { display: flex; align-items: center; gap: 10px; flex: 1; min-height: 44px; margin: 0; cursor: pointer; } .samr input { width: 20px; height: 20px; min-height: 0; flex: none; margin: 0; } .samr small { color: var(--muted); }
.saadd { display: grid; grid-template-columns: 1fr 1fr auto; gap: 8px; margin-top: 10px; } .saadd > * { min-width: 0; min-height: 44px; } .sadlg .sadel { margin-right: auto; } @media (max-width: 620px) { .saadd { grid-template-columns: 1fr; } }
.sainfo { display: flex; flex-wrap: wrap; gap: 10px 26px; margin: 4px 0 12px; } .sainfo div { display: flex; flex-direction: column; gap: 2px; } .sainfo div > span { color: var(--muted); font-size: .84rem; } .sagap { color: var(--bad, #c0392b); font-weight: 600; font-size: .86rem; } .wo .saiz { margin-top: 6px; }
@media (max-width: 1080px) { .nb .sacols { grid-template-columns: minmax(0, 1fr); } }`;
  document.head.appendChild(st);
//TR//
  // Önizleme kopyası bu sayfayla açılsın (önizleme kısayolu bu bloktan önce çalışıyor)
  try { if (typeof AK_PREVIEW === 'string' && S.userId && !(((window.location && window.location.hash) || '').replace(/^#/, ''))) { const pg = AK_PREVIEW.split('~')[1]; if (pg && S.page !== pg && pageOK(pg)) S.page = pg; } } catch (e) { /* sessiz */ }
  return { def, tag, opts, pickFor, faultBtn, sent, steps, first, areaOf, teamAt, areas };
})();
