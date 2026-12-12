const HTML = String.raw`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#ffffff">
<meta name="description" content="Plaza Ladies Beauty Parlour, 24/3 Sadgope Para Road, Bhatpara. Call to enquire about an appointment.">
<meta property="og:title" content="Plaza Ladies Beauty Parlour — Bhatpara">
<meta property="og:description" content="A considered space for your next beauty appointment.">
<meta property="og:type" content="website">
<title>Plaza Ladies Beauty Parlour — Bhatpara</title>
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/favicon.svg">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600&display=swap" rel="stylesheet">
<style>
:root{--paper:#fff;--ink:#080808;--rose:#f3b8c8;--line:rgba(8,8,8,.16);--gutter:clamp(20px,5vw,76px);--ease:cubic-bezier(.19,1,.22,1)}
*{box-sizing:border-box}html{scroll-behavior:auto}body{margin:0;background:var(--paper);color:var(--ink);font-family:"DM Sans",Arial,sans-serif;-webkit-font-smoothing:antialiased}a{color:inherit;text-decoration:none}button{font:inherit}::selection{background:var(--rose);color:var(--ink)}
.site-nav{height:76px;padding:0 var(--gutter);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);position:relative;z-index:10;background:#fff}.brand{font-size:14px;letter-spacing:.17em;font-weight:700;line-height:1}.brand span{display:block;font-size:8px;font-weight:500;letter-spacing:.23em;margin-top:7px}.nav-right{display:flex;align-items:center;gap:28px;font-size:11px;letter-spacing:.08em;text-transform:uppercase}.nav-link{position:relative}.nav-link:after{content:"";position:absolute;left:0;bottom:-5px;width:100%;height:1px;background:currentColor;transform:scaleX(0);transform-origin:right;transition:transform .45s var(--ease)}.nav-link:hover:after{transform:scaleX(1);transform-origin:left}.nav-cta{background:var(--rose);padding:13px 19px;border-radius:2px;transition:transform .35s var(--ease),background .35s}.nav-cta:hover{transform:translateY(-2px);background:#f0a9bd}
.hero{min-height:calc(100svh - 76px);padding:clamp(54px,8vw,118px) var(--gutter) 62px;display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,.88fr);align-items:center;gap:clamp(28px,6vw,90px);overflow:hidden;position:relative}.hero-copy{position:relative;z-index:2;padding:20px 0}.eyebrow{display:flex;align-items:center;gap:12px;font-size:9px;letter-spacing:.22em;text-transform:uppercase;font-weight:600}.eyebrow:before{content:"";width:28px;height:1px;background:var(--ink)}h1{font-size:clamp(58px,9.1vw,142px);line-height:.86;letter-spacing:-.085em;font-weight:500;margin:32px 0 27px;max-width:760px}h1 .serif{font-family:"Playfair Display",Georgia,serif;font-style:normal;font-weight:500;letter-spacing:-.075em}.hero-note{max-width:275px;margin:0 0 34px 5px;font-size:12px;line-height:1.8;color:#555}.hero-actions{display:flex;align-items:center;gap:24px;margin-left:5px}.primary-link{display:inline-flex;align-items:center;gap:16px;background:var(--ink);color:white;padding:16px 20px;font-size:10px;letter-spacing:.13em;text-transform:uppercase;transition:transform .35s var(--ease),background .35s}.primary-link:hover{transform:translateY(-3px);background:#292929}.arrow{font-size:17px;line-height:0}.text-link{font-size:10px;letter-spacing:.1em;text-transform:uppercase;border-bottom:1px solid var(--ink);padding-bottom:5px}
.hero-art{position:relative;min-height:560px;height:min(70vh,760px);max-height:780px;isolation:isolate}.hero-image-wrap{position:absolute;inset:0 8% 0 10%;overflow:hidden;background:#fff}.hero-image-wrap > img{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;object-position:center 30%;transform-origin:center bottom}.hero-plate{position:absolute;right:0;top:10%;width:30%;aspect-ratio:3/4;background:var(--rose);z-index:-1}.hero-stamp{position:absolute;left:0;bottom:7%;width:116px;height:116px;border:1px solid var(--ink);border-radius:50%;display:grid;place-items:center;background:var(--paper);font-size:8px;letter-spacing:.15em;text-align:center;text-transform:uppercase;line-height:1.7}.hero-index{position:absolute;right:0;bottom:0;font-size:9px;letter-spacing:.14em;writing-mode:vertical-rl}
.statement{background:#080808;color:#fff;padding:clamp(34px,5vw,64px) var(--gutter);display:flex;align-items:center;justify-content:space-between;gap:24px}.statement p{margin:0;font-size:clamp(24px,4.2vw,56px);line-height:.98;letter-spacing:-.055em;font-weight:500}.statement-mark{width:clamp(34px,5vw,58px);height:clamp(34px,5vw,58px);flex:0 0 auto;background:var(--rose);display:grid;place-items:center;color:#080808;font-size:24px}
.section{padding:clamp(76px,11vw,156px) var(--gutter)}.section-head{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:42px;gap:24px}.section-kicker{font-size:9px;letter-spacing:.2em;text-transform:uppercase}.section-title{font-size:clamp(36px,5.4vw,78px);letter-spacing:-.075em;line-height:.95;font-weight:500;margin:17px 0 0}.section-title em{font-family:"Playfair Display",Georgia,serif;font-style:normal;font-weight:500}.section-aside{font-size:11px;line-height:1.7;color:#555;max-width:190px}
.gallery{display:grid;grid-template-columns:1.08fr .78fr 1fr;gap:clamp(12px,2vw,28px);align-items:start}.gallery-item{margin:0;min-width:0}.gallery-item:nth-child(2){margin-top:92px}.gallery-image{overflow:hidden;background:#fff;position:relative}.gallery-item:nth-child(1) .gallery-image{aspect-ratio:4/5}.gallery-item:nth-child(2) .gallery-image{aspect-ratio:3/4}.gallery-item:nth-child(3) .gallery-image{aspect-ratio:4/5}.gallery-image > img,.gallery-image > picture{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;transform-origin:center bottom}.gallery-image > picture img{width:100%;height:100%;max-width:none;object-fit:cover}.visual-note{font-size:9px;letter-spacing:.08em;color:#666;margin:28px 0 0;text-transform:uppercase}.gallery-caption{display:flex;justify-content:space-between;gap:10px;padding-top:13px;font-size:9px;letter-spacing:.13em;text-transform:uppercase}.gallery-caption span:last-child{color:#777}
.note-band{background:#080808;color:#fff;position:relative;overflow:hidden;padding:clamp(55px,8vw,108px) var(--gutter);display:grid;grid-template-columns:1fr auto;align-items:end;gap:30px}.note-band:before{content:"";position:absolute;left:var(--gutter);top:0;width:72px;height:5px;background:var(--rose)}.note-band h2{font-size:clamp(40px,7vw,96px);letter-spacing:-.08em;line-height:.9;font-weight:500;margin:0;max-width:900px}.note-band h2 em{font-family:"Playfair Display",Georgia,serif;font-style:normal;font-weight:500}.note-band p{font-size:10px;line-height:1.7;max-width:180px;margin:0 0 4px;color:#fff}
.contact{padding:clamp(76px,10vw,140px) var(--gutter) 38px;background:#fff}.contact-top{display:flex;justify-content:space-between;align-items:flex-start;gap:30px}.contact h2{font-size:clamp(48px,8.6vw,122px);line-height:.88;letter-spacing:-.085em;font-weight:500;margin:22px 0 36px}.contact h2 em{font-family:"Playfair Display",Georgia,serif;font-style:normal;font-weight:500}.contact-meta{display:grid;grid-template-columns:1fr 1fr;gap:40px;border-top:1px solid var(--line);padding-top:25px;margin-top:65px}.meta-label{font-size:8px;letter-spacing:.2em;text-transform:uppercase;color:#777;margin-bottom:12px}.meta-value{font-size:12px;line-height:1.8}.meta-value a{border-bottom:1px solid var(--line)}.footer{display:flex;justify-content:space-between;gap:20px;border-top:1px solid var(--line);padding-top:20px;margin-top:75px;font-size:8px;letter-spacing:.14em;text-transform:uppercase;color:#777}
.reveal{will-change:transform,opacity}.image-reveal{clip-path:inset(0 0 0 0)}.motion-toggle{position:fixed;right:16px;bottom:16px;z-index:20;background:white;border:1px solid var(--line);padding:10px 12px;font-size:9px;letter-spacing:.1em;text-transform:uppercase;cursor:pointer}
@media(max-width:760px){.site-nav{height:64px}.nav-right{gap:15px}.nav-right .nav-link{display:none}.hero{min-height:auto;grid-template-columns:1fr;padding-top:60px;gap:32px}.hero-copy{padding:0}.hero h1{font-size:clamp(62px,16vw,104px);margin:26px 0 22px}.hero-art{height:110vw;min-height:380px;max-height:570px;margin:0 4% 0 2%}.hero-image-wrap{inset:0 7% 0 8%}.hero-stamp{width:88px;height:88px;font-size:7px}.hero-note{max-width:250px}.section-head{align-items:flex-start;flex-direction:column;margin-bottom:28px}.section-aside{max-width:260px}.gallery{grid-template-columns:1fr 1fr;gap:22px 12px}.gallery-item:nth-child(2){margin-top:55px}.gallery-item:nth-child(3){grid-column:1/-1;width:72%;margin:0 auto}.note-band{grid-template-columns:1fr}.note-band p{max-width:250px}.contact-top{display:block}.contact-meta{gap:20px;margin-top:48px}.footer{margin-top:55px}.motion-toggle{right:10px;bottom:10px}}
@media(max-width:420px){.brand{font-size:12px}.nav-cta{padding:11px 13px;font-size:9px}.hero-actions{gap:16px}.primary-link{padding:14px 15px}.gallery{gap:18px 10px}.gallery-item:nth-child(3){width:82%}.contact-meta{grid-template-columns:1fr;gap:22px}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}.reveal{opacity:1!important;transform:none!important}}
</style>
</head>
<body>
<header class="site-nav">
<a class="brand" href="#" aria-label="Plaza home">PLAZA<span>LADIES BEAUTY PARLOUR</span></a>
<nav class="nav-right" aria-label="Main navigation"><a class="nav-link" href="#visuals">The mood</a><a class="nav-link" href="#visit">Find us</a><a class="nav-cta" href="tel:+919433466168">Call to enquire ↗</a></nav>
</header>
<main>
<section class="hero">
<div class="hero-copy">
<div class="eyebrow reveal">Bhatpara · West Bengal</div>
<h1 class="reveal">A little<br><span class="serif">more</span> you.</h1>
<p class="hero-note reveal">A beauty appointment, made personal. Take a moment for yourself at Plaza.</p>
<div class="hero-actions reveal"><a class="primary-link" href="https://wa.me/919433466168?text=Hello%20Plaza%2C%20I%27d%20like%20to%20enquire%20about%20an%20appointment.">Enquire on WhatsApp <span class="arrow">↗</span></a><a class="text-link" href="#visit">Visit us</a></div>
</div>
<div class="hero-art">
<div class="hero-plate"></div>
<div class="hero-image-wrap image-reveal" data-parallax-image><img class="hero-image" src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=88" alt="Editorial beauty portrait" loading="eager" fetchpriority="high"></div>
<div class="hero-stamp">A moment<br>for yourself<br>✳</div><div class="hero-index">01 — PLAZA</div>
</div>
</section>
<section class="statement" aria-label="A note on beauty"><p>Beauty is personal.</p><span class="statement-mark" aria-hidden="true">✳</span></section>
<section class="section" id="visuals">
<div class="section-head"><div><div class="section-kicker reveal">A visual note / 01</div><h2 class="section-title reveal">The art of<br><em>feeling good.</em></h2></div><p class="section-aside reveal">A few details. A little inspiration. Your own kind of beautiful.</p></div>
<div class="gallery">
<figure class="gallery-item reveal"><div class="gallery-image image-reveal" data-parallax-image><img src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=85" alt="Beauty tools and cosmetics arranged for an editorial still life" loading="eager"></div><figcaption class="gallery-caption"><span>01 / The details</span><span>Beauty</span></figcaption></figure>
<figure class="gallery-item reveal"><div class="gallery-image image-reveal" data-parallax-image><img src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=85" alt="Close-up editorial portrait" loading="eager"></div><figcaption class="gallery-caption"><span>02 / Your moment</span><span>Care</span></figcaption></figure>
<figure class="gallery-item reveal"><div class="gallery-image image-reveal" data-parallax-image><img src="https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=1000&q=85" alt="Natural beauty editorial portrait" loading="eager"></div><figcaption class="gallery-caption"><span>03 / The feeling</span><span>Confidence</span></figcaption></figure>
</div>
<p class="visual-note">Editorial inspiration imagery · Replace with approved parlour photographs before launch.</p>
</section>
<section class="note-band"><h2 class="reveal">Come as you are.<br><em>Leave feeling you.</em></h2><p class="reveal">Your next little pause starts with a conversation.</p></section>
<section class="contact" id="visit">
<div class="contact-top"><div><div class="section-kicker reveal">02 / Find your way</div><h2 class="reveal">Let's make<br><em>time for you.</em></h2><a class="primary-link reveal" href="tel:+919433466168">Call +91 94334 66168 <span class="arrow">↗</span></a></div></div>
<div class="contact-meta">
<div><div class="meta-label">Visit</div><div class="meta-value">24/3 Sadgope Para Road<br>Bhatpara, West Bengal 743123<br><a href="https://www.google.com/maps/search/?api=1&query=24%2F3%20Sadgope%20Para%20Road%2C%20Bhatpara%2C%20West%20Bengal%20743123" target="_blank" rel="noopener">Open in Maps ↗</a></div></div>
<div><div class="meta-label">Enquiries</div><div class="meta-value"><a href="tel:+919433466168">+91 94334 66168</a><br><a href="https://wa.me/919433466168?text=Hello%20Plaza%2C%20I%27d%20like%20to%20enquire." target="_blank" rel="noopener">WhatsApp ↗</a></div></div>
</div>
<footer class="footer"><span>PLAZA · LADIES BEAUTY PARLOUR</span><span>BHATPARA · WEST BENGAL</span><span>© 2026</span></footer>
</section>
</main>
<button class="motion-toggle" type="button" aria-pressed="false">Motion: on</button>
<script type="module">
function parallaxImages(scope = document, gsap, ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  const travel = 19;
  const selector = "[data-parallax-image]";
  const frames = [...scope.querySelectorAll(selector)];
  if (scope.matches?.(selector)) frames.unshift(scope);
  const instances = (parallaxImages.instances ??= new WeakMap());
  const cleanups = [];

  frames.forEach((frame) => {
    instances.get(frame)?.();
    const image = frame.querySelector(":scope > img, :scope > picture");
    if (!image) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        image,
        { yPercent: 0, scale: 1 + travel / 100, transformOrigin: "center bottom" },
        {
          yPercent: travel,
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, frame);

    const cleanup = () => {
      if (instances.get(frame) !== cleanup) return;
      context.revert();
      instances.delete(frame);
    };
    instances.set(frame, cleanup);
    cleanups.push(cleanup);
  });

  return () => cleanups.forEach((cleanup) => cleanup());
}

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const toggle = document.querySelector('.motion-toggle');
let motionOff = reduce;
let stopMotion = () => {};
toggle.setAttribute('aria-pressed', String(motionOff));
toggle.textContent = motionOff ? 'Motion: off' : 'Motion: on';
toggle.addEventListener('click', () => {
 motionOff = !motionOff;
 toggle.setAttribute('aria-pressed', String(motionOff));
 toggle.textContent = motionOff ? 'Motion: off' : 'Motion: on';
 document.documentElement.classList.toggle('motion-off', motionOff);
 if (motionOff) { stopMotion(); document.querySelectorAll('.reveal').forEach(el => {el.style.opacity=1;el.style.transform='none'}); }
 else location.reload();
});
if (!reduce) {
 try {
  const [{gsap},{ScrollTrigger},{default:Lenis}] = await Promise.all([
   import('https://esm.sh/gsap@3.14.2'),
   import('https://esm.sh/gsap@3.14.2/ScrollTrigger'),
   import('https://esm.sh/lenis@1.3.11')
  ]);
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({lerp:.085,smoothWheel:true,smoothTouch:false});
  lenis.on('scroll',ScrollTrigger.update);
  const lenisFrame = (time)=>lenis.raf(time*1000);
  gsap.ticker.add(lenisFrame);
  stopMotion = () => { cleanupParallax(); gsap.ticker.remove(lenisFrame); ScrollTrigger.getAll().forEach(trigger=>trigger.kill()); gsap.globalTimeline.getChildren().forEach(tween=>tween.kill()); lenis.destroy(); };
  gsap.ticker.lagSmoothing(0);
  const mm = gsap.matchMedia();
  const cleanupParallax = parallaxImages(document, gsap, ScrollTrigger);
  mm.add('(min-width: 761px)',()=>{

   gsap.from('.hero-plate',{scaleY:0,transformOrigin:'top',duration:1.1,ease:'power3.inOut',delay:.35});

  });
  mm.add('(max-width: 760px)',()=>{

  });
  gsap.utils.toArray('.reveal').forEach((el)=>{
   if (el.closest('.hero-copy')) return;
   gsap.from(el,{y:24,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}});
  });
  gsap.utils.toArray('.image-reveal').forEach((frame)=>{
   gsap.from(frame,{clipPath:'inset(0 0 100% 0)',duration:1.15,ease:'power3.inOut',scrollTrigger:{trigger:frame,start:'top 86%',once:true}});
  });
  gsap.from('.hero-copy .reveal',{y:22,opacity:0,duration:1,stagger:.12,ease:'power3.out',delay:.12});
  window.addEventListener('load',()=>ScrollTrigger.refresh(),{once:true});
 } catch (error) {
  console.warn('Motion enhancement unavailable; static layout retained.',error);
 }
}
</script>
</body>
</html>`;
const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#080808"/><path d="M17 46V18h7l16 18V18h7v28h-7L24 28v18z" fill="#fff"/><circle cx="51" cy="13" r="5" fill="#f3b8c8"/></svg>`;
export default {
 async fetch(request) {
  const url = new URL(request.url);
  if (url.pathname === '/favicon.svg') return new Response(FAVICON,{headers:{'content-type':'image/svg+xml;charset=utf-8','cache-control':'public,max-age=86400'}});
  if (url.pathname === '/site.webmanifest') return new Response(JSON.stringify({name:'Plaza Ladies Beauty Parlour',short_name:'Plaza',start_url:'/',display:'standalone',background_color:'#ffffff',theme_color:'#ffffff',icons:[{src:'/favicon.svg',sizes:'any',type:'image/svg+xml',purpose:'any'}]}),{headers:{'content-type':'application/manifest+json;charset=utf-8','cache-control':'public,max-age=86400'}});
  if (url.pathname === '/robots.txt') return new Response('User-agent: *\\nAllow: /',{headers:{'content-type':'text/plain'}});
  if (url.pathname !== '/' && url.pathname !== '/index.html') return new Response('Not found',{status:404});
  return new Response(HTML,{headers:{'content-type':'text/html;charset=utf-8','cache-control':'no-store, no-cache, must-revalidate','x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin','x-frame-options':'SAMEORIGIN'}});
 }
};