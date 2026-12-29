// ===== Menü ayrımı · 29.12.2026 · Sol menü = bölge içi yönetim, üst menü = firma ve saha işleri (fabriq: "ayırt edici görünüm için bir önizleme göster") =====
// 1) İki menünün başında sabit etiket. 2) Her tarafın tek rengi: sol altın, üst turkuaz; açılan sayfa hangi taraftansa sekme, çerçeve ve başlık çizgisi o renge geçer.
// 3) Sayfa başlığında yol: taraf › adım › sayfa. Firma, yatırımcı, müteahhit hesapları değişmez. Menüdeki hiçbir giriş yer değiştirmez.
{
  const co = () => S.role === 'operator' || /^co_/.test(S.role || '');
  const IC = () => co() ? 'Şirket içi yönetim' : 'Bölge içi yönetim', IC_S = () => co() ? 'Şirketin kendi işleri' : 'Müdürlüğün kendi işleri';
  const DIS = 'Firma ve saha işleri', DIS_S = 'Firmalara ve sahaya dönük';
  const tag = (cls, icn, a, b) => h('div', { class: 'aytag ' + cls }, h('span', { class: 'ayic', 'aria-hidden': 'true' }, icon(icn, 18)), h('div', null, h('b', null, a), h('small', null, b)));
  const _sh = shell; shell = function () {
    const v = _sh.apply(this, arguments);
    try {
      if (S.view !== 'app' || (typeof isMin === 'function' && isMin())) return v;
      const nav = v.querySelector('nav.aknav'), M = nav && nav._akModel, bar = v.querySelector('.akbar');
      if (!M || M.firm || !bar || !(M.mud.length || M.rec.length || M.rep.length)) return v;
      const st = M.steps.find(s => s.on), grp = M.mud.some(r => r.on) ? (co() ? 'Şirket yönetimi' : 'Bölge müdürlüğü') : M.rec.some(r => r.on) ? 'Kayıtlar' : M.rep.some(r => r.on) ? 'Raporlar' : null;
      v.classList.add('ayr', st ? 'ay-dis' : 'ay-ic');
      nav.setAttribute('aria-label', t(IC())); bar.setAttribute('aria-label', t(DIS));
      nav.parentNode.insertBefore(tag('ic', NAV_ICON.mudurluk || 'scale', IC(), IC_S()), nav);
      bar.insertBefore(tag('dis', 'users', DIS, DIS_S), bar.firstChild);
      const b = v.querySelector('.crumbs b');
      if (b) b.parentNode.insertBefore(h('span', { class: 'aypath' }, st || grp ? [h('span', { class: 'aywide' }, st ? DIS : IC()), h('i', { class: 'aywide', 'aria-hidden': 'true' }, '›')] : null, h('span', { class: 'ayside' }, st ? st.n : grp || IC()), h('i', { 'aria-hidden': 'true' }, '›')), b);
    } catch (e) { if (window.console) console.warn('ayrim', e); }
    return v;
  };
  const TR = {
    'Bölge içi yönetim': ['Internal management', 'Внутреннее управление', 'Ichki boshqaruv'],
    'Şirket içi yönetim': ['Internal management', 'Внутреннее управление', 'Ichki boshqaruv'],
    'Müdürlüğün kendi işleri': ['The directorate’s own work', 'Собственные дела дирекции', 'Direksiyaning oʻz ishlari'],
    'Şirketin kendi işleri': ['The company’s own work', 'Собственные дела компании', 'Kompaniyaning oʻz ishlari'],
    'Firma ve saha işleri': ['Companies and site', 'Компании и площадка', 'Kompaniyalar va hudud'],
    'Firmalara ve sahaya dönük': ['Work for companies and the site', 'Работа с компаниями и площадкой', 'Kompaniyalar va hudud uchun']
  };
  Object.keys(TR).forEach(k => { if (!I18N[k]) I18N[k] = TR[k]; }); if (typeof TC !== 'undefined' && TC.clear) TC.clear();

  // Yalnız masaüstü (telefon ayrı ele alınacak)
  const A = 'html:root .shell.ayr', st = document.createElement('style'); st.id = 'ayrim-css';
  st.textContent = `
.aytag { display: none; } .aypath { display: none; }
@media (min-width: 961px) {
${A} { --ic: #ffc861; --dis: #3fe0d0; --ic-t: #ffd88e; --dis-t: #7ff0e4; }
html:root:not([data-theme="dark"]) .shell.ayr { --dis: #0f9a8c; --dis-t: #0a6f65; }
html:root:not([data-theme="dark"]) .shell.ayr .content { --ic-t: #7d5600; --ic: #c98a12; }
${A}.ay-ic { --yan: var(--ic); --yan-t: var(--ic-t); } ${A}.ay-dis { --yan: var(--dis); --yan-t: var(--dis-t); }
html:root:not([data-theme="dark"]) .shell.ayr.ay-ic .content { --yan: #c98a12; --yan-t: #7d5600; }
${A} .aytag { display: flex; align-items: center; gap: .65rem; flex: none; }
${A} .aytag .ayic { display: grid; place-items: center; flex: none; width: 34px; height: 34px; border-radius: 10px; }
${A} .aytag b { display: block; font-size: .95rem; line-height: 1.2; font-weight: 700; white-space: nowrap; } ${A} .aytag small { display: block; margin-top: 2px; font-size: .78rem; line-height: 1.2; white-space: nowrap; }
/* Sol taraf: altın */
${A} .aytag.ic { margin: 0 .1rem -.35rem; padding: .6rem .65rem; border-radius: 12px; background: color-mix(in srgb, var(--ic) 15%, transparent); border: 1px solid color-mix(in srgb, var(--ic) 45%, transparent); }
${A} .aytag.ic .ayic { background: var(--ic); color: #2a1c00; } ${A} .aytag.ic .ayic .ico { color: #2a1c00; } ${A} .aytag.ic b { color: #fff; } ${A} .aytag.ic small { color: var(--ic-t); }
${A} .sidebar { border-right: 3px solid var(--ic); }
${A} .sidebar .nitem.on { background: linear-gradient(90deg, color-mix(in srgb, var(--ic) 30%, transparent), color-mix(in srgb, var(--ic) 9%, transparent)); color: #fff; box-shadow: inset 3px 0 0 var(--ic); } ${A} .sidebar .nitem.on::before { background: var(--ic); } ${A} .sidebar .nitem.aksub.on::before { display: none; }
${A} .sidebar .nitem.on .ico, ${A} .sidebar .nitem.akhead.onp, ${A} .sidebar .nitem.akhead.onp .ico { color: var(--ic-t); }
/* Üst taraf: turkuaz */
${A} .akbar { flex-wrap: nowrap; border: 1px solid color-mix(in srgb, var(--dis) 50%, transparent); border-top: 3px solid var(--dis); padding: .5rem .7rem; }
${A} .aytag.dis { padding-right: 1.1rem; margin-right: .5rem; border-right: 1px solid color-mix(in srgb, var(--dis) 40%, transparent); }
${A} .aytag.dis .ayic { background: var(--dis); color: #03282a; } ${A} .aytag.dis b { color: var(--ink); } ${A} .aytag.dis small { color: var(--dis-t); }
${A} .akpop { border: 1px solid color-mix(in srgb, var(--dis) 55%, transparent); } ${A} .akpi .ico { color: var(--dis-t); }
${A} .akstep, ${A} .gpstep { --sc: var(--dis) !important; }
/* Açılan sayfa kendi tarafının renginde */
${A} .aypath { display: inline-flex; align-items: center; gap: .5rem; white-space: nowrap; color: var(--muted); font-size: .93rem; } ${A} .aypath i { font-style: normal; opacity: .7; }
${A} .aypath .ayside { padding: .2rem .6rem; border-radius: 8px; background: color-mix(in srgb, var(--yan) 18%, transparent); border: 1px solid color-mix(in srgb, var(--yan) 55%, transparent); color: var(--yan-t); font-weight: 600; } ${A} .pagebar { flex-wrap: nowrap; } ${A} .pagebar .pbright { flex: none; } ${A} .crumbs { flex: 1 1 auto; } ${A} .crumbs > * { flex: none; } ${A} .crumbs b { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
${A} .pagebar { box-shadow: inset 0 -2px 0 var(--yan); }
${A} main .tabs button.on { color: var(--yan-t); border-bottom-color: var(--yan); } ${A} main .tabs button.on .ico { color: var(--yan-t); }
${A} main .djrow::before, ${A} main .djrow::after { border-color: color-mix(in srgb, var(--yan) 65%, transparent); }
${A} main .nbk { border-color: color-mix(in srgb, var(--yan) 65%, transparent); } ${A} main .nb p.nbsub { background-image: linear-gradient(var(--yan), var(--yan)); }
}
@media (min-width: 961px) and (max-width: 1699px) { ${A} .aypath .aywide { display: none; } }
@media (min-width: 961px) and (max-width: 1560px) { ${A} .aypath { display: none; } ${A} .crumbs b { color: var(--yan-t); } }
@media (min-width: 961px) and (max-width: 1380px) { ${A} .pagebar { flex-wrap: wrap; } ${A} .crumbs { flex: 0 1 auto; } ${A} .pagebar .pbright { margin-left: auto; } ${A} .aytag.dis small { display: none; } }
@media (min-width: 961px) and (max-width: 1180px) { ${A} .aytag.dis .ayic { display: none; } ${A} .aytag.dis { padding-right: .7rem; margin-right: .2rem; } }`;
  document.head.appendChild(st);
}
