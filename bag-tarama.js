// node crawl.js <file> <shard> <nshards> [maxEl]
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const [file, shard, nsh, maxEl] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const perr = []; p.on('pageerror', e => perr.push(e.message)); p.on('dialog', d => d.dismiss().catch(() => {}));
  await p.addInitScript(() => { window.print = () => {}; window.open = () => null; });
  await p.goto('file://' + require('path').resolve(file)); await p.waitForTimeout(2500);
  const accts = await p.evaluate(() => { const D = window.__D, out = []; D.DEMO_ACCOUNTS.forEach(a => { const e = D.doLogin(a[0], D.DEMO_PASS); if (!e) { out.push(a[0]); D.logout(); } }); return out; });
  const mine = accts.filter((a, i) => i % +nsh === +shard);
  const res = { accts: accts.length, mine, pages: 0, clicks: 0, renderErr: [], redir: [], perr: [], ovf: [], empty: [], noicon: [] };
  for (const u of mine) {
    const r = await p.evaluate(async ([u, maxEl]) => {
      const D = window.__D, S = D.S, out = { pages: 0, clicks: 0, renderErr: [], redir: [], ovf: [], empty: [], noicon: [] };
      const BAD = /sil|imha|sıfırla|çıkış|indir|csv|pdf|yazdır|parola|iptal et|kaldır|reddet|demoyu|turu başlat|dışa aktar|export|download|print|delete|logout/i;
      D.doLogin(u, D.DEMO_PASS); D.render();
      const pages = D.NAV.filter(n => D.can(n[2], 'r') && D.menuOK(n[1])).map(n => n[1]);
      const snap = JSON.stringify(S.db);
      const closeAll = () => { document.querySelectorAll('dialog[open]').forEach(d => { try { d.close(); } catch (e) {} d.remove(); }); document.querySelectorAll('.modal,.overlay,.drawer.open').forEach(d => d.remove()); };
      for (const pg of pages) {
        const open = () => { S.page = pg; S.sel = null; D.redir.length = 0; try { D.render(); } catch (e) { out.renderErr.push([u, pg, 'throw ' + e.message]); } };
        open(); out.pages++;
        if (D.redir.length) out.redir.push([u, 'menu', pg, D.redir[0][1]]);
        const main = document.querySelector('main.main'); if (!main) { out.renderErr.push([u, pg, 'no main']); continue; }
        const er = main.querySelector('.msg.err'); if (er && /çizilemedi/.test(er.textContent)) out.renderErr.push([u, pg, er.textContent.slice(0, 160)]);
        if (main.textContent.trim().length < 40) out.empty.push([u, pg]);
        if (document.documentElement.scrollWidth - innerWidth > 0) out.ovf.push([u, pg]);
        if (!D.NAV_ICON[pg]) out.noicon.push(pg);
        const sel = 'button, a, [role=tab], .card, tr.evr, summary';
        const n = Math.min(+maxEl || 50, main.querySelectorAll(sel).length);
        for (let i = 0; i < n; i++) {
          open(); const m = document.querySelector('main.main'); if (!m) break; const el = m.querySelectorAll(sel)[i]; if (!el) break;
          const tx = (el.textContent || '').trim().slice(0, 50); if (BAD.test(tx) || el.disabled) continue;
          D.redir.length = 0; out.clicks++;
          try { el.click(); } catch (e) { out.renderErr.push([u, pg, 'click "' + tx + '": ' + e.message]); }
          await new Promise(r => setTimeout(r, 0));
          if (D.redir.length) out.redir.push([u, pg, tx, D.redir[0][1]]);
          const m2 = document.querySelector('main.main'), e2 = m2 && m2.querySelector('.msg.err');
          if (e2 && /çizilemedi/.test(e2.textContent)) out.renderErr.push([u, pg + ' > ' + tx + ' > ' + S.page, e2.textContent.slice(0, 160)]);
          if (S.view !== 'app') { D.doLogin(u, D.DEMO_PASS); }
          closeAll();
        }
        try { S.db = JSON.parse(snap); } catch (e) {}
      }
      D.logout(); return out;
    }, [u, maxEl]).catch(e => ({ pages: 0, clicks: 0, renderErr: [[u, '-', 'EVAL ' + e.message.slice(0, 200)]], redir: [], ovf: [], empty: [], noicon: [] }));
    res.pages += r.pages; res.clicks += r.clicks; ['renderErr', 'redir', 'ovf', 'empty', 'noicon'].forEach(k => res[k].push(...r[k]));
    perr.splice(0).forEach(m => res.perr.push([u, m.slice(0, 200)]));
    console.log(u, r.pages, r.clicks, r.renderErr.length, r.redir.length);
  }
  fs.writeFileSync('crawl-' + shard + '.json', JSON.stringify(res, null, 1));
  await b.close();
})();
