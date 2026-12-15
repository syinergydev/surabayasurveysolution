(function(){
'use strict';
var d=document,root=d.documentElement;root.classList.add('ss-js');
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* sticky header */
var mh=d.getElementById('masthead');
if(mh&&!d.body.classList.contains('ss-solid')){var on=function(){mh.classList.toggle('ss-stuck',window.scrollY>40)};on();addEventListener('scroll',on,{passive:true})}
/* hero slideshow: slot1 = original native hero photo (untouched), slots 2-3 are layers */
var box=d.querySelector('.ss-hero-slides');
if(box){
  var layers=[].slice.call(box.children),n=layers.length+1,cur=0,timer=null,paused=reduce;
  var ui=d.querySelector('.ss-hero-ui'),dots=[].slice.call(ui.querySelectorAll('.ss-hero-dots button')),pb=ui.querySelector('.ss-hero-pause');
  var cap=d.querySelector('.ss-hero-cap');
  var wide=innerWidth>760;
  layers.forEach(function(l){l.dataset.loaded=''});
  function load(i){var l=layers[i-1];if(l&&!l.dataset.loaded){l.style.backgroundImage='url("'+(wide?l.dataset.lg:l.dataset.sm)+'")';l.dataset.loaded='1'}}
  function go(i){cur=(i+n)%n;load(cur);if(cur+1<n)load(cur+1);layers.forEach(function(l,k){l.classList.toggle('is-on',k+1===cur)});
    dots.forEach(function(b,k){b.setAttribute('aria-current',k===cur?'true':'false')});
    if(cap){cap.textContent=cur===0?'':(layers[cur-1].dataset.cap||'')}}
  function play(){clearInterval(timer);if(!paused&&!reduce)timer=setInterval(function(){go(cur+1)},6000)}
  dots.forEach(function(b,k){b.addEventListener('click',function(){go(k);play()})});
  ui.querySelector('.pv').addEventListener('click',function(){go(cur-1);play()});
  ui.querySelector('.nx').addEventListener('click',function(){go(cur+1);play()});
  pb.addEventListener('click',function(){paused=!paused;pb.setAttribute('aria-pressed',paused?'true':'false');play()});
  if(reduce){pb.setAttribute('aria-pressed','true')}
  d.addEventListener('visibilitychange',function(){d.hidden?clearInterval(timer):play()});
  var hs=box.parentNode;hs.addEventListener('mouseenter',function(){clearInterval(timer)});hs.addEventListener('mouseleave',play);
  hs.addEventListener('focusin',function(){clearInterval(timer)});hs.addEventListener('focusout',play);
  go(0);if('requestIdleCallback' in window)requestIdleCallback(function(){load(1);load(2)});else setTimeout(function(){load(1);load(2)},1500);
  play();
}
/* lightbox for gallery images */
var imgs=[].slice.call(d.querySelectorAll('.ss-post-body img,.ss-lb-src'));
if(imgs.length&&d.createElement('dialog').showModal){
  var dlg=d.createElement('dialog');dlg.className='ss-lb';dlg.setAttribute('aria-label','Pratinjau gambar');
  dlg.innerHTML='<div class="ss-lb__in"><img alt=""><figcaption></figcaption><button class="x" aria-label="Tutup">&times;</button><button class="pv" aria-label="Sebelumnya">&#8249;</button><button class="nx" aria-label="Berikutnya">&#8250;</button></div>';
  d.body.appendChild(dlg);var im=dlg.querySelector('img'),fc=dlg.querySelector('figcaption'),k=0;
  function show(i){k=(i+imgs.length)%imgs.length;var s=imgs[k];var big=(s.getAttribute('srcset')||'').split(',').map(function(x){return x.trim().split(' ')}).sort(function(a,b){return parseInt(b[1])-parseInt(a[1])})[0];im.src=big&&big[0]?big[0]:s.currentSrc||s.src;im.alt=s.alt;fc.textContent=s.alt}
  imgs.forEach(function(s,i){s.tabIndex=0;s.setAttribute('role','button');s.addEventListener('click',function(){show(i);dlg.showModal()});s.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();show(i);dlg.showModal()}})});
  dlg.querySelector('.x').onclick=function(){dlg.close()};dlg.querySelector('.pv').onclick=function(){show(k-1)};dlg.querySelector('.nx').onclick=function(){show(k+1)};
  dlg.addEventListener('click',function(e){if(e.target===dlg||e.target.classList.contains('ss-lb__in'))dlg.close()});
  dlg.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(k-1);if(e.key==='ArrowRight')show(k+1)});
}
/* table of contents for posts */
var body=d.querySelector('.ss-post-body');
if(body){var hs=[].slice.call(body.querySelectorAll('h2')).slice(1);
  if(hs.length>2){var ol=d.createElement('ol');hs.forEach(function(h,i){if(!h.id)h.id='bagian-'+(i+1);var li=d.createElement('li'),a=d.createElement('a');a.href='#'+h.id;a.textContent=h.textContent;li.appendChild(a);ol.appendChild(li)});
  var t=d.createElement('nav');t.className='ss-toc';t.setAttribute('aria-label','Daftar isi');t.innerHTML='<strong>Daftar isi</strong>';t.appendChild(ol);body.insertBefore(t,body.firstChild)}}

/* reveal on scroll */
var rv=[].slice.call(d.querySelectorAll('.ss-reveal'));
if('IntersectionObserver' in window&&!reduce){root.classList.add('ss-rv');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.06});rv.forEach(function(el){io.observe(el)});setTimeout(function(){rv.forEach(function(el){el.classList.add('is-in')})},8000)}else{rv.forEach(function(el){el.classList.add('is-in')})}
/* project filter */
var fl=d.querySelector('.ss-filter');
if(fl){var sheets=[].slice.call(d.querySelectorAll('.ss-sheet')),yrs=[].slice.call(d.querySelectorAll('[data-year]')),ct=d.getElementById('ss-count');
  function apply(f){var n=0;sheets.forEach(function(s){var ok=f==='all'||s.dataset.cat===f;s.hidden=!ok;if(ok)n++});yrs.forEach(function(y){y.hidden=!y.querySelector('.ss-sheet:not([hidden])')});if(ct)ct.textContent=n+' dokumentasi ditampilkan'}
  fl.addEventListener('click',function(e){var b=e.target.closest('button[data-f]');if(!b)return;[].forEach.call(fl.querySelectorAll('button'),function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});apply(b.dataset.f)});apply('all')}
})();
