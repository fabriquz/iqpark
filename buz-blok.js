
// ===== v152 Akıcı buz mavisi tema: bütün ekranlar tek yerden (renk değişkenleri + yumuşak geçişler) =====
{ const css = document.createElement('style'); css.id = 'buz-tema'; css.textContent = `
html:root, html:root[data-theme="light"] { --bg: #e2f0f9; --surface: #f7fbfe; --surface2: #eaf4fb; --ink: #14283a; --ink2: #2c4659; --muted: #557086; --line: #c9deec; --line2: #ddebf5;
  --accent: #2479b3; --accent-ink: #ffffff; --accent-soft: #dcedf8; --info: #3488c4;
  --side-bg: #e6f2fa; --side-ink: #1d3a50; --side-muted: #5b778c; --side-hover: rgba(36,121,179,.07); --side-on: rgba(36,121,179,.12); --logo-eye: #14283a;
  --ice-grad: linear-gradient(160deg, #f1f8fd 0%, #e1eff9 45%, #cfe5f4 100%);
  --ice-glass: rgba(250, 253, 255, .72);
  --shadow: 0 1px 2px rgba(20,60,95,.05), 0 6px 18px rgba(36,121,179,.07); --shadow-lg: 0 12px 36px rgba(36,121,179,.16); color-scheme: light; }
@media (prefers-color-scheme: dark) { html:root:not([data-theme="light"]) { --bg: #0f1c27; --surface: #152634; --surface2: #1a2e3e; --ink: #dcecf6; --ink2: #b6cfe0; --muted: #86a3b8; --line: #24394a; --line2: #1e3242;
  --accent: #7cc1ea; --accent-ink: #0b1a26; --accent-soft: #1b3447; --info: #86c3ea;
  --side-bg: #0d1822; --side-ink: #cfe3f0; --side-muted: #7f9bb0; --side-hover: rgba(124,193,234,.07); --side-on: rgba(124,193,234,.13); --logo-eye: #0d1822;
  --ice-grad: linear-gradient(160deg, #10202d 0%, #0e1b26 55%, #0b1620 100%);
  --ice-glass: rgba(21, 38, 52, .72);
  --shadow: 0 1px 2px rgba(0,0,0,.3), 0 6px 18px rgba(0,0,0,.25); --shadow-lg: 0 12px 36px rgba(0,0,0,.45); color-scheme: dark; } }
html:root[data-theme="dark"] { --bg: #0f1c27; --surface: #152634; --surface2: #1a2e3e; --ink: #dcecf6; --ink2: #b6cfe0; --muted: #86a3b8; --line: #24394a; --line2: #1e3242;
  --accent: #7cc1ea; --accent-ink: #0b1a26; --accent-soft: #1b3447; --info: #86c3ea;
  --side-bg: #0d1822; --side-ink: #cfe3f0; --side-muted: #7f9bb0; --side-hover: rgba(124,193,234,.07); --side-on: rgba(124,193,234,.13); --logo-eye: #0d1822;
  --ice-grad: linear-gradient(160deg, #10202d 0%, #0e1b26 55%, #0b1620 100%);
  --ice-glass: rgba(21, 38, 52, .72);
  --shadow: 0 1px 2px rgba(0,0,0,.3), 0 6px 18px rgba(0,0,0,.25); --shadow-lg: 0 12px 36px rgba(0,0,0,.45); color-scheme: dark; }
html, body { background: var(--bg); }
body { background-image: var(--ice-grad); background-attachment: fixed; }
.sidebar { background: var(--ice-glass); border-right: 1px solid var(--line); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); }
.topbar { background: var(--ice-glass); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); }
/* Akıcı: yumuşak geçişler */
a, button, .btn, .small-btn, .lsbtn, .chip, .lgchip, .lgu, .nitem, details.sec > summary, .pc > .pch, tr, input, select, textarea {
  transition: background-color .22s ease, border-color .22s ease, color .22s ease, box-shadow .22s ease, transform .22s ease; }
.panel, .oppanel, .card, details.sec, .kpi, .stat { transition: box-shadow .25s ease, border-color .25s ease, transform .25s ease; }
.panel:hover, .oppanel:hover, details.sec:hover { border-color: color-mix(in srgb, var(--accent) 28%, var(--line)); }
button:active, .btn:active, .small-btn:active, .lsbtn:active { transform: translateY(1px); }
main.main { animation: buzIn .28s ease both; }
details.sec[open] > .sb, .pc:not(.shut) > :not(.pch) { animation: buzOpen .24s ease both; }
@keyframes buzIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
@keyframes buzOpen { from { opacity: 0; transform: translateY(-3px); } to { opacity: 1; transform: none; } }
html { scroll-behavior: smooth; }
@media (prefers-reduced-motion: reduce) { main.main, details.sec[open] > .sb, .pc:not(.shut) > :not(.pch) { animation: none; } html { scroll-behavior: auto; } }
`; (document.body || document.head).appendChild(css); }
// Sayfa geçişinde giriş hareketi yalnız sayfa değişince oynar (aynı sayfada yeniden çizimde titreme olmasın)
{ let lastPg = null; const _rsBz = render; render = function () { const r = _rsBz.apply(this, arguments);
    try { const m = document.querySelector('main.main'); if (m) { if (S.page === lastPg) m.style.animation = 'none'; else m.style.animation = ''; lastPg = S.page; } } catch (e) { /* sessiz */ } return r; }; }
