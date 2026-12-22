# v171 Kesinti bildirimi: etkilenen firma hattan, 3 iş günü / 24 saat denetimi, iletim kaydı, firma portalında "Bildirimi aldım".
# Kullanım: python3 build.py <taban v170 html> <çıktı> [dbg|onizleme]
import sys, os
src, out = sys.argv[1], sys.argv[2]; mode = sys.argv[3] if len(sys.argv) > 3 else ''
H = open(src, encoding='utf-8').read()
D = os.path.dirname(os.path.abspath(__file__))
def rep(old, new, n=1):
    global H
    c = H.count(old); assert c == n, (c, old[:80]); H = H.replace(old, new)
# "Firma" sütunundaki yuvarlak baş harf simgesi sayı içeren hücreye konmasın (9 yerine "9 9" görünüyordu)
rep("if (tx && tx !== '—' && tx.length < 60) c.insertBefore(h('span', { class: 'coav notr'", "if (tx && tx !== '—' && tx.length < 60 && !/^[\\d\\s.,%$/+-]+$/.test(tx)) c.insertBefore(h('span', { class: 'coav notr'")
# Arıza ekranından gönderilen bildirim de iletim kaydı açar
rep("f.notified = true; audit('notify', 'arıza ' + f.id", "f.notified = true; ksFaultSent(z, f); audit('notify', 'arıza ' + f.id")
# Dayanak: planlı ve acil kesinti formları, KS- kayıtları
rep("    'Acil durum ilan et': ['ariza', 'alarm', 'tatbikat', 'elle'] };", "    'Acil durum ilan et': ['ariza', 'alarm', 'tatbikat', 'elle'],\n    'Planlı kesinti': ['isemri', 'bakim', 'kazi', 'proje', 'karar', 'elle'],\n    'Acil kesinti': ['alarm', 'isemri', 'elle'] };")
rep("hizmet: ['Hizmet talebi', null],", "hizmet: ['Hizmet talebi', null], kesinti: ['Kesinti kaydı', 'enmud'],")
rep("const DY_ID = /\\b((?:IE|", "const DY_ID = /\\b((?:KS|IE|")
rep("return a && a.ref ? { t: /^KZ-/.test(a.ref)", "return a && a.ref ? /^KS-/.test(a.ref) ? { t: 'kesinti', ref: a.ref } : { t: /^KZ-/.test(a.ref)")
rep("window.__dyOf = (id) =>", "window.__dyLabel = b => dyLabel(Z(), b);\n  window.__dyOf = (id) =>")
blk = open(os.path.join(D, 'kesinti-blok.js'), encoding='utf-8').read()
cev = os.path.join(D, 'kesinti-ceviri.js')
if os.path.exists(cev): blk += '\n' + open(cev, encoding='utf-8').read()
rep("\nfbInit();\n", "\n" + blk + "\nfbInit();\n")
if mode == 'onizleme':
    rep("// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'", "const AK_PREVIEW = 'saha.e~enmud';\ntry { S.enmTab = 'kesinti'; } catch (e) { /* yok */ }\n// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'")
if mode == 'dbg':
    rep("render();\n\n})();</script>", "window.__E = x => eval(x);\nrender();\n\n})();</script>")
open(out, 'w', encoding='utf-8').write(H); print('ok', len(H))
