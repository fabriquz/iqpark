# v168 üst menü sadeleştirme. Kullanım: python3 build.py <taban v167 html> <çıktı> [dbg]
import sys, os
src, out = sys.argv[1], sys.argv[2]; dbg = len(sys.argv) > 3 and sys.argv[3] == 'dbg'
H = open(src, encoding='utf-8').read()
D = os.path.dirname(os.path.abspath(__file__))
def rep(old, new, n=1):
    global H
    c = H.count(old); assert c == n, (c, old[:80]); H = H.replace(old, new)

# 1) Üst akış kataloğu: 7 adım -> 4 adım
a = H.index("  const AK_ZONE = [\n"); b = H.index("  ];\n", a) + len("  ];\n")
assert "{ n: 'Finans'" in H[a:b]
H = H[:a] + """  const AK_ZONE = [
    { n: 'Yatırım', i: 'target', c: '#7a5bd0', it: [{ k: 'leads' }, { k: 'applications' }, { k: 'tdo' }, { k: 'incentives' }, { k: 'parcels' }, { k: 'pdz' }, { k: 'lease' }, { k: 'contracts' }] },
    { n: 'Firmalar', i: 'users', c: '#cf4f6c', it: [{ k: 'companies', l: 'Firma listesi' }, { k: 'onboarding' }, { k: 'cproj' }, { k: 'ruhsat' }, { k: 'inspsite' }, { k: 'requests' }, { k: 'musteri' }, { k: 'dues' }, { k: 'billing' }, { k: 'guar' }] },
    { n: 'İşletme', i: 'wrench', c: '#3f8f3a', it: [{ k: 'faults', l: 'Arıza ve bakım' }, { k: 'dispatch' }, { k: 'permits' }, { k: 'ohs' }, { k: 'gate' }, { k: 'scada' }, { k: 'emerg' }, { k: 'digital' }, { k: 'energy' }] },
    { n: 'Hizmetler', i: 'headset', c: '#d4612f', it: [{ k: 'announce' }, { k: 'ortak' }, { k: 'gelirnok' }, { k: 'share' }, { k: 'ext' }, { k: 'trade' }, { k: 'jobs' }, { k: 'egitim' }, { k: 'dijdon' }, { k: 'yesil' }] }
  ];
""" + H[b:]
# 2) Sol menü: Bölge müdürlüğü grubu
rep("  const AK_REP = [{ k: 'reports', m: ['reports'] }, { k: 'board' }, { k: 'mudurluk' }, { k: 'consolidated' }, { k: 'zonecards' }];\n",
    "  const AK_REP = [{ k: 'reports', m: ['reports'] }, { k: 'consolidated' }, { k: 'zonecards' }];\n"
    "  // Bölgenin iç işi ve yönetimi (v168)\n"
    "  const AK_MUD = [{ k: 'mudurluk' }, { k: 'board' }, { k: 'zfin' }, { k: 'procure' }, { k: 'co_home' }, { k: 'co_gl' }, { k: 'co_bud' }, { k: 'co_tax' }, { k: 'co_hr' }, { k: 'co_corp' }, { k: 'hr' }, { k: 'isealim' }, { k: 'halkla' }];\n"
    "  const akMudName = () => (S.role === 'operator' || /^co_/.test(S.role || '')) ? 'Şirket yönetimi' : 'Bölge müdürlüğü';\n")
rep("    const rec = AK_REC.map(sp => take(akRes(sp, V))).filter(Boolean), rep = AK_REP.map(sp => take(akRes(sp, V))).filter(Boolean);\n",
    "    const mud = AK_MUD.map(sp => take(akRes(sp, V))).filter(Boolean);\n"
    "    const rec = AK_REC.map(sp => take(akRes(sp, V))).filter(Boolean), rep = AK_REP.map(sp => take(akRes(sp, V))).filter(Boolean);\n")
rep("    AK_REC.concat(AK_REP, [AK_SET, AK_WEB]).forEach(", "    AK_REC.concat(AK_REP, AK_MUD, [AK_SET, AK_WEB]).forEach(")
rep("    return { firm, home, gp, steps: S2, rec, rep, web, set, sim, unknown:", "    return { firm, home, gp, steps: S2, mud, rec, rep, web, set, sim, unknown:")
rep("      (M.home || M.gp) && (M.rec.length || M.rep.length || M.web || M.set) ? h('div', { class: 'aksep', role: 'separator' }) : null,\n"
    "      akGroup('rec', 'Kayıtlar', 'cabinet', M.rec),",
    "      (M.home || M.gp) && (M.mud.length || M.rec.length || M.rep.length || M.web || M.set) ? h('div', { class: 'aksep', role: 'separator' }) : null,\n"
    "      akGroup('mud', akMudName(), NAV_ICON.mudurluk || 'scale', M.mud), akGroup('rec', 'Kayıtlar', 'cabinet', M.rec),")
# 3) Blok: fbInit'ten hemen önce
blk = open(os.path.join(D, 'ustmenu-blok.js'), encoding='utf-8').read()
rep("\nfbInit();\n", "\n" + blk + "\nfbInit();\n")
if dbg:
    rep("render();\n\n})();</script>", "window.__E = x => eval(x);\nrender();\n\n})();</script>")
open(out, 'w', encoding='utf-8').write(H); print('ok', len(H))
