# Başvurular tablosu sayfaya sığar: python3 build.py <taban html> <çıktı> [onizleme [kullanıcı~sayfa] | dbg]   (taban saha-v185)
import sys
src, out = sys.argv[1], sys.argv[2]; mode = sys.argv[3] if len(sys.argv) > 3 else ''; pv = sys.argv[4] if len(sys.argv) > 4 else 'saha.e~applications'
H = open(src, encoding='utf-8').read(); assert 'appfit' not in H
def rep(old, new, n=1):
    global H
    assert H.count(old) == n, (H.count(old), old[:90]); H = H.replace(old, new)
# 13 sütun 6 sütuna indi: ikinci satırda faaliyet, iletişim, alan, kanal, istihdam, tarih ve not. Bilgi eksilmez.
i = H.index("    table([{ label: 'Tarih', key: 'created' }, { label: 'Firma', key: 'company' }, { label: 'Başvuran', key: 'applicant' }")
e = "z.applications.slice().sort((a, b) => b.id - a.id)));\n}"; j = H.index(e, i); assert j - i < 2200
H = H[:i] + """    appFit(table([{ label: 'Firma', render: r => h('div', { class: 'appco' }, h('span', { class: 'coav notr', style: '--ac:' + clrAv(r.company), 'aria-hidden': 'true' }, initials(r.company.replace(/(LLC|JSC|MChJ|AJ|QK)/g, ''))), h('div', null, two(h('b', { class: 'notr' }, r.company), r.activity))) }, { label: 'Başvuran', render: r => two(h('span', { class: 'notr' }, r.applicant || '—'), r.contact ? h('span', { class: 'notr' }, r.contact) : null) },
      { label: 'Tahsis türü', render: r => two(h('span', null, kindLabel(Z(), coKind(r))), r.area ? h('span', { class: 'notr' }, fmt(r.area) + ' m²') : null, imChannel(r) || null, r.externalRef ? h('span', { class: 'mono' }, r.externalRef) : null) },
      { label: 'Yatırım', render: r => two(h('span', { class: 'notr' }, money(r.invest)), h('span', { class: 'notr' }, t('İstihdam') + ' ' + fmt(r.jobs))), num: true },
      { label: 'Durum', render: r => two(badge(APP_ST[r.status], 'as2-' + r.status), h('span', { class: 'notr' }, r.created), r.note || null) },
      apps.some(acts) ? { label: '', render: r => h('span', { class: 'toolbar nomargin' }, acts(r)) } : null], apps)));
}
function appFit(el) { if (el.classList.contains('tablewrap')) el.classList.add('appfit'); return el; }""" + H[j + len(e):]
rep("  const decide = (a, st) => () => decideApp(z, a, st);\n  return h('div', null, h('h2', null, 'Yatırım başvuruları')", """  const decide = (a, st) => () => decideApp(z, a, st), apps = z.applications.slice().sort((a, b) => b.id - a.id);
  const two = (a, ...b) => [a].concat(b.filter(Boolean).map(x => h('div', { class: 'appsub' }, x)));
  const acts = r => r.status === 'submitted' && can('applications', 'w') ? h('button', { onclick: decide(r, 'review') }, 'İncelemeye al')
    : r.status === 'review' && can('applications', 'a') ? [h('button', { class: 'primary', onclick: decide(r, 'approved') }, 'Onayla'), h('button', { class: 'danger', onclick: decide(r, 'rejected') }, 'Reddet')] : null;
  return h('div', null, h('h2', null, 'Yatırım başvuruları')""")
CSS = """<style id="appfit-css">
.appfit { container-type: inline-size; }
.appfit td { vertical-align: middle; white-space: normal; overflow-wrap: break-word; } .appfit .appco { display: flex; align-items: center; gap: .15rem; } .appfit .coav { flex: none; } .appfit td.num, .appfit .badge { white-space: nowrap; }
.appfit .appsub { color: var(--muted); font-size: .92em; line-height: 1.4; margin-top: .15rem; overflow-wrap: break-word; max-width: 20rem; } .appfit td.num .appsub { max-width: none; } .appfit td:nth-child(2) .appsub { overflow-wrap: anywhere; min-width: 8.6rem; }
.appfit td .toolbar.nomargin { flex-wrap: nowrap; }
@container (max-width: 1040px) { .appfit th, .appfit td { padding-left: .5em; padding-right: .5em; } .appfit td .toolbar.nomargin { flex-direction: column; align-items: stretch; } .appfit td .toolbar.nomargin button { white-space: normal; } }
</style>
"""
i = H.index('</head>'); H = H[:i] + CSS + H[i:]
if mode == 'onizleme': rep("// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'", "const AK_PREVIEW = '" + pv + "';\n// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'")
if mode == 'onizleme': rep('render();\n\n})();</script>', "render();\n// Yalnız önizleme: liste açık ve ekranda başlar\nsetTimeout(() => { const w = document.querySelector('.appfit'); if (!w) return; if (w.classList.contains('djshut')) { const b = document.querySelector('main .djbar button'); if (b) b.click(); } setTimeout(() => { const x = document.querySelector('.appfit'); if (x) x.scrollIntoView({ block: 'center' }); }, 150); }, 300);\n\n})();</script>")
if mode == 'dbg': rep('render();\n\n})();</script>', 'window.__E = x => eval(x);\nrender();\n\n})();</script>')
open(out, 'w', encoding='utf-8').write(H); print('ok', len(H))
