# Saha takip S1: python3 build.py <taban html> <çıktı> [onizleme [kullanıcı~sayfa] | dbg]   (blok fbInit'ten hemen önce, en sonda)
import os, sys
src, out = sys.argv[1], sys.argv[2]; mode = sys.argv[3] if len(sys.argv) > 3 else ''; pv = sys.argv[4] if len(sys.argv) > 4 else 'saha.e~alanlar'
here = os.path.dirname(os.path.abspath(__file__)); rd = lambda n: open(os.path.join(here, n), encoding='utf-8').read()
H = open(src, encoding='utf-8').read(); blk = rd('saha-blok.js').replace('//TR//', rd('saha-ceviri.js').rstrip())
def rep(old, new, n=1):
    global H
    assert H.count(old) == n, (H.count(old), old[:90]); H = H.replace(old, new)
assert 'saha-css' not in H
T3 = "options: ['Ekip-1', 'Ekip-2', 'Ekip-3'].map(x => ({ value: x, label: x }))"
# Ekip seçimleri bölgenin gerçek ekip listesinden
rep("{ key: 'team', label: 'Ekip', type: 'select', " + T3 + " },\n      { key: 'priority', label: 'Öncelik'", "{ key: 'team', label: 'Ekip', type: 'select', value: SA.pickFor(z, { kind: a.kind, ref: a.id }), options: SA.opts() },\n      { key: 'priority', label: 'Öncelik'")
rep("kind: a.kind, ref: a.id, team: v.team, priority: v.priority, due: v.due }); toast('İş emri ' + w.id + ' oluşturuldu', 'ok')", "kind: a.kind, ref: a.id, team: v.team, pick: 1, priority: v.priority, due: v.due }); toast('İş emri ' + w.id + ' oluşturuldu', 'ok')")
rep("{ key: 'team', label: 'Ekip', type: 'select', " + T3 + " }, { key: 'priority'", "{ key: 'team', label: 'Ekip', type: 'select', value: SA.first(z, NETK[0]), options: SA.opts() }, { key: 'priority'")
rep("kind: v.kind || 'gas', ref: null, team: v.team, priority: v.priority, due: v.due })", "kind: v.kind || 'gas', ref: null, team: v.team, pick: 1, priority: v.priority, due: v.due })")
rep("options: [['', '—'], ['Ekip-1', 'Ekip-1'], ['Ekip-2', 'Ekip-2'], ['Ekip-3', 'Ekip-3']].map(x => ({ value: x[0], label: x[1] }))", "options: [{ value: '', label: '—' }].concat((flS(z), SA.opts()))")
rep("u.team = b === 'field' ? (v.team || 'Ekip-1') : null; u.companyId", "u.team = b === 'field' ? SA.def(v.team) : null; u.companyId")
# Arıza ekranı: iş artık her zaman Ekip-1'e gitmez, alanın ekibine gider
i = H.index("  if (!f.orderId && can('orders', 'w')) out.push(h('button', { class: 'primary', onclick: () => {\n    const w = createOrder(z, { title: KINDS[f.kind].label"); j = H.index("'İş emri oluştur ve ekibe ata'));\n", i) + len("'İş emri oluştur ve ekibe ata'));\n"); assert j - i < 900
H = H[:i] + "  if (!f.orderId && can('orders', 'w')) out.push(SA.faultBtn(z, f));\n" + H[j:]
# Saha takip
rep("team = S.flTeam || 'Ekip-1', IN = flIntake(z);", "team = SA.def(S.flTeam), IN = flIntake(z);")
rep("team = S.role === 'field' ? (me.team || 'Ekip-1') : (S.team || S.orderTeam || 'Ekip-1'), crew = F.crew[team];\n  const myDevs", "team = SA.def(S.role === 'field' ? me.team : (S.team || S.orderTeam)), crew = F.crew[team];\n  const myDevs")
rep("def = src.teamHint || (src.kind === 'electric' ? 'Ekip-1' : ['water', 'sewer', 'storm'].indexOf(src.kind) >= 0 ? 'Ekip-2' : 'Ekip-3');", "def = SA.def(src.teamHint || SA.first(z, src.kind));")
rep("ref: src.ref || null, team: v.team, priority: v.priority, due: v.due, faultId: src.faultId || null })", "ref: src.ref || null, team: v.team, pick: 1, priority: v.priority, due: v.due, faultId: src.faultId || null })")
rep("el('text', { x: q.x, y: q.y }, 'E' + (i + 1))", "el('text', { x: q.x, y: q.y }, SA.tag(tm))")
rep("t('E1–E5: ekip araçları')", "t('E ve numara: ekip araçları')")
rep("const T = flTrail(z, w).filter(e => e.st !== 'atama'), n = T.length", "const T = SA.steps(z, w), n = T.length")
rep("], IN, 'İş emri bekleyen arıza ya da talep yok'),", "], IN, 'İş emri bekleyen arıza ya da talep yok'), SA.sent(z),")
rep("'Arıza ve talep iş emrine çevrilir, ekibe ve araca atanır. Saha ekibi kayıtlı cihazından kabul, yola çıkış, başlangıç ve kapanışı basar; her adım kişi, araç, cihaz, saat ve konumla kaydolur.'", "'Arıza kaydedilince iş emri açılır ve alanın ekibine kendiliğinden gider. Ekibi olmayan alandaki arızalar ve firma talepleri aşağıda atanmayı bekler.'")
rep("Arızadan iş emri açmak için \"İş emrine çevir\" düğmesine basın; ekip, araç, öncelik ve son tarihi seçin.'],", "Arızanın iş emri kendiliğinden açılır ve alanın ekibine gider; alanları ve ekipleri \"Alanlar ve ekipler\" ekranında düzenlersiniz.'],")
# Dayanak satırı tablo hücresinin içinde kalsın (satıra ayrı kutu olarak girince sütunlar kayıyordu)
rep("      else host.insertAdjacentElement('afterend', line); });", "      else if (host.tagName === 'TD') host.appendChild(line); else host.insertAdjacentElement('afterend', line); });")
# Menü yerleri
rep("'dispatch', 'fleet', 'field', 'permits'", "'dispatch', 'alanlar', 'fleet', 'field', 'permits'", 2)
rep("  ['dispatch', 'fleet', 'field'],", "  ['dispatch', 'alanlar', 'fleet', 'field'],")
# Tur ve simülasyon senaryosu
rep("ti: 'Operasyon merkezi: arıza ve talepler iş emrine döner', tx: 'Gelen arızayı platformun kuralları sınıflandırır, operasyon merkezi iş emri açar ve doğru ekibe atar.'", "ti: 'Operasyon merkezi: arıza alanın ekibine kendiliğinden gider', tx: 'Arıza kaydedilince iş emri açılır ve o alanın ekibine düşer. Operasyon merkezi izler, gerekirse gerekçe yazarak başka ekibe aktarır.'")
rep("tx: 'Gelen arızayı platformun kuralları sınıflandırır ve doğru birime önerir. Operasyon merkezi tek tıkla iş emri açar, ekip ve etkilenen firmalar Telegram\\'dan haber alır.'", "tx: 'Arıza kaydedilince iş emri açılır ve o alanın ekibine düşer. Operasyon merkezi izler, gerekirse gerekçe yazarak başka ekibe aktarır.'")
i = H.index("      { u: 'operasyon.e', pg: 'faults', ti: 'İş emrine çevir'"); j = H.index("      { u: 'saha1.e', pg: 'field', ti: 'İşi kabul et ve başla'", i); assert j - i < 1900
H = H[:i] + """      { u: 'operasyon.e', pg: 'faults', ti: 'İşin ekibe gittiğini gör', do: 'Arıza ve talepler listesinde az önce açılan arızanın satırında “İş emrini gör” düğmesine bas. Açılan pencerede ekibin Ekip-1 olduğuna bak ve pencereyi kapat.',
        why: 'Arıza kaydedilince iş emri kendiliğinden açılır ve arızanın olduğu alanın ekibine gider. Operasyon merkezi yalnız gerektiğinde, gerekçe yazarak başka ekibe aktarır.', hint: 'Satır en üstte, durumu “Ekip atandı”. “Başka ekibe aktar”a basma.', hl: ['İş emrini gör'], row: c => c.v.f,
        ok: c => { const f = c.z.faults.find(x => x.id === c.v.f), o = f && f.orderId && c.z.orders.find(x => x.id === f.orderId); if (o && o.team === 'Ekip-1' && S.flSeen === o.id) { c.v.o = o.id; return true; } },
        bad: c => { const f = c.z.faults.find(x => x.id === c.v.f), o = f && f.orderId && c.z.orders.find(x => x.id === f.orderId); if (o && o.team !== 'Ekip-1') return 'İş Ekip-1’de değil. Bu senaryodaki saha ekibi Ekip-1; “Adımı yeniden dene” ile geri al.'; },
        done: 'İş emri Ekip-1’de. Kimse elle atamadı; alanın elektrik ekibi olduğu için kendiliğinden gitti.' },
""" + H[j:]
rep('\nfbInit();\n', '\n' + blk + '\nfbInit();\n')
if mode == 'onizleme': rep("// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'", "const AK_PREVIEW = '" + pv + "';\n// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'")
if mode == 'dbg': rep('render();\n\n})();</script>', 'window.__E = x => eval(x);\nrender();\n\n})();</script>')
open(out, 'w', encoding='utf-8').write(H); print('ok', len(H))
