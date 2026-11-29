const { chromium } = require('playwright'); const fs = require('fs');
const U = 'file:///home/claude/w/' + (process.argv[2] || 'dbg.html');
const RX = /hokim|viloyat|vitrin|bakanl|auksion|direksiyon|devlet|kamu kurum|\bil yatırım|\bilin\b|\bil düzeyi|valilik|\bmahalla|xokim/i;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('dialog', d => d.dismiss());
  await p.goto(U); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(800);
  const hits = {}; const add = (where, txt) => txt.split('\n').forEach(l => { if (RX.test(l)) { const k = l.trim().slice(0, 160); (hits[k] = hits[k] || new Set()).add(where); } });
  // login ekranı, Operatör sürümü
  await p.evaluate(() => { __D.setEdition('op'); __D.S.view = 'login'; __D.render(); }); await p.waitForTimeout(500);
  console.log('edition', await p.evaluate(() => __D.ED)); add('login', await p.locator('body').innerText());
  await p.screenshot({ path: 'shots/oplogin.png' });
  await p.evaluate(() => { __D.S.view = 'public'; __D.render(); }); await p.waitForTimeout(500); add('public', await p.locator('body').innerText());
  await p.evaluate(() => { __D.S.view = 'public'; __D.S.pubZone = 'E'; __D.render(); }); await p.waitForTimeout(500); add('publicE', await p.locator('body').innerText());
  for (const a of await p.locator('nav a, header a, .sitenav button, header button').all()) { try { await a.click({ timeout: 500 }); await p.waitForTimeout(150); add('publicE+', await p.locator('body').innerText()); } catch (e) {} }
  const users = await p.evaluate(() => __D.S.db.users.filter(u => ['E', 'F'].includes(u.zone) || u.role === 'operator' || /^co_/.test(u.role)).map(u => u.username || u.id));
  console.log('users', users.length, users.join(','));
  for (const u of users) {
    await p.goto(U + '#' + u + '~x'); await p.reload(); await p.waitForTimeout(900);
    const pages = await p.evaluate(() => __D.NAV.filter(n => { try { return __D.can(n[2], 'r'); } catch (e) { return false; } }).map(n => n[1]));
    const ed = await p.evaluate(() => __D.ED); if (ed !== 'op') { console.log('NOT OP', u, ed); continue; }
    for (const pg of pages) {
      await p.evaluate(pg => { __D.S.page = pg; __D.render(); }, pg); await p.waitForTimeout(150);
      add(u + ':' + pg, await p.locator('body').innerText());
      const n = await p.locator('.minseg button').count();
      for (let i = 1; i < n; i++) { try { await p.locator('.minseg button').nth(i).click({ timeout: 1000 }); await p.waitForTimeout(120); add(u + ':' + pg + '#' + i, await p.locator('body').innerText()); } catch (e) {} }
    }
  }
  const out = Object.entries(hits).map(([k, v]) => k + '  <<  ' + [...v].slice(0, 4).join(' | ') + (v.size > 4 ? ' +' + (v.size - 4) : ''));
  fs.writeFileSync('sweep.txt', out.join('\n')); console.log(out.length, 'hits'); console.log(errs.slice(0, 5).join('\n')); await b.close(); })();
