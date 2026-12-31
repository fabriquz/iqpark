// node e2e.js <html>: S1 akışları
const{chromium}=require('playwright');setTimeout(()=>{console.log('zaman');process.exit(1)},110000).unref();(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});p.setDefaultTimeout(4000);const er=[];p.on('pageerror',e=>er.push(e.message));p.on('console',m=>{if(['error','warning'].includes(m.type()))er.push(m.text())});
let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log((c?'✓ ':'✗ ')+n+(c?'':' → '+JSON.stringify(x)))};
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(600);
const go=(u,pg)=>p.evaluate(([u,pg])=>{const S=__E('S');__E('doLogin')(u,__E('DEMO_PASS'));if(pg)S.page=pg;__E('render')()},[u,pg]);const E=x=>p.evaluate(x=>__E(x),x);const dlg=()=>p.locator('dialog[open]').last();
// 1 firma elektrik arızası
await go('firma.e','mycompany');await p.evaluate(()=>[...document.querySelectorAll('main button')].find(b=>/Arıza bildir/.test(b.textContent)).click());await dlg().locator('select').first().selectOption('electric');await dlg().locator('textarea').first().fill('Elektrik panosunda kıvılcım');await dlg().locator('button.primary').click();await p.waitForTimeout(300);
let r=await E(`(()=>{const z=S.db.zones.E,f=z.faults[0],w=z.orders.find(o=>o.id===f.orderId);return{f:[f.kind,f.status,f.channel],w:w&&[w.team,w.status,w.priority],dy:w&&z.dy[w.id],tr:w&&z.fld.trail[w.id],au:S.db.audit.slice(0,4).map(a=>[a.role,a.entity,a.detail])}})()`);
ok('firma arızası Ekip-1e gitti',r.f[1]==='atandi'&&r.w&&r.w[0]==='Ekip-1'&&r.w[1]==='atandi',r);ok('dayanak arıza kaydı',r.dy&&r.dy.t==='ariza',r.dy);ok('iz: alan',r.tr&&r.tr[0].st==='alan',r.tr);console.log('   ',JSON.stringify(r.au.slice(0,2)));
// 2 telefon: operasyon, su, sütun 4 (Alan B)
await go('operasyon.e','faults');
const mk=(kind,seg)=>E(`(()=>{const z=S.db.zones.E,f=createFault(z,{kind:'${kind}',segId:'${seg}',channel:'Telefon',reporter:'İç ekip',desc:'deneme',call:{reporter:'',urgent:'acil',caller:'Ali',phone:'1'}});const w=z.orders.find(o=>o.id===f.orderId);return [f.status,w&&w.team,w&&w.id,f.id]})()`);
let a=await mk('water','water-S4U');ok('su arızası Alan B → Ekip-5',a[1]==='Ekip-5',a);await p.waitForTimeout(1100);console.log('    bildirim:',await p.evaluate(()=>[...document.querySelectorAll('.toast,[class*=toast]')].map(e=>e.innerText).join(' | ')));
let c=await mk('gas','gas-S7D');ok('gaz Alan C → ekip yok, bekliyor',c[0]==='yeni'&&!c[1],c);
let q=await E(`['gas','water','electric','sewer','storm','fiber'].map(k=>{const z=S.db.zones.E,s=z.segs.find(x=>x.kind===k&&x.type==='spur'&&x.col===1);return [k,s&&SA.teamAt(z,{kind:k,segId:s.id}).tm]})`);console.log('    Alan A:',JSON.stringify(q));
// 3 şebeke ölçümü
r=await E(`(()=>{const z=S.db.zones.E;S.page='sebeke';doLogin('operasyon.e',DEMO_PASS);S.page='sebeke';render();return z.faults.filter(f=>f.meas).map(f=>{const w=z.orders.find(o=>o.id===f.orderId);return [f.id,f.kind,f.status,w&&w.team,(z.dy[f.id]||{}).t]})})()`);ok('ölçüm arızası iş emrine döndü ya da bekliyor',r.length>=1&&r.every(x=>x[3]?x[2]!=='yeni':x[2]==='yeni'),r);console.log('   ',JSON.stringify(r));
// 4 Saha takip: bekleyen, aktarma
await go('operasyon.e','dispatch');await p.waitForTimeout(400);await p.screenshot({path:'/tmp/w/e-dispatch.png',fullPage:true});
await E(`flTrailDlg(Z(),Z().orders.find(o=>o.id==='${a[2]}'))`);await p.waitForTimeout(200);await p.screenshot({path:'/tmp/w/e-iz.png'});await dlg().locator('button',{hasText:'Başka ekibe aktar'}).click();await p.waitForTimeout(200);await dlg().locator('button.primary').click();await p.waitForTimeout(100);
ok('gerekçesiz aktarılmaz',await E(`Z().orders.find(o=>o.id==='${a[2]}').team`)==='Ekip-5');await dlg().locator('textarea').fill('Ekip-5 başka işte');await p.screenshot({path:'/tmp/w/e-aktar.png'});await dlg().locator('button.primary').click();await p.waitForTimeout(300);
r=await E(`(()=>{const z=Z(),w=z.orders.find(o=>o.id==='${a[2]}');return [w.team,w.status,z.fld.trail[w.id].map(e=>e.st+':'+e.note),document.querySelectorAll('dialog[open]').length]})()`);ok('Ekip-2ye aktarıldı',r[0]==='Ekip-2'&&r[2].length===2&&r[3]===0,r);
ok('operasyon alan düzenleyemez',await E(`(()=>{S.page='alanlar';render();return document.querySelectorAll('.satop button,.saform select').length})()`)===0);
// 5 müdür Alan C'ye yol ekibi verir → bekleyen gaz arızası gider
await go('saha.e','alanlar');await p.locator('.sagb').first().click();await p.waitForTimeout(150);await p.screenshot({path:'/tmp/w/e-alan.png'});await p.locator('.saform select').nth(2).selectOption('Ekip-3');await p.waitForTimeout(300);ok('bekleyen arıza soruldu',await p.locator('dialog[open]').count()===1);await p.screenshot({path:'/tmp/w/e-bekleyen.png'});await dlg().locator('button',{hasText:'Ekibe gönder'}).click();await p.waitForTimeout(300);
ok('gaz arızası Ekip-3e gitti',await E(`(()=>{const z=Z(),f=z.faults.find(x=>x.id==='${c[3]}');return (z.orders.find(o=>o.id===f.orderId)||{}).team})()`)==='Ekip-3');ok('uyarı kalktı',await E(`document.querySelectorAll('.sawarn').length`)===0);
// 6 yeni ekip, yeni alan
await p.locator('button',{hasText:'Ekip ekle'}).click();await p.waitForTimeout(150);await p.locator('#sa_name').fill('Gece ekibi');await dlg().locator('button.primary').click();ok('üyesiz ekip olmaz',await p.locator('.sadlg .msg.err').count()===1);
await p.locator('#sa_new').fill('Nodir Tosheв');await dlg().locator('button',{hasText:'Kişi ekle'}).click();await p.locator('#sa_add').selectOption({index:2});await dlg().locator('button',{hasText:'Kişi ekle'}).click();await p.screenshot({path:'/tmp/w/e-ekip.png'});await dlg().locator('button.primary').click();await p.waitForTimeout(300);
r=await E(`[FL_TEAMS.join(),JSON.stringify(Z().fld.crew['Gece ekibi']),FL_UNITS[0].teams.join()]`);ok('ekip eklendi',/Gece ekibi/.test(r[2]),r);
await p.locator('button',{hasText:'Alan çiz'}).click();await p.waitForTimeout(150);const bx=i=>p.locator('.nbpar[data-p="'+i+'"]').boundingBox();const A=await bx(1),B=await bx(10);await p.mouse.move(A.x-10,A.y-8);await p.mouse.down();for(const [x,y] of [[B.x+B.width+8,A.y-8],[B.x+B.width+8,B.y+B.height+5],[A.x-10,B.y+B.height+5]])await p.mouse.move(x,y,{steps:5});await p.mouse.up();await p.waitForTimeout(150);
await p.locator('.saform select').first().selectOption('Gece ekibi');await p.waitForTimeout(100);await p.screenshot({path:'/tmp/w/e-ciz.png'});await p.locator('button',{hasText:'Alanı kaydet'}).click();await p.waitForTimeout(300);
r=await E(`Z().fld.area.map(a=>[a.name,a.pc.length,a.t.elk])`);ok('yeni alan 4 parsel, Alan A 8',r.length===4&&r[3][1]===4&&r[0][1]===8,r);
await go('firma.e');r=await E(`(()=>{const z=S.db.zones.E,f=createFault(z,{kind:'electric',segId:'electric-S0U',channel:'Web',reporter:'Yulduz Oziq-ovqat LLC',desc:'x'});return z.orders.find(o=>o.id===f.orderId).team})()`);ok('firma parselinin yeni alanı → Gece ekibi',r==='Gece ekibi',r);
r=await E(`(()=>{const z=S.db.zones.E,f=createFault(z,{kind:'electric',segId:'electric-S0D',channel:'Web',reporter:'x',desc:'x'});return z.orders.find(o=>o.id===f.orderId).team})()`);ok('aynı sütunun altı Alan A → Ekip-1',r==='Ekip-1',r);
// 7 yeniden adlandırma ve silme engeli
await go('saha.e','alanlar');await p.locator('.satm[data-t="Ekip-1"] button',{hasText:'Ekibi düzenle'}).click();await p.locator('.sadel').click();ok('kullanılan ekip silinmez',await p.locator('.sadlg .msg.err').count()===1);await p.locator('#sa_name').fill('Elektrik 1');await dlg().locator('button.primary').click();await p.waitForTimeout(200);
r=await E(`[Z().fld.area[0].t.elk,S.db.users.find(u=>u.username==='saha1.e').team,Z().orders.filter(o=>o.team==='Ekip-1').length,Z().fld.veh.map(v=>v.team).join()]`);ok('ad her yerde değişti',r[0]==='Elektrik 1'&&r[1]==='Elektrik 1'&&r[2]===0,r);
await go('saha1.e','field');ok('saha uygulaması açılıyor',await E(`/Elektrik 1/.test(document.querySelector('.phone').innerText)`));for(const x of ['dispatch','fleet','field','orders','faults','maint','users','assets'])await go('saha.e',x);
// 8 başka bölge kendi ekipleriyle
r=await E(`(()=>{flS(S.db.zones.F);const o=['F',FL_TEAMS.join()];flS(S.db.zones.E);return o})()`);ok('başka bölge etkilenmez',!/Gece|Elektrik 1/.test(r[1]),r);
// 9 bakım iş emirleri
r=await E(`(()=>{const z=S.db.zones.E,a=z.assets.filter(x=>['water','electric','gas'].includes(x.kind));return ['water','electric','gas'].map(k=>{const x=a.find(y=>y.kind===k);return k+':'+createOrder(z,{title:'t',type:'periyodik',kind:k,ref:x.id,team:'Ekip-2'}).team})})()`);console.log('    bakım:',r.join(' '));
console.log(bad?bad+' HATA':'hepsi geçti','js:',er);await b.close()})()
