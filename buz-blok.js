
// ===== v152-v153 Akıcı beyaz buz mavisi tema (v153: beyaz zemin; otomatik kip hep açık tema, koyu yalnız elle seçilince): bütün ekranlar tek yerden (renk değişkenleri + yumuşak geçişler) =====
{ const css = document.createElement('style'); css.id = 'buz-tema'; css.textContent = `
html:root, html:root[data-theme="light"] { --bg: #f6fafd; --surface: #ffffff; --surface2: #f1f7fc; --ink: #142838; --ink2: #2b4558; --muted: #5a7487; --line: #dbe9f3; --line2: #eaf3f9;
  --accent: #1f7fbf; --accent-ink: #ffffff; --accent-soft: #e3f1fb; --info: #2f8fd0;
  --side-bg: #ffffff; --side-ink: #1d3a50; --side-muted: #5b778c; --side-hover: rgba(31,127,191,.06); --side-on: rgba(31,127,191,.11); --logo-eye: #142838;
  --ice-grad: linear-gradient(165deg, #ffffff 0%, #f7fbfe 40%, #e9f4fb 100%);
  --ice-glass: rgba(255, 255, 255, .82);
  --shadow: 0 1px 2px rgba(20,60,95,.04), 0 6px 18px rgba(31,127,191,.06); --shadow-lg: 0 12px 36px rgba(31,127,191,.14); color-scheme: light; }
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
// v153: Otomatik kipte sistem koyu olsa da beyaz buz mavisi açılır; koyu tema yalnız kullanıcı seçerse
{ const _at153 = applyTheme; applyTheme = function () { _at153.apply(this, arguments); try { if (THEME === 'auto') document.documentElement.setAttribute('data-theme', 'light'); } catch (e) { /* sessiz */ } }; applyTheme(); }
