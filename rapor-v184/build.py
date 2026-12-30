# v184 Raporlar tek başlıkta: python3 build.py <taban> <çıktı> [onizleme [kullanıcı~sayfa]|dbg]   (taban: ortak-v183/index.html)
# Sol menüdeki ayrı "Ölçüm raporları" girişi kalkar; "Raporlar" açılınca çizgiyle ayrılmış iki bölüm görünür.
# Adlar (fabriq, 30.12.2026): "Raporlar ve imzalar" → "Dönem raporları", "Ölçüm raporları" → "Bölge göstergeleri" (menü, sayfa başlığı, yetki tablosu, yardım).
# Sayfa anahtarları (reports, olcum), yetkiler, ölçüm kodları ve dosya biçimi değişmez; telefon menüsünde yalnız adlar değişir.
import sys
src, out = sys.argv[1:3]; mode = sys.argv[3] if len(sys.argv) > 3 else ''; pv = sys.argv[4] if len(sys.argv) > 4 else 'saha.e~olcum'
H = open(src, encoding='utf-8').read(); assert 'rapor-v184' not in H
def rep(old, new, n=1):
    global H
    assert H.count(old) == n, (H.count(old), old[:90]); H = H.replace(old, new)
# Menü
rep("{ k: 'olcum', keys: ['olcum'], l: 'Ölçüm raporları', on: S.page === 'olcum' } : null;",
    "{ k: 'olcum', keys: ['olcum'], l: 'Bölge göstergeleri', on: S.page === 'olcum', cnt: 0, cut: rep.length > 0 } : null;\n"
    "    if (olc) rep.push(olc); // v184 (rapor-v184): Raporlar grubunun ikinci bölümü; cut = üstünde ayırma çizgisi")
rep("      M.olc ? akItem(M.olc, 'olcum') : null,\n", "")
rep("return { firm, home, gp, olc, steps: S2,", "return { firm, home, gp, steps: S2,")
rep("rows.map(r => akItem(r, null, true))) : null);", "rows.map(r => r.cut ? [h('div', { class: 'akcut', role: 'separator' }), akItem(r, null, true)] : akItem(r, null, true))) : null);")
rep("    '.aknav .nitem.aksub{padding:.38rem .6rem;font-size:.88rem}',",
    "    '.aknav .nitem.aksub{padding:.38rem .6rem;font-size:.88rem}',\n    '.aknav .akcut{height:1px;margin:.4rem .6rem;background:currentColor;opacity:.3}',")
rep("solda Pano, Günlük plan, Ölçüm raporları, Kayıtlar, Raporlar ve Ayarlar.", "solda Pano, Günlük plan, Kayıtlar, Raporlar (dönem raporları, bölge göstergeleri) ve Ayarlar.")
# Adlar: Dönem raporları
rep("'reports', 'reports', 'Raporlar ve imzalar'", "'reports', 'reports', 'Dönem raporları'")
rep("['reports', 'Raporlar ve imzalar', 'rw']", "['reports', 'Dönem raporları', 'rw']")
rep("imza: 'Raporlar ve imzalar'", "imza: 'Dönem raporları'")
rep("h('h3', { class: 'sp' }, 'Dönem raporları')", "h('h3', { class: 'sp' }, 'Hazırlanan raporlar')")
rep("h('h2', null, 'Raporlar ve imzalar')", "h('h2', null, 'Dönem raporları')")
rep("'Dönem raporları \"Raporlar ve imzalar\" ekranındadır.", "'Raporlar \"Dönem raporları\" ekranındadır.")
rep('"Dönem raporları \\"Raporlar ve imzalar\\" ekranındadır.', '"Raporlar \\"Dönem raporları\\" ekranındadır.')
rep('Period reports are on the \\"Reports and signatures\\" screen.', 'Reports are on the \\"Period reports\\" screen.')
rep('Периодические отчёты — на экране «Отчёты и подписи».', 'Отчёты — на экране «Отчёты за период».')
rep('Davr hisobotlari «Hisobotlar va imzolar» ekranida.', 'Hisobotlar «Davr hisobotlari» ekranida.')
# Adlar: Bölge göstergeleri
rep("opHead('Ölçüm raporları',", "opHead('Bölge göstergeleri',", 2)
rep("{ doc: 'Ölçüm raporları' }", "{ doc: 'Bölge göstergeleri' }")
rep("'olcum', 'olcum', 'Ölçüm raporları'", "'olcum', 'olcum', 'Bölge göstergeleri'")
rep("  'Ölçüm raporları': ['Measurement reports',", "  'Bölge göstergeleri': ['Zone indicators', 'Показатели зоны', 'Hudud koʻrsatkichlari'], 'Hazırlanan raporlar': ['Prepared reports', 'Подготовленные отчёты', 'Tayyorlangan hisobotlar'],\n  'Ölçüm raporları': ['Measurement reports',")
# Menü etiketleri küçük (fabriq, 30.12.2026: "kutucuklar büyük"): kutu, simge ve alt yazı yok; alt yazı üzerine gelince görünür. Üst şerit daha ince.
rep("h('div', { class: 'aytag ' + cls }, h('span', { class: 'ayic', 'aria-hidden': 'true' }, icon(icn, 18)), h('div', null, h('b', null, a), h('small', null, b)));", "h('div', { class: 'aytag ' + cls, title: b }, h('b', null, a));")
rep("${A} .aytag b { display: block; font-size: .95rem; line-height: 1.2; font-weight: 700; white-space: nowrap; }", "${A} .aytag b { display: block; font-size: .84rem; line-height: 1.2; font-weight: 600; white-space: nowrap; }")
rep("${A} .aytag.ic { margin: 0 .1rem -.35rem; padding: .6rem .65rem; border-radius: 12px; background: color-mix(in srgb, var(--ic) 15%, transparent); border: 1px solid color-mix(in srgb, var(--ic) 45%, transparent); }", "${A} .aytag.ic { margin: 0 0 -.6rem; padding: 0 .65rem; }")
rep("${A} .aytag.ic b { color: #fff; }", "${A} .aytag.ic b { color: var(--ic-t); }")
rep("${A} .aytag.dis b { color: var(--ink); }", "${A} .aytag.dis b { color: var(--dis-t); }")
rep("border-top: 3px solid var(--dis); padding: .5rem .7rem; }", "border-top: 3px solid var(--dis); padding: .1rem .7rem; }")
rep("${A} .aytag.dis { padding-right: 1.1rem; margin-right: .5rem;", "${A} .aytag.dis { padding: .3rem 1rem .3rem .3rem; margin-right: .4rem;")
if mode == 'onizleme': rep("// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'", "const AK_PREVIEW = '" + pv + "';\n// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'")
if mode == 'dbg': rep('render();\n\n})();</script>', 'window.__E = x => eval(x);\nrender();\n\n})();</script>')
open(out, 'w', encoding='utf-8').write(H); print('ok', len(H))
