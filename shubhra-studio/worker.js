const PAGE = String.raw`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#ffffff"><meta name="description" content="Studio Shubhra — photography studio in Shyamnagar, West Bengal.">
<title>Studio Shubhra — Photography</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="preconnect" href="https://images.unsplash.com">
<style>
:root{--ink:#080808;--paper:#fff;--line:#d7d7d7;--accent:#e9a6b1;--serif:"Times New Roman","Noto Serif JP",serif;--jp:"Noto Serif JP","Times New Roman",serif;--g:clamp(20px,4vw,64px)}
*{box-sizing:border-box}html{background:var(--paper);color:var(--ink);scroll-behavior:auto}body{margin:0;font-family:var(--serif);font-weight:400;background:var(--paper);color:var(--ink)}a{color:inherit;text-decoration:none}button{font:inherit;color:inherit}.topline{height:34px;border-bottom:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 var(--g);font-size:11px;letter-spacing:.04em}.topline span:last-child{font-family:var(--jp);font-size:10px}.nav{height:76px;padding:0 var(--g);display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border-bottom:1px solid var(--line)}.brand{font-size:22px;letter-spacing:-.04em}.brand small{font-family:var(--jp);font-size:11px;display:block;letter-spacing:.1em;margin-top:3px}.nav-center{font-size:12px;letter-spacing:.12em;text-transform:uppercase}.nav-contact{justify-self:end;font-size:12px;border-bottom:1px solid;padding-bottom:4px}.hero{padding:clamp(30px,5vw,76px) var(--g) 0;display:grid;grid-template-columns:minmax(0,1fr) minmax(280px,1.12fr);gap:clamp(22px,4vw,72px);align-items:end}.hero-copy{padding-bottom:clamp(24px,5vw,68px);display:flex;flex-direction:column;justify-content:space-between;min-height:clamp(380px,47vw,650px)}.index{font-size:11px;letter-spacing:.12em;text-transform:uppercase}.hero h1{font-weight:400;font-size:clamp(64px,10vw,150px);line-height:.78;letter-spacing:-.075em;margin:42px 0 28px}.hero h1 span{display:block}.hero h1 .jp{font-family:var(--jp);font-size:.38em;letter-spacing:.02em;line-height:1.5;margin-top:22px}.hero-bottom{display:flex;justify-content:space-between;align-items:end;gap:20px}.hero-bottom p{max-width:240px;font-size:16px;line-height:1.45;margin:0}.vertical-note{writing-mode:vertical-rl;font-family:var(--jp);font-size:11px;letter-spacing:.12em}.frame{position:relative;overflow:hidden;background:#f1f1f1}.frame img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;transform-origin:center bottom}.hero-frame{height:clamp(380px,54vw,700px)}.hero-frame img{object-position:center 35%}.frame:after{content:"";position:absolute;inset:12px;border:1px solid rgba(255,255,255,.5);pointer-events:none}.hero-meta{display:flex;justify-content:space-between;padding:10px 0 0;font-size:10px;letter-spacing:.08em;text-transform:uppercase}.rule{height:1px;background:var(--ink);margin:clamp(60px,9vw,130px) var(--g) 0}.intro{padding:24px var(--g) 0;display:grid;grid-template-columns:1fr 2fr;gap:30px}.intro-label{font-family:var(--jp);font-size:12px;letter-spacing:.1em}.intro p{font-size:clamp(22px,3.2vw,44px);line-height:1.15;letter-spacing:-.035em;max-width:900px;margin:0}.gallery{padding:clamp(70px,10vw,140px) var(--g);display:grid;grid-template-columns:1.05fr .72fr;gap:clamp(20px,5vw,84px);align-items:start}.gallery-left{padding-top:clamp(70px,12vw,160px)}.gallery .frame{height:clamp(330px,48vw,610px)}.gallery .small-frame{height:clamp(250px,31vw,400px);margin-top:18px}.gallery-caption{display:flex;justify-content:space-between;padding-top:10px;font-size:11px;letter-spacing:.06em}.gallery-title{font-size:clamp(40px,6vw,84px);font-weight:400;line-height:.9;letter-spacing:-.06em;margin:0 0 24px}.gallery-title span{display:block}.gallery-copy{font-size:16px;line-height:1.5;max-width:260px;margin:0 0 38px}.gallery-right .frame{height:clamp(340px,43vw,550px)}.specimen{background:var(--ink);color:var(--paper);padding:clamp(50px,8vw,110px) var(--g);display:grid;grid-template-columns:1fr 1.5fr;gap:30px;align-items:start}.specimen .label{font-family:var(--jp);font-size:11px;letter-spacing:.12em}.specimen h2{font-size:clamp(44px,7vw,94px);font-weight:400;line-height:.88;letter-spacing:-.06em;margin:0}.specimen .kanji{font-family:var(--jp);font-size:clamp(34px,5vw,64px);color:var(--accent);display:block;margin-top:22px}.specimen p{font-size:15px;line-height:1.55;max-width:380px;color:#eee;margin:32px 0 0}.contact{padding:clamp(70px,10vw,140px) var(--g) 30px}.contact-top{display:flex;justify-content:space-between;align-items:start}.contact h2{font-size:clamp(56px,10vw,140px);font-weight:400;line-height:.8;letter-spacing:-.075em;margin:0}.contact h2 span{display:block}.contact-link{font-size:15px;border-bottom:1px solid;padding-bottom:6px;margin-top:12px}.contact-details{border-top:1px solid var(--line);margin-top:clamp(70px,10vw,140px);padding-top:18px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px;font-size:12px;line-height:1.6}.contact-details small{display:block;font-size:10px;text-transform:uppercase;letter-spacing:.1em;color:#777;margin-bottom:8px}.footer{padding:25px var(--g);display:flex;justify-content:space-between;font-size:10px;letter-spacing:.06em;border-top:1px solid var(--line);margin-top:30px}.motion-toggle{position:fixed;right:18px;bottom:18px;z-index:10;border:1px solid var(--ink);background:var(--paper);padding:9px 12px;font-size:11px;cursor:pointer}.reveal{opacity:0;transform:translateY(18px)}.no-motion .reveal{opacity:1;transform:none}
@media(max-width:760px){.nav{height:64px;grid-template-columns:1fr auto}.nav-center{display:none}.hero{grid-template-columns:1fr;padding-top:32px}.hero-copy{min-height:0;padding-bottom:24px}.hero h1{font-size:clamp(72px,17vw,120px);margin:38px 0 28px}.hero-frame{height:112vw;max-height:580px}.hero-bottom{margin-top:16px}.intro{grid-template-columns:1fr;gap:18px}.gallery{grid-template-columns:1fr;padding-top:70px}.gallery-left{padding-top:0}.gallery-right{width:82%;margin-left:auto}.gallery .frame{height:110vw;max-height:580px}.gallery .small-frame{height:72vw;max-height:360px}.specimen{grid-template-columns:1fr;gap:36px}.contact-top{display:block}.contact-link{display:inline-block;margin-top:38px}.contact-details{grid-template-columns:1fr 1fr}.contact-details>div:last-child{grid-column:1/-1}.footer{gap:20px;flex-wrap:wrap}.vertical-note{font-size:10px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.reveal{opacity:1;transform:none}}

.progress-track{position:fixed;inset:0 0 auto;height:2px;z-index:30;pointer-events:none}.progress-track span{display:block;height:100%;width:0;background:var(--accent)}
.nav-links{display:flex;gap:clamp(14px,2.5vw,34px);align-items:center;font-size:11px;letter-spacing:.08em;text-transform:uppercase}.nav-links a{position:relative;padding:8px 0}.nav-links a:after{content:"";position:absolute;left:0;right:100%;bottom:3px;height:1px;background:var(--ink);transition:right .3s ease}.nav-links a:hover:after,.nav-links a:focus-visible:after{right:0}
.back-top{position:fixed;right:18px;bottom:62px;z-index:12;width:38px;height:38px;border:1px solid var(--ink);border-radius:50%;background:var(--paper);cursor:pointer;opacity:0;visibility:hidden;transform:translateY(8px);transition:all .25s}.back-top.is-visible{opacity:1;visibility:visible;transform:none}.back-top:hover,.motion-toggle:hover{background:var(--ink);color:var(--paper)}
.frame{cursor:zoom-in}.frame img{transition:filter .5s ease}.frame:hover img{filter:contrast(1.035)}.frame:focus-visible{outline:2px solid var(--accent);outline-offset:4px}
.lightbox{position:fixed;inset:0;z-index:40;background:rgba(0,0,0,.94);display:grid;place-items:center;padding:5vw;opacity:0;visibility:hidden;transition:opacity .28s ease,visibility .28s ease;cursor:zoom-out}.lightbox.is-open{opacity:1;visibility:visible}.lightbox img{max-width:min(90vw,1400px);max-height:84vh;object-fit:contain;transform:scale(.97);transition:transform .35s ease}.lightbox.is-open img{transform:scale(1)}.lightbox button{position:absolute;top:22px;right:24px;border:1px solid rgba(255,255,255,.6);background:transparent;color:white;padding:10px 14px;cursor:pointer;font-size:12px}
.reveal{will-change:transform,opacity}.hero .hero-copy>*{opacity:0;transform:translateY(18px)}.hero .hero-frame{clip-path:inset(8% 0 0 0);opacity:.7;transition:clip-path 1.1s cubic-bezier(.2,.7,.2,1),opacity .8s ease}.hero.is-ready .hero-copy>*{opacity:1;transform:none;transition:opacity .7s ease,transform .8s cubic-bezier(.2,.7,.2,1)}.hero.is-ready .hero-copy>*:nth-child(2){transition-delay:.12s}.hero.is-ready .hero-copy>*:nth-child(3){transition-delay:.24s}.hero.is-ready .hero-frame{clip-path:inset(0);opacity:1}
@media(max-width:760px){.nav-links{gap:14px;font-size:10px}.nav-contact{display:none}.back-top{right:14px;bottom:60px}.motion-toggle{right:14px;bottom:14px}.lightbox{padding:18px}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;transition-duration:.01ms!important;animation-duration:.01ms!important}.hero .hero-copy>*{opacity:1;transform:none}.hero .hero-frame{clip-path:none;opacity:1}}

</style>
</head>
<body>
<div class="topline"><span>SHYAMNAGAR · WEST BENGAL · INDIA</span><span>写真 / STUDIO</span></div>
<div class="progress-track" aria-hidden="true"><span id="reading-progress"></span></div><header class="nav"><a class="brand" href="#top">Studio Shubhra<small>PHOTOGRAPHY STUDIO</small></a><nav class="nav-links" aria-label="Main navigation"><a href="#work">Work</a><a href="#approach">Approach</a><a href="#contact">Contact</a></nav><a class="nav-contact" href="mailto:shubhamaystudio@gmail.com">ENQUIRE ↗</a></header>
<main id="top">
<section class="hero">
<div class="hero-copy"><div class="index">01 / Visual identity preview</div><h1><span>Studio</span><span>Shubhra</span><span class="jp">写真の記録</span></h1><div class="hero-bottom"><p>A photography studio in Shyamnagar, West Bengal.</p><span class="vertical-note">光と影 · LIGHT / FORM</span></div></div>
<div><div class="frame hero-frame" data-parallax-image><img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=88" alt="Editorial studio portrait, visual direction reference" loading="eager"></div><div class="hero-meta"><span>Portrait study / 001</span><span>01 — 03</span></div></div>
</section>
<div class="rule"></div>
<section class="intro"><div class="intro-label">02 / 視覚研究</div><p class="reveal">Portraiture, light and the quiet geometry of a frame. A visual presentation concept for Studio Shubhra.</p></section>
<section class="gallery" id="work">
<div class="gallery-left"><h2 class="gallery-title reveal"><span>Light</span><span>in its</span><span>own form.</span></h2><p class="gallery-copy reveal">A study in presence, expression and the space surrounding a subject.</p><div class="frame small-frame" data-parallax-image><img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85" alt="Portrait photography art direction reference" loading="eager"></div><div class="gallery-caption"><span>Portrait study / 002</span><span>DETAIL</span></div></div>
<div class="gallery-right"><div class="frame" data-parallax-image><img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1100&q=85" alt="Editorial portrait photography reference" loading="eager"></div><div class="gallery-caption"><span>Portrait study / 003</span><span>FORM</span></div></div>
</section>
<section class="specimen" id="approach"><div class="label">03 / FORM & COMPOSITION</div><div><h2>One frame.<br>Many readings.<span class="kanji">余白と光</span></h2><p>This preview uses editorial reference imagery to demonstrate the proposed visual direction. The studio's own photographs can replace these studies before public handover.</p></div></section>
<section class="contact" id="contact"><div class="contact-top"><h2><span>Studio</span><span>Shubhra.</span></h2><a class="contact-link" href="mailto:shubhamaystudio@gmail.com">Write to the studio ↗</a></div><div class="contact-details"><div><small>Visit</small>20, W Ghosh Para Road<br>Shyamnagar, Bhatpara<br>West Bengal 743127</div><div><small>Contact</small><a href="tel:+919804030104">+91 98040 30104</a><br><a href="mailto:shubhamaystudio@gmail.com">shubhamaystudio@gmail.com</a></div><div><small>Studio hours</small>10:00–14:00<br>18:00–22:00<br>Daily · confirm before visiting</div></div></section>
</main>
<footer class="footer"><span>© 2026 STUDIO SHUBHRA</span><span>JAPANESE / SWISS EDITORIAL STUDY</span><span>SHYAMNAGAR, WB</span></footer>
<button class="back-top" type="button" aria-label="Back to top">↑</button><button class="motion-toggle" type="button" aria-pressed="false">Motion: On</button><div class="lightbox" role="dialog" aria-modal="true" aria-label="Expanded photograph"><button type="button" aria-label="Close image">CLOSE ×</button><img alt=""></div>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script><script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/ScrollTrigger.min.js"></script><script src="https://cdn.jsdelivr.net/npm/lenis@1.3.17/dist/lenis.min.js"></script>
<script>
(()=> {
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const toggle=document.querySelector('.motion-toggle'),topButton=document.querySelector('.back-top');
 const progress=document.querySelector('#reading-progress'),hero=document.querySelector('.hero');
 const lightbox=document.querySelector('.lightbox'),lightboxImg=lightbox.querySelector('img');
 let lenis=null,ticker=null,scrollHandler=null,active=false,triggers=[];
 const frames=[...document.querySelectorAll('[data-parallax-image]')];
 frames.forEach((frame,i)=>{frame.tabIndex=0;frame.setAttribute('role','button');frame.setAttribute('aria-label','Open photograph '+(i+1));});
 function addParallax(){
  if(!window.gsap||!window.ScrollTrigger)return;gsap.registerPlugin(ScrollTrigger);
  frames.forEach(frame=>{const img=frame.querySelector(':scope > img');if(!img)return;
   const tween=gsap.fromTo(img,{yPercent:0,scale:1.06,transformOrigin:'center bottom'},{yPercent:6,ease:'none',scrollTrigger:{trigger:frame,start:'top bottom',end:'bottom top',scrub:.7,invalidateOnRefresh:true}});
   if(tween.scrollTrigger)triggers.push(tween.scrollTrigger);
  });
 }
 function addReveals(){
  const items=[...document.querySelectorAll('.reveal')];
  if(!window.gsap||!window.ScrollTrigger){items.forEach(el=>{el.style.opacity=1;el.style.transform='none'});return;}
  items.forEach((el,i)=>{const tween=gsap.fromTo(el,{autoAlpha:0,y:24},{autoAlpha:1,y:0,duration:.85,delay:(i%3)*.06,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}});if(tween.scrollTrigger)triggers.push(tween.scrollTrigger);});
 }
 function updateUI(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%';topButton.classList.toggle('is-visible',scrollY>innerHeight*.65);}
 function start(){
  if(active||reduce)return;active=true;document.body.classList.remove('no-motion');hero.classList.add('is-ready');
  if(window.gsap&&window.ScrollTrigger){
   gsap.registerPlugin(ScrollTrigger);
   if(window.Lenis){lenis=new Lenis({smoothWheel:true,lerp:.12});lenis.on('scroll',ScrollTrigger.update);ticker=t=>lenis&&lenis.raf(t*1000);gsap.ticker.add(ticker);gsap.ticker.lagSmoothing(0);}
   addParallax();addReveals();requestAnimationFrame(()=>ScrollTrigger.refresh());
  }else{document.querySelectorAll('.reveal').forEach(el=>{el.style.opacity=1;el.style.transform='none'});}
  scrollHandler=updateUI;window.addEventListener('scroll',scrollHandler,{passive:true});updateUI();
 }
 function stop(){
  if(!active)return;active=false;if(ticker&&window.gsap)gsap.ticker.remove(ticker);ticker=null;
  if(lenis){lenis.destroy();lenis=null;}triggers.forEach(t=>t.kill());triggers=[];
  document.body.classList.add('no-motion');window.removeEventListener('scroll',scrollHandler);scrollHandler=null;
  document.querySelectorAll('.reveal').forEach(el=>{el.style.opacity=1;el.style.transform='none'});hero.classList.add('is-ready');
 }
 function openImage(frame){const img=frame.querySelector('img');if(!img)return;lightboxImg.src=img.currentSrc||img.src;lightboxImg.alt=img.alt||'Expanded photograph';lightbox.classList.add('is-open');document.body.style.overflow='hidden';lightbox.querySelector('button').focus();}
 function closeImage(){lightbox.classList.remove('is-open');document.body.style.overflow='';lightboxImg.removeAttribute('src');}
 frames.forEach(frame=>{frame.addEventListener('click',()=>openImage(frame));frame.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openImage(frame);}});});
 lightbox.addEventListener('click',e=>{if(e.target===lightbox||e.target.closest('button'))closeImage();});
 window.addEventListener('keydown',e=>{if(e.key==='Escape')closeImage();});
 topButton.addEventListener('click',()=>lenis?lenis.scrollTo(0):window.scrollTo({top:0,behavior:reduce?'auto':'smooth'}));
 toggle.addEventListener('click',()=>{const off=toggle.getAttribute('aria-pressed')==='true';toggle.setAttribute('aria-pressed',String(!off));toggle.textContent=off?'Motion: On':'Motion: Off';off?start():stop();});
 if(!reduce)start();else{document.body.classList.add('no-motion');hero.classList.add('is-ready');toggle.hidden=true;updateUI();}
 window.addEventListener('load',()=>{if(window.ScrollTrigger&&active)ScrollTrigger.refresh();updateUI();},{once:true});
})();
</script>
</body></html>`;
export default {async fetch(request){const url=new URL(request.url);if(url.pathname==='/favicon.svg')return new Response('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#fff"/><path d="M8 8h48v48H8z" fill="none" stroke="#000"/><text x="32" y="43" text-anchor="middle" font-family="Georgia,serif" font-size="34" fill="#000">S</text></svg>',{headers:{'content-type':'image/svg+xml','cache-control':'public,max-age=86400'}});return new Response(PAGE,{headers:{'content-type':'text/html;charset=UTF-8','cache-control':'public,max-age=60','x-content-type-options':'nosniff'}})}};