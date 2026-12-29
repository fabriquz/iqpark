# Şebeke ölçümleri: python3 build.py <taban html> <çıktı> [onizleme [kullanıcı~sayfa] | dbg]   (blok fbInit'ten hemen önce, en sonda)
import os, sys
src, out = sys.argv[1], sys.argv[2]; mode = sys.argv[3] if len(sys.argv) > 3 else ''; pv = sys.argv[4] if len(sys.argv) > 4 else 'saha.e~sebeke'
here = os.path.dirname(os.path.abspath(__file__)); rd = lambda n: open(os.path.join(here, n), encoding='utf-8').read()
H = open(src, encoding='utf-8').read(); blk = rd('sebeke-blok.js').replace('//TR//', rd('sebeke-ceviri.js').rstrip())
def rep(old, new, n=1):
    global H
    assert H.count(old) == n, (H.count(old), old[:80]); H = H.replace(old, new)
assert 'sebeke-css' not in H
# Dayanak: yeni tür "Şebeke ölçümü"
rep("elle: ['Elle (gerekçeli)', null] };", "olcum: ['Şebeke ölçümü', 'sebeke'], elle: ['Elle (gerekçeli)', null] };")
rep("'Yeni iş emri': ['ariza', 'talep', 'bakim', 'kazi', 'karar', 'talimat', 'alarm', 'elle']", "'Yeni iş emri': ['ariza', 'talep', 'bakim', 'kazi', 'karar', 'talimat', 'olcum', 'alarm', 'elle']")
rep("'Acil durum ilan et': ['ariza', 'alarm', 'tatbikat', 'elle']", "'Acil durum ilan et': ['ariza', 'olcum', 'alarm', 'tatbikat', 'elle']")
rep("'Planlı kesinti': ['isemri', 'bakim', 'kazi', 'proje', 'karar', 'elle']", "'Planlı kesinti': ['isemri', 'bakim', 'kazi', 'proje', 'karar', 'olcum', 'elle']")
rep("'Acil kesinti': ['alarm', 'isemri', 'elle']", "'Acil kesinti': ['alarm', 'olcum', 'isemri', 'elle']")
rep("      if (k === 'isemri') return z.orders.filter(o => o.status !== 'tamam')", "      if (k === 'olcum') return ((z.sbk || {}).pts || []).map(p => { const a = (z.assets || []).find(x => x.id === p.a) || {}, e = z.sbk.ev.find(x => x.p === p.c && !x.done); return { value: p.c, e: e ? 0 : 1, label: p.c + ' · ' + t(a.type || '') + ' ' + p.a + (e ? ' · ' + t('sınır dışına çıktı') + ' ' + e.at : '') }; }).sort((a, b) => a.e - b.e);\n      if (k === 'isemri') return z.orders.filter(o => o.status !== 'tamam')")
rep("if (b.t === 'karar') S.mdTab = 'kar'; S.page", "if (b.t === 'karar') S.mdTab = 'kar'; if (b.t === 'olcum') { S.olcTab = 'canli'; S.olcP = b.ref || null; } S.page")
rep("const DY_SHOW = /^(?:\\d+\\.\\s*)?((?:IE|KZ", "const DY_SHOW = /^(?:\\d+\\.\\s*)?((?:AR|IE|KZ")
rep("const b = dyOf(z, m[1]), go = b && dyGo(b);", "const b = dyOf(z, m[1]), go = b && dyGo(b); if (!b && /^AR-/.test(m[1])) return;")
# Ortak şema parçaları dışarı açılır
rep("\n  const wrapPage = (k, f) =>", "\n  Object.assign(NBX, { zoneMap, hero, facts, xBtn, key, KC });\n  const wrapPage = (k, f) =>")
# Canlı saha izleme bu ekranın sekmesi oldu
rep("  if (S.page !== 'scada' || S.view === 'login'", "  if (S.page !== 'sebeke' || S.view === 'login'", 2)
rep("alarm: ['Canlı izleme alarmı', 'scada']", "alarm: ['Canlı izleme alarmı', 'sebeke']")
rep("if (b.t === 'olcum') {", "if (b.t === 'alarm') { S.olcTab = 'tesis'; } if (b.t === 'olcum') {")
rep("['scada', 'Canlı saha izleme']", "['scada', 'Şebeke ölçümleri']")
# Menü yerleri
rep("'gate', 'scada', 'emerg', 'digital', 'inspsite'", "'gate', 'sebeke', 'scada', 'emerg', 'digital', 'inspsite'", 2)
rep("{ k: 'guvenlik' }, { k: 'scada' }", "{ k: 'guvenlik' }, { k: 'sebeke' }, { k: 'scada' }")
rep('\nfbInit();\n', '\n' + blk + '\nfbInit();\n')
if mode == 'onizleme': rep("// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'", "const AK_PREVIEW = '" + pv + "';\n// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'")
if mode == 'dbg': rep('render();\n\n})();</script>', 'window.__E = x => eval(x);\nrender();\n\n})();</script>')
open(out, 'w', encoding='utf-8').write(H); print('ok', len(H))
