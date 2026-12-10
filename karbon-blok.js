// ===== v158 · 10.12.2026 · Karbon ve çevre modülü demoda açık (fabriq "evet") =====
// Saha 1 ve Saha 2'de karbon lisansı bir kez açılır. Platform hesabı sonradan kapatırsa yeniden açılmaz (db.v158carb).
function v158Migrate(db) { try {
  if (!db || !db.zones || db.v158carb) return;
  ['E', 'F'].forEach(c => { const z = db.zones[c]; if (!z || !z.settings) return;
    z.settings.carbon = true;
    if (!z.carbon && typeof seedCarbon === 'function') seedCarbon(z);
    z.moduleRequests = (z.moduleRequests || []).filter(r => r.module !== 'carbon'); });
  db.v158carb = 1;
} catch (e) { /* sessiz */ } }
try { v158Migrate(S.db); } catch (e) { /* sessiz */ }
{ const _dl158 = doLogin; doLogin = function (un, pw) { try { v158Migrate(S.db); } catch (x) { /* sessiz */ } const e = _dl158(un, pw); try { v158Migrate(S.db); } catch (x) { /* sessiz */ } return e; }; }
// Derin bağ: #kullanici~carbon (karbon lisansı yukarıda açıldığı için burada yeniden uygulanır)
try { const pg = ((window.location && window.location.hash) || '').split('~')[1]; if (S.view === 'app' && pg === 'carbon' && can('carbon', 'r')) S.page = 'carbon'; } catch (e) { /* sessiz */ }
