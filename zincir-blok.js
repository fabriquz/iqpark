// ===== Yatırım zinciri · v148 =====
// Başvuru → parsel → sözleşme → inşaat → ruhsat → abonelik → aidat ve fatura tek akış. Her adımın durumu kendi modülünün verisinden okunur;
// bir ekranda yapılan iş zincirdeki öteki ekranlarda kendiliğinden görünür. Eksik halkalar (inşaat kabulü → ruhsat, bağlantı → ilk aidat) kendiliğinden açılır.
const ZC_STEPS = [['basvuru', 'Başvuru'], ['parsel', 'Parsel'], ['sozlesme', 'Sözleşme'], ['insaat', 'İnşaat'], ['ruhsat', 'Ruhsat'], ['abonelik', 'Abonelik'], ['odeme', 'Aidat ve fatura']];
const zcApp = (z, c) => z.applications.filter(a => a.company === c.name).pop() || null;
const zcIns = (z, c) => { try { return insS(z).list.filter(p => p.companyId === c.id); } catch (e) { return []; } };
const zcRs = (z, c) => { try { return rsS(z).list.filter(r => r.companyId === c.id); } catch (e) { return []; } };
const zcDue = (z, c) => { try { return duS(z).items.filter(i => i.companyId === c.id); } catch (e) { return []; } };
const ZC_PRE = ['parsel_teklif', 'tahsis', 'sozlesme', 'sozlesme_onay'];
// Bir firmanın zinciri: her adım { k, st: 'ok' | 'cur' | 'late' | 'wait' | 'na' | 'bad', txt, go }
function zcChain(z, c) {
  const firm = S.role === 'company', inv = S.role === 'investor', st = c.stage || 'tamam', pre = ZC_PRE.indexOf(st), kind = coKind(c), out = {};
  const a = zcApp(z, c);
  out.basvuru = a ? (a.status === 'approved' ? ['ok', 'Onaylandı'] : a.status === 'rejected' ? ['bad', 'Reddedildi'] : ['cur', APP_ST[a.status]]) : ['ok', 'Kayıtlı firma'];
  const p = c.parcelId ? parcelOf(z, c.parcelId) : null, rp = z.parcels.find(x => x.reservedFor === c.id);
  out.parsel = p && pre < 0 || p && pre >= 2 ? ['ok', p.code] : st === 'tahsis' ? ['cur', 'Tahsis onayında' + (rp ? ' · ' + rp.code : '')] : st === 'parsel_teklif' ? ['cur', 'Öneri bekliyor'] : p ? ['ok', p.code] : ['wait', '—'];
  const k = z.contracts.filter(x => x.companyId === c.id), ka = k.find(x => x.status === 'active');
  out.sozlesme = ka ? ['ok', ka.end ? 'Bitiş ' + ka.end : 'Yürürlükte'] : st === 'sozlesme' ? ['cur', 'Taslak bekliyor'] : st === 'sozlesme_onay' ? ['cur', 'Onay bekliyor'] : pre >= 0 ? ['wait', '—'] : k.length ? ['ok', 'Var'] : ['na', 'Kayıt yok'];
  const ins = zcIns(z, c), insA = ins.find(x => insCur(x)), insD = ins.filter(x => !insCur(x));
  out.insaat = insA ? [insLate(insA) ? 'late' : 'cur', insStepLabel(insCur(insA)[0]) + (insCur(insA)[0] === 'santiye' ? ' · %' + (insA.progress || 0) : '')] : insD.length ? ['ok', 'Kabul edildi'] : (kind === 'bina' || kind === 'devir') ? ['na', 'Hazır bina'] : pre >= 0 ? ['wait', '—'] : ['na', 'Proje yok'];
  const rs = zcRs(z, c).slice().sort((x, y) => String(y.at).localeCompare(String(x.at))), rsA = rs.find(r => rsOpen(r)), rsOk = rs.find(r => r.st === 'ruhsat');
  out.ruhsat = rsA ? [rsLate(rsA) || rsA.st === 'eksik' ? 'late' : 'cur', RS_ST[rsA.st][0]] : rsOk ? ['ok', rsOk.no || 'Verildi'] : rs.length && rs[0].st === 'red' ? ['bad', 'Reddedildi'] : ['wait', '—'];
  const subs = z.subs.filter(x => x.companyId === c.id), conns = (z.conns || []).filter(x => x.companyId === c.id), bill = !!(z.settings && z.settings.billing);
  out.abonelik = st === 'baglanti' ? ['cur', 'Bağlantı bekliyor'] : st === 'sayac' && bill ? ['cur', 'Sayaç bekliyor'] : subs.length || conns.length ? ['ok', (subs.length + conns.length) + ' hizmet'] : liveCo(c, z) ? ['ok', 'Bağlı'] : ['wait', '—'];
  const du = zcDue(z, c), rem = du.reduce((x, i) => x + duRem(i), 0), late = du.filter(i => duRem(i) > 0 && duDays(i) > 0), inv0 = bill ? (z.invoices || []).filter(f => subs.some(s => s.id === f.subId)) : [];
  out.odeme = late.length ? ['late', 'Geciken ' + money2(late.reduce((x, i) => x + duRem(i), 0))] : rem > 0 ? ['cur', 'Açık ' + money2(rem)] : du.length || inv0.length ? ['ok', 'Borcu yok'] : ['wait', '—'];
  const go = {
    basvuru: firm || inv ? (inv ? 'invest' : null) : 'applications', parsel: firm ? 'mycompany' : inv ? 'invest' : 'onboarding', sozlesme: firm ? 'mydocs' : inv ? 'invest' : 'contracts',
    insaat: firm ? 'myconst' : inv ? 'invconst' : 'cproj', ruhsat: firm ? (NAV.some(n => n[1] === 'myizin') ? 'myizin' : 'myruhsat') : 'ruhsat', abonelik: firm ? 'myenergy' : (bill ? 'billing' : 'energy'), odeme: firm ? 'mydues' : (bill ? 'billing' : 'dues') };
  return ZC_STEPS.map(s => { const o = out[s[0]], pg = go[s[0]], nv = pg && NAV.find(n => n[1] === pg);
    const ok = nv && can(nv[2], 'r');
    return { k: s[0], label: s[1], st: o[0], txt: o[1], go: ok ? () => { S.page = pg; S.sel = null;
      if (s[0] === 'insaat' && pg === 'cproj' && (insA || insD[0])) S.insOpen = (insA || insD[0]).id;
      if (s[0] === 'ruhsat' && pg === 'ruhsat' && (rsA || rsOk)) S.rsOpen = (rsA || rsOk).id;
      if (s[0] === 'odeme' && pg === 'dues') { S.duCo = c.id; S.duTab = 'eks'; }
      render(); } : null }; });
}
const ZC_ICO = { ok: '✓', cur: '●', late: '!', wait: '', na: '–', bad: '×' };
function zcStrip(z, c, opts) {
  if (!c) return null; const L = zcChain(z, c), cur = L.find(x => x.st === 'cur' || x.st === 'late');
  return h('section', { class: 'zcstrip', 'aria-label': 'Yatırım zinciri' }, h('div', { class: 'zchd' }, h('b', null, 'Yatırım zinciri'), opts && opts.name ? h('span', { class: 'notr' }, ' · ' + c.name) : null,
      h('span', { class: 'small muted' }, cur ? ' · ' + t('Şu an') + ': ' + t(cur.label) : ' · ' + t('Bütün adımlar tamam'))),
    h('ol', null, L.map((s, i) => h('li', { class: 'zc-' + s.st }, h(s.go ? 'button' : 'div', { type: s.go ? 'button' : null, class: 'zcb', onclick: s.go, title: s.go ? t('Ekranı aç') + ': ' + t(s.label) : null },
      h('span', { class: 'zcn', 'aria-hidden': 'true' }, ZC_ICO[s.st] || String(i + 1)), h('span', { class: 'zct', title: t(s.label) + ': ' + t(s.txt) }, h('b', null, s.label), h('small', { class: /^[A-Z]{1,4}[-0-9]/.test(s.txt) ? 'notr' : null }, s.txt)))))));
}
// ----- Zincir sayfası: yerleşimdeki ve inşaatı, ruhsatı ya da borcu açık firmalar tek tabloda
function zincirPage() {
  const z = Z(), all = S.zcAll, cos = z.companies.filter(c => c.status === 'active' || ZC_PRE.indexOf(c.stage) >= 0);
  const rows = cos.map(c => ({ c, L: zcChain(z, c) })).filter(r => all || r.L.some(s => (s.st === 'cur' && s.k !== 'odeme') || s.st === 'late' || s.st === 'bad'));
  rows.sort((a, b) => b.L.filter(s => s.st === 'late').length - a.L.filter(s => s.st === 'late').length || a.L.findIndex(s => s.st !== 'ok' && s.st !== 'na') - b.L.findIndex(s => s.st !== 'ok' && s.st !== 'na'));
  const cnt = k => rows.filter(r => r.L.some(s => s.k === k && ((s.st === 'cur' && k !== 'odeme') || s.st === 'late'))).length;
  const cell = s => h('td', { class: 'zcc zc-' + s.st }, h(s.go ? 'button' : 'span', { type: s.go ? 'button' : null, class: 'zcb', onclick: s.go }, h('span', { class: 'zcn', 'aria-hidden': 'true' }, ZC_ICO[s.st] || ''), h('small', { class: /^[A-Z]{1,4}[-0-9]/.test(s.txt) ? 'notr' : null }, s.txt)));
  return h('div', null, h('h2', null, 'Yatırım zinciri'),
    h('p', { class: 'muted small' }, 'Başvurudan ilk aidata kadar her firmanın nerede olduğu tek tabloda. Her hücre kendi modülünün verisinden okunur; o ekranda yapılan iş burada kendiliğinden görünür. Hücreye basınca ilgili kayıt açılır.'),
    h('div', { class: 'zcsum' }, ZC_STEPS.map(s => h('div', null, h('b', null, String(cnt(s[0]))), h('span', { class: 'small muted' }, s[0] === 'odeme' ? 'Geciken aidat' : s[1])))),
    h('div', { class: 'toolbar' }, h('span', { class: 'small muted' }, rows.length + ' ' + t('firma')), h('button', { type: 'button', class: 'small-btn', 'aria-pressed': all ? 'true' : 'false', onclick: () => { S.zcAll = !all; render(); } }, all ? 'Yalnız açık zincirler' : 'Bütün firmalar (zinciri tamamlananlar dahil)')),
    rows.length ? h('div', { class: 'tablewrap zcwrap' }, h('table', { class: 'zctab' }, h('thead', null, h('tr', null, h('th', null, 'Firma'), ZC_STEPS.map(s => h('th', null, s[1])))),
      h('tbody', null, rows.slice(0, 120).map(r => h('tr', null, h('td', null, h('b', { class: 'notr' }, r.c.name), h('div', { class: 'small muted' }, r.c.activity || '')), r.L.map(cell)))))) : h('p', { class: 'muted' }, 'Zinciri açık firma yok.'),
    h('p', { class: 'small muted sp' }, 'Kendiliğinden açılan halkalar: inşaatın kabulü ya da hazır binada sözleşme onayı işyeri uygunluk başvurusunu açar (yer ve kullanma izni belgeleri işaretli gelir); hizmet bağlantısı açılınca o ayın aidat tahakkuku firma ekstresine düşer. Her adımda ilgili kişiye bildirim gider.'));
}
{ const i = NAV.findIndex(n => n[1] === 'onboarding'); NAV.splice(i < 0 ? NAV.length : i + 1, 0, ['Yatırım ve yerleşim', 'zincir', 'onboarding', 'Yatırım zinciri']); NAV_ICON.zincir = 'flow'; PAGES.zincir = zincirPage; }
{ const _mo = menuOK; menuOK = function (page) { return page === 'zincir' ? _mo('onboarding') : _mo(page); }; }
if (typeof YP_GROUPS !== 'undefined') { const g = YP_GROUPS.find(x => x[0] === 'Yatırım ve yerleşim'); if (g && g[1].indexOf('zincir') < 0) { g[1].splice(g[1].indexOf('onboarding') + 1, 0, 'zincir'); g[1].forEach((k, i) => { YP_KEY2G[k] = [g[0], YP_GROUPS.indexOf(g), i]; }); }
  const m = ['onboarding', 'zincir']; YP_MERGE.push(m); m.forEach(k => { YP_KEY2M[k] = m; }); }
