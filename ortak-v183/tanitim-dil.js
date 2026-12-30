// Dil seçimi: Türkçe kaynak metin → en, ru, uz. Seçim platformla ortak (osb.lang), /platform aynı dilde açılır.
(function(){
  var D=/*DILLER*/{}, K=['en','ru','uz'], dil='tr';
  try{ var k0=localStorage.getItem('osb.lang'); if(K.indexOf(k0)>-1) dil=k0; }catch(e){}
  var cevir=window.dilCevir=function(x){ var v=D[x.trim()]; return dil==='tr'||!v?x:x.replace(x.trim(),function(){return v[K.indexOf(dil)];}); };
  var N=[], A=[], B=[], b=document.querySelector('.dilb'), m=document.getElementById('dilm');
  document.querySelectorAll('[data-h]').forEach(function(e){ B.push([e,e.innerHTML]); });
  document.querySelectorAll('body [aria-label]').forEach(function(e){ A.push([e,e.getAttribute('aria-label')]); });
  var w=document.createTreeWalker(document.body,4,function(n){ var p=n.parentElement; return n.data.trim()&&!p.closest('script,style,.dil,[data-h]')?1:2; });
  while(w.nextNode()) N.push([w.currentNode,w.currentNode.data]);
  function uygula(){
    document.documentElement.lang=dil;
    N.forEach(function(x){ x[0].data=cevir(x[1]); }); B.forEach(function(x){ x[0].innerHTML=cevir(x[1]); }); A.forEach(function(x){ x[0].setAttribute('aria-label',cevir(x[1])); });
    document.title=cevir('IQPark · Sanayi bölgesi yönetim platformu');
    b.querySelector('span').textContent=dil.toUpperCase(); b.setAttribute('aria-label',cevir('Dil')+': '+m.querySelector('[data-dil='+dil+']').textContent);
    m.querySelectorAll('button').forEach(function(x){ x.setAttribute('aria-current',String(x.dataset.dil===dil)); });
  }
  function ac(v){ m.hidden=!v; b.setAttribute('aria-expanded',String(v)); }
  b.addEventListener('click',function(){ ac(m.hidden); });
  m.addEventListener('click',function(e){ var x=e.target.closest('button'); if(!x) return; dil=x.dataset.dil; try{ localStorage.setItem('osb.lang',dil); }catch(_){} uygula(); ac(false); b.focus(); });
  document.addEventListener('click',function(e){ if(!e.target.closest('.dil')) ac(false); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!m.hidden){ ac(false); b.focus(); } });
  uygula();
})();
