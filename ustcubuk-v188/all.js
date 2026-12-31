const{chromium}=require('playwright');(async()=>{const[,,l,w]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:+w,height:850}});const er=[];p.on('pageerror',e=>er.push(e.message));await p.addInitScript(l=>localStorage.setItem('osb.lang',l),l);await p.goto('file:///tmp/w/dbg.html');await p.waitForTimeout(400);
const us=await p.evaluate(()=>__E('S.db.users').map(u=>u.username));const R={};let n=0;
const F=(process.env.U||'').split(',').filter(Boolean),K=+(process.env.K||0),N=+(process.env.N||1);for(const u of us.filter((x,i)=>F.length?F.includes(x):i%N===K)){const r=await p.evaluate(async u=>{const E=__E,S=E('S');S.view='login';S.userId=null;try{E('doLogin')(u,E('DEMO_PASS'))}catch(e){}if(S.view!=='app')return null;const o=[];const keys=[...new Set(E('NAV').map(x=>x[1]))].filter(q=>q!=='sim'&&E('pageOK')(q)&&E('menuOK')(q));
for(const q of keys){S.page=q;S.sel=null;try{E('render')()}catch(e){o.push(['HATA '+e,q]);continue}
await new Promise(r=>requestAnimationFrame(r));
const g=s=>document.querySelector(s),R=e=>e.getBoundingClientRect();const pb=g('.pagebar'),bar=g('.akbar'),br=g('.sbrand');
if(R(pb).height>61)o.push(['çubuk '+R(pb).height,q]);if(Math.abs(R(br).height-R(pb).height)>1)o.push(['marka/çubuk',q]);
if(bar&&(R(bar).height>53||bar.scrollWidth>bar.clientWidth+1))o.push(['akış '+R(bar).height+' '+bar.scrollWidth+'/'+bar.clientWidth,q]);
if(document.documentElement.scrollWidth>innerWidth)o.push(['taşma',q]);const c=g('.crumbs');if(c&&c.scrollWidth>c.clientWidth+1)o.push(['yol kesik '+(c.scrollWidth-c.clientWidth),q]);
document.querySelectorAll('.akstep').forEach(x=>{const i=x.querySelector('.aklab');if(i&&i.scrollWidth>i.clientWidth+1||x.scrollWidth>x.clientWidth+1)o.push(['adım kesik '+x.textContent,q])});
document.querySelectorAll('.sidebar .nitem').forEach(x=>{if(x.offsetHeight>50)o.push(['iki satır '+x.textContent,q])});
if(!g('.tprof'))o.push(['profil yok',q]);const vis=[...g('.pbright').children].filter(x=>x.offsetWidth).map(x=>x.className.split(' ')[0]).join('+');if(!/^(rbbell\+)?tprof$/.test(vis))o.push(['çubukta: '+vis,q])}return{o,n:keys.length}},u);if(r){n+=r.n;r.o.forEach(([x,q])=>{const k=R[x]=R[x]||[0,u+'~'+q];k[0]++})}}
console.log(l,w,'ekran',n,'hata',er.slice(0,3));for(const x in R)console.log(' ',x,R[x].join(' '));await b.close()})()
