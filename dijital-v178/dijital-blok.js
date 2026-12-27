// ===== v178 · 27.12.2026 · Dijital görünüm (fabriq: "bütün sayfalar, adımlar, modüller böyle dijitalize oluyor mu; her buton ve diğerleri; birkaç sayfa yap göster") =====
// 1) Ortak görünüm: menü, iş akışı, düğme, tablo, form ve pencereler Pano'nun renklerine geçer; bütün sayfalarda geçerlidir. "Açık tema" seçilirse eski görünüm gelir.
// 2) Üç örnek sayfanın üstünde canlı şema: Firmalar (sektörler), Arıza ve talepler (hatlar), Parseller (yerleşim). Alttaki liste ve düğmeler olduğu gibi durur.
{
  const { ring, xy, gauge, card, pct, go, page, tryy, u: unit } = NBX;
  const ha = m2 => new Intl.NumberFormat(LOC(), { maximumFractionDigits: 1 }).format(m2 / 10000) + (LANG === 'ru' ? ' га' : LANG === 'uz' ? ' ga' : ' ha');
  const corners = () => ['a', 'b', 'c', 'd'].map(c => h('i', { class: 'nbk nbk-' + c, 'aria-hidden': 'true' }));
  const hero = (title, sub, right, body) => h('section', { class: 'nb nbpg', 'aria-label': t(title) }, corners(),
    h('div', { class: 'nbtop' }, h('div', null, h('div', { class: 'nbbrand nbttl', role: 'heading', 'aria-level': '2' }, title), h('p', { class: 'nbsub' }, sub)), right || null), body);
  const facts = L => h('div', { class: 'nbfacts' }, L.filter(Boolean).map(f => h('div', null, h('span', null, f[0]), h('b', { class: 'notr' }, f[1]))));
  const xBtn = f => h('button', { type: 'button', class: 'nbx', 'aria-label': 'Kapat', title: 'Kapat', onclick: f }, icon('x', 16));
  const key = f => ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); f(); } };
  // Sayfanın eski başlığı şemaya taşınır
  const place = (v, el) => { const h2 = v.querySelector('h2'); if (h2 && h2.parentNode === v) { h2.replaceWith(el); } else v.prepend(el); };

  // ----- Bölge yerleşimi: parsel kayıtlarındaki gerçek konumlar
  function zoneMap(z, o) {
    const ys = z.parcels.map(p => p.y), y0 = Math.min(...ys) - 22, y1 = Math.max(...z.parcels.map(p => p.y + p.h)) + 22, xs = z.parcels.map(p => p.x), x0 = Math.min(...xs) - 52, x1 = Math.max(...z.parcels.map(p => p.x + p.w)) + 22;
    return s('svg', { class: 'nbmap', viewBox: [x0, y0, x1 - x0, y1 - y0].join(' '), role: 'group', 'aria-label': t(o.label) },
      s('g', { class: 'nbroad' }, s('rect', { x: x0, y: z.yM - 27, width: x1 - x0, height: 54, rx: 10, fill: '#5ff0ff', 'fill-opacity': 0.05 })), o.under || null,
      z.parcels.map(p => { const q = o.parcel(p), tap = o.pick && (() => o.pick(p));
        return s('g', Object.assign({ class: 'nbpar' + (q.cls ? ' ' + q.cls : '') + (tap ? ' tap' : ''), 'data-p': p.id, style: '--pc:' + q.c }, tap ? { role: 'button', tabindex: '0', 'aria-label': q.aria, onclick: tap, onkeydown: key(tap) } : {}),
          s('rect', { x: p.x, y: p.y, width: p.w, height: p.h, rx: 7 }), s('text', { class: 'notr', x: p.x + p.w / 2, y: p.y + (q.sub ? p.h / 2 - 2 : p.h / 2 + 5), 'text-anchor': 'middle' }, p.code),
          q.sub ? s('text', { class: 'nbps notr', x: p.x + p.w / 2, y: p.y + p.h / 2 + 14, 'text-anchor': 'middle' }, q.sub) : null); }), o.over || null);
  }

  // ===== Parseller
  const ST_C = { allocated: '#4fb4ff', vacant: '#4fe0b0', reserved: '#ffc861', infrastructure: '#93a9bf' };
  function parHero(z) {
    const k = kpis(z), goal = tryy(() => z.ops.goals.find(g => g.kpi === 'occ').target, null), side = h('div', { class: 'nbside' }); let root = null;
    const cur = () => z.parcels.find(p => p.id === S.nbPar);
    const stat = () => [h('div', { class: 'nbcard nbocc', style: '--cc:#4fe0b0' }, gauge(k.occ, '#4fe0b0', goal), h('div', null, h('b', { class: 'nbt' }, 'Doluluk'), goal ? h('div', { class: 'nbout notr' }, t('Hedef') + ' ' + pct(goal)) : null, h('div', { class: 'nbout notr' }, ha(k.vacantArea) + ' ' + t('boş alan')))),
      h('div', { class: 'nbcard nbrows', style: '--cc:#4fb4ff' }, ['allocated', 'vacant', 'reserved', 'infrastructure'].map(st => { const L = z.parcels.filter(p => p.status === st); if (!L.length) return null; const on = S.parcelFilter === st;
        return h('button', { type: 'button', class: 'nbrow' + (on ? ' on' : ''), 'aria-pressed': on ? 'true' : 'false', style: '--rc:' + ST_C[st], onclick: () => { S.parcelFilter = on ? '' : st; S.nbPar = null; render(); } }, h('i'), h('span', null, STATUS_TR[st]), h('b', { class: 'notr' }, fmt(L.length)), h('small', { class: 'notr' }, ha(sum(L, 'area')))); }))];
    const det = p => { const c = p.companyId && coOf(z, p.companyId), act = parcelActions(z, p);
      return h('div', { class: 'nbcard nbdet', style: '--cc:' + ST_C[p.status] }, h('div', { class: 'nbhd' }, h('b', { class: 'nbt notr' }, t('Parsel') + ' ' + p.code), xBtn(() => pick(p))),
        facts([['Durum', t(STATUS_TR[p.status])], ['Alan', fmt(p.area) + ' m²'], ['İmar', t(p.zoning || '—')], c ? ['Firma', c.name] : null, c ? ['Çalışan', fmt(c.employees)] : null]),
        act ? h('div', { class: 'nbacts' }, act) : null, page([['map']]) ? h('button', { type: 'button', class: 'nbopen', onclick: () => { S.sel = { type: 'parcel', id: p.id }; S.page = 'map'; render(); } }, h('span', null, 'Haritada aç'), icon('arrow', 16)) : null); };
    const fill = () => { const p = cur(); side.textContent = ''; (p ? [det(p)] : stat()).filter(Boolean).forEach(e => side.appendChild(e)); };
    const pick = p => { S.nbPar = S.nbPar === p.id ? null : p.id; fill(); root.querySelectorAll('.nbpar').forEach(e => e.classList.toggle('on', +e.getAttribute('data-p') === S.nbPar)); };
    const map = zoneMap(z, { label: 'Parsel yerleşimi', pick, parcel: p => { const c = p.companyId && coOf(z, p.companyId); return { c: ST_C[p.status], cls: p.status + (S.nbPar === p.id ? ' on' : '') + (S.parcelFilter && S.parcelFilter !== p.status ? ' dim' : ''), sub: p.status === 'vacant' ? ha(p.area) : c ? c.name.split(' ')[0].slice(0, 9) : null, aria: t('Parsel') + ' ' + p.code + ', ' + t(STATUS_TR[p.status]) + (c ? ', ' + c.name : '') }; } });
    fill(); root = hero('Parseller', 'Parsele basın: durumu, firması ve işlemleri açılır', null, h('div', { class: 'nbbody' }, map, side)); return root;
  }

  // ===== Arıza ve talepler
  const KC = { fiber: '#4fe0b0', gas: '#ffc861', water: '#4fb4ff', electric: '#ff7d72', sewer: '#d9a77a', storm: '#7fdbe8' }, STEP = ['yeni', 'atandi', 'onarimda', 'cozuldu'];
  function fltHero(z) {
    const open = z.faults.filter(isOpenFault).sort((a, b) => (b.urgent ? 1 : 0) - (a.urgent ? 1 : 0)), an = {}; open.forEach(f => { an[f.id] = analyze(z, f.segId); });
    if (!open.some(f => f.id === S.nbFlt)) S.nbFlt = null;
    const wrap = h('div', { class: 'nbmapw' }), side = h('div', { class: 'nbside' });
    const pick = f => { S.nbFlt = S.nbFlt === f.id ? null : f.id; fill(); };
    const draw = () => { const L = S.nbFlt ? open.filter(f => f.id === S.nbFlt) : open, down = {}, par = {}; L.forEach(f => { an[f.id].down.forEach(i => { down[i] = 1; }); down[f.segId] = 1; an[f.id].parcels.forEach(i => { par[i] = f.kind; }); });
      const under = s('g', { class: 'nbsegs' }, z.segs.map(g => s('line', { x1: g.x1, y1: g.y1, x2: g.x2, y2: g.y2, stroke: KC[g.kind], 'stroke-width': down[g.id] ? 4 : g.type === 'trunk' ? 2 : 1.3, 'stroke-opacity': down[g.id] ? 1 : g.type === 'trunk' ? 0.55 : 0.28, 'stroke-linecap': 'round', class: down[g.id] ? 'nbdown' : null })));
      const over = s('g', null, open.map(f => { const g = segOf(z, f.segId); if (!g) return null; const x = (g.x1 + g.x2) / 2, y = (g.y1 + g.y2) / 2, on = S.nbFlt === f.id, tap = () => pick(f), dimd = S.nbFlt && !on;
        return s('g', { class: 'nbmark' + (dimd ? ' dim' : ''), transform: 'translate(' + x + ' ' + y + ')', role: 'button', tabindex: '0', 'aria-label': f.id + ', ' + t(KINDS[f.kind].label) + ', ' + t(FAULT_ST[f.status]), onclick: tap, onkeydown: key(tap) },
          s('circle', { class: 'nbwave', r: 11, fill: 'none', stroke: '#ff7d72', 'stroke-width': 2 }), s('circle', { class: 'nbwave b', r: 11, fill: 'none', stroke: '#ff7d72', 'stroke-width': 2 }), s('circle', { r: 11, fill: '#ff7d72', stroke: '#fff', 'stroke-width': on ? 3.5 : 2 }), s('text', { class: 'notr', y: 5, 'text-anchor': 'middle' }, '!'), s('text', { class: 'nbml notr', x: 18, y: 5 }, f.id)); }));
      wrap.replaceChildren(zoneMap(z, { label: 'Arıza haritası', under, over, parcel: p => ({ c: par[p.id] ? '#ff7d72' : '#5f86a8', cls: par[p.id] ? 'hit' : 'quiet' }) }),
        h('div', { class: 'nbleg' }, Object.keys(KC).filter(kd => KINDS[kd]).map(kd => h('span', { style: '--rc:' + KC[kd] }, h('i'), KINDS[kd].label)))); };
    const track = f => { const i = STEP.indexOf(f.status); return h('div', { class: 'nbtrack', role: 'img', 'aria-label': t(FAULT_ST[f.status]) }, STEP.map((x, j) => h('div', { class: j < i ? 'ok' : j === i ? 'now' : '' }, h('i'), h('span', null, FAULT_ST[x])))); };
    const row = f => h('button', { type: 'button', class: 'nbcard nbfl', style: '--cc:' + KC[f.kind], onclick: () => pick(f) }, h('span', { class: 'nbhd' }, h('b', { class: 'nbt' }, KINDS[f.kind].label), f.urgent ? h('b', { class: 'nburg' }, 'Acil') : null, h('span', { class: 'nbout notr' }, f.id)),
      h('span', { class: 'nbout' }, segLabel(segOf(z, f.segId))), h('span', { class: 'nbhd nbflb' }, h('span', { class: 'nbstt' }, FAULT_ST[f.status]), h('b', { class: 'notr nbn' }, fmt(an[f.id].comps.length) + ' ' + t('firma etkileniyor'))));
    const firms = new Set(); open.forEach(f => an[f.id].comps.forEach(c => firms.add(c.id)));
    const fill = () => { const f = open.find(x => x.id === S.nbFlt); draw(); side.textContent = '';
      if (f) { const A = faultActions(z, f), a = an[f.id];
        side.appendChild(h('div', { class: 'nbcard nbdet', style: '--cc:' + KC[f.kind] }, h('div', { class: 'nbhd' }, h('b', { class: 'nbt' }, KINDS[f.kind].label), xBtn(() => pick(f))), h('p', { class: 'nbdesc' }, f.desc), track(f),
          facts([['Kayıt', f.id], ['Bildirim zamanı', f.at], ['Etkilenen firma', fmt(a.comps.length)], ['Etkilenen çalışan', fmt(a.employees)], a.valve ? ['Kapatılacak vana', a.valve.id] : null, f.orderId ? ['İş emri', f.orderId] : null]),
          A.length ? h('div', { class: 'nbacts' }, A) : null, page([['map']]) ? h('button', { type: 'button', class: 'nbopen', onclick: () => { S.sel = { type: 'fault', id: f.id }; S.page = 'map'; render(); } }, h('span', null, 'Haritada aç'), icon('arrow', 16)) : null)); return; }
      side.appendChild(h('div', { class: 'nbtwo' }, [['Açık arıza', open.length, '#ff7d72'], ['Etkilenen firma', firms.size, '#ffc861']].map(x => h('div', { class: 'nbcard nbnum', style: '--cc:' + x[2] }, h('b', { class: 'notr' }, fmt(x[1])), h('span', { class: 'nbout' }, x[0])))));
      if (open.length) open.slice(0, 3).forEach(x => side.appendChild(row(x))); else side.appendChild(h('div', { class: 'nbcard', style: '--cc:#4fe0b0' }, h('b', { class: 'nbt' }, 'Açık arıza yok'))); };
    fill(); return hero('Arıza ve talepler', 'Arızaya basın: hangi hat, hangi firmalar etkileniyor, iş hangi adımda', null, h('div', { class: 'nbbody' }, wrap, side));
  }

  // ===== Firmalar: sektörler ve firmaları
  const SC = ['#ffc861', '#4fb4ff', '#4fe0b0', '#ff9a5c', '#a897ff', '#5ff0ff', '#ff9fc0'];
  function firHero(z, title, main) {
    const live = z.companies.filter(c => c.status === 'active' && liveCo(c, z)), G = {}; live.forEach(c => { const a = c.activity || 'Diğer'; (G[a] = G[a] || []).push(c); });
    let L = Object.keys(G).filter(a => G[a].length > 1).sort((a, b) => G[b].length - G[a].length).slice(0, 6).map(a => ({ a, L: G[a] })); const inL = new Set(); L.forEach(x => x.L.forEach(c => inL.add(c.id))); const rest = live.filter(c => !inL.has(c.id)); if (rest.length) L.push({ a: 'Diğer', L: rest, other: 1 });
    L.forEach((x, i) => { x.c = SC[i % SC.length]; x.emp = sum(x.L, 'employees'); const q = (-90 + i * 360 / L.length) * Math.PI / 180; x.x = 465 + 325 * Math.cos(q); x.y = 262 + 178 * Math.sin(q); });
    if (!L.some(x => x.a === S.nbSec)) S.nbSec = null;
    const side = h('div', { class: 'nbside' }); let root = null; const mx = Math.max(1, ...L.map(x => x.emp));
    const list = x => { const q = main && main.querySelector('input.wide'); if (q) { q.value = x && !x.other ? x.a : ''; q.dispatchEvent(new Event('input')); } };
    const fill = () => { const x = L.find(y => y.a === S.nbSec); side.textContent = '';
      if (x) { side.appendChild(h('div', { class: 'nbcard nbdet', style: '--cc:' + x.c }, h('div', { class: 'nbhd' }, h('b', { class: 'nbt' }, x.a), xBtn(() => pick(x))), facts([['Firma', fmt(x.L.length)], ['Çalışan', fmt(x.emp)], ['Yatırım', money(sum(x.L, 'investment'))]]),
        h('div', { class: 'nbout nblt' }, 'Firma kartını açmak için adına basın'), h('div', { class: 'nblist' }, x.L.slice().sort((a, b) => b.employees - a.employees).slice(0, 7).map(c => h('button', { type: 'button', class: 'nbli notr', onclick: () => { S.iqCo = c.id; render(); try { window.scrollTo(0, 0); } catch (e) { /* yok */ } } }, h('span', null, c.name), h('b', null, fmt(c.employees)), icon('arrow', 14)))))); return; }
      side.appendChild(h('div', { class: 'nbtwo' }, [['Çalışan', fmt(sum(live, 'employees')), '#4fe0b0'], ['Yatırım', hokMoney(sum(live, 'investment')), '#ffc861']].map(y => h('div', { class: 'nbcard nbnum', style: '--cc:' + y[2] }, h('b', { class: 'notr' }, y[1]), h('span', { class: 'nbout' }, y[0])))));
      side.appendChild(h('div', { class: 'nbcard nbbars', style: '--cc:#4fb4ff' }, h('b', { class: 'nbt' }, 'Sektörlere göre çalışan'), L.slice().sort((a, b) => b.emp - a.emp).map(y => h('button', { type: 'button', style: '--rc:' + y.c, onclick: () => pick(y) }, h('span', null, y.a), h('b', { class: 'notr' }, fmt(y.emp)), h('i', null, h('s', { style: 'width:' + Math.max(2, Math.round(100 * y.emp / mx)) + '%' })))))); };
    const pick = x => { S.nbSec = S.nbSec === x.a ? null : x.a; fill(); list(S.nbSec ? x : null); root.classList.toggle('nbhas', !!S.nbSec); root.querySelectorAll('.nbnode[data-n]').forEach(e => { const on = e.getAttribute('data-n') === S.nbSec; e.classList.toggle('on', on); e.setAttribute('aria-pressed', on ? 'true' : 'false'); }); root.querySelectorAll('.nbflow').forEach(e => e.classList.toggle('on', e.getAttribute('data-n') === S.nbSec)); };
    const C = { x: 465, y: 262 }, line = x => { const d = Math.hypot(x.x - C.x, x.y - C.y), a = (x.x - C.x) / d, b = (x.y - C.y) / d; return 'M' + (C.x + a * 58).toFixed(1) + ' ' + (C.y + b * 58).toFixed(1) + 'L' + (x.x - a * 36).toFixed(1) + ' ' + (x.y - b * 36).toFixed(1); };
    const svg = s('svg', { class: 'nbnet nbsec', viewBox: '0 0 930 570', role: 'group', 'aria-label': t('Sektörler ve firmalar') }, s('defs', null, s('radialGradient', { id: 'nbsg' }, s('stop', { offset: '0', 'stop-color': '#3fae9c', 'stop-opacity': 0.5 }), s('stop', { offset: '1', 'stop-color': '#3fae9c', 'stop-opacity': 0 }))),
      s('ellipse', { cx: C.x, cy: C.y, rx: 430, ry: 255, fill: 'url(#nbsg)' }), s('ellipse', { cx: C.x, cy: C.y, rx: 325, ry: 178, fill: 'none', stroke: '#4fe0b0', 'stroke-opacity': 0.2, 'stroke-width': 1.5 }),
      s('g', { fill: 'none' }, L.map((x, i) => s('g', { class: 'nbflow', 'data-n': x.a }, s('path', { d: line(x), stroke: x.c, 'stroke-width': 11, 'stroke-opacity': 0.16, 'stroke-linecap': 'round' }), s('path', { d: line(x), stroke: x.c, 'stroke-width': 2.8, 'stroke-linecap': 'round' }), s('circle', { class: 'nbpulse', r: 4, fill: '#fff' }, s('animateMotion', { dur: (3.8 + i * 0.3) + 's', begin: '-' + i * 0.7 + 's', repeatCount: 'indefinite', path: line(x) }))))),
      L.map(x => { const tap = () => pick(x), out = Math.atan2(x.y - C.y, x.x - C.x) * 180 / Math.PI, down = Math.abs(out - 90) < 50, n = Math.min(12, x.L.length), base = down ? null : out;
        const pts = x.L.slice(0, n).map((c, j) => base == null ? xy(0, 0, 60 + (j % 2) * 10, j % 2 ? 180 + (j >> 1) * 26 - 12 : -(j >> 1) * 26 + 12) : xy(0, 0, 60 + (j % 2) * 10, base + (j - (n - 1) / 2) * 25));
        return s('g', { transform: 'translate(' + x.x.toFixed(1) + ' ' + x.y.toFixed(1) + ')' }, s('g', { class: 'nbnode' + (S.nbSec === x.a ? ' on' : ''), 'data-n': x.a, style: '--nc:' + x.c, role: 'button', tabindex: '0', 'aria-pressed': S.nbSec === x.a ? 'true' : 'false', 'aria-label': t(x.a) + ', ' + x.L.length + ' ' + unit('firma'), onclick: tap, onkeydown: key(tap) },
          pts.map((p, j) => s('g', { class: 'nbsat' }, s('title', null, x.L[j].name), s('line', { x1: 0, y1: 0, x2: p[0], y2: p[1], stroke: x.c, 'stroke-opacity': 0.55, 'stroke-width': 1.5 }), s('circle', { cx: p[0], cy: p[1], r: 9, fill: x.c, 'fill-opacity': 0.28 }), s('circle', { cx: p[0], cy: p[1], r: 4.4, fill: '#fff' }))),
          s('circle', { class: 'nbdisc', r: 34, fill: '#0b2440', stroke: x.c, 'stroke-width': 4 }), s('text', { class: 'nbcn notr', y: 9, 'text-anchor': 'middle' }, String(x.L.length)), s('text', out < -80 && out > -100 ? { class: 'nblab', x: 46, y: 8 } : { class: 'nblab', y: 62, 'text-anchor': 'middle' }, x.a))); }),
      s('g', { transform: 'translate(' + C.x + ' ' + C.y + ')', class: 'big' }, s('circle', { r: 54, fill: '#0b2440', stroke: '#ffc861', 'stroke-width': 5 }), s('g', { opacity: 0.35 }, ring(43, '#ffc861')), s('text', { class: 'nbcn notr', y: 4, 'text-anchor': 'middle' }, fmt(live.length)), s('text', { class: 'nbval notr', y: 25, 'text-anchor': 'middle' }, unit('firma'))));
    fill(); root = hero(title, 'Sektöre basın: firmaları, çalışanı ve yatırımı açılır', null, h('div', { class: 'nbbody' }, svg, side)); if (S.nbSec) { root.classList.add('nbhas'); root.querySelectorAll('.nbflow').forEach(e => e.classList.toggle('on', e.getAttribute('data-n') === S.nbSec)); setTimeout(() => list(L.find(x => x.a === S.nbSec)), 0); }
    return root;
  }

  const wrapPage = (k, f) => { const _p = PAGES[k]; PAGES[k] = function () { const v = _p.apply(this, arguments); try { const z = Z(); if (z && v && v.querySelector && z.parcels && z.parcels.length) f(z, v); } catch (e) { if (window.console) console.warn('dijital', k, e); } return v; }; };
  // Durum sayıları şemanın yanına taşındı; listedeki aynı özet çubuğu gösterilmez
  wrapPage('parcels', (z, v) => { v.classList.add('nbpar-page'); place(v, parHero(z)); });
  wrapPage('faults', (z, v) => place(v, fltHero(z)));
  wrapPage('companies', (z, v) => { if (S.iqCo || !v.querySelector('input.wide')) return; const h2 = v.querySelector('h2'); place(v, firHero(z, (NAV.find(n => n[1] === 'companies') || [])[3] || (h2 && h2.textContent) || 'Firmalar', v)); });

  // ----- Ortak görünüm: koyu tema değişkenleri Pano renklerine bağlanır
  { const _at = applyTheme; applyTheme = function () { _at.apply(this, arguments); try { const on = THEME !== 'light', d = document.documentElement; if (on) d.setAttribute('data-theme', 'dark'); d.classList.toggle('nbskin', on); } catch (e) { /* sessiz */ } }; applyTheme(); }

  const TR178 = {
    'Parsele basın: durumu, firması ve işlemleri açılır': ['Select a plot to see its status, company and actions', 'Нажмите на участок: статус, компания и действия', 'Uchastkani bosing: holati, kompaniyasi va amallari ochiladi'],
    'Arızaya basın: hangi hat, hangi firmalar etkileniyor, iş hangi adımda': ['Select a fault to see the line, affected companies and progress', 'Нажмите на аварию: линия, затронутые компании и ход работ', 'Nosozlikni bosing: qaysi liniya, qaysi kompaniyalar, ish qaysi bosqichda'],
    'Sektöre basın: firmaları, çalışanı ve yatırımı açılır': ['Select a sector to see its companies, employees and investment', 'Нажмите на отрасль: компании, сотрудники и инвестиции', 'Sohani bosing: kompaniyalari, xodimlari va investitsiyasi ochiladi'],
    'Parsel yerleşimi': ['Plot layout', 'План участков', 'Uchastkalar joylashuvi'], 'Arıza haritası': ['Fault map', 'Карта аварий', 'Nosozliklar xaritasi'], 'Sektörler ve firmalar': ['Sectors and companies', 'Отрасли и компании', 'Sohalar va kompaniyalar'], 'Sektörlere göre çalışan': ['Employees by sector', 'Сотрудники по отраслям', 'Sohalar boʻyicha xodimlar'], 'Firma kartını açmak için adına basın': ['Select a name to open the company card', 'Нажмите на название, чтобы открыть карточку', 'Kartani ochish uchun nomini bosing'],
    'boş alan': ['vacant', 'свободно', 'boʻsh maydon'], 'firma etkileniyor': ['companies affected', 'компаний затронуто', 'kompaniyaga taʼsir'], 'Etkilenen firma': ['Affected companies', 'Затронутые компании', 'Taʼsirlangan kompaniyalar'], 'Etkilenen çalışan': ['Affected employees', 'Затронутые сотрудники', 'Taʼsirlangan xodimlar'], 'Kapatılacak vana': ['Valve to close', 'Закрываемая задвижка', 'Yopiladigan zadvijka'], 'Bildirim zamanı': ['Reported at', 'Время сообщения', 'Xabar vaqti'], 'Haritada aç': ['Open on map', 'Открыть на карте', 'Xaritada ochish'], 'Açık arıza yok': ['No open faults', 'Открытых аварий нет', 'Ochiq nosozlik yoʻq']
  };
  Object.keys(TR178).forEach(k => { if (!I18N[k]) I18N[k] = TR178[k]; }); if (typeof TC !== 'undefined' && TC.clear) TC.clear();

  const K = 'html.nbskin[data-theme="dark"]', st = document.createElement('style'); st.id = 'dijital-css';
  st.textContent = `
${K}:root { --bg: #06172c; --surface: #0e2b4a; --surface2: #133557; --ink: #eaf4fb; --ink2: #cfe2f0; --muted: #a0c0d8; --line: #1f4a70; --line2: #1a3f62; --line-strong: #4b7da3; --card: #0e2b4a;
  --accent: #5cc6ff; --accent-ink: #06203a; --accent-soft: #15436a; --info: #5cc6ff; --ok: #4fe0b0; --warn: #ffc861; --bad: #ff8b80; --side-bg: #06182f; --side-ink: #d6e7f4; --side-muted: #9dbad0; --side-hover: rgba(95,240,255,.08); --side-on: rgba(95,240,255,.14); --logo-eye: #06182f; --panel: #123558; --hover: rgba(92,198,255,.14); --text: #eaf4fb;
  --p-vacant: #1c6a58; --p-reserved: #7a612a; --p-allocated: #1f5a8c; --p-infrastructure: #3a5068; --p-stroke: #06172c; --map-bg: #081f3a; --street: #14385a;
  --ice-grad: radial-gradient(75% 80% at 45% 40%, #0f3f55 0%, #0a2a47 45%, #06172c 100%); --ice-glass: rgba(6,24,47,.8); --shadow: 0 10px 26px -18px rgba(0,0,0,.7); --shadow-lg: 0 24px 60px -20px rgba(0,0,0,.8); }
${K} body { background-color: #06172c; background-image: radial-gradient(circle, rgba(143,208,247,.1) 1px, transparent 1.4px), radial-gradient(75% 80% at 45% 40%, #0f3f55 0%, #0a2a47 45%, #06172c 100%); background-size: 34px 34px, 100% 100%; background-attachment: fixed; }
${K} .shell .sidebar { background: linear-gradient(180deg, #0a2746, #051529); border-right: 1px solid rgba(95,240,255,.14); }
${K} .shell .sidebar .nitem.on { background: linear-gradient(90deg, rgba(79,224,176,.24), rgba(79,180,255,.08)); color: #fff; box-shadow: inset 3px 0 0 #4fe0b0; }
${K} .pagebar { background: rgba(6,24,47,.82); border-bottom: 1px solid rgba(95,240,255,.14); }
${K} .akbar { background: rgba(14,43,74,.72); border-color: rgba(95,240,255,.2); box-shadow: none; }
${K} .akstep { color: #eaf4fb; } ${K} .akstep .aknum, ${K} .akstep .akico { color: color-mix(in srgb, var(--sc) 45%, #fff); } ${K} .akstep .aknum { border-color: color-mix(in srgb, var(--sc) 60%, #fff); }
${K} .akstep.on { background: color-mix(in srgb, var(--sc) 34%, transparent); border-color: color-mix(in srgb, var(--sc) 55%, #fff); } ${K} .akstep.on .aknum { background: #fff; color: #0a2038; border-color: #fff; }
${K} .akstep.open, ${K} .akstep:hover { background: color-mix(in srgb, var(--sc) 26%, transparent); } ${K} .akpop { background: #0c2645; border-color: rgba(95,240,255,.28); }
${K} main button:not(.nb *):not(.nitem):not(.card):not(.lsbtn):not(.primary):not(.danger):not(.ghost):not(.tabs *):not(.exlink) { background-color: rgba(92,198,255,.09); border-color: rgba(92,198,255,.36); }
${K} main button:not(.nb *):not(.primary):not(.danger):not(.ghost):not(.tabs *):hover { background-color: rgba(92,198,255,.2); border-color: #5cc6ff; }
${K} button.primary { background: linear-gradient(180deg, #7ad2ff, #45aef0); border-color: transparent; color: #06203a; box-shadow: 0 0 18px -4px rgba(92,198,255,.65); } ${K} button.primary:hover { filter: brightness(1.08); }
${K} button.danger { background: rgba(255,125,114,.1); }
${K} .tablewrap, ${K} main .panel, ${K} main .card, ${K} details.sec, ${K} .oppanel { background: linear-gradient(165deg, rgba(23,62,102,.8), rgba(9,33,62,.86)); border-color: rgba(92,198,255,.24); box-shadow: none; }
${K} .tablewrap th { background: rgba(6,24,47,.62); color: #a9cbe4; } ${K} .tablewrap td { border-color: rgba(92,198,255,.12); } ${K} .tablewrap tbody tr:hover td { background: rgba(92,198,255,.08); }
${K} .tabs button.on, ${K} .yptabs button.on { color: #7df3ff; border-bottom-color: #4fe0b0; }
${K} main input, ${K} main select, ${K} main textarea, ${K} dialog input, ${K} dialog select, ${K} dialog textarea { background-color: #081f3a; border-color: rgba(92,198,255,.32); color: #eaf4fb; }
${K} dialog { background: linear-gradient(170deg, #12385f, #091f3b); border-color: rgba(92,198,255,.4); }
${K} main h2 > svg, ${K} main h3 > svg, ${K} main summary svg, ${K} main .kpico { filter: brightness(1.75) saturate(1.1); }
/* Giriş ekranı */
${K} .lg160c { border-color: rgba(92,198,255,.3); --uc: #4fe0b0 !important; } ${K} .lg160c .ic { color: #7df3ff; background: rgba(92,198,255,.16); }
${K} .lg160 button.lg160p { background: rgba(92,198,255,.14) !important; color: #dff1fd; } ${K} .lg160 button.lg160p:hover { background: rgba(92,198,255,.3) !important; }
${K} .lg160 button.lg160p.lgmn { background: linear-gradient(180deg, #7ad2ff, #45aef0) !important; color: #06203a; box-shadow: 0 0 18px -4px rgba(92,198,255,.65); } ${K} .lg160 button.lg160mt { background: none !important; border-color: transparent !important; } ${K} .lg160 button.lg160row b { color: #eaf4fb; }
${K} #iqGate h1 { color: #10283a; }
/* Açık temaya göre seçilmiş koyu yazı renkleri */
${K} .crumbs .sep { color: #7fa3bd; } ${K} .evcnt, ${K} .tdsteps .done, ${K} .rbbell.on b, ${K} .zc-ok .zcn, ${K} .zc-late .zcn { color: #06203a; } ${K} .rbbell.on b { color: #3a0d08; }
${K} .evdir.in, ${K} .evsig { color: #8fc9ff; border-color: #5b94c9; } ${K} .evdir.out, ${K} .evsig.firm, ${K} .v8lvl.l1 { color: #6fe3bf; } ${K} .evdir.int { color: #cbb6ff; } ${K} .evdir.doc { color: #ffd08a; }
${K} .yzb, ${K} .yzb .ico { color: #c5bcff; } ${K} .gprow .gpn { background: rgba(92,198,255,.16); color: #bfe6ff; } ${K} .gpstep { color: color-mix(in srgb, var(--sc) 45%, #fff); }
${K} main [style*="#c0392b"], ${K} main [style*="192, 57, 43"] { color: #ff9d94 !important; } ${K} main [style*="#4a3cc0"], ${K} main [style*="74, 60, 192"] { color: #c5bcff !important; } ${K} main [style*="color: #3567b7"], ${K} main [style*="color: rgb(53, 103, 183)"] { color: #8fc9ff !important; }
${K} main .tgfoot button.small-btn { color: #1d4e73 !important; border-color: #8fb8d6 !important; }
${K} .yztri b { color: #c5bcff; } ${K} .mtwk-h .n span { color: #8fc9ff; }
/* Sayfa şemaları */
.nbpar-page .vsum { display: none; }
.nb.nbpg { margin-bottom: 18px; padding-bottom: 24px; } ${K} .nb.nbpg, ${K} .mbpano .nb { border: 1px solid rgba(95,240,255,.18); }
.nb .nbttl { margin: 0; color: #fff; font-family: var(--display); font-size: 1.7rem; line-height: 1.1; font-weight: 700; } .nb .nbttl span { color: inherit; }
.nb.nbpg .nbsub { font-size: .95rem; } .nb.nbpg .nbbody { margin-top: 14px; }
.nb svg.nbmap { display: block; width: 100%; height: auto; overflow: visible; }
.nb .nbpar rect { fill: var(--pc); fill-opacity: .17; stroke: var(--pc); stroke-width: 1.6; transition: fill-opacity .15s; } .nb .nbpar text { fill: #fff; font-size: 13.5px; font-weight: 600; pointer-events: none; } .nb .nbpar text.nbps { font-size: 11.5px; font-weight: 500; fill: #cfe5f5; }
.nb .nbpar.tap { cursor: pointer; outline: none; } .nb .nbpar.vacant rect { fill-opacity: .4; } .nb .nbpar.tap:hover rect { fill-opacity: .5; } .nb .nbpar.on rect, .nb .nbpar.tap:focus-visible rect { fill-opacity: .62; stroke: #fff; stroke-width: 3; } .nb .nbpar.dim { opacity: .28; }
.nb .nbpar.quiet rect { fill-opacity: .08; stroke-opacity: .55; } .nb .nbpar.quiet text { fill: #b5cde0; } .nb .nbpar.hit rect { fill-opacity: .34; stroke-width: 2.4; }
.nb .nbdown { stroke-dasharray: 9 7; animation: nbmove 1s linear infinite; } @keyframes nbmove { to { stroke-dashoffset: -16; } }
.nb .nbmark { cursor: pointer; outline: none; } .nb .nbmark text { fill: #2b0a08; font-size: 15px; font-weight: 800; } .nb .nbmark text.nbml { fill: #fff; font-size: 14px; font-weight: 700; paint-order: stroke; stroke: #08203a; stroke-width: 5px; stroke-linejoin: round; } .nb .nbmark.dim { opacity: .35; } .nb .nbmark:focus-visible circle:nth-of-type(3) { stroke-width: 4; }
.nb .nbwave { animation: nbwave 2.2s ease-out infinite; transform-box: fill-box; transform-origin: center; } .nb .nbwave.b { animation-delay: 1.1s; } @keyframes nbwave { from { transform: scale(1); opacity: .9; } to { transform: scale(3.2); opacity: 0; } }
.nb .nbleg { display: flex; flex-wrap: wrap; gap: 6px 18px; margin-top: 12px; color: #cfe2f0; font-size: .86rem; } .nb .nbleg span { display: inline-flex; align-items: center; gap: 7px; } .nb .nbleg i { width: 18px; height: 3px; border-radius: 3px; background: var(--rc); }
.nb .nbnum { align-items: center; text-align: center; } .nb .nbtwo .nbnum b { font-size: 1.75rem; line-height: 1.15; font-weight: 700; color: #fff; }
.nb .nbocc { flex-direction: row; align-items: center; gap: 14px; } .nb .nbocc .nbgauge { width: 124px; flex: none; }
.nb .nbrows { padding: 8px; gap: 2px; } .nb button.nbrow { display: grid; grid-template-columns: 12px 1fr auto 66px; align-items: center; gap: 11px; min-height: 42px; padding: 6px 10px; border: 1px solid transparent; border-radius: 10px; background: none; color: #eaf4fb; text-align: left; box-shadow: none; } .nb button.nbrow:hover { background: rgba(255,255,255,.08); } .nb button.nbrow.on { background: color-mix(in srgb, var(--rc) 24%, transparent); border-color: var(--rc); }
.nb .nbrow i { width: 12px; height: 12px; border-radius: 4px; background: var(--rc); } .nb .nbrow b { font-size: 1.05rem; } .nb .nbrow small { color: #a9cbe4; font-size: .84rem; text-align: right; }
.nb .nbacts { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; } .nb .nbacts button { min-height: 40px; border-radius: 10px; border: 1px solid rgba(255,255,255,.34); background: rgba(255,255,255,.08); color: #fff; } .nb .nbacts button.primary { background: #5cc6ff; color: #06203a; border-color: transparent; } .nb .nbacts button.danger { color: #ffb1a9; border-color: rgba(255,139,128,.6); }
.nb .nbdesc { margin: 8px 0 12px; color: #dbe9f4; font-size: .93rem; } .nb .nbstt { padding: 2px 10px; border-radius: 99px; background: rgba(255,255,255,.13); color: #fff; font-size: .82rem; } .nb .nburg { padding: 2px 10px; border-radius: 99px; background: #ff7d72; color: #2b0a08; font-size: .8rem; } .nb .nbfl .nbhd .nbt { margin-right: auto; } .nb .nbflb { margin-top: 8px; } .nb .nbflb .nbn { font-size: .88rem; }
.nb .nbtrack { display: grid; grid-template-columns: repeat(4, 1fr); margin-bottom: 6px; } .nb .nbtrack > div { position: relative; padding-top: 20px; text-align: center; color: #8fb0c8; font-size: .76rem; } .nb .nbtrack > div::before { content: ''; position: absolute; top: 6px; left: -50%; width: 100%; height: 2px; background: rgba(255,255,255,.2); } .nb .nbtrack > div:first-child::before { display: none; } .nb .nbtrack i { position: absolute; top: 0; left: 50%; width: 14px; height: 14px; margin-left: -7px; border-radius: 50%; background: #16395c; border: 2px solid #6d8fa9; z-index: 1; } .nb .nbtrack .ok i { background: #4fe0b0; border-color: #4fe0b0; } .nb .nbtrack .ok, .nb .nbtrack .now { color: #fff; } .nb .nbtrack .now i { background: #fff; border-color: #ffc861; box-shadow: 0 0 0 4px rgba(255,200,97,.3); } .nb .nbtrack .ok + div::before { background: #4fe0b0; }
.nb .nbcn { fill: #fff; font-size: 25px; font-weight: 700; } .nb .big .nbcn { font-size: 32px; } .nb .nbsec .nblab { font-size: 19px; } .nb .nbsec .nbval { font-size: 16px; }
.nb .nbbars { gap: 4px; } .nb .nbbars button { display: grid; grid-template-columns: 1fr auto; gap: 3px 10px; padding: 6px 8px; margin: 0 -8px; border: 0; border-radius: 9px; background: none; color: #eaf4fb; text-align: left; font-size: .92rem; box-shadow: none; } .nb .nbbars button:hover { background: rgba(255,255,255,.08); } .nb .nbbars i { grid-column: 1 / -1; height: 6px; border-radius: 6px; background: rgba(255,255,255,.12); } .nb .nbbars s { display: block; height: 100%; border-radius: 6px; background: var(--rc); }
.nb .nblist button.nbli { display: grid; grid-template-columns: 1fr auto 14px; align-items: center; gap: 10px; width: calc(100% + 16px); margin: 0 -8px; min-height: 36px; padding: 5px 8px; border: 0; border-radius: 9px; background: none; color: #eaf4fb; text-align: left; font-size: .92rem; font-weight: 500; box-shadow: none; } .nb .nblist button.nbli:hover { background: rgba(255,255,255,.1); }`;
  document.head.appendChild(st);
}
