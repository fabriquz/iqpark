# v182 yeni logo: python3 build.py <platform taban> <çıktı> [onizleme [kullanıcı~sayfa]|dbg]
#                 python3 build.py tanitim <taban> <çıktı>
# Yalnız logo değişir: işaret, yazı ve sekme simgesi. SVG'ler ../logo/ klasöründen okunur.
import os, re, sys, base64
here = os.path.dirname(os.path.abspath(__file__)); L = os.path.join(here, '..', 'logo')
# Klasör SVG'lere kendiliğinden köken bilgisi (<metadata>) ekliyor; sayfaya girmesin
rd = lambda n: re.sub(r'<metadata.*?</metadata>|\s+xmlns:c2pa="[^"]*"', '', open(os.path.join(L, n), encoding='utf-8').read(), flags=re.S).strip()
full = rd('iqpark-logo.svg'); word = re.findall(r'<path fill="#\w+" d="([^"]+)"/>', full); assert len(word) == 2
PULSE = 'M11.8 20.6H15.4L18 13.4L22 27L24.6 20.6H28.2'; assert PULSE in full
ICON = '<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,' + base64.b64encode(rd('iqpark-simge.svg').encode()).decode() + '">'
A, B = 'var(--iql1, #008573)', 'var(--iql2, #0c2a44)'
LIGHT, DARK = '--iql1: #008573; --iql2: #0c2a44;', '--iql1: #5fdcc4; --iql2: #ffffff;'
INNER = ('<circle cx="20" cy="20" r="16" fill="none" stroke="%s" stroke-width="5.4" stroke-dasharray="4.55 1.733" transform="rotate(-8 20 20)"/><path d="%s" fill="none" stroke="%s" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' % (A, PULSE, B)
  + '<path fill="%s" d="%s"/><path fill="%s" d="%s"/>' % (A, word[0], B, word[1]))
SVG = lambda h: '<svg class="iqlogo" viewBox="0 0 106.3 40" width="%g" height="%g" role="img" aria-label="IQPark">%s</svg>' % (round(h * 106.3 / 40, 1), h, INNER)

args = sys.argv[1:]; tan = args[0] == 'tanitim'
if tan: args = args[1:]
src, out = args[0], args[1]; mode = args[2] if len(args) > 2 else ''; pv = args[3] if len(args) > 3 else 'saha.e~dashboard'
H = open(src, encoding='utf-8').read()
def rep(old, new, n=1):
    global H
    assert H.count(old) == n, (H.count(old), old[:90]); H = H.replace(old, new)
assert 'iqlogo' not in H
OLD = r'<svg viewBox="0 0 48 48"[^>]*><rect width="48" height="48" rx="12" fill="#0d6b8c"/>.*?</svg>'

if tan:
    rep('<title>', ICON + '\n<title>')
    H, n = re.subn(r'(<a class="logo" href="#/" aria-label="IQPark ana sayfa">)' + OLD + r'<span><span class="q">IQ</span>Park</span>(</a>)', lambda m: m[1] + SVG(44) + m[2], H, flags=re.S); assert n == 2, n
    rep('.logo svg{width:32px;height:32px}', '.logo svg{width:auto;height:44px;display:block}\n.logo{%s}' % DARK.replace(' ', ''))
    rep('.logo .q{color:#7fd0ea}\n', ''); rep('header.solid .logo .q{color:var(--brand)}', 'header.solid .logo{%s}' % LIGHT.replace(' ', ''))
    rep('footer .logo svg{width:28px;height:28px}', 'footer .logo svg{height:38px}')
