# v188 Üst çubuk sade: python3 build.py <taban> <çıktı> [onizleme [kullanıcı~sayfa] | dbg]   (taban tablolar-v187/index.html)
# Üst çubukta yalnız bildirim zili ve profil kalır. Dil, tema, faturalama anahtarı ve "Demoyu sıfırla" profil menüsüne iner. ≤960 px görünüm değişmez.
import sys
src, out = sys.argv[1:3]; mode = sys.argv[3] if len(sys.argv) > 3 else ''; pv = sys.argv[4] if len(sys.argv) > 4 else 'saha.e~dashboard'
H = open(src, encoding='utf-8').read(); assert 'ucub-css' not in H and 'tfit-css' in H
def rep(old, new, n=1):
    global H
    assert H.count(old) == n, (H.count(old), old[:90]); H = H.replace(old, new)
CSS = r"""<style id="ucub-css">
@media (min-width: 961px) {
.shell .pagebar .pbright { gap: .35rem; flex-wrap: nowrap; }
.shell .pagebar .pbright > .devbill, .shell .pagebar .pbright > .prefw, .shell .pagebar .pbright > .iconbtn, .shell .pagebar .pbright > .livechip:not(.ro) { display: none; }
.shell .pagebar .rbbell { position: relative; justify-content: center; width: 44px; padding: 0; margin: 0; border-color: transparent !important; background: transparent !important; color: var(--ink2) !important; box-shadow: none; }
.shell .pagebar .rbbell:hover, .shell .pagebar .rbbell[aria-expanded="true"] { background: color-mix(in srgb, var(--accent) 16%, transparent) !important; }
.shell .pagebar .rbbell svg { width: 20px; height: 20px; }
.shell .pagebar .rbbell b { position: absolute; top: 3px; left: 24px; min-width: 17px; padding: 0 .28rem; font-size: .66rem; line-height: 17px; text-align: center; }
.shell .pagebar .tprof { margin-left: 0; }
.shell .pagebar .tprof > button { border-color: transparent !important; background: transparent !important; box-shadow: none; }
.shell .pagebar .tprof > button:hover, .shell .pagebar .tprof.open > button { background: color-mix(in srgb, var(--accent) 16%, transparent) !important; }
.shell .pagebar .tprof .tpm { width: 292px; padding: .5rem; }
}
/* Orantı: sol menü ile üst taraf aynı satır ölçülerini kullanır. 1. satır marka | üst çubuk (60 px), 2. satır menü adı | iş akışı (52 px); içerik ve ilk menü girişi aynı hizada başlar. Yatayda çubuk, akış ve içerik aynı kenarlarda. */
@media (min-width: 961px) {
html:root .shell { --rw1: 60px; --rw2: 52px; --yan-b: max(20px, calc((100% - 1360px) / 2)); grid-template-columns: 248px minmax(0, 1fr); }
html:root .shell .sidebar { padding: 0 .65rem .8rem; gap: 16px; } html:root .shell .sidebar .nitem { gap: .55rem; } html:root .shell .sidebar .akhead .npill + .akchev { margin-left: 0; }
html:root .shell .sidebar .sbrand { box-sizing: border-box; flex: none; height: var(--rw1); margin: 0 -.65rem; padding: 0 1.3rem; }
html:root .shell .sidebar .sbrand b { margin-bottom: 0; } html:root .shell .sidebar .sbrand .logo { width: 34px; height: 34px; }
html:root .shell.shell.shell .pagebar { box-sizing: border-box; min-height: var(--rw1); padding: 0 var(--yan-b); flex-wrap: nowrap; }
html:root .shell.shell.shell .pagebar .pbright { margin-right: -.55rem; margin-left: auto; } html:root .shell.shell.shell .pagebar .crumbs { min-width: 0; overflow: hidden; }
html:root .shell .akbar { box-sizing: border-box; min-height: var(--rw2); margin: 12px var(--yan-b) 0; padding-top: 0; padding-bottom: 0; flex-wrap: nowrap; }
html:root .shell .akbar .akwrap { flex: 1 1 0; min-width: 0; } html:root .shell .akbar .akstep { width: 100%; justify-content: center; }
html:root .shell .akbar .akstep, html:root .shell .sidebar .nitem { font-size: .9rem; }
html:root .shell .sidebar .mbfoot .nitem { padding-left: calc(.65rem + 2px); gap: .65rem; }
html:root .shell .sidebar .nitem.aksub { font-size: .84rem; gap: .45rem; padding-left: .45rem; padding-right: .45rem; } html:root .shell .sidebar .aksubs { margin-left: .95rem; padding-left: .4rem; }
html:root .shell.shell.shell .pagebar .crumbs { flex: 1 1 auto; flex-wrap: nowrap; } html:root .shell.shell.shell .pagebar .crumbs > * { flex: none; } html:root .shell.shell.shell .pagebar .crumbs > b { flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } html:root .shell.shell.shell .pagebar .crumbs > .zsel { flex: 0 1 auto; min-width: 7rem; }
html:root .shell.ayr .aytag.ic { height: var(--rw2); margin: -4px 0 0; }
html:root .shell.ayr .sidebar nav.snav.aknav { padding-top: 6px; }
}
@media (min-width: 961px) and (max-width: 1100px) { html:root .shell .akbar .akstep { font-size: .84rem; padding-left: .2rem; padding-right: .2rem; } html:root .shell .akbar .akdd { display: none; } html:root .shell.ayr .aytag.dis { padding-right: .5rem; margin-right: 0; } html:root .shell.ayr .aytag.dis b { font-size: .78rem; } html:root .shell.shell.shell .pagebar .btchip { display: none; } }
.tpm .tprow { display: grid; grid-template-columns: 78px minmax(0, 1fr); align-items: center; gap: .5rem; padding: .2rem .55rem; font-size: .85rem; color: var(--ink); }
.tpm .tpsg { display: flex; gap: 2px; padding: 2px; border: 1px solid var(--line); border-radius: 8px; }
.tprof .tpm .tpsg button { flex: 1 1 0; width: auto; justify-content: center; min-height: 32px !important; padding: 0 .2rem; border-radius: 6px !important; font-size: .78rem; font-weight: 600; color: var(--muted); }
.tprof .tpm .tpsg button[aria-checked="true"] { background: var(--accent); color: var(--accent-ink, #fff); }
.tpm .tpln { height: 1px; margin: .35rem .3rem; background: var(--line); }
.tprof .tpm .tpsw i { position: relative; margin-left: auto; width: 34px; height: 20px; border-radius: 10px; background: color-mix(in srgb, var(--muted) 50%, transparent); flex: none; }
.tprof .tpm .tpsw i::after { content: ''; position: absolute; top: 3px; left: 3px; width: 14px; height: 14px; border-radius: 50%; background: #fff; }
.tprof .tpm .tpsw[aria-checked="true"] i { background: var(--ok); } .tprof .tpm .tpsw[aria-checked="true"] i::after { left: 17px; }
.tprof.tprof .tpm button.out { color: var(--bad); }
.tprof .tph div span.tplive { color: var(--ok); }
</style>
"""
i = H.index('</head>'); H = H[:i] + CSS + H[i:]
# Menü içeriği
rep("""      wrap.appendChild(btn); wrap.appendChild(menu); pb.appendChild(wrap);""",
r"""      { // v188: üst çubuktan inen ayarlar; "Demoyu sıfırla" çubuktaki asıl düğmeyi çalıştırır (simülasyonda o düğme yok, burada da görünmez)
        const L4 = a => a[{ tr: 0, en: 1, ru: 2, uz: 3 }[LANG] || 0], tx = (tag, o, s1) => { const e = h(tag, o); e.classList.add('notr'); e.textContent = s1; return e; };
        const seg = (lab, L, cur, pick) => h('div', { class: 'tprow' }, h('span', null, lab), h('div', { class: 'tpsg', role: 'group', 'aria-label': t(lab) }, L.map(x => { const b = tx('button', { type: 'button', role: 'menuitemradio', 'aria-checked': x[0] === cur ? 'true' : 'false', onclick: () => { close(); if (x[0] !== cur) pick(x[0]); } }, x[1]); b.title = x[2]; b.setAttribute('aria-label', x[2]); return b; })));
        const out = menu.querySelector('.out'), key = out.previousSibling, add = e => { if (e) menu.insertBefore(e, key); };
        add(seg('Dil', LANGS.map(l => [l[0], l[0].toUpperCase(), l[1]]), LANG, l => setLang(l)));
        add(seg('Tema', [['auto', ['Sistem', 'System', 'Авто', 'Tizim'], 'Sistem teması'], ['light', ['Açık', 'Light', 'Светлая', 'Yorugʻ'], 'Açık tema'], ['dark', ['Koyu', 'Dark', 'Тёмная', 'Toʻq'], 'Koyu tema']].map(x => [x[0], L4(x[1]), t(x[2])]), THEME, k => { THEME = k; try { localStorage.setItem('osb.theme', THEME); } catch (e) { /* sessiz */ } applyTheme(); render(); }));
        add(h('div', { class: 'tpln', role: 'separator' }));
        const dv = pb.querySelector('.devbill'), rst = [...pb.querySelectorAll('button.iconbtn')].find(b => b.getAttribute('aria-label') === t('Demoyu sıfırla') || b.getAttribute('aria-label') === 'Demoyu sıfırla');
        if (dv) add(h('button', { type: 'button', class: 'tpsw', role: 'menuitemcheckbox', 'aria-checked': dv.getAttribute('aria-checked'), title: dv.title, onclick: () => { close(); dv.click(); } }, icon('receipt', 16), h('span', null, 'Faturalama modülü'), h('i', { 'aria-hidden': 'true' })));
        if (rst) add(h('button', { type: 'button', role: 'menuitem', onclick: () => { close(); rst.click(); } }, icon('refresh', 16), h('span', null, 'Demoyu sıfırla')));
        if (dv || rst) add(h('div', { class: 'tpln', role: 'separator' }));
        { const e = out.querySelector('span'); e.classList.add('notr'); e.textContent = L4(['Çıkış yap', 'Sign out', 'Выйти', 'Chiqish']); } // depo çıkışının çevirisi ("Выдать") bu düğmeye karışıyordu
        const lv = pb.querySelector('.livechip:not(.ro)'); if (lv) menu.querySelector('.tph > div').appendChild(h('span', { class: 'tplive', title: lv.title }, 'Ortak demo'));
      }
      wrap.appendChild(btn); wrap.appendChild(menu); pb.appendChild(wrap);""")
if mode == 'onizleme':
    rep("// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'", "const AK_PREVIEW = '" + pv + "';\n// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'")
    rep('render();\n\n})();</script>', "render();\n// Yalnız önizleme: profil menüsü açık başlar\nsetTimeout(() => { const b = document.querySelector('.tprof:not(.open) > button'); if (b) b.click(); }, 700);\n\n})();</script>")
if mode == 'dbg': rep('render();\n\n})();</script>', 'window.__E = x => eval(x);\nrender();\n\n})();</script>')
open(out, 'w', encoding='utf-8').write(H); print('ok', len(H))