// ----- Kendiliğinden açılan halkalar (her çizimde, yalnız eksik olanı ekler)
function zcSync(z) {
  if (!z || !z.companies || !z.applications) return; let ch = false; const base = !z.zcBase; if (base) { z.zcBase = todayS; ch = true; try { insS(z); } catch (e) { /* sessiz */ } }
  const V9z = typeof V9 === 'function' ? V9(z) : null, V10z = V10(z);
  z.companies.forEach(c => { if (c.status !== 'active') return; const kind = coKind(c);
    // 1 · İnşaat kabulü (ya da hazır binada sözleşme) → işyeri uygunluk başvurusu
    const insDone = V9z && V9z.ins ? V9z.ins.list.filter(p => p.companyId === c.id && (p.steps.kabul || {}).st === 'onay' && !p.zcRs) : [];
    const stReady = !c.zcRs && ['baglanti', 'sayac'].indexOf(c.stage) >= 0, iskanReady = stReady && (kind !== 'bina' && kind !== 'devir');
    if (base) { insDone.forEach(p => { p.zcRs = true; }); if (stReady) c.zcRs = true; return; }
    if (insDone.length || stReady) { const D = rsS(z), has = D.list.filter(r => r.companyId === c.id), openR = has.find(r => rsOpen(r));
      insDone.forEach(p => { p.zcRs = true; }); c.zcRs = true; ch = true;
      const hasIskan = !!(insDone.length || (c.build && c.build.iskanNo) || kind === 'bina' || kind === 'devir');
      if (!openR) { const issued = has.some(r => r.st === 'ruhsat'), rec = { id: 'RS-' + (z.seq++), companyId: c.id, kind: issued ? 'degisiklik' : 'yeni', risk: /kimya|boya|döküm|plastik|metal/i.test(String(c.activity || '')) ? 'yuksek' : 'orta', activity: String(c.activity || '—'), area: (insDone[0] && insDone[0].area) || (c.build && c.build.area) || (c.parcelId && parcelOf(z, c.parcelId) ? Math.round(parcelOf(z, c.parcelId).area * 0.45) : 0), at: todayS, st: 'belge', docs: hasIskan ? { yer: true, iskan: true } : { yer: true }, insp: null, auto: true,
          log: [{ at: todayS, who: 'Platform', text: insDone.length || (c.build && c.build.iskanNo) ? 'İnşaat kabulünden kendiliğinden açıldı; yer ve kullanma izni belgeleri işaretli' : hasIskan ? 'Sözleşme onayından kendiliğinden açıldı; yer ve kullanma izni belgeleri işaretli' : 'Altyapı bağlantısı aşamasında kendiliğinden açıldı; yer belgesi işaretli' }] };
        D.list.push(rec); notify(z, 'Platform', c.id, rsName() + ' başvurunuz açıldı (' + rec.id + '). Zincirden gelen belgeler işaretli; kalan belgeleri yükleyin.');
        audit('create', 'ruhsat ' + rec.id, c.name + ': yatırım zincirinden kendiliğinden açıldı'); } } });
  // 2 · Hizmet bağlantısı açıldı → o ayın aidatı ekstreye düşer
  if (!base && z.du && z.du.items) { const cur = monthKey(0); const need = duPayers(z).filter(c => !c.zcDu && (z.subs.some(s => s.companyId === c.id) || (z.conns || []).some(s => s.companyId === c.id)) && !z.du.items.some(i => i.companyId === c.id && i.period === cur));
    if (need.length) { duAccrue(z, z.du, cur, true); need.forEach(c => { c.zcDu = true; notify(z, 'Platform', c.id, monthLabel(cur) + ' aidat tahakkuku ekstrenize eklendi. Son ödeme ' + cur + '-20.'); }); ch = true; } }
  // 3 · Ruhsat verildi → firmaya ve abone birimine haber
  if (!base && V10z.rs) V10z.rs.list.forEach(r => { if (r.st === 'ruhsat' && r.auto && !r.zcN) { r.zcN = true; ch = true; const c = coOf(z, r.companyId); if (c) notify(z, 'Platform', c.id, rsName() + ' verildi (' + (r.no || r.id) + '). ' + (c.stage === 'baglanti' ? 'Altyapı bağlantısı sırada.' : 'Zincirin sonraki adımı açık.')); } });
  return ch;
}
{ const _r = render; render = function () { try { if (S.view === 'app' && S.db && S.zone && S.db.zones[S.zone] && !(typeof isPlatform === 'function' && isPlatform())) zcSync(S.db.zones[S.zone]); } catch (e) { if (window.console) console.warn('zincir', e); } return _r.apply(this, arguments); }; }
// ----- Zincir şeridi ilgili ekranlarda
const ZC_AT = {
  mycompany: () => S.companyId, myconst: () => S.companyId, myruhsat: () => S.companyId, myizin: () => S.companyId, mydues: () => S.companyId, mytdo: () => S.companyId,
  invest: () => { try { const u = invUser(); return u && u.companyId; } catch (e) { return null; } }, invconst: () => { try { const u = invUser(); return u && u.companyId; } catch (e) { return null; } },
  cproj: () => { if (!S.insOpen) return null; const p = (V9(Z()).ins || { list: [] }).list.find(x => x.id === S.insOpen); return p && p.companyId; },
  ruhsat: () => { if (!S.rsOpen) return null; const r = (V10(Z()).rs || { list: [] }).list.find(x => x.id === S.rsOpen); return r && r.companyId; },
  dues: () => S.duTab === 'eks' && S.duCo ? S.duCo : null };
{ const _sh = shell; shell = function () { const v = _sh.apply(this, arguments);
  try { const f = ZC_AT[S.page], id = f && f(), z = Z(), c = id && coOf(z, id); if (c) { const m = v.querySelector('main.main'); if (m) { const tb = m.querySelector(':scope > .yptabs'); m.insertBefore(zcStrip(z, c, { name: S.role !== 'company' }), tb ? tb.nextSibling : m.firstChild); } } } catch (e) { if (window.console) console.warn('zincir', e); }
  return v; }; }
{ const st = document.createElement('style'); st.textContent = '.zcstrip { border: 1px solid var(--line); border-radius: 12px; padding: .55rem .7rem; margin: 0 0 1rem; background: var(--surface); } .zcstrip .zchd { font-size: .86rem; margin-bottom: .45rem; }'
  + ' .zcstrip ol { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: .3rem; } .zcstrip li { min-width: 0; position: relative; }'
  + ' .zcstrip .zcb { display: flex; gap: .4rem; align-items: flex-start; width: 100%; text-align: left; background: transparent; border: 0; padding: .3rem .25rem; border-radius: 8px; color: inherit; font: inherit; min-width: 0; } .zcstrip button.zcb:hover { background: var(--surface2); }'
  + ' .zcn { flex: none; width: 1.45rem; height: 1.45rem; border-radius: 50%; display: grid; place-items: center; font-size: .72rem; font-weight: 700; border: 2px solid var(--line); color: var(--muted); background: var(--surface); }'
  + ' .zct { min-width: 0; display: flex; flex-direction: column; } .zct b { font-size: .8rem; } .zct small, .zcc small { font-size: .74rem; color: var(--muted); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }'
  + ' .zc-ok .zcn { background: var(--ok); border-color: var(--ok); color: #fff; } .zc-cur .zcn { border-color: var(--info); color: var(--info); } .zc-late .zcn { border-color: var(--bad); background: var(--bad); color: #fff; } .zc-bad .zcn { border-color: var(--bad); color: var(--bad); } .zc-na .zcn { border-style: dashed; }'
  + ' .zc-cur .zct small, .zcc.zc-cur small { color: var(--info); } .zc-late .zct small, .zcc.zc-late small { color: var(--bad); font-weight: 600; }'
  + ' .zcsum { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: .4rem; margin: .4rem 0 .8rem; } .zcsum > div { border: 1px solid var(--line); border-radius: 10px; padding: .45rem .55rem; display: flex; flex-direction: column; } .zcsum b { font-size: 1.15rem; }'
  + ' .zctab td.zcc .zcb { display: flex; gap: .35rem; align-items: center; background: transparent; border: 0; padding: .15rem; color: inherit; font: inherit; text-align: left; max-width: 11rem; } .zctab td.zcc .zcn { width: 1.2rem; height: 1.2rem; font-size: .65rem; } .zctab td.zcc button.zcb:hover { text-decoration: underline; }'
  + ' @media (max-width: 760px) { .zcstrip ol { grid-template-columns: none; grid-auto-flow: column; grid-auto-columns: 8.5rem; overflow-x: auto; } .zcsum { grid-template-columns: repeat(4, minmax(0, 1fr)); } }';
  document.head.appendChild(st); }
{ const TRZ = {
  'Yatırım zinciri': ['Investment chain', 'Инвестиционная цепочка', 'Investitsiya zanjiri'],
  'Aidat ve fatura': ['Dues and invoices', 'Взносы и счета', 'Aʼzolik badali va hisob'],
  'Şu an': ['Now', 'Сейчас', 'Hozir'], 'Bütün adımlar tamam': ['All steps complete', 'Все шаги выполнены', 'Barcha qadamlar bajarildi'],
  'Kayıtlı firma': ['Registered company', 'Зарегистрированная компания', 'Roʻyxatdagi kompaniya'], 'Öneri bekliyor': ['Awaiting proposal', 'Ожидает предложения', 'Taklif kutilmoqda'],
  'Tahsis onayında': ['Allocation pending', 'На утверждении выделения', 'Ajratish tasdiqlanmoqda'], 'Taslak bekliyor': ['Draft pending', 'Ожидает проекта', 'Loyiha kutilmoqda'], 'Onay bekliyor': ['Awaiting approval', 'Ожидает утверждения', 'Tasdiq kutilmoqda'],
  'Yürürlükte': ['In force', 'Действует', 'Amalda'], 'Kayıt yok': ['No record', 'Нет записи', 'Yozuv yoʻq'], 'Kabul edildi': ['Accepted', 'Принято', 'Qabul qilindi'], 'Hazır bina': ['Ready building', 'Готовое здание', 'Tayyor bino'], 'Yok': ['None', 'Нет', 'Yoʻq'],
  'Verildi': ['Issued', 'Выдано', 'Berildi'], 'Bağlantı bekliyor': ['Connection pending', 'Ожидает подключения', 'Ulanish kutilmoqda'], 'Sayaç bekliyor': ['Meter pending', 'Ожидает счётчика', 'Hisoblagich kutilmoqda'], 'Bağlı': ['Connected', 'Подключено', 'Ulangan'],
  'Borcu yok': ['No debt', 'Нет долга', 'Qarzi yoʻq'], 'Geciken': ['Overdue', 'Просрочено', 'Kechikkan'], 'Açık': ['Open', 'Открыто', 'Ochiq'], 'hizmet': ['services', 'услуг', 'xizmat'], 'Bitiş': ['Ends', 'Окончание', 'Tugash'],
  'Başvurudan ilk aidata kadar her firmanın nerede olduğu tek tabloda. Her hücre kendi modülünün verisinden okunur; o ekranda yapılan iş burada kendiliğinden görünür. Hücreye basınca ilgili kayıt açılır.': ['Where each company stands, from application to first dues, in one table. Each cell reads its own module’s data, so work done on that screen shows here automatically. Click a cell to open the record.', 'Где находится каждая компания — от заявки до первого взноса — в одной таблице. Каждая ячейка читает данные своего модуля: работа на том экране сразу видна здесь. Нажмите на ячейку, чтобы открыть запись.', 'Har bir kompaniya arizadan birinchi badalgacha qayerda ekani bitta jadvalda. Har bir katak oʻz modulining maʼlumotidan oʻqiladi; oʻsha ekranda qilingan ish bu yerda avtomatik koʻrinadi. Yozuvni ochish uchun katakni bosing.'],
  'Bütün firmalar (zinciri tamamlananlar dahil)': ['All companies (including completed chains)', 'Все компании (включая завершённые)', 'Barcha kompaniyalar (yakunlanganlar ham)'],
  'Geciken aidat': ['Overdue dues', 'Просроченные взносы', 'Kechikkan badallar'], 'Yalnız açık zincirler': ['Open chains only', 'Только незавершённые', 'Faqat ochiq zanjirlar'],
  'Zinciri açık firma yok.': ['No company with an open chain.', 'Нет компаний с незавершённой цепочкой.', 'Zanjiri ochiq kompaniya yoʻq.'],
  'Kendiliğinden açılan halkalar: inşaatın kabulü ya da hazır binada sözleşme onayı işyeri uygunluk başvurusunu açar (yer ve kullanma izni belgeleri işaretli gelir); hizmet bağlantısı açılınca o ayın aidat tahakkuku firma ekstresine düşer. Her adımda ilgili kişiye bildirim gider.': ['Links that open by themselves: construction acceptance, or contract approval for a ready building, opens the workplace compliance application (site and occupancy documents come pre-checked); once services are connected, that month’s dues land on the company statement. Each step notifies the person concerned.', 'Звенья, открывающиеся сами: приёмка строительства или утверждение договора на готовое здание открывает заявку на соответствие рабочего места (документы о месте и вводе отмечены); после подключения услуг начисление взноса за месяц попадает в выписку компании. На каждом шаге уведомляется ответственный.', 'Oʻzi ochiladigan halqalar: qurilish qabuli yoki tayyor binada shartnoma tasdigʻi ish joyi muvofiqlik arizasini ochadi (joy va foydalanish ruxsati hujjatlari belgilangan holda keladi); xizmatlar ulangach, oʻsha oy badali kompaniya koʻchirmasiga tushadi. Har qadamda masʼul shaxsga bildirishnoma boradi.'],
  'Sözleşme onayından kendiliğinden açıldı; yer belgesi işaretli': ['Opened automatically from contract approval; site document checked', 'Открыто автоматически после утверждения договора; документ о месте отмечен', 'Shartnoma tasdigʻidan avtomatik ochildi; joy hujjati belgilangan'],
  'Sözleşme onayından kendiliğinden açıldı; yer ve kullanma izni belgeleri işaretli': ['Opened automatically from contract approval; site and occupancy documents checked', 'Открыто автоматически после утверждения договора; документы о месте и вводе отмечены', 'Shartnoma tasdigʻidan avtomatik ochildi; joy va foydalanish ruxsati hujjatlari belgilangan'],
  'Altyapı bağlantısı aşamasında kendiliğinden açıldı; yer belgesi işaretli': ['Opened automatically at the utility connection stage; site document checked', 'Открыто автоматически на этапе подключения; документ о месте отмечен', 'Ulanish bosqichida avtomatik ochildi; joy hujjati belgilangan'],
  'İnşaat kabulünden kendiliğinden açıldı; yer ve kullanma izni belgeleri işaretli': ['Opened automatically from construction acceptance; site and occupancy documents checked', 'Открыто автоматически после приёмки строительства; документы о месте и вводе отмечены', 'Qurilish qabulidan avtomatik ochildi; joy va foydalanish ruxsati hujjatlari belgilangan']
}; Object.keys(TRZ).forEach(k => { if (!I18N[k]) I18N[k] = TRZ[k]; }); if (typeof TC !== 'undefined' && TC.clear) TC.clear(); }
