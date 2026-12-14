# v165 derleme: python3 build.py <taban(v164).html> <çıktı.html> [dbg]
import sys
src, out = sys.argv[1], sys.argv[2]; dbg = len(sys.argv) > 3
s = open(src).read()
blk = open('/mnt/project-files/iqpark/isletme-v165/isletme-blok.js').read()
R = [
 ("  out.push(h('button', { onclick: () => { f.status = 'cozuldu'; const w = z.orders.find(o => o.id === f.orderId); if (w) w.status = 'tamam'; audit('update', 'arıza ' + f.id, 'çözüldü'); toast(f.id + ' çözüldü', 'ok'); S.sel = null; render(); } }, 'Çözüldü olarak kapat'));",
  "  out.push(faultCloseBtn(z, f));"),
 ("  ['ruhsat', 'kayit', 'İşyeri açma ruhsatı', '=İşyeri açma birimi', '=İlgili devlet kurumu', 'gov'],\n", ""),
 ("  ['r_bakim', 'rapor', 'Varlık ve bakım raporu', 'gis', 'engineer', 'eri'],\n", "  ['r_bakim', 'rapor', 'Varlık ve bakım raporu', 'gis', 'engineer', 'eri'],\n  ['r_isletme', 'rapor', 'Aylık işletme raporu', 'dispatcher', 'zone_admin', 'eri'],\n"),
 ("  ['r_tesvik', 'rapor', 'Teşvik uyum raporu', 'legal', 'zone_admin', 'eri'],\n", ""),
]
for a, b in R:
    n = s.count(a); assert n == 1, (n, a[:90]); s = s.replace(a, b)
assert s.count('\nfbInit();\n') == 1
s = s.replace('\nfbInit();\n', '\n' + blk + '\nfbInit();\n')
if dbg:
    k = 'render();\n\n})();</script>'; assert s.count(k) == 1
    i = s.index(k); s = s[:i] + 'window.__E = x => eval(x);\n' + s[i:]
open(out, 'w').write(s); print('ok', len(s))
