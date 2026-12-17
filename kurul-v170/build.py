# v170 Yönetim kurulu: üyeler/görev süresi, gündeme görüş, gündem-karar bağı ve konu geçmişi, denetim kurulu.
# Kullanım: python3 build.py <taban v169 html> <çıktı> [dbg|onizleme]
import sys, os
src, out = sys.argv[1], sys.argv[2]; mode = sys.argv[3] if len(sys.argv) > 3 else ''
H = open(src, encoding='utf-8').read()
D = os.path.dirname(os.path.abspath(__file__))
def rep(old, new, n=1):
    global H
    c = H.count(old); assert c == n, (c, old[:80]); H = H.replace(old, new)
blk = open(os.path.join(D, 'kurul-blok.js'), encoding='utf-8').read()
cev = os.path.join(D, 'kurul-ceviri.js')
if os.path.exists(cev): blk += '\n' + open(cev, encoding='utf-8').read()
rep("\nfbInit();\n", "\n" + blk + "\nfbInit();\n")
if mode == 'onizleme':
    rep("// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'", "const AK_PREVIEW = 'saha.e~board';\ntry { S.ykTab = 'toplanti'; } catch (e) { /* yok */ }\n// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'")
if mode == 'dbg':
    rep("render();\n\n})();</script>", "window.__E = x => eval(x);\nrender();\n\n})();</script>")
open(out, 'w', encoding='utf-8').write(H); print('ok', len(H))
