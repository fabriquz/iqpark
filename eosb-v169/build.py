# v169 e-OSB karşılaştırması: eksik 7 iş + İşyeri ruhsatı geri. Kullanım: python3 build.py <taban v168 html> <çıktı> [dbg]
import sys, os
src, out = sys.argv[1], sys.argv[2]; dbg = len(sys.argv) > 3 and sys.argv[3] == 'dbg'
H = open(src, encoding='utf-8').read()
D = os.path.dirname(os.path.abspath(__file__))
def rep(old, new, n=1):
    global H
    c = H.count(old); assert c == n, (c, old[:80]); H = H.replace(old, new)

# 1) İşyeri ruhsatı geri (v163'te kapanmıştı)
rep("const V163_OFF = ['miu', 'links', 'ruhsat', 'myruhsat', 'dijdon',", "const V163_OFF = ['miu', 'links', 'dijdon',")
rep("['sozlesme', 'Sözleşme'], ['insaat', 'İnşaat'], ['abonelik', 'Abonelik']", "['sozlesme', 'Sözleşme'], ['insaat', 'İnşaat'], ['ruhsat', 'Ruhsat'], ['abonelik', 'Abonelik']")
rep("if (false && !openR) { const issued", "if (!openR) { const issued")
rep("if (false && !base && V10z.rs) V10z.rs.list.forEach(", "if (!base && V10z.rs) V10z.rs.list.forEach(")
rep("const TD_DESK_PAGE = { ruhsat: 'cproj',", "const TD_DESK_PAGE = { ruhsat: 'ruhsat',")
rep("'izin', 'Kurumlardan alınan bütün ruhsat ve izinler tek dosyada; süreler izlenir.'", "'izin', 'Bölgenin verdiği ve kurumlardan alınan bütün ruhsat ve izinler tek dosyada; süreler izlenir.'")
rep("['Dilekçe ve evrak gönderimi', 'file', f('evrak')], ['Ekspertiz", "['Dilekçe ve evrak gönderimi', 'file', f('evrak')], ['İşyeri açma ve çalışma ruhsatı', 'building', f('ruhsat')], ['Ekspertiz")
# 2) Menü yerleri
rep("{ k: 'gate' }, { k: 'scada' }, { k: 'emerg' }, { k: 'digital' }, { k: 'energy' }] }",
    "{ k: 'gate' }, { k: 'guvenlik' }, { k: 'scada' }, { k: 'emerg' }, { k: 'lab' }, { k: 'digital' }, { k: 'energy' }] }")
rep("const AK_MUD = [{ k: 'mudurluk' }, { k: 'board' }, { k: 'zfin' }, { k: 'procure' }, { k: 'co_home' }, { k: 'co_gl' }, { k: 'co_bud' }, { k: 'co_tax' }, { k: 'co_hr' }, { k: 'co_corp' }, { k: 'hr' }, { k: 'isealim' }, { k: 'halkla' }];",
    "const AK_MUD = [{ k: 'mudurluk' }, { k: 'board' }, { k: 'hukuk' }, { k: 'zfin' }, { k: 'procure' }, { k: 'depo' }, { k: 'idari' }, { k: 'kvkk' }, { k: 'co_home' }, { k: 'co_gl' }, { k: 'co_bud' }, { k: 'co_tax' }, { k: 'co_hr' }, { k: 'co_corp' }, { k: 'hr' }, { k: 'isealim' }, { k: 'halkla' }];")
# 3) Abone ve fatura › Atık su sekmesi
rep("[['subs', 'Aboneler ve sayaçlar'], ['inv', 'Faturalar'], ['use', 'Tüketim ve anomali']].map(t =>",
    "[['subs', 'Aboneler ve sayaçlar'], ['inv', 'Faturalar'], ['ws', 'Atık su'], ['use', 'Tüketim ve anomali']].map(t =>")
rep("  } else {\n    const an = z.subs.map(x => ({ x, a: anomaly(z, x) })).filter(r => r.a);",
    "  } else if (tab === 'ws') { body = wsTab(z);\n  } else {\n    const an = z.subs.map(x => ({ x, a: anomaly(z, x) })).filter(r => r.a);")
# 4) Blok + çeviriler: fbInit'ten hemen önce
blk = open(os.path.join(D, 'eosb-blok.js'), encoding='utf-8').read() + '\n' + open(os.path.join(D, 'eosb-ceviri.js'), encoding='utf-8').read()
rep("\nfbInit();\n", "\n" + blk + "\nfbInit();\n")
if dbg:
    rep("render();\n\n})();</script>", "window.__E = x => eval(x);\nrender();\n\n})();</script>")
open(out, 'w', encoding='utf-8').write(H); print('ok', len(H))
