# v179 Göstergeler: python3 build.py <taban v178 html> <çıktı> [onizleme [kullanıcı~sayfa] | dbg]
import os, sys
src, out = sys.argv[1], sys.argv[2]; mode = sys.argv[3] if len(sys.argv) > 3 else ''; pv = sys.argv[4] if len(sys.argv) > 4 else 'saha.e~strategy'
H = open(src, encoding='utf-8').read()
blk = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'gosterge-blok.js'), encoding='utf-8').read()
def rep(old, new):
    global H
    assert H.count(old) == 1, (H.count(old), old[:80]); H = H.replace(old, new)
assert 'gosterge-css' not in H
rep('\nfbInit();\n', '\n' + blk + '\nfbInit();\n')
if mode == 'onizleme':
    rep("// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'", "const AK_PREVIEW = '" + pv + "';\n// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'")
if mode == 'dbg':
    rep('render();\n\n})();</script>', 'window.__E = x => eval(x);\nrender();\n\n})();</script>')
open(out, 'w', encoding='utf-8').write(H); print('ok', len(H))
