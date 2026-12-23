# v172 Ölçüm raporları: altı rapor, dönem onayı ve kilit, IQState veri dosyası.
# Kullanım: python3 build.py <taban v171 html> <çıktı> [dbg|onizleme]
import sys, os
src, out = sys.argv[1], sys.argv[2]; mode = sys.argv[3] if len(sys.argv) > 3 else ''
H = open(src, encoding='utf-8').read()
D = os.path.dirname(os.path.abspath(__file__))
def rep(old, new, n=1):
    global H
    c = H.count(old); assert c == n, (c, old[:80]); H = H.replace(old, new)
rep("solda Pano, Günlük plan, Kayıtlar,", "solda Pano, Günlük plan, Ölçüm raporları, Kayıtlar,")
# Sol menü: Günlük plan'ın altında tek giriş
rep("const AK_SKIP = ['home', 'sim', 'gplan', 'zincir'];", "const AK_SKIP = ['home', 'sim', 'gplan', 'olcum', 'zincir'];")
rep("    const sim = V.indexOf('sim') >= 0 ? { k: 'sim'", "    const olc = V.indexOf('olcum') >= 0 ? { k: 'olcum', keys: ['olcum'], l: 'Ölçüm raporları', on: S.page === 'olcum' } : null;\n    const sim = V.indexOf('sim') >= 0 ? { k: 'sim'")
rep("return { firm, home, gp, steps: S2,", "return { firm, home, gp, olc, steps: S2,")
rep("      M.gp ? akItem(M.gp, 'gplan') : null,\n", "      M.gp ? akItem(M.gp, 'gplan') : null,\n      M.olc ? akItem(M.olc, 'olcum') : null,\n")
blk = open(os.path.join(D, 'olcum-blok.js'), encoding='utf-8').read()
cev = os.path.join(D, 'olcum-ceviri.js')
if os.path.exists(cev): blk += '\n' + open(cev, encoding='utf-8').read()
rep("\nfbInit();\n", "\n" + blk + "\nfbInit();\n")
if mode == 'onizleme':
    rep("// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'", "const AK_PREVIEW = 'saha.e~olcum';\n// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'")
if mode == 'dbg':
    rep("render();\n\n})();</script>", "window.__E = x => eval(x);\nrender();\n\n})();</script>")
open(out, 'w', encoding='utf-8').write(H); print('ok', len(H))
