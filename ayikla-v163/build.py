# v163 derleme: python3 build.py <taban.html> <çıktı.html> [dbg]
import sys
src, out = sys.argv[1], sys.argv[2]; dbg = len(sys.argv) > 3
s = open(src).read()
blk = open('/mnt/project-files/iqpark/ayikla-v163/ayikla-blok.js').read()
R = [
 # Web sitesi: Yatırımcı adımından sol menüye (Ayarlar'ın üstü)
 ("{ k: 'incentives' }, { k: 'site' }] },", "{ k: 'incentives' }] },"),
 ("const AK_SET = { k: 'users', l: 'Ayarlar' };", "const AK_SET = { k: 'users', l: 'Ayarlar' }, AK_WEB = { k: 'site' };"),
 ("const set = take(akRes(AK_SET, V));", "const web = take(akRes(AK_WEB, V)), set = take(akRes(AK_SET, V));"),
 ("AK_REC.concat(AK_REP, [AK_SET])", "AK_REC.concat(AK_REP, [AK_SET, AK_WEB])"),
 ("return { firm, home, gp, steps: S2, rec, rep, set, sim,", "return { firm, home, gp, steps: S2, rec, rep, web, set, sim,"),
 ("M.set ? akItem(M.set, 'sliders') : null);", "M.web ? akItem(M.web, NAV_ICON.site || 'globe') : null, M.set ? akItem(M.set, 'sliders') : null);"),
 ("(M.rec.length || M.rep.length || M.set)", "(M.rec.length || M.rep.length || M.web || M.set)"),
 # Bankamatik: banka karnesi ve maaş günü sekmeleri
 ("['bildirim', 'Bildirimler', open.length], ['karne', 'Banka karnesi'], ['nakit', 'Maaş günü ve kapsama', pays.filter(p => !D.sent[p.date] && tcDays(p.date) <= 7).length]]);", "['bildirim', 'Bildirimler', open.length]]);"),
 # Kümelenme: yurtdışı, bölge dışı, ulusal
 ("L = UY_CLTABS.concat([['dis', 'Bölge dışından üyeler'], ['ulusal', 'Ulusal küme kayıtları']]);", "L = UY_CLTABS.filter(x => x[0] !== 'yurtdisi');"),
 ("'Dış ticaretten ayrı modül: kümeler ve üyelik, tedarik zinciri ve tedarikçi eşleştirme, küme rehberi, yurtdışı kümeler ve bölge dışından üyeler. Rolü: Küme koordinatörü.'", "'Dış ticaretten ayrı modül: kümeler ve üyelik, tedarik zinciri ve tedarikçi eşleştirme, küme rehberi. Rolü: Küme koordinatörü.'"),
 ("t('Kümeler, zincir ve eşleştirme, küme rehberi ve yurtdışı kümeler Kümelenme modülünde.')", "t('Kümeler, zincir ve eşleştirme ve küme rehberi Kümelenme modülünde.')"),
 ("t('Kümeler, küme üyeliği, zincir ve tedarikçi eşleştirme, küme rehberi, yurtdışı kümeler, bölge dışından üyeler. Rolü: Küme koordinatörü.')", "t('Kümeler, küme üyeliği, zincir ve tedarikçi eşleştirme, küme rehberi. Rolü: Küme koordinatörü.')"),
 ("if (pi.length) add({ id: 'tanisma-' + pi.length,", "if (false && pi.length) add({ id: 'tanisma-' + pi.length,"),
 ("if (fsug && !introsOf(z).some(i => i.companyId === c.id && i.fcId === fsug.id)) add({ id: 'f-yd-'", "if (false && fsug && !introsOf(z).some(i => i.companyId === c.id && i.fcId === fsug.id)) add({ id: 'f-yd-'"),
 # Dijital altyapı: dijital olgunluk sekmesi ve kutusu
 (",\n      tile('acc', mat / 100, 'award', mat + '/100', 'Dijital olgunluk', mat < 50 ? t('Geliştirilmeli') : mat < 70 ? t('Orta') : t('İyi'), () => { S.dgTab = 'olg'; render(); })),", "),"),
 ("['dc', 'Veri merkezi'], ['olg', 'Dijital olgunluk'], ['bag', 'Bağlantı hizmeti']", "['dc', 'Veri merkezi'], ['bag', 'Bağlantı hizmeti']"),
 # Tedarik merkezi: yalnız bölge ihaleleri
 ("const [tab, seg] = v8seg('t3Tab', [['pano', 'Pano'], ['pazar', 'Bölge pazarı', T.reqs.filter(r => r.status === 'yeni').length || ''], ['ortak', 'Ortak alım', T.pools.filter(p => p.status === 'oneri' || p.status === 'teklif').length || ''], ['ihale', 'Bölge ihaleleri', t3Open(z).length || '']]);", "const [tab, seg] = v8seg('t3Tab', [['ihale', 'Bölge ihaleleri', t3Open(z).length || '']]);"),
 ("const kpi = h('div', { class: 'exk' }, exKpi('#2c8a7a', '%' + L.pct, t('Bölge içi tedarik oranı'), t('il içi') + ' %' + L.il), exKpi('#1f7fb8', String(L.ads), t('Açık pazar ilanı')), exKpi('#b7791f', money(L.deals), t('Pazarda anlaşılan iş')),\n    exKpi('#6b5bd2', money(L.save), t('Ortak alım tasarrufu')), exKpi('#8a5a2b', '%' + L.zonePo, t('Bölge satınalmasında bölge firması payı')));", "const kpi = h('div', { class: 'exk' }, exKpi('#8a5a2b', '%' + L.zonePo, t('Bölge satınalmasında bölge firması payı')));"),
 ("opHead('Tedarik merkezi', 'Bölge içi pazar, ortak alım ve bölge ihaleleri: firmalar önce bölgeden alır.')", "opHead('Bölge ihaleleri', 'Bölge yönetiminin ihaleleri bölge firmalarına da duyurulur; firmalar doğrudan teklif verir.')"),
 ("const [tab, seg] = v8seg('t3CoTab', [['pazar', 'Bölge pazarı', inc.filter(r => r.status === 'yeni').length || ''], ['ortak', 'Ortak alım', T.pools.filter(p => p.status === 'toplaniyor' && !p.joins.some(j => j.companyId === c.id)).length || ''], ['ihale', 'Bölge ihaleleri', t3Open(z).length || '']]);", "const [tab, seg] = v8seg('t3CoTab', [['ihale', 'Bölge ihaleleri', t3Open(z).length || '']]);"),
 # Ruhsat: firma kataloğundan çıkar, Tek Durak Ofis metni
 ("['Dilekçe ve evrak gönderimi', 'file', f('evrak')], ['İşyeri açma ve çalışma ruhsatı', 'building', f('ruhsat')], ", "['Dilekçe ve evrak gönderimi', 'file', f('evrak')], "),
 ("'Bölgenin verdiği ve kurumlardan alınan bütün ruhsat ve izinler tek dosyada; süreler izlenir.'", "'Kurumlardan alınan bütün ruhsat ve izinler tek dosyada; süreler izlenir.'"),
 # Mevzuat: Türkiye OSB mevzuatı yerine Özbekistan
 ("o.regs = [['Organize Sanayi Bölgeleri mevzuatı', ['Yönetim kurulu kararları yayımlandı', 'Katılımcı listesi güncel',", "o.regs = [['Özel ekonomik bölgeler mevzuatı (ZRU-604) ve bölge nizomu', ['Yönetim kurulu kararları yayımlandı', 'Katılımcı listesi güncel',"),
 # Ruhsat: yatırım zincirinden adım ve kendiliğinden açılan başvuru çıktı; Tek Durak Ofis masası bağlantıları
 ("['insaat', 'İnşaat'], ['ruhsat', 'Ruhsat'], ", "['insaat', 'İnşaat'], "),
 ("if (!openR) { const issued = has.some(r => r.st === 'ruhsat'), rec = {", "if (false && !openR) { const issued = has.some(r => r.st === 'ruhsat'), rec = {"),
 ("if (!base && V10z.rs) V10z.rs.list.forEach(", "if (false && !base && V10z.rs) V10z.rs.list.forEach("),
 ("const TD_DESK_PAGE = { ruhsat: 'ruhsat',", "const TD_DESK_PAGE = { ruhsat: 'cproj',"),
 ("egitim: 'egitim', tpark: 'tpark', ticari: 'ticari' };", "egitim: 'egitim', tpark: 'uyeler', ticari: 'ticari' };"),
 # --- 11-17 ve ek tarama (fabriq: "diğer gereksiz yerleri de çıkar", "bütün gereksizleri çıkar her adımı kontrol et")
 # Şarj: tarife, filo rezervasyonu, canlı OCPP bağlantısı
 ("['otu', 'Oturumlar ve gelir'], ['tar', 'Tarife', pend.length], ['filo', 'Filo rezervasyonu', D.rez.filter(r => r.date >= todayS).length], ['yuk', 'Trafo yükü']]", "['otu', 'Oturumlar ve gelir'], ['yuk', 'Trafo yükü']]"),
 ("w ? h('button', { class: 'small-btn', onclick: () => { st.live = !st.live;", "false && w ? h('button', { class: 'small-btn', onclick: () => { st.live = !st.live;"),
 # Rezidentler: Üyeler sekmesi Rezidentler listesinin aynısı
 ("[['uye', 'Üyeler', all.length], ['tesis', 'Tesisler', fac.length], ['kural', 'Gruplar ve modüller']]", "[['tesis', 'Tesisler', fac.length], ['kural', 'Gruplar ve modüller']]"),
 # Evraklar: InvestPark (dış portal) sekmesi ve sayısı
 (".concat(o.kind === 'zone' ? [['ip', [h('span', null, 'InvestPark bağlantısı')", ".concat(false ? [['ip', [h('span', null, 'InvestPark bağlantısı')"),
 ("o.kind === 'zone' ? kp('link', vis.filter(d => d.lk).length, 'InvestPark bağlantılı', '', 'ip') :", "false ? kp('link', vis.filter(d => d.lk).length, 'InvestPark bağlantılı', '', 'ip') :"),
 # Dış ticaret: alıcı talepleri, danışmanlık talepleri (sekme, firma kartı, pano kutusu)
 ("['alici', 'Alıcı talepleri'], ", ""),
 ("{ const _tp2 = PAGES.trade; if (_tp2) PAGES.trade = function", "{ const _tp2 = PAGES.trade; if (false && _tp2) PAGES.trade = function"),
 ("{ const _cb2 = exCardBody; exCardBody = function", "{ const _cb2 = exCardBody; if (false) exCardBody = function"),
 ("{ const _ep = exPano; exPano = function (z) { const v = _ep.apply(this, arguments);\n    try { const X = dtStats(z)", "{ const _ep = exPano; if (false) exPano = function (z) { const v = _ep.apply(this, arguments);\n    try { const X = dtStats(z)"),
 # Karbon: bölgenin beyan doğrulaması çıktı; firma beyanı doğrudan karneye girer
 ("['beyan', 'Beyanlar' + (sm.pending.length ? ' (' + sm.pending.length + ')' : '')], ", ""),
 (", card(String(sm.pending.length), 'Doğrulama bekleyen beyan', sm.pending.length ? 'warn' : '', 'beyan')),", "),"),
 ("fuel: v.fuel || DECL_FUELS[0], qty: v.qty, status: 'bekliyor', by: by", "fuel: v.fuel || DECL_FUELS[0], qty: v.qty, status: 'onay', by: by"),
 ("toast('Beyanınız çevre birimine iletildi', 'ok')", "toast('Beyanınız karbon karnenize eklendi', 'ok')"),
]
for a, b in R:
    n = s.count(a)
    assert n == 1, (n, a[:90])
    s = s.replace(a, b)
assert s.count('\nfbInit();\n') == 1
s = s.replace('\nfbInit();\n', '\n' + blk + '\nfbInit();\n')
if dbg:
    k = 'render();\n\n})();</script>'; assert s.count(k) == 1
    i = s.index(k); s = s[:i] + 'window.__E = x => eval(x);\n' + s[i:]
open(out, 'w').write(s)
print('ok', len(s))
