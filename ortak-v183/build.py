# v183 ortak görünüm (IQ ailesi): python3 build.py tanitim <taban> <çıktı>
#                                 python3 build.py platform <taban> <çıktı> [onizleme [kullanıcı~sayfa]|dbg]
# Başlık Archivo, metin Inter (sayfaya gömülü); düğme köşesi 8 px, yükseklik en az 44 px; tanıtımda renk #008573 ve dil seçimi.
import os, re, sys, base64, json
here = os.path.dirname(os.path.abspath(__file__)); kind, src, out = sys.argv[1:4]
mode = sys.argv[4] if len(sys.argv) > 4 else ''; pv = sys.argv[5] if len(sys.argv) > 5 else 'saha.e~dashboard'
H = open(src, encoding='utf-8').read(); assert 'ortak-v183' not in H
def rep(old, new, n=1):
    global H
    assert H.count(old) == n, (H.count(old), old[:90]); H = H.replace(old, new)
EXT = 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'
LAT = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'
CYR = 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116'
def face(fam, f, rng):
    d = base64.b64encode(open(os.path.join(here, 'f', f + '-wght-normal.woff2'), 'rb').read()).decode()
    return '@font-face{font-family:"%s";font-style:normal;font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,%s) format("woff2");unicode-range:%s}\n' % (fam, d, rng)
FONTS = ''.join([face('Archivo', 'archivo-latin-ext', EXT), face('Archivo', 'archivo-latin', LAT), face('Inter', 'inter-cyrillic', CYR), face('Inter', 'inter-latin-ext', EXT), face('Inter', 'inter-latin', LAT)])
css = lambda n: open(os.path.join(here, n), encoding='utf-8').read()

if kind == 'tanitim':
    H, n = re.subn(r'<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="stylesheet" href="https://fonts.googleapis.com/css2\?family=Onest[^>]*>\n', '', H); assert n == 1
    rep('--f:"Onest",system-ui', '--f:"Inter",system-ui'); rep('--brand:#0d6b8c;--brand-d:#09546e', '--brand:#008573;--brand-d:#006a5c')
    H = H.replace('#0d6b8c', '#008573').replace('#7fd0ea', '#5fdcc4').replace('#7cc3dc', '#5fdcc4').replace('#1d86a8', '#14a08c')
    # Dil seçimi: Demo iste'nin solunda, sağda
    D = json.load(open(os.path.join(here, 'diller.json'), encoding='utf-8'))
    L = [('tr', 'Türkçe'), ('en', 'English'), ('ru', 'Русский'), ('uz', 'Oʻzbekcha')]
    pick = '<div class="dil"><button type="button" class="dilb" aria-haspopup="true" aria-expanded="false" aria-controls="dilm"><svg aria-hidden="true"><use href="#i-globe"/></svg><span>TR</span><svg class="ok" aria-hidden="true"><use href="#i-down"/></svg></button><div class="dilm" id="dilm" hidden>' + ''.join('<button type="button" lang="%s" data-dil="%s">%s</button>' % (k, k, v) for k, v in L) + '</div></div>'
    rep('<div class="hright">\n', '<div class="hright">\n    ' + pick + '\n')
    for k in D:
        if '<b>' in k: rep('<p>' + k + '</p>', '<p data-h>' + k + '</p>')
    rep('</style>\n</head>', '</style>\n<style id="ortak-v183">\n' + FONTS + css('tanitim.css') + '</style>\n</head>')
    js = css('tanitim-dil.js').replace('/*DILLER*/{}', json.dumps(D, ensure_ascii=False))
    rep('<script>\n(function(){\n  var T={"home"', '<script>\n' + js + '</script>\n<script>\n(function(){\n  var T={"home"')
    rep("document.title=T[v]||T.home;", "document.title=(window.dilCevir||String)(T[v]||T.home);")
else:
    rep('family=Inter:wght@400;500;600&family=Manrope:wght@600;700;800&family=IBM+Plex+Mono', 'family=IBM+Plex+Mono')
    rep('--display: "Manrope", "Inter"', '--display: "Archivo", "Inter"')
    i = H.index('</head>'); H = H[:i] + '<style id="ortak-v183">\n' + FONTS + css('platform.css') + '</style>\n' + H[i:]
    # Parola kapısı seçili dilde (osb.lang tanıtım sitesiyle ortak)
    rep("  var d = document.createElement('div');\n  d.id = 'iqGate';", '''  var gl = 'tr'; try { gl = localStorage.getItem('osb.lang') || 'tr'; } catch (e) { /* sessiz */ }
  var G = { en: ['Platform sign-in', 'Enter the access password to continue.', 'Password', 'Sign in', 'Wrong password, try again.'], ru: ['Вход в платформу', 'Чтобы продолжить, введите пароль.', 'Пароль', 'Войти', 'Неверный пароль, попробуйте ещё раз.'], uz: ['Platformaga kirish', 'Davom etish uchun parolni kiriting.', 'Parol', 'Kirish', 'Parol notoʻgʻri, qayta urinib koʻring.'] }[gl] || ['Platforma giriş', 'Devam etmek için giriş parolasını yazın.', 'Parola', 'Gir', 'Parola yanlış, yeniden deneyin.'];
  var d = document.createElement('div');
  d.id = 'iqGate';''')
    rep("'<h1>Platforma giriş</h1><p>Devam etmek için giriş parolasını yazın.</p>'", "'<h1>' + G[0] + '</h1><p>' + G[1] + '</p>'")
    rep('aria-label="Giriş parolası" placeholder="Parola" required>', 'aria-label="\' + G[2] + \'" placeholder="\' + G[2] + \'" required>')
    rep('<button type="submit">Gir</button><div class="er"', '<button type="submit">\' + G[3] + \'</button><div class="er"')
    rep("er.textContent = 'Parola yanlış, yeniden deneyin.'", "er.textContent = G[4]")
    if mode == 'onizleme': rep("// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'", "const AK_PREVIEW = '" + pv + "';\n// Önizleme kopyası: AK_PREVIEW = 'kullanıcı~sayfa'")
    if mode == 'dbg': rep('render();\n\n})();</script>', 'window.__E = x => eval(x);\nrender();\n\n})();</script>')
open(out, 'w', encoding='utf-8').write(H); print('ok', len(H))
