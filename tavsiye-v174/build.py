# v174 Çeyrek raporuna sektör, ithal girdi, sayaç, aranan meslek, çevre belgesi.
# Kullanım: python3 build.py <taban v173 html> <çıktı> [dbg|onizleme]
import sys, os
src, out = sys.argv[1], sys.argv[2]; mode = sys.argv[3] if len(sys.argv) > 3 else ''
H = open(src, encoding='utf-8').read()
D = os.path.dirname(os.path.abspath(__file__))
def rep(old, new, n=1):
    global H
    c = H.count(old); assert c == n, (c, old[:80]); H = H.replace(old, new)
# Beyan: ürün ve ülke dökümü beyan düzeltilince silinmez, dökümden küçük ihracat yazılamaz
rep("D[c.id] = Object.assign(d, { at: nowStr() });", "D[c.id] = Object.assign(d, old && old.trade ? { trade: old.trade } : {}, { at: nowStr() });")
rep("check: v => {\n      if (['jobs', 'women', 'accidents', 'vacantJobs']", "check: v => {\n      if (iqxSumT(x, 'exp') > v.exportUsd + 0.5) return t('İhracat, ürün ve ülke dökümünden küçük olamaz. Önce dökümü düzeltin.');\n      if (['jobs', 'women', 'accidents', 'vacantJobs']")
# Kesinti kaydında hizmet türü
rep("map(o => ({ type: o.type, hours:", "map(o => ({ kind: o.kind, type: o.type, hours:")
rep("L.push({ type: 'ariza', hours: Math.max(", "L.push({ kind: (segOf(z, f.segId) || {}).kind, type: 'ariza', hours: Math.max(")
# Onay: yeni raporlar da gönderim listesine girer
rep("'incentive'].forEach(k => { if (T[k]) iqsPush(z, k + '.approved', T[k], { at }); });", "'incentive'].forEach(k => { if (T[k]) iqsPush(z, k + '.approved', T[k], { at }); }); (T.more || []).forEach(e => iqsPush(z, e[0], e[1], { at }));")
rep("if (d.period) return iqsPN(d.period);", "if (d.period) return iqsPN(d.period) + iqxWhat(d);")
# Rapor sayfası
rep("['Yerli bölümü', iqsN(P.localUsd, 'USD')]]),", "['Yerli bölümü', iqsN(P.localUsd, 'USD')], ['Yurt dışından alınan girdi', iqsN(T.trade && T.trade.importUsd, 'USD')]]),")
rep("'Firma memnuniyeti, arıtılan atık su ve yeniden kullanılan bölümü.'))),\n    h('h3', { class: 'sp' }, 'Firmaların beyanları'),", "'Firma memnuniyeti, arıtılan atık su ve yeniden kullanılan bölümü.')), iqxCards(T, none, V.status === 'approved')),\n    iqxTables(T, none, V.status === 'approved', I.core.tenancy === 'private'),\n    h('h3', { class: 'sp' }, 'Firmaların beyanları'),")
rep("table([{ label: 'Firma', render: r => h('b', { class: 'notr' }, r.name) }, { label: 'Yatırım (USD)'", "table([{ label: 'Firma', render: r => { const k = iqxSec(coOf(z, +r.code)); return [h('b', { class: 'notr' }, r.name), h('div', { class: 'small muted' }, k ? h('span', { class: 'mono notr' }, k + ' ') : null, h('span', null, iqxSecN(k)))]; } }, { label: 'Yatırım (USD)'")
# Firma hesabı: belge düğmesi; firma kartı: sektör
rep("d ? 'Düzelt' : 'Beyanı doldur')));", "d ? 'Düzelt' : 'Beyanı doldur'), d && !lock && can('mycompany', 'w') ? h('button', { onclick: () => iqxTrade(z, c, per) }, 'Ürün ve ülke dökümü') : null, can('mycompany', 'w') ? h('button', { onclick: () => iqxDocEdit(z, c) }, 'Yeşil sanayi belgeleri') : null));")
rep("['Parsel', iqsPar(z, c)], ['Üretime başladığı gün'", "['Parsel', iqsPar(z, c)], ['Sektör', h('span', null, iqxSec(c) ? h('span', { class: 'mono notr' }, iqxSec(c) + ' ') : null, h('span', null, iqxSecN(iqxSec(c))))], ['Üretime başladığı gün'")
# İş ilanı: meslek grubu
rep("{ key: 'title', label: 'Pozisyon', required: true }, { key: 'kind', label: 'İlan türü',", "{ key: 'title', label: 'Pozisyon', required: true }, iqxField(), { key: 'kind', label: 'İlan türü',")
rep("{ key: 'title', label: 'Pozisyon', required: true }, { key: 'kind', label: 'Tür',", "{ key: 'title', label: 'Pozisyon', required: true }, iqxField(), { key: 'kind', label: 'Tür',")
rep("count: v.count || 1, status: 'bekliyor', at: todayS };\n  z.jobs.unshift(j)", "count: v.count || 1, status: 'bekliyor', at: todayS, isco: v.isco || '' };\n  z.jobs.unshift(j)")
rep("render: j => h('div', null, JOB_KINDS[j.kind || 'tam'], h('div', { class: 'small muted' }, j.depts || '—')) }", "render: j => h('div', null, JOB_KINDS[j.kind || 'tam'], h('div', { class: 'small muted' }, j.depts || '—'), IQX_ISCO[j.isco] ? h('div', { class: 'small muted' }, IQX_ISCO[j.isco]) : null) }")
blk = open(os.path.join(D, 'tavsiye-blok.js'), encoding='utf-8').read() + '\n' + open(os.path.join(D, 'tavsiye-ceviri.js'), encoding='utf-8').read()
rep("\nfbInit();\n", "\n" + blk + "\nfbInit();\n")
if mode == 'onizleme':
    rep("// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'", "const AK_PREVIEW = 'saha.f~olcum~iqs~yeni';\n// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'")
if mode == 'dbg':
    rep("render();\n\n})();</script>", "window.__E = x => eval(x);\nrender();\n\n})();</script>")
open(out, 'w', encoding='utf-8').write(H); print('ok', len(H))