else:
    rep('<head><meta charset=utf8>', '<head><meta charset=utf8>' + ICON)
    # İşaret ve tam logo
    a = H.index('function logoMark(size) {'); b = H.index('const initials = n =>', a)
    H = H[:a] + '''// v182 yeni IQPark logosu: işaret (logoMark) ve yazılı logo (logoFull). Renk zemine göre --iql1 / --iql2 ile gelir.
const IQL_W = ['%s', '%s'];
const iqlMark = () => [s('circle', { cx: 20, cy: 20, r: 16, fill: 'none', stroke: '%s', 'stroke-width': 5.4, 'stroke-dasharray': '4.55 1.733', transform: 'rotate(-8 20 20)' }), s('path', { d: '%s', fill: 'none', stroke: '%s', 'stroke-width': 2.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })];
const iqlWord = () => [s('path', { fill: '%s', d: IQL_W[0] }), s('path', { fill: '%s', d: IQL_W[1] })];
function logoMark(size) { return s('svg', { viewBox: '0 0 40 40', width: size || 22, height: size || 22, 'aria-hidden': 'true', class: 'logo' }, iqlMark()); }
function logoFull(hh) { return s('svg', { viewBox: '0 0 106.3 40', width: Math.round(hh * 26.575) / 10, height: hh, role: 'img', 'aria-label': 'IQPark', class: 'logo iqlogo' }, iqlMark(), iqlWord()); }
function logoWord(k) { return s('svg', { viewBox: '49.3 13.3 56.2 15.5', width: 56.2 * k, height: 15.5 * k, role: 'img', 'aria-label': 'IQPark', class: 'iqlogo' }, iqlWord()); }
''' % (word[0], word[1], A, PULSE, B, A, B) + H[b:]
    # Yerler: sol menü, giriş ekranları, Pano başlığı, aylık rapor
    rep("logoMark(22), h('div', null, h('b', null, 'IQPark'), h('span', null, 'Yönetim sistemi'))", "logoMark(38), h('div', null, h('b', null, logoWord(1.15)), h('span', null, 'Yönetim sistemi'))")
    rep("h('div', { class: 'lgbrand' }, logoMark(22), h('b', null, 'IQPark'))", "h('div', { class: 'lgbrand' }, logoFull(40))", 4)
    rep("h('div', { class: 'lbrand' }, logoMark(26), h('span', null, 'IQPark'))", "h('div', { class: 'lbrand' }, logoFull(44))")
    rep("h('div', { class: 'br' }, logoMark(34), h('b', null, 'IQPark'))", "h('div', { class: 'br' }, logoFull(92))")
    rep("h('h2', { class: 'nbbrand notr' }, h('span', null, 'IQ'), 'Park')", "h('h2', { class: 'nbbrand notr' }, logoFull(60))")
    rep("h('div', { class: 'rbrand' }, h('b', null, 'IQPark'), ", "h('div', { class: 'rbrand' }, h('b', null, logoFull(36)), ")
    rep("return h('div', { class: 'site', style:", "return h('div', { class: 'site', style:", H.count("return h('div', { class: 'site', style:"))
    # Parola kapısı
    H, n = re.subn(OLD + r'<span><span style="color:#0d6b8c">IQ</span>Park</span>', lambda m: SVG(56), H, flags=re.S); assert n == 1, n
    # Renkler: açık zeminde normal, koyu zeminde koyu zemin sürümü
    css = '''<style id="logo-v182">
:root { %s } html:root[data-theme="dark"] { %s }
.shell .sidebar .sbrand, .lg160l, .lpane, .nb { %s } .hokreport, #iqGate, .site { %s }
svg.logo, svg.iqlogo { filter: none !important; } .sbrand .logo, .iqlogo { flex: none; } .sbrand b .iqlogo, .nbbrand .iqlogo { display: block; } .sbrand b { margin-bottom: .2rem; } .rbrand .iqlogo { display: inline-block; }
</style>
''' % (LIGHT, DARK, DARK, LIGHT)
    i = H.index('</head>'); H = H[:i] + css + H[i:]
    if mode == 'onizleme': rep("// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'", "const AK_PREVIEW = '" + pv + "';\n// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'")
    if mode == 'dbg': rep('render();\n\n})();</script>', 'window.__E = x => eval(x);\nrender();\n\n})();</script>')
open(out, 'w', encoding='utf-8').write(H); print('ok', len(H))
