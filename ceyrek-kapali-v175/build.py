# v175 Çeyrek raporu alma kapalı: firma beyanı ve IQState raporları görünmez; kod ve kayıtlar durur.
# Yeniden açmak için IQS_Q = true yapılır.
# Kullanım: python3 build.py <taban v173 html> <çıktı> [dbg|onizleme]
import sys
src, out = sys.argv[1], sys.argv[2]; mode = sys.argv[3] if len(sys.argv) > 3 else ''
H = open(src, encoding='utf-8').read()
def rep(old, new, n=1):
    global H
    c = H.count(old); assert c == n, (c, old[:80]); H = H.replace(old, new)
rep("const IQS_FEW = 3;\n", "const IQS_FEW = 3;\n// v175 · 26.12.2026 · fabriq: \"çeyrek raporu alma işini kapat\". Kapalıyken firma beyanı ve IQState raporları görünmez, kayıtlar durur; true yapılırsa geri gelir.\nconst IQS_Q = false;\n")
# Firma hesabı: beyan şeridi yok
rep("if (!c || !v || !iqsFirm(c) || S.role !== 'company' || !c.parcelId) return v; iqsProbe();", "if (!IQS_Q || !c || !v || !iqsFirm(c) || S.role !== 'company' || !c.parcelId) return v; iqsProbe();")
# Ölçüm raporları: yalnız aylık ölçümler
rep("PAGES.olcum = function () { if (S.olRep) return _ol.apply(this, arguments);", "PAGES.olcum = function () { if (S.olRep || !IQS_Q) return _ol.apply(this, arguments);")
# Firma kartı: son beyan yok; sözlerin gerçekleşeni firma kaydından ve aylık ihracattan gelir
rep("h('div', { class: 'grid2' }, h('div', { class: 'panel lsoff' }, h('h4', null, 'Üretim')", "h('div', { class: IQS_Q ? 'grid2' : '' }, h('div', { class: 'panel lsoff' }, h('h4', null, 'Üretim')")
rep("      h('div', { class: 'panel lsoff' }, h('h4', null, 'Son beyan'),", "      !IQS_Q ? null : h('div', { class: 'panel lsoff' }, h('h4', null, 'Son beyan'),")
rep("  const Q = Object.keys(I.decl).filter(q => I.decl[q][c.id]).sort().reverse(), y = [];", "  if (!IQS_Q) { const X = iqsOpen().map(q => iqsExp(z, c.id, q)), g = k === 'invest' ? (c.incentive && c.incentive.actualInvest) || c.investment : k === 'jobs' ? c.employees : X.every(x => x != null) ? iqsSum(X) : null;\n    return { got: g == null ? null : g, st: g != null && g >= p.target ? 'tam' : p.due >= todayS ? 'sur' : g != null ? 'gec' : 'bek' }; }\n  const Q = Object.keys(I.decl).filter(q => I.decl[q][c.id]).sort().reverse(), y = [];")
rep("bek: ['Beyan bekleniyor', 'ps-talep'] };", "bek: IQS_Q ? ['Beyan bekleniyor', 'ps-talep'] : ['veri yok', ''] };")
if mode == 'onizleme':
    rep("// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'", "const AK_PREVIEW = 'saha.e~olcum';\n// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'")
if mode == 'dbg':
    rep("render();\n\n})();</script>", "window.__E = x => eval(x);\nrender();\n\n})();</script>")
open(out, 'w', encoding='utf-8').write(H); print('ok', len(H))
