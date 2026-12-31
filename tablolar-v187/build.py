# Bütün tablolar sayfaya sığar: python3 build.py <taban html> <çıktı> [onizleme [kullanıcı~sayfa] | dbg]   (taban basvuru-v186)
import sys
src, out = sys.argv[1], sys.argv[2]; mode = sys.argv[3] if len(sys.argv) > 3 else ''; pv = sys.argv[4] if len(sys.argv) > 4 else 'saha.e~permits'
H = open(src, encoding='utf-8').read(); assert 'tfit-css' not in H and 'appfit-css' in H
def rep(old, new, n=1):
    global H
    assert H.count(old) == n, (H.count(old), old[:90]); H = H.replace(old, new)
# Sığan tablo değişmez: hücre yalnız yer yetmeyince alt satıra iner. Kısa değerler (no, tarih, rakam, durum) bölünmez. Telefon görünümüne dokunulmaz.
CSS = r"""<style id="tfit-css">
@media (min-width: 701px) {
main .tablewrap td { white-space: normal; overflow-wrap: break-word; }
main .tablewrap td.num, main .tablewrap td.tks, main .tablewrap td .badge, main .tablewrap td .idp, main .tablewrap td .kchip, main .tablewrap td button { white-space: nowrap; }
main .tablewrap td .dyline { white-space: normal; font-family: Inter, system-ui, sans-serif; font-size: .92em; min-width: 7rem; }
main .tablewrap:not(.tfit2) td .toolbar.nomargin { flex-wrap: nowrap; }
main .tablewrap td .tkd { white-space: nowrap; }
main .tablewrap td:has(> .coav) { position: relative; padding-left: 3rem; } main .tablewrap td > .coav { position: absolute; left: .55rem; top: 50%; transform: translateY(-50%); margin: 0; }
/* Yine de sığmayan tablo (dar ekran, dar kutu): sıkı düzen */
main .tablewrap.tfit2 th, main .tablewrap.tfit2 td { padding-left: .4em; padding-right: .4em; white-space: normal; letter-spacing: 0; } main .tablewrap.tfit2 td:has(> .coav) { padding-left: 2.6rem; } main .tablewrap.tfit2 td > .coav { left: .35rem; }
main .tablewrap.tfit2 .zcb small, main .tablewrap.tfit3 td button, main .tablewrap.tfit3 td .badge, main .tablewrap.tfit3 td .kchip { white-space: normal; } main .tablewrap.tfit2 td .dyline { min-width: 0; }
main .tablewrap.tfit3 th, main .tablewrap.tfit3 td:not(.tks) { white-space: normal; overflow-wrap: anywhere; }
main .tablewrap.tfit2 td button { padding-left: .5rem; padding-right: .5rem; }
}
</style>
"""
i = H.index('</head>'); H = H[:i] + CSS + H[i:]
rep('\nfbInit();\n', r"""
// ----- Tablolar sayfaya sığar: kısa hücre bölünmez
{ const fit = w => { const over = () => innerWidth > 700 && w.clientWidth && w.scrollWidth > w.clientWidth + 1; if (over()) { w.classList.add('tfit2'); if (over()) w.classList.add('tfit3'); } };
  const ro = window.ResizeObserver ? new ResizeObserver(L => L.forEach(e => fit(e.target))) : null;
  const _rTF = render; render = function () { const r = _rTF.apply(this, arguments); try { document.querySelectorAll('main .tablewrap td').forEach(td => { if (td.children.length) return; const x = td.textContent;
  // Tarih aralığı ve tarih-saat yalnız aradan bölünür
  if (/\d{4}-\d\d-\d\d./.test(x)) { const P = x.split(/(\d{4}-\d\d-\d\d(?: –)?)/); td.textContent = ''; P.forEach(p => { if (p) td.appendChild(/^\d{4}-/.test(p) ? h('span', { class: 'tkd notr' }, p) : document.createTextNode(p)); }); return; }
  if (x.length <= 16) td.classList.add('tks'); }); if (ro) ro.disconnect(); document.querySelectorAll('main .tablewrap').forEach(w => { fit(w); if (ro) ro.observe(w); }); } catch (e) { /* sessiz */ } return r; }; }
fbInit();
""")
if mode == 'onizleme':
    rep("// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'", "const AK_PREVIEW = '" + pv + "';\n// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'")
    rep('render();\n\n})();</script>', "render();\n// Yalnız önizleme: liste açık ve ekranda başlar\nsetTimeout(() => { const w = document.querySelector('main .tablewrap.djshut'); if (w) { const b = document.querySelector('main .djbar button'); if (b) b.click(); } setTimeout(() => { const x = document.querySelector('main .tablewrap'); if (x) x.scrollIntoView({ block: 'center' }); }, 150); }, 300);\n\n})();</script>")
if mode == 'dbg': rep('render();\n\n})();</script>', 'window.__E = x => eval(x);\nrender();\n\n})();</script>')
open(out, 'w', encoding='utf-8').write(H); print('ok', len(H))
