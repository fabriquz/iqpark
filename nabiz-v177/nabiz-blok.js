// ===== v177 · 27.12.2026 · Bölge müdürü ana sayfası: "Çalışan bölgenin nabzı" (fabriq: "gelen ekrana göre ana sayfanı dijitalize et") =====
// Tanıtım filmindeki temsili IQPark ekranının çalışan hali. Bütün sayılar platform kayıtlarından gelir, uydurma sayı yoktur.
// Solda üretici merkezli bağ şeması, sağda Doluluk, İhracat, Üretim, Kümelenme. Düğüme basınca sağda o konunun sayıları ve ekranına giden düğme açılır.
// Onay ve dikkat listeleri şemanın altında olduğu gibi durur. Yalnız Pano + Masam birleşik ekranında (Bölge müdürü) görünür.
{
  const nbPct = v => new Intl.NumberFormat(LOC(), { style: 'percent', maximumFractionDigits: 1 }).format(v / 100);
  const nbGo = (pg, set) => () => { if (set) Object.assign(S, set); S.page = pg; S.sel = null; render(); try { window.scrollTo(0, 0); } catch (e) { /* yok */ } };
  const nbPage = L => L.find(p => { try { return pageOK(p[0]); } catch (e) { return false; } }) || null;
  const nbTry = (f, d) => { try { const v = f(); return v == null ? d : v; } catch (e) { return d; } };
  const nbMon = per => { const p = per.split('-'); return t(MONTHS[+p[1] - 1]) + ' ' + p[0].slice(2); };
  // Sayıdan sonra gelen birim adları ve başlık: genel sözlükte aynı kelime başka anlamda çevrildiği için ayrı tutulur
  const NB_U = { firma: ['companies', 'компаний', 'korxona'], 'küme': ['clusters', 'кластеров', 'klaster'], 'tedarikçi': ['suppliers', 'поставщиков', 'taʼminotchi'], 'Üretim': ['Production', 'Производство', 'Ishlab chiqarish'] };
  const nbU = k => { const i = ['en', 'ru', 'uz'].indexOf(LANG); return i < 0 || !NB_U[k] ? t(k) : NB_U[k][i]; };

  // ----- Veri: her düğüm { k, ad, renk, v kısa değer, facts [[ad, değer]], list [[ad, değer]], n uydu sayısı, go ekran }
  function nbData(z) {
    const k = kpis(z), X = nbTry(() => exZone(z), null), prod = nbTry(() => iqsS(z).prod, {}) || {}, last = monthKey(-1);
    const live = z.companies.filter(c => c.status === 'active' && liveCo(c, z)), inProd = live.filter(c => prod[c.id] && prod[c.id] <= todayS);
    const setl = z.companies.filter(c => c.status === 'active' && c.stage && c.stage !== 'tamam' && !liveCo(c, z)).length;
    const use = kd => nbTry(() => olUse(z, last, kd).v, null), el = use('electric'), gas = use('gas'), wat = use('water');
    const ges = nbTry(() => z.ops.ges, []) || [], eF = z.faults.filter(f => isOpenFault(f) && f.kind === 'electric').length;
    const vend = nbTry(() => t1S(z).vendors, []) || [], vA = vend.filter(v => v.status === 'aktif'), ads = nbTry(() => t3S(z).ads.filter(a => a.status === 'acik').length, 0);
    const G = nbTry(() => gtS(z), { trucks: [] }), tr = G.trucks.filter(x => x.date === todayS), ins = nbTry(() => gtInside(z).t.length, 0), shr = nbTry(() => z.ext.logi.filter(x => x.status === 'acik').length, 0);
    const ten = z.companies.filter(c => c.parentId && c.status === 'active'), tApp = nbTry(() => z.ext.tech.filter(x => x.status === 'yeni' || x.status === 'degerlendirme').length, 0);
    const uni = partnerUniv(z), uG = (z.univ || []).filter(u => u.status === 'gorusme').length, prg = z.programs || [];
    const exps = X ? X.exps.slice().sort((a, b) => b.ytd - a.ytd) : [], ST = { planli: 'Planlı', kapida: 'Kapıda', alanda: 'Alanda', cikti: 'Çıktı' };
    const no = 'veri yok', kWh = v => v == null ? no : fmt(v / 1000) + ' MWh', m3 = v => v == null ? no : fmt(v) + ' m³';
    const nodes = [
      { k: 'uretici', ad: 'Üretici', c: '#ffc861', x: 455, y: 345, r: 56, v: fmt(k.companies), u: 'firma', n: 0, go: nbPage([['companies']]), btn: 'Firma listesini aç',
        facts: [['Üretimdeki firma', fmt(inProd.length)], ['Çalışan sayısı', fmt(k.employees)], ['Yerleşim sürecindeki firma', fmt(setl)]],
        lt: 'En çok çalışanı olan firmalar', list: live.slice().sort((a, b) => (b.employees || 0) - (a.employees || 0)).map(c => [c.name, fmt(c.employees)]) },
      { k: 'enerji', ad: 'Enerji', c: '#4fb4ff', x: 425, y: 100, r: 37, v: kWh(el), u: '', n: ges.length, go: nbPage([['enmud'], ['energy']]), btn: 'Enerji ekranını aç',
        facts: [['Elektrik tüketimi', kWh(el)], ['Doğalgaz tüketimi', m3(gas)], ['Su tüketimi', m3(wat)], ['Açık elektrik arızası', fmt(eF)]], per: nbMon(last),
        lt: 'Güneş santralleri', list: ges.slice().sort((a, b) => b.kwp - a.kwp).map(g => [g.companyId ? (coOf(z, g.companyId) || {}).name || '' : t(g.name), fmt(g.kwp) + ' kWp']) },
      { k: 'tedarikci', ad: 'Tedarikçi', c: '#4fb4ff', x: 765, y: 205, r: 37, v: fmt(vA.length), u: 'tedarikçi', n: vA.length, go: nbPage([['procure'], ['supply']]), btn: 'Satın alma ekranını aç',
        facts: [['Onaylı tedarikçi', fmt(vA.length)], ['Başvurusu bekleyen', fmt(vend.filter(v => v.status === 'basvuru').length)], ['Açık ihale', fmt((z.proc || []).filter(p => p.status === 'acik').length)], ['Bölge firmalarının ilanı', fmt(ads)]],
        lt: 'Onaylı tedarikçiler', list: vA.map(v => [v.name, t(v.cat)]) },
      { k: 'lojistik', ad: 'Lojistik', c: '#ff9a5c', x: 790, y: 465, r: 37, v: fmt(tr.length), u: 'tır bugün', n: tr.length, go: nbPage([['gate', { gtTab: 'tir', gtDay: todayS }]]), btn: 'Tır randevularını aç',
        facts: [['Bugünkü tır randevusu', fmt(tr.length)], ['Şu an içeride', fmt(ins)], ['Çıkış yapan', fmt(tr.filter(x => x.status === 'cikti').length)], ['Ortak yük ilanı', fmt(shr)]],
        lt: 'Bugünkü randevular', list: tr.slice().sort((a, b) => String(a.slot).localeCompare(b.slot)).map(x => [x.slot + ' · ' + ((coOf(z, x.companyId) || {}).name || x.plate), t(ST[x.status] || x.status)]) },
      { k: 'teknopark', ad: 'Teknopark', c: '#a897ff', x: 485, y: 578, r: 37, v: fmt(ten.length), u: 'firma', n: ten.length, go: nbPage([['tpark'], ['uyeler']]), btn: nbPage([['tpark']]) ? 'Teknopark ekranını aç' : 'Üyeler ve tesisleri aç',
        facts: [['Teknoparktaki firma', fmt(ten.length)], ['Çalışan sayısı', fmt(sum(ten, 'employees'))], ['Bekleyen başvuru', fmt(tApp)]],
        lt: 'Teknopark firmaları', list: ten.map(c => [c.name, fmt(c.employees)]) },
      { k: 'universite', ad: 'Üniversite', c: '#4fe0b0', x: 150, y: 490, r: 37, v: fmt(uni.length), u: 'protokol', n: uni.length, go: nbPage([['egitim'], ['jobs']]), btn: 'Eğitim ekranını aç',
        facts: [['Protokol imzalanan', fmt(uni.length)], ['Görüşme süren', fmt(uG)], ['Staj ve eğitim programı', fmt(prg.length)], ['Program kontenjanı', fmt(sum(prg, 'quota'))]],
        lt: 'Protokol imzalananlar', list: uni.map(u => [u.name, u.city || '']) },
      { k: 'ihracat', ad: 'İhracat', c: '#ffc861', x: 122, y: 240, r: 37, v: fmt(exps.length), u: 'firma', n: exps.length, go: nbPage([['trade']]), btn: 'Dış ticaret ekranını aç',
        facts: [['İhracat yapan firma', fmt(exps.length)], ['Bu yıl ihracat', X ? hokMoney(X.ytd) : no], ['Yıllık hedef', X && X.tgt ? hokMoney(X.tgt) : t('Hedef yok')], ['Made in Uzbekistan etiketi', fmt(X ? X.miu : 0)]],
        lt: 'En çok ihracat yapanlar', list: exps.map(r => [r.c.name, hokMoney(r.ytd)]) }];
    // Üretim: son 12 ayın her ay sonunda üretimde olan firma sayısı
    const P12 = Array.from({ length: 12 }, (_, i) => monthKey(i - 11)), pS = P12.map(p => live.filter(c => prod[c.id] && prod[c.id].slice(0, 7) <= p && prod[c.id] <= todayS).length);
    // Kümelenme: küme üyesi firmaların aylık ihracatı (bir firma iki kümedeyse bir kez sayılır)
    const cl = z.clusters || [], ids = new Set(); cl.forEach(c => (c.members || []).forEach(id => ids.add(id)));
    const mem = live.filter(c => ids.has(c.id)), rows = X ? X.rows.filter(r => ids.has(r.c.id)) : [];
    const cS = X ? Array.from({ length: X.m }, (_, i) => rows.reduce((a, r) => a + ((r.f.m || [])[i] || 0), 0)) : [], y = todayS.slice(0, 4);
    const goal = nbTry(() => z.ops.goals.find(g => g.kpi === 'occ').target, null);
    return { nodes, occ: k.occ, goal, vac: k.vacant, ex: X && X.tgt ? { pct: 100 * X.ytd / X.tgt, ytd: X.ytd, tgt: X.tgt } : null, exY: X ? X.ytd : null,
      prod: { per: P12, val: pS, n: inProd.length }, clu: { per: cS.map((_, i) => y + '-' + String(i + 1).padStart(2, '0')), val: cS, n: mem.length, k: cl.length } };
  }

  // ----- Çizim yardımcıları
  const nbXY = (cx, cy, r, a) => { const q = a * Math.PI / 180; return [cx + r * Math.cos(q), cy + r * Math.sin(q)]; };
  const nbArc = (cx, cy, r, a0, a1) => { const p = nbXY(cx, cy, r, a0), q = nbXY(cx, cy, r, a1); return 'M' + p.map(v => v.toFixed(1)).join(' ') + 'A' + r + ' ' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + q.map(v => v.toFixed(1)).join(' '); };
  // Halka işareti: yedi dilimli çark (IQPark işareti)
  const nbRing = (r, c) => s('g', { class: 'nbspin' }, Array.from({ length: 7 }, (_, i) => { const a = i * 360 / 7; return s('path', { d: nbArc(0, 0, r, a + 9, a + 360 / 7 - 9), stroke: c, 'stroke-width': r * 0.42, fill: 'none' }); }));
  const NB_SAT = { enerji: [-90, -125, -55, -155, -25, -108, -72, -140], tedarikci: [0, -35, 25, -70, -105, -15, -52, -88], lojistik: [0, -35, 25, -60, 12, -18, -48, -78], teknopark: [0, 180, 20, 160, -12, 192, 10, 170], universite: [180, 145, -145, -110, 165, -165, -128, -92], ihracat: [180, -145, 155, -110, -165, -128, 168, -92] };
  const NB_RING = [['ihracat', 'enerji'], ['enerji', 'tedarikci'], ['tedarikci', 'lojistik'], ['lojistik', 'teknopark'], ['teknopark', 'universite'], ['universite', 'ihracat']];
  const NB_FLOW = { enerji: '#5ff0ff', tedarikci: '#5ff0ff', universite: '#5ff0ff', lojistik: '#ffe2a0', ihracat: '#ffe2a0', teknopark: '#cfd4ff' };

  function nbNet(D, pick) {
    const by = {}; D.nodes.forEach(n => { by[n.k] = n; });
    const C = by.uretici, g = (id, c, o) => s('radialGradient', { id }, s('stop', { offset: '0', 'stop-color': c, 'stop-opacity': o }), s('stop', { offset: '1', 'stop-color': c, 'stop-opacity': 0 }));
    const cols = Array.from(new Set(D.nodes.map(n => n.c))), gid = c => 'nbg' + c.slice(1);
    const line = (a, b, ra, rb) => { const d = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / d, uy = (b.y - a.y) / d; return [a.x + ux * ra, a.y + uy * ra, b.x - ux * rb, b.y - uy * rb].map(v => Math.round(v * 10) / 10); };
    const flows = D.nodes.filter(n => n !== C).map((n, i) => { const L = line(C, n, C.r, n.r), d = 'M' + L[0] + ' ' + L[1] + 'L' + L[2] + ' ' + L[3], c = NB_FLOW[n.k];
      return s('g', { class: 'nbflow', 'data-n': n.k, style: '--i:' + i }, s('path', { d, stroke: c, 'stroke-width': 13, 'stroke-opacity': 0.17, 'stroke-linecap': 'round', pathLength: 1 }), s('path', { d, stroke: c, 'stroke-width': 3.2, 'stroke-linecap': 'round', pathLength: 1 }),
        [0, 1].map(j => s('circle', { class: 'nbpulse', r: 4, fill: '#fff' }, s('animateMotion', { dur: (3.6 + i * 0.35) + 's', begin: '-' + (j * 1.9 + i * 0.4) + 's', repeatCount: 'indefinite', path: d, keyPoints: n.k === 'ihracat' || n.k === 'lojistik' ? '0;1' : '1;0', keyTimes: '0;1', calcMode: 'linear' })))); });
    const rings = NB_RING.map(([a, b]) => { const L = line(by[a], by[b], by[a].r, by[b].r); return s('line', { x1: L[0], y1: L[1], x2: L[2], y2: L[3], stroke: '#4fb4ff', 'stroke-opacity': 0.5, 'stroke-width': 1.6 }); });
    const node = (n, i) => { const sat = (NB_SAT[n.k] || []).slice(0, Math.min(8, n.n)).map((a, j) => nbXY(0, 0, 70 + (j * 37 % 23), a)), big = n === C;
      return s('g', { transform: 'translate(' + n.x + ' ' + n.y + ')' }, s('g', { class: 'nbnode' + (big ? ' big' : '') + (S.nbSel === n.k ? ' on' : ''), 'data-n': n.k, style: '--i:' + i + ';--nc:' + n.c, role: 'button', tabindex: '0', 'aria-pressed': S.nbSel === n.k ? 'true' : 'false', 'aria-label': t(n.ad) + ': ' + n.v + ' ' + nbU(n.u),
        onclick: () => pick(n.k), onkeydown: ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); pick(n.k); } } },
        s('circle', { r: n.r * (big ? 3 : 2.3), fill: 'url(#' + gid(n.c) + ')', 'pointer-events': 'none' }),
        sat.map(p => s('g', { class: 'nbsat' }, s('line', { x1: 0, y1: 0, x2: p[0], y2: p[1], stroke: n.c, 'stroke-opacity': 0.55, 'stroke-width': 1.5 }), s('circle', { cx: p[0], cy: p[1], r: 4.4, fill: '#fff' }), s('circle', { cx: p[0], cy: p[1], r: 9, fill: n.c, 'fill-opacity': 0.28 }))),
        s('circle', { class: 'nbdisc', r: n.r, fill: '#0b2440', stroke: n.c, 'stroke-width': big ? 5 : 4 }), nbRing(n.r * 0.53, n.c),
        s('text', { class: 'nblab', y: n.r + (big ? 34 : 29), 'text-anchor': 'middle' }, n.ad),
        s('text', { class: 'nbval notr', y: n.r + (big ? 58 : 50), 'text-anchor': 'middle' }, n.v + (n.u ? ' ' + nbU(n.u) : '')))); };
    return s('svg', { class: 'nbnet', viewBox: '0 0 930 690', role: 'group', 'aria-label': t('Bölgenin bağları') },
      s('defs', null, cols.map(c => g(gid(c), c, 0.34)), g('nbgc', '#3fae9c', 0.55)),
      s('ellipse', { cx: C.x, cy: C.y, rx: 440, ry: 330, fill: 'url(#nbgc)' }),
      [[190, 128], [310, 210], [430, 292]].map(e => s('ellipse', { cx: C.x, cy: C.y, rx: e[0], ry: e[1], fill: 'none', stroke: '#4fe0b0', 'stroke-opacity': 0.16, 'stroke-width': 1.5 })),
      s('g', { class: 'nbrings' }, rings), s('g', { fill: 'none' }, flows), D.nodes.filter(n => n !== C).concat([C]).map(node));
  }
  // Gösterge: 270 derecelik yay, değer ortada; hedef varsa yayın üstünde çizgi
  function nbGauge(v, c, goal) {
    const a0 = 135, sp = 270, a = a0 + sp * Math.max(0.004, Math.min(1, v / 100)), e = nbXY(70, 70, 54, a), id = 'nbge' + c.slice(1);
    return s('svg', { class: 'nbgauge', viewBox: '0 0 140 128', 'aria-hidden': 'true' }, s('defs', null, s('radialGradient', { id }, s('stop', { offset: '0', 'stop-color': c, 'stop-opacity': 0.7 }), s('stop', { offset: '1', 'stop-color': c, 'stop-opacity': 0 }))),
      s('path', { d: nbArc(70, 70, 54, a0, a0 + sp), stroke: '#8fb6d2', 'stroke-opacity': 0.2, 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none' }),
      Array.from({ length: 25 }, (_, i) => { const p = nbXY(70, 70, 43, a0 + sp * i / 24), q = nbXY(70, 70, 39, a0 + sp * i / 24); return s('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: '#8fb6d2', 'stroke-opacity': 0.5, 'stroke-width': 1.2 }); }),
      s('path', { class: 'nbarc', d: nbArc(70, 70, 54, a0, a), stroke: c, 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none', pathLength: 1 }),
      goal ? (() => { const g = a0 + sp * Math.min(1, goal / 100), p = nbXY(70, 70, 47, g), q = nbXY(70, 70, 62, g); return s('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: '#fff', 'stroke-width': 2.5, 'stroke-linecap': 'round' }); })() : null,
      s('circle', { cx: e[0], cy: e[1], r: 13, fill: 'url(#' + id + ')' }), s('text', { class: 'nbgv notr', x: 70, y: 77, 'text-anchor': 'middle' }, nbPct(v)));
  }
  // Çizgi: yumuşak eğri, üzerine gelince o ayın sayısı üstte yazar
  function nbLine(per, val, c, id, f, out, rest) {
    const W = 320, H = 84, x = i => 8 + (W - 16) * (val.length < 2 ? 1 : i / (val.length - 1)), mx = Math.max(...val), mn = Math.min(...val), sp = mx - mn || 1, y = v => H - 12 - (H - 28) * (v - mn) / sp;
    const P = val.map((v, i) => [x(i), y(v)]);
    // Tek düze eğri (monoton): gerçek değerlerin üstüne taşmaz
    const m = P.slice(1).map((p, i) => (p[1] - P[i][1]) / (p[0] - P[i][0])), tg = P.map((_, i) => i === 0 ? m[0] || 0 : i === P.length - 1 ? m[i - 1] : m[i - 1] * m[i] <= 0 ? 0 : 2 * m[i - 1] * m[i] / (m[i - 1] + m[i]));
    let d = 'M' + P[0].map(v => v.toFixed(1)).join(' '); P.slice(1).forEach((p, i) => { const q = P[i], dx = (p[0] - q[0]) / 3; d += 'C' + [q[0] + dx, q[1] + tg[i] * dx, p[0] - dx, p[1] - tg[i + 1] * dx, p[0], p[1]].map(v => v.toFixed(1)).join(' '); });
    const L = P[P.length - 1], cur = s('g', { class: 'nbcur', transform: 'translate(' + L[0] + ' ' + L[1] + ')' }, s('circle', { r: 9, fill: c, 'fill-opacity': 0.35 }), s('circle', { r: 4, fill: '#fff' }));
    const show = i => { cur.setAttribute('transform', 'translate(' + P[i][0] + ' ' + P[i][1] + ')'); out.textContent = nbMon(per[i]) + ': ' + f(val[i]); };
    const back = () => { cur.setAttribute('transform', 'translate(' + L[0] + ' ' + L[1] + ')'); out.textContent = rest; };
    const el = s('svg', { class: 'nbline', viewBox: '0 0 ' + W + ' ' + H, preserveAspectRatio: 'xMidYMid meet', role: 'img', 'aria-label': per.map((p, i) => nbMon(p) + ' ' + f(val[i])).join(', '),
      onmousemove: ev => { const b = el.getBoundingClientRect(), q = (ev.clientX - b.left) / b.width * W; let i = 0; P.forEach((p, j) => { if (Math.abs(p[0] - q) < Math.abs(P[i][0] - q)) i = j; }); show(i); }, onmouseleave: back },
      s('defs', null, s('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2: 1 }, s('stop', { offset: '0', 'stop-color': c, 'stop-opacity': 0.32 }), s('stop', { offset: '1', 'stop-color': c, 'stop-opacity': 0 }))),
      s('rect', { width: W, height: H, fill: 'transparent' }), s('path', { d: d + 'L' + L[0] + ' ' + H + 'L' + P[0][0] + ' ' + H + 'Z', fill: 'url(#' + id + ')' }),
      s('path', { d, stroke: c, 'stroke-opacity': 0.2, 'stroke-width': 9, 'stroke-linecap': 'round', fill: 'none' }), s('path', { class: 'nbarc', d, stroke: c, 'stroke-width': 2.4, 'stroke-linecap': 'round', fill: 'none', pathLength: 1 }), cur);
    return el;
  }
  const nbCard = (cls, c, go, kids, lab) => h(go ? 'button' : 'div', Object.assign({ class: 'nbcard ' + cls, style: '--cc:' + c, title: lab || null }, go ? { type: 'button', onclick: nbGo(go[0], go[1]) } : {}), kids);

  function nbCards(D) {
    const lc = (ad, c, id, o, big, rest, f, go) => { const out = h('span', { class: 'nbout notr' }, rest);
      return nbCard('wide', c, go, [h('span', { class: 'nbhd' }, h('b', { class: 'nbt notr' }, nbU(ad)), h('b', { class: 'nbn notr' }, big)), o.val.length > 1 ? [out, nbLine(o.per, o.val, c, id, f, out, rest)] : h('span', { class: 'nbout' }, 'veri yok')]); };
    return [h('div', { class: 'nbtwo' },
      nbCard('', '#4fe0b0', nbPage([['parcels']]), [nbGauge(D.occ, '#4fe0b0', D.goal), h('b', { class: 'nbt' }, 'Doluluk'), h('span', { class: 'nbout notr' }, D.goal ? t('Hedef') + ' ' + nbPct(D.goal) : fmt(D.vac) + ' ' + t('boş parsel'))]),
      nbCard('', '#ffc861', nbPage([['trade']]), D.ex ? [nbGauge(D.ex.pct, '#ffc861'), h('b', { class: 'nbt' }, 'İhracat'), h('span', { class: 'nbout notr' }, hokMoney(D.ex.ytd) + ' / ' + hokMoney(D.ex.tgt))] : [nbGauge(0, '#ffc861'), h('b', { class: 'nbt' }, 'İhracat'), h('span', { class: 'nbout' }, 'Hedef yok')], t('Yıllık ihracat hedefinin gerçekleşen kısmı'))),
      lc('Üretim', '#5ff0e0', 'nbl1', D.prod, fmt(D.prod.n) + ' ' + nbU('firma'), t('Üretimdeki firma, son 12 ay'), v => fmt(v) + ' ' + nbU('firma'), nbPage([['companies']])),
      lc('Kümelenme', '#b9b4ff', 'nbl2', D.clu, fmt(D.clu.k) + ' ' + nbU('küme') + ' · ' + fmt(D.clu.n) + ' ' + nbU('firma'), t('Küme üyelerinin aylık ihracatı'), v => money(v), nbPage([['cluster']]))];
  }
  function nbDetail(n, close) {
    return h('div', { class: 'nbcard nbdet', style: '--cc:' + n.c, role: 'region', 'aria-label': t(n.ad) },
      h('div', { class: 'nbhd' }, h('b', { class: 'nbt' }, n.ad), h('button', { type: 'button', class: 'nbx', 'aria-label': 'Kapat', title: 'Kapat', onclick: close }, icon('x', 16))),
      h('div', { class: 'nbfacts' }, n.facts.map(f => h('div', null, h('span', null, f[0]), h('b', { class: 'notr' }, f[1])))),
      n.per ? h('div', { class: 'nbout nbper' }, h('span', null, 'Tüketim dönemi'), ': ', h('span', { class: 'notr' }, n.per)) : null,
      n.list.length ? [h('div', { class: 'nbout nblt' }, n.lt), h('div', { class: 'nblist' }, n.list.slice(0, 5).map(r => h('div', { class: 'notr' }, h('span', null, r[0]), h('b', null, r[1]))))] : null,
      n.go ? h('button', { type: 'button', class: 'nbopen', onclick: nbGo(n.go[0], n.go[1]) }, h('span', null, n.btn), icon('arrow', 16)) : null);
  }

  function nbHero(z, top) {
    const D = nbData(z), side = h('div', { class: 'nbside' }); let root = null;
    const fill = () => { const n = D.nodes.find(x => x.k === S.nbSel); side.textContent = ''; (n ? [nbDetail(n, () => pick(n.k))] : nbCards(D)).forEach(e => side.appendChild(e)); };
    const pick = k => { S.nbSel = S.nbSel === k ? null : k; root.classList.remove('nbin'); fill(); root.classList.toggle('nbhas', !!S.nbSel);
      root.querySelectorAll('.nbnode').forEach(e => { const on = e.getAttribute('data-n') === S.nbSel; e.classList.toggle('on', on); e.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      root.querySelectorAll('.nbflow').forEach(e => e.classList.toggle('on', e.getAttribute('data-n') === S.nbSel || S.nbSel === 'uretici')); };
    // Bekleyenler: alttaki listelerin sayısı; basınca o liste açılır
    const jobs = Array.from(top.querySelectorAll('section.tasks')).map(sec => ({ sec, n: sec.querySelectorAll('.titem').length, l: (sec.querySelector('.th h3') || {}).textContent || '', bad: parseInt((sec.querySelector('.th .badge') || {}).textContent, 10) })).filter(x => x.n);
    const open = sec => () => { const hd = sec.querySelector('.cph'); if (hd && sec.classList.contains('shut')) hd.click(); const still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; sec.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' }); };
    fill();
    root = h('section', { class: 'nb' + (S.nbSeen ? '' : ' nbin') + (S.nbSel ? ' nbhas' : ''), 'aria-label': t('Çalışan bölgenin nabzı') },
      ['a', 'b', 'c', 'd'].map(c => h('i', { class: 'nbk nbk-' + c, 'aria-hidden': 'true' })),
      h('div', { class: 'nbtop' }, h('div', null, h('h2', { class: 'nbbrand notr' }, h('span', null, 'IQ'), 'Park'), h('p', { class: 'nbsub' }, 'Çalışan bölgenin nabzı')),
        jobs.length ? h('div', { class: 'nbjobs' }, jobs.map(j => h('button', { type: 'button', class: 'nbjob', onclick: open(j.sec) }, h('b', { class: 'notr' }, String(j.bad || j.n)), h('span', { class: 'notr' }, j.l)))) : null),
      h('div', { class: 'nbbody' }, nbNet(D, pick), side));
    if (S.nbSel) root.querySelectorAll('.nbflow').forEach(e => e.classList.toggle('on', e.getAttribute('data-n') === S.nbSel || S.nbSel === 'uretici'));
    S.nbSeen = 1; return root;
  }

  // Öbür dijital sayfalar da aynı çizim parçalarını kullanır (v178)
  var NBX = { ring: nbRing, xy: nbXY, gauge: nbGauge, line: nbLine, card: nbCard, pct: nbPct, go: nbGo, page: nbPage, tryy: nbTry, u: nbU };
  const _nd = PAGES.dashboard;
  PAGES.dashboard = function () {
    const v = _nd.apply(this, arguments);
    try {
      const z = Z(), top = v && v.classList && v.classList.contains('mbpano') ? v.firstElementChild : null; if (!z || !top) return v;
      const hero = nbHero(z, top), h2 = top.querySelector('h2'), p = h2 && h2.nextElementSibling;
      if (p && p.tagName === 'P') p.remove(); if (h2) h2.remove();
      // Doluluk şemanın yanında; aynı sayı altta ikinci kez yazılmaz
      const card = Array.from(v.querySelectorAll('.cards > .card')).find(c => (c.querySelector('.l') || {}).textContent === t('Doluluk (alan)')); if (card) card.remove();
      v.insertBefore(hero, top);
    } catch (e) { if (window.console) console.warn('nabiz', e); }
    return v;
  };

  const TR177 = {
    'Çalışan bölgenin nabzı': ['The pulse of a working zone', 'Пульс работающей зоны', 'Ishlayotgan hudud pulsi'],
    'Bölgenin bağları': ['Zone connections', 'Связи зоны', 'Hudud aloqalari'],
    'Üretici': ['Producer', 'Производитель', 'Ishlab chiqaruvchi'], 'Enerji': ['Energy', 'Энергия', 'Energiya'], 'Tedarikçi': ['Supplier', 'Поставщик', 'Taʼminotchi'], 'Lojistik': ['Logistics', 'Логистика', 'Logistika'],
    'Teknopark': ['Technopark', 'Технопарк', 'Texnopark'], 'Üniversite': ['University', 'Университет', 'Universitet'], 'İhracat': ['Export', 'Экспорт', 'Eksport'], 'Kümelenme': ['Clustering', 'Кластеризация', 'Klasterlashuv'], 'Doluluk': ['Occupancy', 'Заполняемость', 'Bandlik'],
    'tır bugün': ['trucks today', 'фур сегодня', 'yuk mashinasi bugun'], 'protokol': ['agreements', 'соглашений', 'bayonnoma'], 'boş parsel': ['vacant plots', 'свободных участков', 'boʻsh uchastka'], 'Hedef': ['Target', 'Цель', 'Maqsad'], 'Hedef yok': ['No target', 'Цель не задана', 'Maqsad yoʻq'], 'veri yok': ['no data', 'нет данных', 'maʼlumot yoʻq'],
    'Üretimdeki firma, son 12 ay': ['Companies in production, last 12 months', 'Компании в производстве, 12 месяцев', 'Ishlab chiqarayotgan kompaniyalar, 12 oy'], 'Küme üyelerinin aylık ihracatı': ['Monthly exports of cluster members', 'Ежемесячный экспорт участников кластеров', 'Klaster aʼzolarining oylik eksporti'], 'Yıllık ihracat hedefinin gerçekleşen kısmı': ['Share of the yearly export target achieved', 'Выполнение годовой цели по экспорту', 'Yillik eksport maqsadining bajarilgan qismi'],
    'Üretimdeki firma': ['Companies in production', 'Компании в производстве', 'Ishlab chiqarayotgan kompaniyalar'], 'Çalışan sayısı': ['Employees', 'Сотрудники', 'Xodimlar soni'], 'Yerleşim sürecindeki firma': ['Companies settling in', 'Компании в процессе размещения', 'Joylashayotgan kompaniyalar'], 'En çok çalışanı olan firmalar': ['Largest employers', 'Крупнейшие работодатели', 'Eng koʻp xodimli kompaniyalar'],
    'Elektrik tüketimi': ['Electricity use', 'Потребление электричества', 'Elektr isteʼmoli'], 'Doğalgaz tüketimi': ['Gas use', 'Потребление газа', 'Gaz isteʼmoli'], 'Su tüketimi': ['Water use', 'Потребление воды', 'Suv isteʼmoli'], 'Açık elektrik arızası': ['Open electricity faults', 'Открытые аварии электросети', 'Ochiq elektr nosozliklari'], 'Güneş santralleri': ['Solar plants', 'Солнечные станции', 'Quyosh stansiyalari'], 'Tüketim dönemi': ['Usage period', 'Период потребления', 'Isteʼmol davri'],
    'Onaylı tedarikçi': ['Approved suppliers', 'Одобренные поставщики', 'Tasdiqlangan taʼminotchilar'], 'Onaylı tedarikçiler': ['Approved suppliers', 'Одобренные поставщики', 'Tasdiqlangan taʼminotchilar'], 'Başvurusu bekleyen': ['Pending applications', 'Ожидают рассмотрения', 'Koʻrib chiqilayotgan arizalar'], 'Açık ihale': ['Open tenders', 'Открытые тендеры', 'Ochiq tenderlar'], 'Bölge firmalarının ilanı': ['Offers from zone companies', 'Объявления компаний зоны', 'Hudud kompaniyalari eʼlonlari'],
    'Bugünkü tır randevusu': ['Truck slots today', 'Записи фур на сегодня', 'Bugungi yuk mashinalari navbati'], 'Şu an içeride': ['Inside now', 'Сейчас на территории', 'Hozir ichkarida'], 'Çıkış yapan': ['Departed', 'Выехали', 'Chiqib ketgan'], 'Ortak yük ilanı': ['Shared load offers', 'Объявления о совместных грузах', 'Umumiy yuk eʼlonlari'], 'Bugünkü randevular': ['Slots today', 'Записи на сегодня', 'Bugungi navbatlar'], 'Planlı': ['Planned', 'Запланировано', 'Rejada'], 'Kapıda': ['At the gate', 'У ворот', 'Darvozada'], 'Alanda': ['On site', 'На площадке', 'Maydonda'], 'Çıktı': ['Left', 'Выехал', 'Chiqdi'],
    'Teknoparktaki firma': ['Companies in the technopark', 'Компании в технопарке', 'Texnoparkdagi kompaniyalar'], 'Teknopark firmaları': ['Technopark companies', 'Компании технопарка', 'Texnopark kompaniyalari'], 'Bekleyen başvuru': ['Pending applications', 'Ожидающие заявки', 'Kutilayotgan arizalar'],
    'Protokol imzalanan': ['Agreements signed', 'Подписанные соглашения', 'Imzolangan bayonnomalar'], 'Protokol imzalananlar': ['Agreements signed', 'Подписанные соглашения', 'Imzolangan bayonnomalar'], 'Görüşme süren': ['In talks', 'Идут переговоры', 'Muzokarada'], 'Staj ve eğitim programı': ['Internship and training programmes', 'Программы стажировок и обучения', 'Amaliyot va taʼlim dasturlari'], 'Program kontenjanı': ['Programme places', 'Места в программах', 'Dastur oʻrinlari'],
    'İhracat yapan firma': ['Exporting companies', 'Компании-экспортёры', 'Eksport qiluvchi kompaniyalar'], 'Bu yıl ihracat': ['Exports this year', 'Экспорт в этом году', 'Bu yilgi eksport'], 'Yıllık hedef': ['Yearly target', 'Годовая цель', 'Yillik maqsad'], 'Made in Uzbekistan etiketi': ['Made in Uzbekistan label', 'Знак Made in Uzbekistan', 'Made in Uzbekistan belgisi'], 'En çok ihracat yapanlar': ['Top exporters', 'Крупнейшие экспортёры', 'Eng koʻp eksport qiluvchilar'],
    'Firma listesini aç': ['Open company list', 'Открыть список компаний', 'Kompaniyalar roʻyxatini ochish'], 'Enerji ekranını aç': ['Open energy screen', 'Открыть экран энергии', 'Energiya oynasini ochish'], 'Satın alma ekranını aç': ['Open procurement screen', 'Открыть экран закупок', 'Xaridlar oynasini ochish'], 'Tır randevularını aç': ['Open truck slots', 'Открыть записи фур', 'Yuk mashinalari navbatini ochish'], 'Teknopark ekranını aç': ['Open technopark screen', 'Открыть экран технопарка', 'Texnopark oynasini ochish'], 'Üyeler ve tesisleri aç': ['Open members and facilities', 'Открыть участников и объекты', 'Aʼzolar va obyektlarni ochish'], 'Eğitim ekranını aç': ['Open training screen', 'Открыть экран обучения', 'Taʼlim oynasini ochish'], 'Dış ticaret ekranını aç': ['Open foreign trade screen', 'Открыть экран внешней торговли', 'Tashqi savdo oynasini ochish']
  };
  Object.keys(TR177).forEach(k => { if (!I18N[k]) I18N[k] = TR177[k]; }); if (typeof TC !== 'undefined' && TC.clear) TC.clear();

  const st = document.createElement('style'); st.id = 'nabiz-css';
  st.textContent = `
.nb { position: relative; isolation: isolate; overflow: hidden; border-radius: 20px; padding: 24px 28px 26px; color: #eaf4fb; background: radial-gradient(90% 95% at 36% 58%, #17545f 0%, #0d3450 46%, #071d38 78%, #05162c 100%); box-shadow: 0 18px 44px -26px rgba(6,28,52,.7); }
.nb::before { content: ''; position: absolute; inset: 0; z-index: -1; background-image: radial-gradient(circle, rgba(143,208,247,.16) 1px, transparent 1.4px); background-size: 34px 34px; }
.nb .nbk { position: absolute; width: 30px; height: 30px; border: 2px solid rgba(79,224,176,.55); pointer-events: none; }
.nb .nbk-a { left: 11px; top: 11px; border-right: 0; border-bottom: 0; } .nb .nbk-b { right: 11px; top: 11px; border-left: 0; border-bottom: 0; } .nb .nbk-c { left: 11px; bottom: 11px; border-right: 0; border-top: 0; } .nb .nbk-d { right: 11px; bottom: 11px; border-left: 0; border-top: 0; }
.nb .nbtop { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 12px 24px; }
.nb h2.nbbrand { margin: 0; color: #fff; font-size: 2rem; line-height: 1; font-weight: 800; letter-spacing: -.01em; } .nb .nbbrand span { color: #4fb4ff; }
.nb p.nbsub { margin: 8px 0 0; padding-bottom: 10px; color: #a9cbe4; font-size: 1.02rem; background: linear-gradient(#4fe0b0, #4fe0b0) left bottom / 84px 3px no-repeat; }
.nb .nbjobs { display: flex; flex-wrap: wrap; gap: 8px; }
.nb button.nbjob { display: inline-flex; align-items: center; gap: 9px; min-height: 40px; padding: 6px 15px 6px 7px; border-radius: 999px; border: 1px solid rgba(255,200,97,.5); background: rgba(6,26,48,.55); color: #fff; font: inherit; font-size: .92rem; font-weight: 500; cursor: pointer; box-shadow: none; }
.nb button.nbjob b { display: grid; place-items: center; min-width: 27px; height: 27px; padding: 0 6px; border-radius: 99px; background: #ffc861; color: #14253a; font-size: .9rem; }
.nb button.nbjob:hover { background: rgba(255,200,97,.16); }
.nb .nbbody { display: grid; grid-template-columns: minmax(0, 1fr) 348px; gap: 26px; align-items: center; margin-top: 2px; }
.nb svg.nbnet { display: block; width: 100%; height: auto; max-height: 610px; overflow: visible; }
.nb .nbnode { cursor: pointer; outline: none; } .nb .nbnode .nbdisc { transition: stroke-width .15s, fill .15s; }
.nb .nbnode:hover .nbdisc, .nb .nbnode:focus-visible .nbdisc, .nb .nbnode.on .nbdisc { fill: #15426a; stroke-width: 7; } .nb .nbnode:focus-visible .nbdisc { stroke: #fff; }
.nb .nblab { fill: #fff; font-size: 22px; font-weight: 600; paint-order: stroke; stroke: #08203a; stroke-width: 6px; stroke-linejoin: round; } .nb .big .nblab { font-size: 26px; font-weight: 700; }
.nb .nbval { fill: #bfe0f2; font-size: 17px; font-weight: 500; paint-order: stroke; stroke: #08203a; stroke-width: 5px; stroke-linejoin: round; } .nb .big .nbval { font-size: 19px; }
.nb .nbflow { transition: opacity .2s; } .nb.nbhas .nbflow:not(.on), .nb.nbhas .nbrings { opacity: .32; }
.nb .nbspin { animation: nbspin 46s linear infinite; }
.nb .nbside { display: flex; flex-direction: column; gap: 14px; min-width: 0; } .nb .nbtwo { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.nb .nbcard { display: flex; flex-direction: column; min-width: 0; padding: 14px 16px; border-radius: 16px; border: 1.5px solid color-mix(in srgb, var(--cc) 52%, transparent); background: linear-gradient(165deg, rgba(29,68,112,.82), rgba(9,33,62,.88)); color: #eaf4fb; font: inherit; text-align: left; box-shadow: none; }
.nb button.nbcard { cursor: pointer; } .nb button.nbcard:hover { border-color: var(--cc); background: linear-gradient(165deg, rgba(38,84,134,.9), rgba(12,41,75,.92)); }
.nb button.nbcard:focus-visible, .nb button.nbjob:focus-visible, .nb .nbdet button:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.nb .nbtwo .nbcard { align-items: center; text-align: center; padding: 14px 8px 13px; } .nb .nbgauge { width: 100%; max-width: 142px; height: auto; } .nb .nbgv { fill: #fff; font-size: 22px; font-weight: 700; }
.nb .nbt { color: #fff; font-size: 1.04rem; font-weight: 600; } .nb .nbout { color: #a9cbe4; font-size: .84rem; line-height: 1.35; } .nb .nbn { color: #fff; font-size: .98rem; font-weight: 600; white-space: nowrap; }
.nb .nbhd { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 2px 10px; width: 100%; } .nb .nbline { display: block; width: 100%; height: auto; margin-top: 4px; }
.nb .nbdet { padding: 18px 20px 20px; } .nb .nbdet .nbt { font-size: 1.3rem; } .nb .nbdet button.nbx { display: grid; place-items: center; width: 34px; height: 34px; padding: 0; border-radius: 10px; border: 1px solid rgba(255,255,255,.22); background: none; color: #dbe9f4; cursor: pointer; } .nb .nbdet button.nbx:hover { background: rgba(255,255,255,.12); }
.nb .nbfacts { margin-top: 8px; } .nb .nbfacts > div { display: flex; justify-content: space-between; align-items: baseline; gap: 14px; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,.11); } .nb .nbfacts span { color: #cfe2f0; font-size: .94rem; } .nb .nbfacts b { color: #fff; font-size: 1.1rem; font-weight: 650; white-space: nowrap; }
.nb .nbper { margin-top: 8px; } .nb .nblt { margin: 14px 0 3px; } .nb .nblist > div { display: flex; justify-content: space-between; gap: 12px; padding: 4px 0; font-size: .9rem; color: #eaf4fb; } .nb .nblist span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .nb .nblist b { font-weight: 500; color: #bfe0f2; white-space: nowrap; }
.nb .nbdet button.nbopen { display: flex; justify-content: space-between; align-items: center; min-height: 44px; margin-top: 16px; padding: 8px 16px; border: 0; border-radius: 12px; background: var(--cc); color: #0a2038; font: inherit; font-weight: 650; cursor: pointer; } .nb .nbdet button.nbopen:hover { filter: brightness(1.08); }
.mbpano > .nb + div { margin-top: 1.2rem; }
@keyframes nbspin { to { transform: rotate(360deg); } } @keyframes nbpop { from { opacity: 0; transform: scale(.4); } } @keyframes nbfade { from { opacity: 0; } } @keyframes nbrise { from { opacity: 0; transform: translateY(10px); } } @keyframes nbdraw { from { stroke-dasharray: 0 1; } to { stroke-dasharray: 1 0; } }
.nb.nbin .nbnode { animation: nbpop .5s cubic-bezier(.2,.9,.3,1.2) both; animation-delay: calc(var(--i) * 90ms + 150ms); } .nb.nbin .nbnode.big { animation-delay: 0ms; } .nb.nbin .nbflow { animation: nbfade .5s both; animation-delay: calc(var(--i) * 90ms + 200ms); } .nb.nbin .nbrings { animation: nbfade .7s .9s both; }
.nb.nbin .nbcard { animation: nbrise .5s .35s both; } .nb.nbin .nbarc { animation: nbdraw 1.1s .5s both; }
@media (prefers-reduced-motion: reduce) { .nb *, .nb.nbin * { animation: none !important; } .nb .nbpulse { display: none; } }
@media (max-width: 1240px) { .nb .nbbody { grid-template-columns: minmax(0, 1fr) 300px; gap: 16px; } }
@media (max-width: 1080px) { .nb .nbbody { grid-template-columns: minmax(0, 1fr); } }`;
  document.head.appendChild(st);
}
