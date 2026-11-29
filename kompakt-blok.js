
// ===== v151 Sade sayfa: 10'u aşan her liste kısa görünür, gerisi tıklayınca açılır; sayfada ilk iki bölüm açık, ötekiler başlık olarak kapalı =====
// Kural her çizimden sonra bütün sayfalarda kendiliğinden çalışır. Yeni sayfa yazarken ayrıca kodlamaya gerek yok.
const LS_MAX = 10, LS_SHOW = 5, SEC_OPEN_N = 2;
const LS_SKIP = /(^|\s)(cal|calendar|gantt|chart|bars?|spark|heat|week|days?|grid7|month-grid|tabs|evtabs|seg|turbar|lgunits|nav|kpis?|stats?|steps?|stepper|zc|zcstrip|legend|axis|mini|av|chips?)(\s|$|-)/i;
// Bölüm varsayılanı: sayfadaki üst düzey bölümlerin ilk ikisi açık, gerisi kapalı (kullanıcı açtıysa öyle kalır)
function secWrap() {
  const main = document.querySelector('main.main'); if (!main || main.querySelector('.usboard')) return;
  const O = S.secOpen = S.secOpen || {}, page = String(S.page || ''), seen = {};
  const keyOf = (pre, title) => { const k = page + '|' + pre + '|' + title; seen[k] = (seen[k] || 0) + 1; return k + '#' + seen[k]; };
  const plain = x => !x.querySelector('button,input,select,a,textarea') && x.textContent.trim().length > 1;
  const TOP = [...main.querySelectorAll('.panel, .oppanel, h3')].filter(x => !(x.parentElement && x.parentElement.closest('.panel, .oppanel, details.sec, .card, table, aside')));
  const defOpen = el => { const i = TOP.indexOf(el); return i < 0 ? true : i < SEC_OPEN_N; };
  [...main.querySelectorAll('.panel, .oppanel')].forEach(pn => { if (pn.closest('table,details,dialog,.evdlg,.modal,.drawer,.turbar') || pn.classList.contains('pc') || pn.classList.contains('cpanel')) return;
    const hd = pn.firstElementChild; if (!hd || !/^H[34]$/.test(hd.tagName) || pn.children.length < 2 || !plain(hd)) return;
    const k = keyOf('p', hd.textContent.trim()), ic = secIcon(hd); pn.classList.add('pc'); hd.classList.add('pch'); if (ic) hd.prepend(ic); hd.prepend(secChev());
    hd.setAttribute('role', 'button'); hd.tabIndex = 0;
    const set = o => { pn.classList.toggle('shut', !o); hd.setAttribute('aria-expanded', o ? 'true' : 'false'); };
    set(O[k] !== undefined ? O[k] : defOpen(pn));
    const tog = () => { O[k] = pn.classList.contains('shut'); set(O[k]); };
    hd.addEventListener('click', tog); hd.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); tog(); } }); });
  const heads = [...main.querySelectorAll('h3')].filter(x => !x.closest('table,details,dialog,.evdlg,.oppanel,.panel,.yzpanel2,.modal,.drawer,.turbar,.usboard,.sec,.card,aside') && x.parentNode && plain(x));
  heads.forEach(hd => { const par = hd.parentNode; if (!par || !par.isConnected || hd.closest('.sec')) return;
    const body = []; let n = hd.nextSibling; while (n && !(n.nodeType === 1 && /^H[1-3]$/.test(n.tagName))) { body.push(n); n = n.nextSibling; }
    if (!body.some(x => x.nodeType === 1)) return;
    const k2 = keyOf('s', hd.textContent.trim()), op = defOpen(hd);
    const d = document.createElement('details'); d.className = 'sec';
    const sm = document.createElement('summary'), ic = secIcon(hd), tt = document.createElement('span'); tt.className = 'st'; while (hd.firstChild) tt.appendChild(hd.firstChild);
    sm.appendChild(secChev()); if (ic) sm.appendChild(ic); sm.appendChild(tt); d.appendChild(sm);
    const bd = document.createElement('div'); bd.className = 'sb'; body.forEach(x => bd.appendChild(x)); d.appendChild(bd);
    par.replaceChild(d, hd);
    d.open = O[k2] !== undefined ? O[k2] : op;
    d.addEventListener('toggle', () => { O[k2] = d.open; }); });
}
// Liste kısaltma: tablo satırları, kart ve madde listeleri
function lsKeep(el) { return !!(el.matches('.on,.sel,.active,.cur,[aria-selected="true"],[aria-current],[open]') && !el.matches('details.sec') || el.querySelector('.on,.sel,.active,[aria-selected="true"],[aria-current],input:focus,textarea:focus')); }
function lsBtn(tag, total, open, onTog, cols) {
  const lab = open ? t('Daralt') : t('Tümünü göster') + ' · ' + (total - LS_SHOW) + ' ' + t('tane daha');
  const b = document.createElement('button'); b.type = 'button'; b.className = 'lsbtn' + (open ? ' on' : ''); b.setAttribute('aria-expanded', open ? 'true' : 'false');
  const c = document.createElement('span'); c.className = 'chev'; c.setAttribute('aria-hidden', 'true'); c.appendChild(icon('chev', 13)); b.appendChild(c);
  const s = document.createElement('span'); s.textContent = lab; b.appendChild(s);
  const n = document.createElement('span'); n.className = 'ct notr'; n.textContent = String(total); b.appendChild(n);
  b.addEventListener('click', ev => { ev.preventDefault(); ev.stopPropagation(); onTog(); });
  if (tag === 'tr') { const tr = document.createElement('tr'); tr.className = 'lsrow'; const td = document.createElement('td'); td.colSpan = cols || 1; td.appendChild(b); tr.appendChild(td); return tr; }
  if (tag === 'li') { const li = document.createElement('li'); li.className = 'lsli'; li.appendChild(b); return li; }
  const w = document.createElement('div'); w.className = 'lswrap'; w.appendChild(b); return w;
}
function lsApply(items, key, mk, place, after) {
  const O = S.lsOpen = S.lsOpen || {}; let open = !!O[key];
  const kept = items.filter(lsKeep), useKeep = kept.length <= 2;
  const hideSet = () => items.forEach((x, i) => { x.classList.toggle('lshide', !open && i >= LS_SHOW && !(useKeep && lsKeep(x))); });
  let btn = null;
  const draw = () => { hideSet(); if (after) after(); const nb = mk(open, () => { open = !open; O[key] = open; draw(); if (!open && btn && btn.getBoundingClientRect().top < 0) btn.scrollIntoView({ block: 'center' }); }); if (btn) btn.replaceWith(nb); else place(nb); btn = nb; };
  draw();
}
function lsCompact() {
  const main = document.querySelector('main.main'); if (!main || main.querySelector('.usboard')) return;
  const page = String(S.page || ''), seen = {};
  const keyOf = (pre, sig) => { const k = page + '|' + pre + '|' + sig; seen[k] = (seen[k] || 0) + 1; return k + '#' + seen[k]; };
  // 1) Tablolar
  [...main.querySelectorAll('table')].forEach(tb => { if (tb.closest('.lsoff, dialog, .modal, .evdlg, .drawer, .turbar') || tb.dataset.ls) return;
    [...tb.tBodies].forEach(bd => { const rows = [...bd.rows].filter(r => !r.classList.contains('lsrow') && r.style.display !== 'none' && !r.hidden);
      if (rows.length <= LS_MAX) return; tb.dataset.ls = '1';
      const th = tb.querySelector('thead th, tr th'), sig = (th ? th.textContent.trim() : '') + ':' + (tb.closest('.panel,.oppanel,details') || {}).firstElementChild?.textContent?.trim()?.slice(0, 40);
      const cols = Math.max(1, ...rows.slice(0, 3).map(r => [...r.cells].reduce((a, c) => a + (c.colSpan || 1), 0)));
      lsApply(rows, keyOf('t', sig), (o, f) => lsBtn('tr', rows.length, o, f, cols), nb => bd.appendChild(nb)); }); });
  // 2) Kart ve madde listeleri: aynı biçimde 10'dan çok öğe taşıyan kap
  const cands = [...main.querySelectorAll('ul, ol, div, section')].filter(c => c.children.length > LS_MAX);
  cands.forEach(c => { if (c.closest('.lsoff, table, svg, select, dialog, .modal, .evdlg, .drawer, .turbar, nav, [role="tablist"], .lsdone') || c.dataset.ls) return;
    if (LS_SKIP.test(c.className || '')) return;
    const all = [...c.children].filter(x => !x.classList.contains('lswrap') && !x.classList.contains('lsli') && !/^(SCRIPT|STYLE|TEMPLATE|INPUT|SELECT|LABEL|BR|HR)$/.test(x.tagName));
    const heads = all.filter(x => /^H[2-5]$/.test(x.tagName)), kids = all.filter(x => heads.indexOf(x) < 0);
    if (kids.length <= LS_MAX) return;
    const sigOf = x => x.tagName + '.' + (String(x.className || '').trim().split(/\s+/)[0] || '');
    const cnt = {}; kids.forEach(x => { const s = sigOf(x); cnt[s] = (cnt[s] || 0) + 1; });
    const top = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0]; if (cnt[top] < kids.length * .8 || cnt[top] <= LS_MAX) return;
    const items = kids.filter(x => sigOf(x) === top);
    if (items.some(x => LS_SKIP.test(x.className || ''))) return;
    const cs = getComputedStyle(c); if (/inline/.test(cs.display) && !/flex|grid/.test(cs.display)) return;
    // Kendi kaydırma alanı olan kutu (sohbet, telefon önizlemesi) zaten kısadır
    if (/auto|scroll/.test(cs.overflowY) || /reverse/.test(cs.flexDirection)) return;
    const d0 = getComputedStyle(items[0]).display; if (d0 === 'inline' || d0 === 'none') return;
    // Çok küçük öğeler (gün kutusu, çubuk, nokta) liste değil, çizimdir
    const r0 = items[0].getBoundingClientRect(); if (r0.width && r0.width < 60 && r0.height < 40) return;
    if (!items.every(x => x.textContent.trim().length > 0)) return;
    c.dataset.ls = '1'; c.classList.add('lsdone');
    const isLi = /^(UL|OL)$/.test(c.tagName), sig = (items[0].textContent || '').trim().slice(0, 0) + top;
    lsApply(items, keyOf('l', sig), (o, f) => lsBtn(isLi ? 'li' : 'div', items.length, o, f),
      nb => c.appendChild(nb), heads.length ? () => heads.forEach(hd => { let n = hd.nextElementSibling, any = false, vis = false;
        while (n && !/^H[2-5]$/.test(n.tagName)) { if (items.indexOf(n) >= 0) { any = true; if (!n.classList.contains('lshide')) vis = true; } n = n.nextElementSibling; }
        hd.classList.toggle('lshide', any && !vis); }) : null); });
}
{ const _rsLs = render; render = function () { const r = _rsLs.apply(this, arguments); try { lsCompact(); } catch (e) { if (window.console) console.warn('ls', e); } return r; }; }
{ const css = document.createElement('style'); css.textContent = `
.lshide { display: none !important; }
.lswrap { display: flex; justify-content: center; margin: .35rem 0 .55rem; grid-column: 1 / -1; flex: 1 0 100%; width: 100%; }
tr.lsrow > td { padding: .3rem .4rem !important; text-align: center; background: color-mix(in srgb, var(--accent) 4%, transparent); border-top: 1px dashed color-mix(in srgb, var(--ink) 16%, transparent); }
li.lsli { list-style: none; margin: .3rem 0 0; }
.lsbtn { display: inline-flex; align-items: center; gap: .45rem; padding: .3rem .8rem; border-radius: 999px; border: 1px solid color-mix(in srgb, var(--accent) 35%, transparent); background: color-mix(in srgb, var(--accent) 7%, transparent); color: var(--accent); font: inherit; font-size: .78rem; font-weight: 650; cursor: pointer; }
.lsbtn:hover { background: color-mix(in srgb, var(--accent) 14%, transparent); }
.lsbtn:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.lsbtn .chev { display: grid; transform: rotate(90deg); transition: transform .18s; }
.lsbtn.on .chev { transform: rotate(-90deg); }
.lsbtn .ct { font-size: .7rem; padding: 0 .4rem; border-radius: 999px; background: color-mix(in srgb, var(--accent) 16%, transparent); }
`; document.head.appendChild(css); }
{ const TR151 = { 'Tümünü göster': ['Show all', 'Показать все', 'Hammasini ko‘rsatish'], 'tane daha': ['more', 'ещё', 'yana'], 'Daralt': ['Show less', 'Свернуть', 'Yig‘ish'] };
  Object.keys(TR151).forEach(k => { if (!I18N[k]) I18N[k] = TR151[k]; }); }
