// v156: Kullanıcı profili sağ üst köşede (fabriq 01.12.2026). Masaüstünde yan menünün altındaki kullanıcı kutusu üst çubuğun en sağına taşınır:
// avatar + ad + rol; tıklayınca açılan menüde Parolamı değiştir ve Çıkış yap. Telefon görünümü (≤960 px) değişmedi.
{ const css = document.createElement('style'); css.textContent = `
.tprof { position: relative; display: none; }
@media (min-width: 961px) {
  .tprof { display: block; margin-left: .2rem; }
  .shell .sidebar .suser { display: none; }
}
.tprof > button { display: flex; align-items: center; gap: .55rem; padding: .22rem .55rem .22rem .25rem; border: 1px solid var(--line); border-radius: 999px; background: var(--surface); color: var(--ink); cursor: pointer; font: inherit; }
.tprof > button:hover, .tprof.open > button { border-color: color-mix(in srgb, var(--accent) 40%, var(--line)); background: var(--accent-soft); }
.tprof .avatar { width: 30px; height: 30px; font-size: .72rem; }
.tprof .tpn { display: flex; flex-direction: column; align-items: flex-start; line-height: 1.15; text-align: left; max-width: 190px; }
.tprof .tpn b { font-size: .82rem; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
.tprof .tpn span { font-size: .72rem; color: var(--muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
.tprof .tpc { color: var(--muted); transition: transform .2s ease; }
.tprof.open .tpc { transform: rotate(180deg); }
.tprof .tpm { display: none; position: absolute; right: 0; top: calc(100% + 6px); min-width: 230px; padding: .4rem; background: var(--surface); border: 1px solid var(--line); border-radius: 12px; box-shadow: var(--shadow-lg, 0 12px 36px rgba(0,0,0,.18)); z-index: 40; }
.tprof.open .tpm { display: block; }
.tprof .tph { display: flex; align-items: center; gap: .6rem; padding: .45rem .5rem .6rem; border-bottom: 1px solid var(--line); margin-bottom: .3rem; }
.tprof .tph .avatar { width: 36px; height: 36px; font-size: .8rem; }
.tprof .tph div b { display: block; font-size: .88rem; } .tprof .tph div span { display: block; font-size: .76rem; color: var(--muted); }
.tprof .tpm button { display: flex; align-items: center; gap: .55rem; width: 100%; padding: .5rem .55rem; border: 0; border-radius: 8px; background: none; color: var(--ink); font: inherit; font-size: .85rem; cursor: pointer; text-align: left; }
.tprof .tpm button:hover { background: var(--surface2, var(--accent-soft)); }
.tprof .tpm button.out { color: var(--danger, #c0392b); }
`; (document.body || document.head).appendChild(css);
  const chev = () => s('svg', { viewBox: '0 0 24 24', width: 14, height: 14, fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', class: 'tpc' }, s('path', { d: 'M6 9l6 6 6-6' }));
  const _sh156 = shell; shell = function () { const v = _sh156.apply(this, arguments);
    try { const pb = v.querySelector('.pagebar .pbright'); if (!pb || !S.person) return v;
      const role = roleLabel(S.roleKey || S.role);
      const wrap = h('div', { class: 'tprof' });
      const close = () => { wrap.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); };
      const btn = h('button', { type: 'button', 'aria-haspopup': 'menu', 'aria-expanded': 'false', title: S.person + ' · ' + role,
        onclick: ev => { ev.stopPropagation(); const o = !wrap.classList.contains('open'); wrap.classList.toggle('open', o); btn.setAttribute('aria-expanded', o ? 'true' : 'false'); } },
        h('span', { class: 'avatar' }, initials(S.person)), h('span', { class: 'tpn' }, h('b', null, S.person), h('span', null, role)), chev());
      const menu = h('div', { class: 'tpm', role: 'menu' },
        h('div', { class: 'tph' }, h('span', { class: 'avatar' }, initials(S.person)), h('div', null, h('b', null, S.person), h('span', null, role))),
        h('button', { type: 'button', role: 'menuitem', onclick: () => { close(); changePassword(); } }, icon('key', 16), h('span', null, 'Parolamı değiştir')),
        h('button', { type: 'button', role: 'menuitem', class: 'out', onclick: () => { close(); logout(); } }, icon('logout', 16), h('span', null, 'Çıkış yap')));
      wrap.appendChild(btn); wrap.appendChild(menu); pb.appendChild(wrap);
    } catch (e) { /* sessiz */ } return v; };
  if (document.addEventListener) {
    document.addEventListener('click', ev => { document.querySelectorAll('.tprof.open').forEach(w => { if (!w.contains(ev.target)) { w.classList.remove('open'); const b = w.querySelector('button'); if (b) b.setAttribute('aria-expanded', 'false'); } }); });
    document.addEventListener('keydown', ev => { if (ev.key === 'Escape') document.querySelectorAll('.tprof.open').forEach(w => w.classList.remove('open')); });
  } }
