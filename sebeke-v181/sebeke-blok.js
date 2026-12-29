// ===== v181: Şebeke ölçümleri. Cihaz → ölçüm noktası → sınır → platform kuralı → arıza → firmalara bildirim → kapanış onayı =====
// Kural sunucu/src/kural.ts ile aynıdır: ölçüm sınır dışında hold saniye kalırsa arıza açılır, içeride clear saniye kalırsa normale döndü sayılır.
// Ayarlar ve kayıtlar z.sbk'da; anlık değerler yalnız bellekte (LV). Cihaz bağlı olmadığı için değerler örnektir.
{
  const { hero, facts, xBtn, key, zoneMap } = NBX, KC = Object.assign({}, NBX.KC, { electric: '#ee8cf0' }); // kırmızı bu ekranda yalnız sınır dışı demektir
  const QT = { gerilim: ['Gerilim', 'V', 0], yuk: ['Yük', '%', 0], akim: ['Akım', 'A', 0], basinc: ['Basınç', 'bar', 1], debi: ['Debi', 'm³/sa', 0], sicaklik: ['Sıcaklık', '°C', 0], seviye: ['Seviye', 'm', 1], sayac: ['Sayaç', 'kWh', 0] };
  // Cihazın dili → veri nasıl gelir
  const VIA = { it: ['Cihaz kendisi gönderir', '#4fe0b0'], oku: ['Bölge sunucusu okur', '#4fb4ff'], top: ['Toplayıcı kutusu çevirir', '#ffc861'] };
  const PR = { 'MQTT': 'it', 'HTTP': 'it', 'Modbus TCP': 'oku', 'Modbus RTU': 'top', 'OPC UA (SCADA)': 'top', 'IEC 61850': 'top', 'IEC 60870-5-104': 'top', 'DLMS/COSEM': 'top', 'BACnet': 'top', 'SNMP': 'top', 'LoRaWAN': 'top', 'Siemens S7': 'top' };
  const LV = {}, OUT = '#ff7d72', WAIT = '#ffc861', OK = '#4fe0b0', OFF = '#8aa3b8', RULE = 'Platform kuralı', CH = 'Şebeke ölçümü';
  const q = p => QT[p.q] || ['Ölçüm', p.u || '', 1];
  const num = (v, d) => { const x = Number(v).toFixed(d); return LANG === 'en' ? x : x.replace('.', ','); };
  const val = (p, v) => v == null ? '—' : num(v, q(p)[2]) + ' ' + q(p)[1];
  const canW = () => can('scada', 'w') || can('scada', 'a');
  const ago = m => { const d = new Date(Date.now() - m * 6e4), z2 = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z2(d.getMonth() + 1) + '-' + z2(d.getDate()) + ' ' + z2(d.getHours()) + ':' + z2(d.getMinutes()); };
  const assetOf = (z, p) => z.assets.find(a => a.id === p.a);
  const segName = (z, p) => { const a = assetOf(z, p), g = a && segOf(z, a.segId); return g ? t(segLabel(g)) : '—'; };
  const kindOf = (z, p) => (assetOf(z, p) || {}).kind || 'electric';
  const devOf = (o, p) => o.dev.find(d => d.c === p.d);
  const firmsOf = (z, p) => { const a = assetOf(z, p); return a ? ksComps(z, a.segId) : []; };

  // ----- Örnek kurulum
  function olcS(z) {
    if (z.sbk) return z.sbk; if (!z.parcels || !z.parcels.length || !z.assets || !z.segs) return null;
    const o = z.sbk = { dev: [], pts: [], ev: [], src: [], n: 1 }, A = (k, ty) => z.assets.filter(a => a.kind === k && a.type === ty && segOf(z, a.segId));
    const tr = A('electric', 'Trafo').slice(0, 8), rg = A('gas', 'Regülatör').slice(0, 3), wt = A('water', 'Vana').filter(a => segOf(z, a.segId).type === 'trunk').filter((a, i) => i % 2 === 0).slice(0, 3);
    const D = (c, n, pr, ad) => o.dev.push({ c, n, pr, ad: ad || '', iv: 10, on: 1 }), P = (c, a, d, s0, qk, lo, hi, base, tell) => o.pts.push({ c, a: a.id, d, s: s0, q: qk, lo, hi, base, hold: 10, clear: 10, tell: tell ? 1 : 0 });
    if (tr.length) { D('TRF-1', 'Trafo merkezi 1', 'IEC 61850'); if (tr.length > 4) D('TRF-2', 'Trafo merkezi 2', 'DLMS/COSEM'); }
    if (wt.length) D('SU-1', 'Su pompa istasyonu', 'Modbus TCP', '10.0.4.20:502'); if (rg.length) D('GAZ-1', 'Gaz SCADA sistemi', 'OPC UA (SCADA)');
    tr.forEach((a, i) => { const d = i < 4 ? 'TRF-1' : 'TRF-2', y = i === 5 || i === 7; P(a.id + (y ? '-Y' : '-V'), a, d, 'trafo' + (i % 4 + 1) + (y ? '/yuk' : '/gerilim'), y ? 'yuk' : 'gerilim', y ? null : 360, y ? 90 : 440, y ? 58 + i : 398 + i, !y); });
    wt.forEach((a, i) => P(a.id + '-B', a, 'SU-1', 'h:' + (100 + i * 2) + ':f32', 'basinc', 3, 7, 5.1 - i * 0.3, 1)); rg.forEach((a, i) => P(a.id + '-B', a, 'GAZ-1', 'reg' + (i + 1) + '.basinc', 'basinc', 2.5, 5, 3.9 - i * 0.1, 1));
    if (tr.length > 4) o.src.push({ d: 'TRF-2', s: 'trafo1/sicaklik', q: 'sicaklik', v: 61 }, { d: 'TRF-1', s: 'trafo2/akim', q: 'akim', v: 212 });
    // İki örnek olay: biri sürüyor, biri normale dönmüş, kapanış onayı bekliyor
    const free = p => !z.faults.some(f => isOpenFault(f) && f.segId === (assetOf(z, p) || {}).segId);
    const e1 = o.pts.filter(p => p.d === 'GAZ-1' && firmsOf(z, p).length && free(p)).pop(), e2 = o.pts.filter(p => p.q === 'gerilim' && p !== e1 && free(p))[3];
    if (e2) { openEv(z, o, e2, 'lo', 331, 96); const e = o.ev[0]; e.ok = ago(38); } if (e1) { openEv(z, o, e1, 'lo', 1.9, 12); lv(z, e1).sim = 'lo'; }
    return o;
  }
  const lv = (z, p) => { const k = z.code + '/' + p.c; let L = LV[k]; if (L) return L; const o = z.sbk, e = o && evOf(o, p); L = LV[k] = { v: p.base, h: [], bad: 0, ok: 0, sim: e && !e.ok ? e.side : null };
    const tg = L.sim ? target(p, L.sim) : p.base; for (let i = 0; i < 60; i++) L.h.push(noise(p, tg)); L.v = L.h[59]; if (L.sim) L.bad = Date.now() - 72e4; return L; };
  const target = (p, sd) => sd === 'lo' ? p.lo * 0.76 : p.hi * 1.09;
  const noise = (p, x) => x + (Math.random() - 0.5) * (p.base || 1) * 0.018;
  const sideOf = (p, v) => p.lo != null && v < p.lo ? 'lo' : p.hi != null && v > p.hi ? 'hi' : null;
  const evOf = (o, p) => o.ev.find(e => e.p === p.c && !e.done);
  const fltOf = (z, e) => z.faults.find(f => f.id === e.f);
  const closed = (z, e) => { const f = fltOf(z, e); return !f || !isOpenFault(f); };
  const limTx = (p, sd) => sd === 'lo' ? t('alt sınır') + ' ' + val(p, p.lo) : t('üst sınır') + ' ' + val(p, p.hi);

  // Kural bir kullanıcı adına değil kendi adıyla kayıt açar
  function asRule(fn) { const w = S.person, n = S.db.seq; S.person = RULE; try { return fn(); } finally { S.person = w; for (const a of S.db.audit) { if (a.id < n) break; a.role = RULE; } } }
  function openEv(z, o, p, side, v, min) {
    const a = assetOf(z, p); if (!a) return null; return asRule(() => { const why = t(q(p)[0]) + ' ' + val(p, v) + ', ' + limTx(p, side), at = min ? ago(min) : nowStr();
      let f = z.faults.find(x => isOpenFault(x) && x.segId === a.segId), had = !!f;
      if (!f) { f = createFault(z, { kind: a.kind, segId: a.segId, channel: CH, reporter: RULE, desc: t(a.type) + ' ' + a.id + ': ' + why }); f.at = at; (z.dy = z.dy || {})[f.id] = { t: 'olcum', ref: p.c, text: why, by: RULE, at }; }
      else audit('update', 'arıza ' + f.id, 'ölçüm eklendi · ' + p.c + ' · ' + why, z.code);
      f.meas = p.c; const e = { id: 'SO-' + (o.n++), p: p.c, side, v, at, f: f.id, had }; o.ev.unshift(e); if (o.ev.length > 200) o.ev.length = 200;
      if (side === 'lo' && p.tell && EN_K.indexOf(a.kind) >= 0 && ksComps(z, a.segId).length) { const D = ksS(z); if (!D.fn[f.id]) { const k = ksFind(z, D, f.id); if (k) { ksSend(z, D, k); if (D.fn[f.id]) D.fn[f.id].at = at; } } }
      return e; }); }
  function tellBack(z, e) { const f = fltOf(z, e), D = ksS(z); if (!f || !D.fn[f.id]) return; asRule(() => ksSend(z, D, { id: f.id, kind: f.kind, type: 'ariza', start: f.at, hours: 1, cause: f.desc, fault: true, segId: f.segId }, 'bitti')); }

  // ----- Saniyelik kural. Değişen bir durum olursa true döner
  function step(z) {
    const o = z.sbk; if (!o) return false; let ch = false; const now = Date.now();
    o.pts.forEach(p => { const L = lv(z, p), d = devOf(o, p); if (!d || !d.on) { L.bad = L.ok = 0; return; }
      const tg = L.sim ? target(p, L.sim) : p.base; L.v = noise(p, L.v + (tg - L.v) * 0.45); L.h.push(L.v); if (L.h.length > 60) L.h.shift();
      const sd = sideOf(p, L.v), was = L.sd; L.sd = sd; if (sd) { L.bad = L.bad || now; L.ok = 0; } else { L.ok = L.ok || now; L.bad = 0; } if (was !== sd) ch = true;
      const e = evOf(o, p); if (!e) { if (sd && now - L.bad >= p.hold * 1e3) { const n = openEv(z, o, p, sd, L.v), f = n && fltOf(z, n), D = ksS(z).fn[n && n.f]; ch = true; if (f) toast((n.had ? t('Ölçüm açık arızaya eklendi') : t('Arıza kendiliğinden açıldı')) + ': ' + f.id + (D ? ' · ' + D.list.length + ' ' + t('firmaya bildirildi') : ''), 'warn'); } return; }
      if (!sd && !e.ok && now - L.ok >= p.clear * 1e3) { e.ok = nowStr(); ch = true; asRule(() => audit('update', 'arıza ' + e.f, 'ölçüm normale döndü · ' + p.c, z.code)); toast(p.c + ' ' + t('normale döndü') + (closed(z, e) ? '' : ', ' + e.f + ' ' + t('kapanış onayı bekliyor')), 'ok'); }
      if (sd && e.ok && !closed(z, e) && now - L.bad >= p.hold * 1e3) { e.ok = null; e.v = L.v; ch = true; }
      if (closed(z, e) && !e.end) { e.end = nowStr(); ch = true; } if (e.end && e.ok) { e.done = 1; tellBack(z, e); ch = true; } });
    return ch;
  }
  let RT = null, UP = [];
  setInterval(() => { try { if (S.view !== 'app') return; const z = Z(); if (!z || !z.sbk) return; const ch = step(z); if (S.page !== 'sebeke' || !RT || !RT.isConnected) return; if (ch && !document.querySelector('dialog[open]')) redraw(); else UP.forEach(f => f()); } catch (e) { if (window.console) console.warn('sebeke', e); } }, 1000);
  function redraw() { const a = document.activeElement, k = a && RT.contains(a) && a.getAttribute('data-fk'), op = [...RT.querySelectorAll('details')].map(d => d.open), n = build(); RT.replaceWith(n); RT = n; n.querySelectorAll('details').forEach((d, i) => { if (op[i]) d.open = true; }); if (k) { const e = n.querySelector('[data-fk="' + k + '"]'); if (e) e.focus(); } }
  const pick = c => { S.olcP = S.olcP === c ? null : c; redraw(); };

  // ----- Durum: ok, pend (sınır dışında, süre dolmadı), out (arıza açık), back (normale döndü, kapanış bekliyor), off (cihaz susuyor)
  function stOf(z, o, p) { const d = devOf(o, p); if (!d || !d.on) return 'off'; const e = evOf(o, p), L = lv(z, p); if (e) return e.ok ? 'back' : 'out'; return L.sd ? 'pend' : 'ok'; }
  const ST = { ok: ['Normal', OK], pend: ['Sınır dışında', WAIT], out: ['Arıza açık', OUT], back: ['Normale döndü, kapanış bekliyor', '#a9d65c'], off: ['Veri gelmiyor', OFF] };
  const secs = (z, p) => { const L = lv(z, p); return L.bad ? Math.min(p.hold, Math.floor((Date.now() - L.bad) / 1000)) : 0; };
  const span = p => { const lo = p.lo != null ? p.lo : 0, hi = p.hi != null ? p.hi : lo * 2 || 1, g = (hi - lo) * 0.6 || 1; return [p.lo != null ? Math.max(0, lo - g) : 0, p.hi != null ? hi + g * (p.lo != null ? 1 : 0.35) : hi]; };
  function band(z, p) { const [a, b] = span(p), X = v => Math.max(0, Math.min(100, (v - a) / (b - a) * 100)), m = h('i', { class: 'olcm' }), L = p.lo != null ? X(p.lo) : 0, R = p.hi != null ? X(p.hi) : 100;
    const up = () => { m.style.left = X(lv(z, p).v) + '%'; }; up(); UP.push(up); return h('span', { class: 'olcband', 'aria-hidden': 'true' }, h('s', { style: 'left:' + L + '%;width:' + (R - L) + '%' }), m); }
  const liveV = (z, o, p, cls) => { const e = h('b', { class: 'notr ' + (cls || '') }), up = () => { const d = devOf(o, p); e.textContent = d && d.on ? val(p, lv(z, p).v) : '—'; }; up(); UP.push(up); return e; };
  const stTx = (z, o, p) => { const st = stOf(z, o, p), e = h('span', { class: 'olcst', style: '--rc:' + ST[st][1] }), up = () => { e.textContent = st === 'pend' ? t('Sınır dışında') + ' ' + secs(z, p) + '/' + p.hold + ' ' + t('sn') : t(ST[st][0]); }; up(); UP.push(up); return e; };

  function chart(z, p) { const W = 316, H = 132, T = 8, B = 116, [a, b] = span(p), Y = v => B - (Math.max(a, Math.min(b, v)) - a) / (b - a) * (B - T), ln = s('path', { fill: 'none', stroke: '#fff', 'stroke-width': 2.2, 'stroke-linejoin': 'round' }), dot = s('circle', { r: 4.5 });
    const up = () => { const h0 = lv(z, p).h, x = i => 4 + (60 - h0.length + i) * (W - 60) / 59; ln.setAttribute('d', h0.map((v, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join('')); const v = h0[h0.length - 1]; dot.setAttribute('cx', x(h0.length - 1)); dot.setAttribute('cy', Y(v)); dot.setAttribute('fill', sideOf(p, v) ? OUT : OK); }; up(); UP.push(up);
    const y1 = p.hi != null ? Y(p.hi) : T, y2 = p.lo != null ? Y(p.lo) : B, lim = (v, y) => v == null ? null : s('g', null, s('line', { x1: 0, x2: W - 48, y1: y, y2: y, stroke: OUT, 'stroke-width': 1.5, 'stroke-dasharray': '5 5' }), s('text', { class: 'notr', x: W - 42, y: y + 4, fill: '#ffb1a9', 'font-size': 12 }, num(v, q(p)[2]) + ' ' + q(p)[1]));
    return s('svg', { class: 'olcchart', viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': t('Son bir dakikanın ölçümü') }, s('rect', { x: 0, y: y1, width: W - 48, height: y2 - y1, fill: OK, 'fill-opacity': 0.1 }), lim(p.hi, y1), lim(p.lo, y2), ln, dot, s('text', { x: 0, y: H - 2, fill: '#a9cbe4', 'font-size': 11.5 }, 'Son bir dakika')); }

  // ----- Sekme 1: canlı
  function liveTab(z, o) {
    const W = canW(), sel = o.pts.find(p => p.c === S.olcP), R = { out: 0, pend: 1, back: 2, off: 3, ok: 4 }, by = o.pts.slice().sort((a, b) => R[stOf(z, o, a)] - R[stOf(z, o, b)]), down = {};
    o.pts.forEach(p => { if (stOf(z, o, p) === 'out' && (!sel || sel === p)) { const a = assetOf(z, p); down[a.segId] = 1; try { analyze(z, a.segId).down.forEach(i => { down[i] = 1; }); } catch (e) { /* hat yok */ } } });
    const hit = {}; o.pts.forEach(p => { if (stOf(z, o, p) === 'out' && (!sel || sel === p)) firmsOf(z, p).forEach(c => { if (c.parcelId) hit[c.parcelId] = 1; }); }); if (sel) firmsOf(z, sel).forEach(c => { if (c.parcelId) hit[c.parcelId] = hit[c.parcelId] || 2; });
    const under = s('g', { class: 'nbsegs' }, z.segs.filter(g => EN_K.indexOf(g.kind) >= 0).map(g => s('line', { x1: g.x1, y1: g.y1, x2: g.x2, y2: g.y2, stroke: KC[g.kind], 'stroke-width': down[g.id] ? 4 : g.type === 'trunk' ? 2 : 1.3, 'stroke-opacity': down[g.id] ? 1 : g.type === 'trunk' ? 0.5 : 0.24, 'stroke-linecap': 'round', class: down[g.id] ? 'nbdown' : null })));
    const over = s('g', null, by.slice().reverse().map(p => { const a = assetOf(z, p); if (!a) return null; const st = stOf(z, o, p), c = st === 'ok' ? KC[a.kind] : ST[st][1], tap = () => pick(p.c), on = sel === p, big = st !== 'ok' || on;
      const tx = big ? s('text', { class: 'nbml notr', x: 0, y: -18, 'text-anchor': 'middle' }) : null; if (tx) { const up = () => { tx.textContent = st === 'off' ? '—' : val(p, lv(z, p).v); }; up(); UP.push(up); }
      return s('g', { class: 'nbmark' + (sel && !on ? ' dim' : ''), transform: 'translate(' + a.x + ' ' + a.y + ')', role: 'button', tabindex: '0', 'data-fk': 'm' + p.c, 'aria-label': t(a.type) + ' ' + a.id + ', ' + t(q(p)[0]) + ', ' + t(ST[st][0]), onclick: tap, onkeydown: key(tap) },
        st === 'out' || st === 'pend' ? s('circle', { class: 'nbwave', r: 11, fill: 'none', stroke: c, 'stroke-width': 2 }) : null, s('circle', { r: big ? 11 : 8, fill: c, stroke: '#fff', 'stroke-width': on ? 3.5 : 1.8 }), s('circle', { r: big ? 3.5 : 2.5, fill: '#08203a' }), tx); }));
    const map = h('div', { class: 'nbmapw' }, zoneMap(z, { label: 'Ölçüm noktaları haritası', under, over, parcel: p => ({ c: hit[p.id] === 1 ? OUT : hit[p.id] ? '#4fb4ff' : '#5f86a8', cls: hit[p.id] ? 'hit' : 'quiet' }) }),
      h('div', { class: 'nbleg' }, EN_K.filter(k => o.pts.some(p => kindOf(z, p) === k)).map(k => h('span', { style: '--rc:' + KC[k] }, h('i'), KINDS[k].label)), h('span', { style: '--rc:' + OUT }, h('i'), 'Sınır dışında')));
    const side = h('div', { class: 'nbside' }); if (sel) side.appendChild(det(z, o, sel, W)); else {
      const nO = o.pts.filter(p => { const x = stOf(z, o, p); return x === 'out' || x === 'pend'; }).length, dv = o.dev.filter(d => d.on).length;
      side.appendChild(h('div', { class: 'nbtwo' }, [['Sınır dışında', fmt(nO), nO ? OUT : OK], ['Veri gönderen cihaz', dv + ' / ' + o.dev.length, dv < o.dev.length ? WAIT : OK]].map(x => h('div', { class: 'nbcard nbnum', style: '--cc:' + x[2] }, h('b', { class: 'notr' }, x[1]), h('span', { class: 'nbout' }, x[0])))));
      const act = by.filter(p => stOf(z, o, p) !== 'ok').slice(0, 3); act.forEach(p => side.appendChild(row(z, o, p)));
      side.appendChild(h('div', { class: 'nbcard nbrows', style: '--cc:#4fb4ff' }, EN_K.map(k => { const L = o.pts.filter(p => kindOf(z, p) === k); if (!L.length) return null; const n = L.filter(p => stOf(z, o, p) === 'ok').length; return h('div', { class: 'olcnet', style: '--rc:' + KC[k] }, h('i'), h('span', null, KINDS[k].label), h('b', { class: 'notr' }, n + ' / ' + L.length), h('small', null, 'normal')); }))); }
    map.appendChild(flow(z, o, sel)); return h('div', { class: 'nbbody' }, map, side);
  }
  const row = (z, o, p) => { const a = assetOf(z, p) || {}, st = stOf(z, o, p); return h('button', { type: 'button', class: 'nbcard olcrow', 'data-fk': 'r' + p.c, style: '--cc:' + ST[st][1], onclick: () => pick(p.c) }, h('span', { class: 'nbhd' }, h('b', { class: 'nbt' }, t(a.type) + ' ' + a.id), liveV(z, o, p, 'olcval')), band(z, p), stTx(z, o, p)); };
  function det(z, o, p, W) {
    const a = assetOf(z, p) || {}, d = devOf(o, p), st = stOf(z, o, p), e = evOf(o, p), L = lv(z, p), F = firmsOf(z, p), B = [];
    if (W && d && d.on) B.push(L.sim ? h('button', { type: 'button', 'data-fk': 'sim', onclick: () => { L.sim = null; redraw(); } }, 'Normale döndür (örnek)') : e ? null : h('button', { type: 'button', class: 'primary', 'data-fk': 'sim', onclick: () => { L.sim = p.lo != null ? 'lo' : 'hi'; redraw(); } }, 'Arızayı dene (örnek)'));
    if (W) B.push(h('button', { type: 'button', onclick: () => limForm(z, o, p) }, icon('sliders', 16), h('span', { style: 'margin-left:7px' }, 'Sınırları değiştir')));
    return h('div', { class: 'nbcard nbdet', style: '--cc:' + ST[st][1] }, h('div', { class: 'nbhd' }, h('b', { class: 'nbt' }, t(a.type) + ' ' + a.id + ' · ' + t(q(p)[0])), xBtn(() => pick(p.c))), h('div', { class: 'olcbig' }, liveV(z, o, p), stTx(z, o, p)), chart(z, p),
      facts([['Cihaz', d ? d.c : '—'], ['Hat', segName(z, p)], ['Hattaki firma', fmt(F.length)], e ? ['Arıza', e.f] : ['Arıza açılır', p.hold + ' ' + t('sn sınır dışında kalırsa')]]), h('div', { class: 'nbacts' }, B),
      e && pageOK('faults') && fltOf(z, e) && !closed(z, e) ? h('button', { type: 'button', class: 'nbopen', onclick: () => { S.nbFlt = e.f; S.page = 'faults'; render(); } }, h('span', null, 'Arıza kaydını aç'), icon('arrow', 16)) : null);
  }
  // Beş adım: seçili noktanın ya da bütün bölgenin yolu
  function flow(z, o, p) {
    const D = ksS(z).fn, E = o.ev.filter(e => !e.done && (!p || e.p === p.c)), sd = p ? stOf(z, o, p) : null, open = E.filter(e => !closed(z, e)), day = o.ev.filter(e => e.at.slice(0, 10) === todayS), firms = open.reduce((n, e) => n + (D[e.f] ? D[e.f].list.length : 0), 0), back = open.filter(e => e.ok), e = E[0], cd = h('b', { class: 'notr' }), pend = p && sd === 'pend';
    if (pend) { const up = () => { cd.textContent = secs(z, p) + ' / ' + p.hold + ' ' + t('sn'); }; up(); UP.push(up); }
    const on = i => p ? (i === 0 ? sd !== 'off' : i === 1 ? pend || !!e : i === 2 ? !!e : i === 3 ? !!(e && D[e.f]) : !!(e && e.ok)) : [1, o.pts.some(x => /out|pend/.test(stOf(z, o, x))), open.length, firms, back.length][i];
    const T = p ? [p.d, pend ? cd : e ? e.at.slice(11) : '—', e ? e.f : '—', e && D[e.f] ? fmt(D[e.f].list.length) : p.tell ? '—' : t('yalnız ekip'), e && e.ok ? t('Bekliyor') : '—'] : [fmt(o.pts.length), fmt(o.pts.filter(x => /out|pend/.test(stOf(z, o, x))).length), fmt(open.length), fmt(firms), fmt(back.length)];
    return h('ol', { class: 'olcflow' }, [['Cihaz ölçer', 'ölçüm noktası'], ['Sınır aşılır', 'şu an dışında'], ['Arıza açılır', 'açık kayıt'], ['Firmalara bildirilir', 'bildirilen firma'], ['Kapanış onayı', 'onay bekleyen']].map((x, i) => h('li', { class: on(i) ? 'on' : '' }, h('i', { class: 'notr' }, String(i + 1)), h('span', null, x[0]), T[i] instanceof Node ? T[i] : h('b', { class: 'notr' }, T[i]), p ? null : h('small', null, x[1]))));
  }
  function limFields(p) { return [{ key: 'lo', label: 'Alt sınır', type: 'number', value: p.lo }, { key: 'hi', label: 'Üst sınır', type: 'number', value: p.hi }, { key: 'hold', label: 'Kaç saniye sınır dışında kalırsa arıza açılsın', type: 'number', min: 1, max: 3600, value: p.hold || 10, required: true }, { key: 'clear', label: 'Kaç saniye normal kalırsa normale döndü sayılsın', type: 'number', min: 1, max: 3600, value: p.clear || 10, required: true },
    { key: 'tell', label: 'Alt sınırın altına düşünce firmalara da bildir', type: 'select', value: p.tell ? 'evet' : 'hayir', options: [{ value: 'evet', label: 'Evet, hattaki firmalara kendiliğinden gitsin' }, { value: 'hayir', label: 'Hayır, yalnız ekibe düşsün' }] }]; }
  const limErr = v => v.lo == null && v.hi == null ? t('En az bir sınır yazın.') : v.lo != null && v.hi != null && v.lo >= v.hi ? t('Alt sınır üst sınırdan küçük olmalı.') : null;
  const limSet = (p, v) => { p.lo = v.lo == null ? null : v.lo; p.hi = v.hi == null ? null : v.hi; p.hold = Math.round(v.hold); p.clear = Math.round(v.clear); p.tell = v.tell === 'evet' ? 1 : 0; };
  async function limForm(z, o, p) { const v = await formDialog(t('Sınırları değiştir') + ' · ' + p.c + ' (' + q(p)[1] + ')', limFields(p), { submit: 'Kaydet', check: limErr }); if (!v) return; const old = [p.lo, p.hi].join('–'); limSet(p, v); audit('update', 'ölçüm noktası ' + p.c, 'sınır ' + old + ' → ' + [p.lo, p.hi].join('–') + ' ' + q(p)[1], z.code); toast(t('Sınırlar kaydedildi'), 'ok'); redraw(); }

  // ----- Sekme 2: cihazlar
  function devTab(z, o) {
    const W = canW(), n = o.dev.length, H = Math.max(330, n * 74 + 30), cy = H / 2, sel = o.dev.find(d => d.c === S.olcD), cx = 455, nets = EN_K.filter(k => o.pts.some(p => kindOf(z, p) === k)), tapD = d => () => { S.olcD = S.olcD === d.c ? null : d.c; redraw(); };
    const link = (x1, y1, x2, y2, c, on, i) => { const d = 'M' + x1 + ' ' + y1 + 'C' + (x1 + x2) / 2 + ' ' + y1 + ' ' + (x1 + x2) / 2 + ' ' + y2 + ' ' + x2 + ' ' + y2; return s('g', { class: 'nbflow' }, s('path', { d, fill: 'none', stroke: on ? c : OFF, 'stroke-width': 9, 'stroke-opacity': 0.14 }), s('path', { d, fill: 'none', stroke: on ? c : OFF, 'stroke-width': 2.4, 'stroke-dasharray': on ? null : '5 7' }), on ? s('circle', { class: 'nbpulse', r: 4, fill: '#fff' }, s('animateMotion', { dur: (3 + i * 0.3) + 's', begin: '-' + i * 0.6 + 's', repeatCount: 'indefinite', path: d })) : null); };
    const dy = i => cy + (i - (n - 1) / 2) * 74, ny = i => cy + (i - (nets.length - 1) / 2) * 98;
    const svg = s('svg', { class: 'nbnet olcdia', viewBox: '0 0 930 ' + H, role: 'group', 'aria-label': t('Cihazlardan platforma veri yolu') },
      o.dev.map((d, i) => link(272, dy(i), cx - 62, cy, VIA[PR[d.pr] || 'top'][1], d.on === 1, i)), nets.map((k, i) => link(cx + 62, cy, 700, ny(i), KC[k], true, i + 4)),
      o.dev.map((d, i) => { const c = d.on === 1 ? VIA[PR[d.pr] || 'top'][1] : d.on ? WAIT : OFF, tap = tapD(d); return s('g', { class: 'olcdev' + (sel === d ? ' on' : ''), role: 'button', tabindex: '0', 'data-fk': 'd' + d.c, 'aria-pressed': sel === d ? 'true' : 'false', 'aria-label': d.c + ', ' + d.n, onclick: tap, onkeydown: key(tap) }, s('rect', { x: 8, y: dy(i) - 30, width: 264, height: 60, rx: 13, fill: '#0b2440', stroke: c, 'stroke-width': 2 }), s('circle', { cx: 32, cy: dy(i), r: 7, fill: c }), s('text', { class: 'olcdn notr', x: 52, y: dy(i) - 4 }, d.c), s('text', { class: 'olcds notr', x: 52, y: dy(i) + 17 }, d.pr)); }),
      s('g', { transform: 'translate(' + cx + ' ' + cy + ')' }, s('circle', { r: 62, fill: '#0b2440', stroke: '#ffc861', 'stroke-width': 4 }), t('Bölge sunucusu').split(' ').map((w, i) => s('text', { class: 'olcdn notr', y: -4 + i * 21, 'text-anchor': 'middle' }, w))),
      nets.map((k, i) => s('g', { transform: 'translate(700 ' + ny(i) + ')' }, s('rect', { x: 0, y: -32, width: 222, height: 64, rx: 13, fill: '#0b2440', stroke: KC[k], 'stroke-width': 2 }), s('text', { class: 'olcdn', x: 20, y: -4 }, KINDS[k].label), s('text', { class: 'olcds notr', x: 20, y: 18 }, o.pts.filter(p => kindOf(z, p) === k).length + ' ' + t('ölçüm noktası')))));
    const side = h('div', { class: 'nbside' }); side.appendChild(sel ? devDet(z, o, sel, W) : h('div', { class: 'nbcard', style: '--cc:#4fb4ff' }, h('b', { class: 'nbt' }, 'Veri nasıl gelir'), Object.keys(VIA).map(k => h('div', { class: 'olcvia', style: '--rc:' + VIA[k][1] }, h('i'), h('span', null, h('b', null, VIA[k][0]), h('small', { class: 'notr' }, Object.keys(PR).filter(x => PR[x] === k).join(', ')))))));
    if (!sel && W) side.appendChild(h('div', { class: 'nbacts olcadd' }, h('button', { type: 'button', class: 'primary', onclick: () => devForm(z, o) }, 'Cihaz ekle'), h('button', { type: 'button', onclick: () => ptForm(z, o) }, 'Ölçüm noktası ekle')));
    if (!sel && o.src.length) side.appendChild(h('div', { class: 'nbcard', style: '--cc:' + WAIT }, h('b', { class: 'nbt' }, t('Bağlanmamış ölçüm') + ': ' + o.src.length), srcList(z, o, o.src, W)));
    return h('div', { class: 'nbbody' }, svg, side);
  }
  const srcList = (z, o, L, W) => L.slice(0, 6).map(x => h('div', { class: 'olcsrc' }, h('span', { class: 'notr' }, x.d + ' / ' + x.s, h('small', null, x.v + ' ' + (QT[x.q] || ['', ''])[1])), W ? h('button', { type: 'button', onclick: () => ptForm(z, o, x) }, 'Noktaya bağla') : null));
  function devDet(z, o, d, W) {
    const P = o.pts.filter(p => p.d === d.c), via = VIA[PR[d.pr] || 'top'], X = o.src.filter(x => x.d === d.c), st = d.on === 1 ? ['Veri geliyor', OK] : d.on ? ['İlk veri bekleniyor', WAIT] : ['Veri gelmiyor', OFF];
    return h('div', { class: 'nbcard nbdet', style: '--cc:' + st[1] }, h('div', { class: 'nbhd' }, h('b', { class: 'nbt notr' }, d.c), xBtn(() => { S.olcD = null; redraw(); })), h('p', { class: 'nbdesc' }, d.n), h('span', { class: 'olcst', style: '--rc:' + st[1] }, st[0]),
      facts([['Cihazın dili', d.pr], ['Veri yolu', t(via[0])], d.ad ? ['Adres', d.ad] : null, ['Veri aralığı', d.iv + ' ' + t('sn')], ['Ölçüm noktası', fmt(P.length)], PR[d.pr] === 'oku' ? null : ['Anahtar', t('kurulumda bir kez gösterilir')]]), X.length ? h('div', { class: 'olcsub' }, h('b', null, 'Bağlanmamış ölçüm'), srcList(z, o, X, W)) : null,
      W ? h('div', { class: 'nbacts' }, d.on === 2 ? h('button', { type: 'button', class: 'primary', onclick: () => { d.on = 1; o.src.push({ d: d.c, s: 'olcum1', q: 'basinc', v: 4.2 }); redraw(); } }, 'Örnek veri gönder') : h('button', { type: 'button', onclick: () => { d.on = d.on ? 0 : 1; audit('update', 'ölçüm cihazı ' + d.c, d.on ? 'örnek: yeniden bağlandı' : 'örnek: veri kesildi', z.code); redraw(); } }, d.on ? 'Cihazı sustur (örnek)' : 'Yeniden bağla (örnek)'), h('button', { type: 'button', onclick: () => devForm(z, o, d) }, 'Cihaz ayarları')) : null);
  }
  async function devForm(z, o, d) {
    const v = await formDialog(d ? t('Cihaz ayarları') + ' · ' + d.c : 'Cihaz ekle', [d ? null : { key: 'c', label: 'Cihaz kodu', required: true }, { key: 'n', label: 'Cihazın yeri ya da adı', required: true, value: d && d.n }, { key: 'pr', label: 'Cihazın dili', type: 'select', value: d ? d.pr : 'MQTT', options: Object.keys(PR).map(k => ({ value: k, label: k })) }, { key: 'ad', label: 'Adres (yalnız sunucunun okuduğu cihazda)', value: d && d.ad }, { key: 'iv', label: 'Kaç saniyede bir veri gelir', type: 'number', min: 1, max: 3600, value: d ? d.iv : 10, required: true }].filter(Boolean),
      { submit: 'Kaydet', live: x => h('p', { class: 'msg info' }, h('b', null, VIA[PR[x.pr] || 'it'][0]), h('span', null, '. ' + t({ it: 'Cihaz bölge sunucusuna kendi anahtarıyla bağlanır.', oku: 'Bölge sunucusu verilen adresten yalnız okur, cihaza komut göndermez.', top: 'Cihazın yanına bu dili çeviren küçük bir kutu konur, veriyi bölge sunucusuna o gönderir.' }[PR[x.pr] || 'it']))),
        check: x => { if (!d && !/^[A-Za-z0-9][A-Za-z0-9_-]{0,31}$/.test(x.c || '')) return t('Kodda yalnız harf, rakam ve tire olabilir.'); if (!d && o.dev.some(y => y.c === x.c.toUpperCase())) return t('Bu kodda bir cihaz var.'); return PR[x.pr] === 'oku' && !/^[\w.-]+(:\d+)?$/.test(x.ad || '') ? t('Sunucunun okuyacağı adresi yazın, örnek: 10.0.4.20:502') : null; } });
    if (!v) return; const y = d || { c: v.c.toUpperCase(), on: 2 }; y.n = v.n; y.pr = v.pr; y.ad = PR[v.pr] === 'oku' ? v.ad : ''; y.iv = Math.round(v.iv); if (!d) o.dev.push(y); audit(d ? 'update' : 'create', 'ölçüm cihazı ' + y.c, y.pr + ' · ' + y.n, z.code); toast(y.c + ' ' + t('kaydedildi'), 'ok'); S.olcD = y.c; redraw(); }
  async function ptForm(z, o, x) {
    const A = z.assets.filter(a => EN_K.indexOf(a.kind) >= 0 && segOf(z, a.segId)), L = o.src.length ? o.src : [], id = y => y.d + ' / ' + y.s; if (!L.length) { toast(t('Önce bir cihazdan veri gelmeli; bağlanmamış ölçüm yok'), ''); return; }
    const v = await formDialog('Ölçüm noktası ekle', [{ key: 'src', label: 'Cihazdan gelen ölçüm', type: 'select', value: x && id(x), options: L.map(y => ({ value: id(y), label: id(y) + ' · ' + y.v + ' ' + (QT[y.q] || ['', ''])[1] })) }, { key: 'k', label: 'Hizmet', type: 'select', options: EN_K.map(k => ({ value: k, label: KINDS[k].label })) }, { key: 'a', label: 'Hangi varlığı ölçüyor', type: 'select', required: true, optionsFn: w => A.filter(a => a.kind === (w.k || EN_K[0])).sort((a, b) => (/Trafo|Regül/.test(b.type) ? 1 : 0) - (/Trafo|Regül/.test(a.type) ? 1 : 0)).map(a => ({ value: a.id, label: t(a.type) + ' ' + a.id + ' · ' + segLabel(segOf(z, a.segId)) })) },
      { key: 'q', label: 'Ne ölçülüyor', type: 'select', value: (x || L[0]).q, options: Object.keys(QT).map(k => ({ value: k, label: t(QT[k][0]) + ' (' + QT[k][1] + ')' })) }].concat(limFields({ hold: 10, clear: 10 })), { submit: 'Kaydet', check: limErr, live: w => { const a = A.find(y => y.id === w.a); return a ? h('p', { class: 'msg info' }, h('b', { class: 'notr' }, ksComps(z, a.segId).length + ' ' + t('firma bu hatta'))) : null; } });
    if (!v) return; const y = L.find(w => id(w) === v.src) || L[0], c0 = v.a + '-' + (QT[v.q || y.q][0][0]); let c = c0, i = 2; while (o.pts.some(p => p.c === c)) c = c0 + i++; const p = { c, a: v.a, d: y.d, s: y.s, q: v.q || y.q, base: y.v }; limSet(p, v); o.pts.push(p); o.src = o.src.filter(w => w !== y); audit('create', 'ölçüm noktası ' + c, id(y) + ' → ' + v.a, z.code); toast(c + ' ' + t('kaydedildi'), 'ok'); S.olcTab = 'canli'; S.olcP = c; redraw(); }

  // ----- Ölçümün açtığı, kapanmamış arızalar
  const acts = (z, f) => { const A = faultActions(z, f), w = f.orderId && z.orders.find(x => x.id === f.orderId); if (!A.length && w && w.status === 'onay' && can('orders', 'a')) A.push(h('button', { class: 'primary', onclick: () => decideOrder(z, w, true) }, 'Onayla ve kapat')); return A.length ? h('div', { class: 'toolbar nomargin' }, A) : h('p', { class: 'small muted' }, 'İş emri ve kapanış operasyon merkezinde'); };
  function cards(z, o) { const E = o.ev.filter(e => !e.done && !closed(z, e)), D = ksS(z).fn; if (!E.length) return null; const seen = {};
    const L = E.filter(e => !seen[e.f] && (seen[e.f] = 1)).map(e => { const f = fltOf(z, e), p = o.pts.find(x => x.c === e.p), n = D[f.id]; return h('article', { class: 'olccard', style: '--rc:' + (e.ok ? ST.back[1] : OUT) }, h('div', { class: 'olchd' }, h('b', { class: 'notr' }, f.id), h('span', { class: 'olcst', style: '--rc:' + (e.ok ? ST.back[1] : OUT) }, e.ok ? 'Normale döndü, kapanış bekliyor' : 'Sınır dışında')), h('p', { class: 'notr' }, f.desc),
      h('p', { class: 'small muted' }, h('span', null, t('Dayanak') + ': ' + t(CH) + ' ' + e.p + ' · '), h('span', { class: 'notr' }, e.at.slice(11) + ' · ' + (n ? n.list.length + ' ' + t('firmaya bildirildi') : t('yalnız ekip')))), acts(z, f)); });
    return h('section', { class: 'lsoff olcsec' }, h('h3', null, 'Ölçümün açtığı arızalar'), L.length > 6 ? h('details', { class: 'sec' }, h('summary', null, L.length + ' ' + t('kayıt')), h('div', { class: 'olcgrid' }, L)) : h('div', { class: 'olcgrid' }, L)); }
  function build() {
    const z = Z(), o = olcS(z); UP = []; if (!o) return h('div', null, h('h2', null, 'Şebeke ölçümleri'), h('p', { class: 'muted' }, 'Bu bölgede hat ve parsel kaydı yok.'));
    const tab = ['cihaz', 'tesis'].indexOf(S.olcTab) >= 0 ? S.olcTab : 'canli', B = (k, l) => h('button', { type: 'button', class: tab === k ? 'on' : '', 'aria-pressed': tab === k ? 'true' : 'false', 'data-fk': 't' + k, onclick: () => { S.olcTab = k; redraw(); } }, l);
    const right = h('div', { class: 'olcright' }, h('span', { class: 'olcdemo' }, 'Örnek veri: gerçek cihaz bağlı değil'), h('div', { class: 'olctabs', role: 'group', 'aria-label': 'Görünüm' }, B('canli', 'Canlı ölçüm'), B('tesis', 'Tesisler'), B('cihaz', 'Cihazlar')));
    return h('div', { class: 'olcpage lsoff' }, hero('Şebeke ölçümleri', tab === 'canli' ? 'Noktaya basın: ölçümü, sınırı ve hattaki firmalar açılır' : tab === 'tesis' ? 'Trafo merkezi, depo, arıtma, hava ve güneş santrali ölçümleri; alarmdan iş emri açılır' : 'Cihaza basın: dili, veri yolu ve ölçüm noktaları açılır', right, tab === 'canli' ? liveTab(z, o) : tab === 'cihaz' ? devTab(z, o) : null), tab === 'canli' ? cards(z, o) : tab === 'tesis' ? plant() : null);
  }
  // ----- Sekme 3: tesis sensörleri (eski "Canlı saha izleme" ekranı, içeriği aynı)
  const _sc = PAGES.scada, plant = () => { const v = _sc(); const hd = v.querySelector('h2'); if (hd) { const p = hd.nextElementSibling; if (p && p.tagName === 'P') p.remove(); hd.remove(); } v.classList.add('olctes'); return v; };
  PAGES.sebeke = () => RT = build();
  // Eski ekrana giden bağlar yeni sekmeyi açar
  { const _r = render; render = function () { if (S.page === 'scada') { S.page = 'sebeke'; S.olcTab = 'tesis'; } return _r.apply(this, arguments); }; }

  // ----- Menü: Canlı saha izleme ile aynı yetki
  ICONS.sebeke = 'M3 12h4l2.5-6 4 13L16 12h5'; NAV_ICON.sebeke = 'sebeke';
  { const i = NAV.findIndex(n => n[1] === 'scada'); NAV.splice(i < 0 ? NAV.length : i, 0, ['Operasyon', 'sebeke', 'scada', 'Şebeke ölçümleri']); }
  { const _mo = menuOK; menuOK = function (page) { return page === 'scada' ? false : _mo(page === 'sebeke' ? 'scada' : page); }; }

  // ----- Ölçüm hâlâ sınır dışındayken arıza gerekçesiz kapatılmaz
  const outPt = (z, f) => { const o = z.sbk, e = o && f && f.meas && !f.measWhy && o.ev.find(x => x.f === f.id && !x.done && !x.ok), p = e && o.pts.find(x => x.c === e.p); return p ? { p, e } : null; };
  async function whyClose(z, f) { const { p, e } = outPt(z, f), v = await formDialog(t('Ölçüm hâlâ sınır dışında') + ' · ' + f.id, [{ key: 'why', label: 'Neden yine de kapatılıyor', type: 'textarea', required: true }], { submit: 'Devam et', live: () => h('p', { class: 'msg err' }, h('span', { class: 'notr' }, p.c + ': ' + val(p, lv(z, p).v) + ', ' + limTx(p, e.side))), check: x => String(x.why || '').trim().length < 10 ? t('En az 10 karakter yazın.') : null });
    if (!v) return false; f.measWhy = v.why; audit('update', 'arıza ' + f.id, 'ölçüm sınır dışındayken kapatma gerekçesi: ' + v.why, z.code); return true; }
  { const _fc = faultCloseBtn; faultCloseBtn = function (z, f) { const el = _fc.apply(this, arguments); if (!el || el.tagName !== 'BUTTON' || !outPt(z, f)) return el; return h('button', { class: el.className, onclick: async () => { if (!outPt(z, f) || await whyClose(z, f)) el.click(); } }, el.textContent); }; }
  { const _do = decideOrder; decideOrder = async function (z, w, ok) { const f = ok && w.faultId && z.faults.find(x => x.id === w.faultId); if (f && outPt(z, f) && !(await whyClose(z, f))) return; return _do(z, w, ok); }; }
  RB_RULES.unshift({ k: 'olcum', label: 'Ölçüm sınır dışında', cond: 'Şebeke ölçümünün açtığı, normale dönmemiş arıza', thr: null, unit: '', to: ['dispatcher', 'engineer', 'zone_admin'], page: 'sebeke', tg: true, ev: 'fault', run: z => ((z.sbk || {}).ev || []).filter(e => !e.done && !e.ok && !closed(z, e)).map(e => ({ key: e.id, text: e.f + ' · ' + (fltOf(z, e) || {}).desc })) });

  const st = document.createElement('style'); st.id = 'sebeke-css'; st.textContent = `
.olcright { display: flex; flex-direction: column; align-items: flex-end; gap: 10px; } .olcdemo { padding: 4px 12px; border-radius: 99px; background: #ffc861; color: #2a1c00; font-size: .86rem; font-weight: 700; }
.nb .olctabs { display: inline-flex; padding: 3px; border-radius: 12px; background: rgba(6,26,48,.6); border: 1px solid rgba(255,255,255,.2); } .nb .olctabs button { min-height: 36px; padding: 5px 16px; border: 0; border-radius: 9px; background: none; color: #dbe9f4; font: inherit; font-size: .92rem; box-shadow: none; cursor: pointer; } .nb .olctabs button.on { background: #5cc6ff; color: #06203a; font-weight: 650; } .nb .olctabs button:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.nb .olctabs svg { display: none; } .nb .olcrow { gap: 8px; } .nb .olcrow .nbhd { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; } .nb .olcval { font-size: 1.2rem; color: #fff; white-space: nowrap; }
.olcst { display: inline-flex; align-items: center; gap: 7px; font-size: .86rem; } .olcst::before { content: ''; flex: none; width: 9px; height: 9px; border-radius: 50%; background: var(--rc); } .nb .olcst { color: #eaf4fb; }
.olcband { position: relative; display: block; height: 8px; border-radius: 8px; background: rgba(255,125,114,.42); } .olcband s { position: absolute; top: 0; bottom: 0; border-radius: 8px; background: #2fa884; } .olcband .olcm { position: absolute; top: -4px; width: 4px; height: 16px; margin-left: -2px; border-radius: 3px; background: #fff; box-shadow: 0 0 0 2px #08203a; transition: left .6s linear; }
.nb .olcnet { display: grid; grid-template-columns: 12px 1fr auto auto; align-items: center; gap: 10px; min-height: 38px; padding: 4px 10px; } .nb .olcnet i { width: 12px; height: 12px; border-radius: 4px; background: var(--rc); } .nb .olcnet small { color: #a9cbe4; font-size: .84rem; }
.nb .olcbig { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 4px 12px; margin: 6px 0 8px; } .nb .olcbig b { font-size: 2.1rem; line-height: 1.1; color: #fff; } .nb .olcchart { display: block; width: 100%; height: auto; }
.nb .olcflow { list-style: none; display: grid; grid-template-columns: repeat(5, 1fr); margin: 34px 0 0; padding: 0; } .nb .olcflow li { position: relative; display: flex; flex-direction: column; align-items: center; gap: 2px; text-align: center; color: #cfe2f0; font-size: .92rem; } .nb .olcflow li::before { content: ''; position: absolute; top: 15px; left: -50%; width: 100%; height: 3px; background: rgba(255,255,255,.16); } .nb .olcflow li:first-child::before { display: none; } .nb .olcflow li.on::before { background: #4fe0b0; }
.nb .olcflow i { position: relative; z-index: 1; display: grid; place-items: center; width: 32px; height: 32px; border-radius: 50%; border: 2px solid #6d8fa9; background: #0c2c4c; color: #cfe2f0; font-style: normal; font-weight: 700; } .nb .olcflow li.on i { background: #4fe0b0; border-color: #4fe0b0; color: #06203a; } .nb .olcflow b { font-size: 1.3rem; color: #fff; } .nb .olcflow small { color: #a9cbe4; font-size: .82rem; }
.nb .olcdia .olcdn { fill: #fff; font-size: 17px; font-weight: 700; } .nb .olcdia .olcds { fill: #cfe2f0; font-size: 14.5px; } .nb .olcdev { cursor: pointer; outline: none; } .nb .olcdev:hover rect, .nb .olcdev.on rect { fill: #15426a; } .nb .olcdev.on rect, .nb .olcdev:focus-visible rect { stroke-width: 4; }
.nb .olcvia { display: grid; grid-template-columns: 12px 1fr; gap: 10px; margin-top: 12px; } .nb .olcvia i { width: 12px; height: 12px; margin-top: 5px; border-radius: 4px; background: var(--rc); } .nb .olcvia b { display: block; color: #fff; font-weight: 600; font-size: .95rem; } .nb .olcvia small { color: #a9cbe4; font-size: .84rem; }
.nb .olcadd { margin-top: 0; } .nb .olcsrc { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 8px 0; border-top: 1px solid rgba(255,255,255,.11); font-size: .92rem; } .nb .olcsrc:first-of-type { margin-top: 8px; } .nb .olcsrc small { display: block; color: #a9cbe4; } .nb .olcsrc button { flex: none; min-height: 34px; padding: 4px 11px; border-radius: 9px; border: 1px solid rgba(255,255,255,.34); background: rgba(255,255,255,.08); color: #fff; font-size: .86rem; } .nb .olcsub { margin-top: 12px; }
.olcpage .nb .nbbody { align-items: start; } .olcpage .nb .nbmapw { padding-top: 26px; } .nb .nbfacts b { white-space: normal; text-align: right; }
.olcsec h3 { margin: 6px 0 10px; } .olcgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(380px, 1fr)); gap: 14px; } .olccard { padding: 14px 16px; border-radius: 14px; border: 1px solid var(--line); border-left: 5px solid var(--rc); background: var(--surface); } .olccard p { margin: 6px 0; } .olchd { display: flex; justify-content: space-between; align-items: center; gap: 12px; } .olchd b { font-size: 1.05rem; }`;
  document.head.appendChild(st);
//TR//
  Object.keys(TR181).forEach(k => { if (!I18N[k]) I18N[k] = TR181[k]; }); if (typeof TC !== 'undefined' && TC.clear) TC.clear();
}
try { if (typeof AK_PREVIEW === 'string' && S.userId && !(((window.location && window.location.hash) || '').replace(/^#/, ''))) { const pg = AK_PREVIEW.split('~')[1]; if (pg && S.page !== pg && pageOK(pg)) S.page = pg; } } catch (e) { /* sessiz */ }
