# v173 IQState bağlantısı: firma kartı, çeyrek beyanı, IQState raporları, gönderim listesi, ayar.
# Kullanım: python3 build.py <taban v172 html> <çıktı> [dbg|onizleme]
import sys, os
src, out = sys.argv[1], sys.argv[2]; mode = sys.argv[3] if len(sys.argv) > 3 else ''
H = open(src, encoding='utf-8').read()
D = os.path.dirname(os.path.abspath(__file__))
def rep(old, new, n=1):
    global H
    c = H.count(old); assert c == n, (c, old[:80]); H = H.replace(old, new)
# İhracat kaydı yıl dönümünde silinmez: biten yıl T.exOld'da kalır, yeni yıl boş başlar
rep("  if (!T.ex || T.ex.year !== y) T.ex = { year: y, f: {} };\n", "  if (!T.ex || T.ex.year !== y) { if (T.ex && T.ex.f) { T.exOld = T.exOld || {}; T.exOld[T.ex.year] = T.ex.f; } T.ex = { year: y, f: {} }; }\n  const eski = (T.exOld || {})[y - 1] || {};\n")
rep("forEach(c => { if (T.ex.f[c.id]) return; const p = T.profiles[c.id], r = ozHash(c.id + c.name);\n", "forEach(c => { if (T.ex.f[c.id]) return; const e0 = eski[c.id]; if (e0) { const s = e0.m.reduce((a, b) => a + (b || 0), 0); T.ex.f[c.id] = { prev: s, tgt: Math.round(s * 1.15 / 1000) * 1000, m: Array(12).fill(null), miu: e0.miu }; return; } const p = T.profiles[c.id], r = ozHash(c.id + c.name);\n")
rep("const exYtd = f =>", "// Bir yılın firma kayıtları; o yıl tutulmadıysa null\nconst exYear = (z, y) => { const E = exS(z); return String(E.year) === String(y) ? E.f : (z.trade.exOld || {})[y] || null; };\nconst exYtd = f =>")
rep("function olExp(z, per) { if (per.slice(0, 4) !== todayS.slice(0, 4)) return null; const E = exS(z), i = +per.slice(5) - 1, X = olCos(z).map(c => (E.f[c.id] || { m: [] }).m[i])", "function olExp(z, per) { const F = exYear(z, per.slice(0, 4)); if (!F) return null; const i = +per.slice(5) - 1, X = olCos(z).map(c => (F[c.id] || { m: [] }).m[i])")
# Firma listesi: karta giriş
rep("{ label: '', render: r => can('companies', 'w') ? h('button', { onclick: async () => { const v = await formDialog('Firma kartı', fields(r));", "{ label: '', render: r => iqsLink(r) }, { label: '', render: r => can('companies', 'w') ? h('button', { onclick: async () => { const v = await formDialog('Firma kartı', fields(r));")
# Bağlantı açılırken başvuru günü de yazılır
rep("options: yn, value: 'e' })), { submit: 'Bağlantıları aç' });", "options: yn, value: 'e' })).concat([{ key: 'iqReq', label: 'Firmanın bağlantı başvurusu', type: 'date', value: todayS, max: todayS }]), { submit: 'Bağlantıları aç' });")
rep("  audit('create', 'hizmet bağlantısı', c.name + ': ' + (made.join(', ') || 'bağlantı yok'));", "  await iqsConnected(z, c, v.iqReq);\n  audit('create', 'hizmet bağlantısı', c.name + ': ' + (made.join(', ') || 'bağlantı yok'));")
rep(" : ' Firma faaliyette.'), 'ok'); render();", " : ' Üretim başlayınca firma kartından bildirin.'), 'ok'); render();")
rep("toast('Sayaçlar takıldı. Firma faaliyette.' + next(", "toast('Sayaçlar takıldı. Üretim başlayınca firma kartından bildirin.' + next(")
# Ölçüm dosyası artık IQState'e elle verilmez
rep("onaylanan dönem IQState için veri dosyası olur.')", "onaylanan dönem veri dosyası olarak indirilir.')")
rep("'IQState dosyasını indir')", "'Veri dosyasını indir')")
rep("{ label: 'IQState dosyası', render: k =>", "{ label: 'Veri dosyası', render: k =>")
rep("'IQState veri dosyası indirildi'", "'veri dosyası indirildi'")
rep("firma adı ve kişi bilgisi girmez. IQState ile canlı bağlantı, IQState hazır olunca kurulur.')", "firma adı ve kişi bilgisi girmez.')")
blk = open(os.path.join(D, 'iqstate-blok.js'), encoding='utf-8').read()
cev = os.path.join(D, 'iqstate-ceviri.js')
if os.path.exists(cev): blk += '\n' + open(cev, encoding='utf-8').read()
rep("\nfbInit();\n", "\n" + blk + "\nfbInit();\n")
if mode == 'onizleme':
    rep("// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'", "const AK_PREVIEW = 'saha.e~olcum~iqs';\n// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'")
if mode == 'dbg':
    rep("render();\n\n})();</script>", "window.__E = x => eval(x);\nrender();\n\n})();</script>")
open(out, 'w', encoding='utf-8').write(H); print('ok', len(H))
