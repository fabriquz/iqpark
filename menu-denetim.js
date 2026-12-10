// Menü kayıp denetimi (10.12.2026). Kullanım: önce dbg kopyası üret (IIFE sonuna window.__E = x => eval(x)), sonra: node menu-denetim.js dbg-v.html out.json
// İki sürümün out.json'ını hesap hesap karşılaştır: reached (menü + sekmeler ile ulaşılan sayfalar) eskide olup yenide olmayan = kayıp.
// node menu-audit.js <file> <out.json>
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
(async () => {
  const [file, out] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const perr = []; p.on('pageerror', e => perr.push(e.message)); p.on('dialog', d => d.dismiss().catch(() => {}));
  await p.addInitScript(() => { window.print = () => {}; window.open = () => null; try { sessionStorage.setItem('iqpGate', '1'); } catch (e) {} });
  await p.goto('file://' + path.resolve(file)); await p.waitForTimeout(3000);
  const res = await p.evaluate(async () => { const E = window.__E; const PAGES = E('PAGES'), NAV = E('NAV'), S = E('S'), DEMO_ACCOUNTS = E('DEMO_ACCOUNTS'), DEMO_PASS = E('DEMO_PASS'); const doLogin = (u, pw) => E('doLogin')(u, pw), render = () => E('render')(), logout = () => E('logout')(), can = (a, b) => E('can')(a, b); const ypVisible = E('typeof ypVisible==="function"?ypVisible:null'); const menuOK = E('typeof menuOK==="function"?menuOK:null'); const isMin = E('typeof isMin==="function"?isMin:null');
    const R = { pages: Object.keys(PAGES), nav: NAV.map(n => [n[0], n[1], n[2], n[3]]), accts: {} };
    for (const a of DEMO_ACCOUNTS) {
      const u = a[0];
      const err = doLogin(u, DEMO_PASS); if (err) { R.accts[u] = { err: String(err) }; continue; }
      render();
      const NAV = E('NAV'); const perm = NAV.filter(n => can(n[2], 'r')).map(n => n[1]);
      const vis = (typeof ypVisible === 'function' ? ypVisible() : NAV.filter(n => can(n[2], 'r') && (typeof menuOK !== 'function' || menuOK(n[1])))).map(n => n[1]);
      const land = S.page;
      const menuBtns = () => [...document.querySelectorAll('nav.snav [data-pg], .mbfoot [data-pg]')].map(x => [x.getAttribute('data-pg'), x.textContent.trim()]);
      const menu = menuBtns(); const reached = new Set([land]); const labels = {};
      // Bazı menüler data-pg kullanmıyorsa düğme sayısı
      const allBtns = document.querySelectorAll('nav.snav button').length;
      for (const [pg, lab] of menu) {
        labels[pg] = lab;
        S.page = pg; S.sel = null; try { render(); } catch (e) {}
        reached.add(S.page);
        const tabs = [...document.querySelectorAll('main.main .yptabs [role=tab]')];
        for (let i = 0; i < tabs.length; i++) { const t2 = document.querySelectorAll('main.main .yptabs [role=tab]')[i]; if (!t2) break; t2.click(); reached.add(S.page); }
      }
      R.accts[u] = { role: S.role, name: a[1], land, perm, vis, menu, allBtns, reached: [...reached], min: typeof isMin === 'function' ? isMin() : null };
      logout();
    }
    return R;
  });
  res.perr = perr.slice(0, 20);
  fs.writeFileSync(out, JSON.stringify(res));
  await b.close();
})();
