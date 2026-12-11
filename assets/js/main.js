(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var ING=['Kombu','Shiitake','Miso','Tomato','Aged cheese','Soy sauce'],COL=['#2F4A3A','#6B4A32','#C9803A','#B2402C','#E4C77A','#3A2418'];
var PR=[[[1,'nucleotides meet glutamate for classic dashi'],[2,'whisk in at the end for miso soup'],[5,'a few drops to season']],[[0,'the vegetarian dashi pairing'],[5,'braise mushrooms in soy and a little water'],[3,'roast together for a deep ragu']],[[0,'kombu broth is the natural base'],[1,'adds earthy depth'],[3,'a spoon of miso lifts tomato soup']],[[4,'the pasta and pizza classic'],[1,'mushroom and tomato ragu'],[2,'miso glazed roasted tomatoes']],[[3,'grated over tomato sauce'],[1,'mushroom risotto finish'],[2,'miso and cheese on roasted vegetables']],[[1,'glossy braised mushrooms'],[0,'with kombu for a quick broth'],[3,'a dash in tomato stews']]];
var TIP=['Soak kombu and shiitake together in cold water overnight, then warm gently.','Roast shiitake with a splash of soy sauce until sticky and golden.','Keep miso off the boil: stir it into the broth at the very end.','Roast tomatoes until slightly charred, then finish with grated cheese.','Save cheese rinds and simmer them in tomato or bean soups.','Mix soy sauce with a little water and brush over vegetables before roasting.'];
var cur=0;function pr(){$('pr-c').textContent=ING[cur];$('pr-c').style.background=COL[cur];$('pr-c').style.color=cur===4?'#1C1410':'#FBF5EA';PR[cur].forEach(function(p,i){$('pr-'+(i+1)).style.background=COL[p[0]];});
 $('pr-l').innerHTML=PR[cur].map(function(p,i){return '<li style="animation-delay:'+(i*80)+'ms"><b>'+ING[p[0]]+'</b>: '+p[1]+'</li>';}).join('');$('pr-x').textContent=TIP[cur];}
if($('pr-c')){[].slice.call(document.querySelectorAll('#pr-a button')).forEach(function(b){b.addEventListener('click',function(){cur=+b.dataset.v;[].slice.call(document.querySelectorAll('#pr-a button')).forEach(function(x){x.classList.toggle('on',x===b);});pr();});});pr();}
var BR=[{w:400,col:'linear-gradient(#E8D8A8,#C9A85A)',it:[['Kombu',5,'g'],['Dried shiitake',2,'pcs']],t:['Soak in cold water for 1 hour or overnight','Warm gently for 10 minutes','Remove kombu before it boils','Simmer shiitake 10 more minutes, then strain']},
 {w:375,col:'linear-gradient(#E7B276,#C9803A)',it:[['Onion',.25,'pcs'],['Carrot',.25,'pcs'],['Mushroom trimmings',30,'g'],['Miso',1,'tbsp']],t:['Simmer vegetables for 40 minutes','Strain through a fine sieve','Whisk in miso off the heat','Taste and season']},
 {w:375,col:'linear-gradient(#A97A50,#6B4A32)',it:[['Mushrooms',80,'g'],['Onion',.25,'pcs'],['Soy sauce',1,'tsp']],t:['Roast mushrooms and onion 30 minutes','Deglaze the tray with water','Simmer gently for 1 hour','Strain and season with soy sauce']},
 {w:350,col:'linear-gradient(#E07A5A,#B2402C)',it:[['Ripe tomatoes',150,'g'],['Parmesan rind',15,'g'],['Garlic',.5,'cloves']],t:['Roast tomatoes and garlic 25 minutes','Add water and the cheese rind','Simmer 45 minutes','Strain, pressing the tomatoes']}];
var bs=0;function fmt(x){return x>=10?Math.round(x):Math.round(x*4)/4;}
function br(){var n=+$('br-n').value,b=BR[bs];$('br-nv').textContent=n;$('br-w').textContent=(b.w*n/1000).toFixed(1);$('br-lq').style.height=Math.min(92,20+n*6)+'%';$('br-lq').style.background=b.col;
 $('br-l').innerHTML=b.it.map(function(x){return '<li><b>'+fmt(x[1]*n)+' '+x[2]+'</b> '+x[0].toLowerCase()+'</li>';}).join('');$('br-t').innerHTML=b.t.map(function(x){return '<li>'+x+'</li>';}).join('');}
if($('br-n')){$('br-n').addEventListener('input',br);[].slice.call(document.querySelectorAll('#br-s button')).forEach(function(b){b.addEventListener('click',function(){bs=+b.dataset.v;[].slice.call(document.querySelectorAll('#br-s button')).forEach(function(x){x.classList.toggle('on',x===b);});br();});});br();}
})();
