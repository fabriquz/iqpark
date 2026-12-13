# v164 derleme: python3 build.py <taban(v163).html> <çıktı.html> [dbg]
import sys
src, out = sys.argv[1], sys.argv[2]; dbg = len(sys.argv) > 3
s = open(src).read()
blk = open('/mnt/project-files/iqpark/para-ik-v164/para-ik-blok.js').read() + '\n' + open('/mnt/project-files/iqpark/para-ik-v164/mudurluk-blok.js').read()
R = [
 ("{ n: 'Finans', i: 'coins', c: '#23877a', it: [{ k: 'dues' },", "{ n: 'Finans', i: 'coins', c: '#23877a', it: [{ k: 'zfin' }, { k: 'dues' },"),
 ("const AK_REP = [{ k: 'reports', m: ['reports'] }, { k: 'board' },", "const AK_REP = [{ k: 'reports', m: ['reports'] }, { k: 'board' }, { k: 'mudurluk' },"),
 # v162 ile kalan teşvik örnekleri (yönetim kurulu kararı ve gündem)
 ("'Teşvik yükümlülüğünü yerine getirmeyen 2 firmaya ihtar yazısı gönderilir.', 'legal'", "'Aidat borcu 90 günü geçen 2 firmaya ihtar yazısı gönderilir.', 'legal'"),
 ("'Eylül bütçe gerçekleşmesi', 'Teşvik ihlali olan firmalar'", "'Eylül bütçe gerçekleşmesi', 'Aidat borcu 90 günü geçen firmalar'"),
]
for a, b in R:
    n = s.count(a); assert n == 1, (n, a[:90]); s = s.replace(a, b)
assert s.count('\nfbInit();\n') == 1
s = s.replace('\nfbInit();\n', '\n' + blk + '\nfbInit();\n')
if dbg:
    k = 'render();\n\n})();</script>'; assert s.count(k) == 1
    i = s.index(k); s = s[:i] + 'window.__E = x => eval(x);\n' + s[i:]
open(out, 'w').write(s); print('ok', len(s))
