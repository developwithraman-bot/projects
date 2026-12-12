const HTML = String.raw\`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#f7f5f1">
<meta name="description" content="Plaza Ladies Beauty Parlour in Bhatpara, West Bengal. A considered space for your next beauty appointment.">
<meta property="og:title" content="Plaza — Ladies Beauty Parlour, Bhatpara">
<meta property="og:description" content="Beauty is personal. Find Plaza in Bhatpara.">
<meta property="og:type" content="website">
<title>Plaza — Ladies Beauty Parlour, Bhatpara</title>
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="manifest" href="/site.webmanifest">
<link rel="preconnect" href="https://images.unsplash.com">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:wght@500;600&display=swap" rel="stylesheet">
<style>
:root{--paper:#f7f5f1;--white:#fff;--ink:#11110f;--muted:#77746e;--rose:#f0b8c8;--peach:#f4c9b5;--lilac:#d8c9f0;--blue:#c8dff0;--mint:#cfe4d7;--line:rgba(17,17,15,.16);--gutter:clamp(20px,5.4vw,84px);--ease:cubic-bezier(.19,1,.22,1)}
*{box-sizing:border-box}html{scroll-behavior:auto;scroll-padding-top:90px}body{margin:0;background:var(--paper);color:var(--ink);font-family:"DM Sans",sans-serif;-webkit-font-smoothing:antialiased}body,button,a{font-synthesis:none}a{color:inherit;text-decoration:none}button{font:inherit}img{display:block;max-width:100%}::selection{background:var(--rose);color:var(--ink)}:focus-visible{outline:2px solid #7c4f9c;outline-offset:4px}.skip{position:fixed;top:8px;left:8px;z-index:100;background:var(--ink);color:#fff;padding:12px 16px;transform:translateY(-150%)}.skip:focus{transform:none}
.topline{height:5px;background:linear-gradient(90deg,var(--rose) 0 20%,var(--peach) 20% 40%,#f1e2a9 40% 60%,var(--mint) 60% 80%,var(--lilac) 80%)}.nav{height:78px;padding:0 var(--gutter);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:30;background:rgba(247,245,241,.9);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px)}.brand{display:flex;align-items:center;gap:12px}.brand-mark{width:34px;height:34px;border:1px solid var(--ink);border-radius:50%;display:grid;place-items:center;font:600 18px "Playfair Display",serif}.brand-name{font:800 13px Manrope,sans-serif;letter-spacing:.18em}.brand-name small{display:block;font:600 8px "DM Sans",sans-serif;letter-spacing:.16em;margin-top:5px;color:var(--muted)}.nav-links{display:flex;align-items:center;gap:clamp(18px,3vw,42px);font-size:10px;letter-spacing:.12em;text-transform:uppercase}.nav-links a:not(.nav-cta){position:relative;padding:10px 0}.nav-links a:not(.nav-cta):after{content:"";position:absolute;left:0;bottom:4px;width:100%;height:1px;background:currentColor;transform:scaleX(0);transform-origin:right;transition:transform .4s var(--ease)}.nav-links a:not(.nav-cta):hover:after{transform:scaleX(1);transform-origin:left}.nav-cta{background:var(--ink);color:#fff;padding:14px 19px;display:inline-flex;align-items:center;gap:18px;transition:background .35s,transform .35s var(--ease)}.nav-cta:hover{background:#3b3438;transform:translateY(-2px)}.nav-cta b{font-size:15px;font-weight:400}
.hero{min-height:min(850px,calc(100svh - 83px));padding:clamp(44px,6vw,92px) var(--gutter) clamp(52px,7vw,104px);display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr);align-items:center;gap:clamp(26px,5vw,78px);overflow:hidden}.hero-copy{position:relative;z-index:2}.eyebrow{display:flex;align-items:center;gap:12px;font-size:9px;letter-spacing:.22em;text-transform:uppercase;font-weight:700}.eyebrow:before{content:"";width:28px;height:1px;background:var(--ink)}h1{font:600 clamp(64px,9vw,138px)/.84 "Playfair Display",Georgia,serif;letter-spacing:-.075em;margin:34px 0 26px;max-width:690px}h1 span{font:800 .84em/.9 Manrope,sans-serif;letter-spacing:-.095em;display:block;margin-left:-.035em}.hero-copy>p{max-width:310px;margin:0 0 32px 4px;color:#5f5b55;font-size:13px;line-height:1.8}.hero-actions{display:flex;align-items:center;gap:24px}.primary{display:inline-flex;align-items:center;justify-content:space-between;gap:25px;background:var(--ink);color:#fff;padding:17px 20px;font-size:10px;letter-spacing:.1em;text-transform:uppercase;transition:transform .35s var(--ease),background .35s}.primary:hover{transform:translateY(-3px);background:#373330}.primary span{font-size:16px}.quiet-link{font-size:10px;letter-spacing:.1em;text-transform:uppercase;border-bottom:1px solid var(--ink);padding:0 0 5px}.hero-visual{height:clamp(450px,63vw,740px);max-height:78vh;min-height:440px;position:relative;perspective:1100px}.hero-frame{position:absolute;inset:0 9% 0 8%;overflow:hidden;background:var(--rose);transform-style:preserve-3d}.hero-frame img{width:100%;height:100%;object-fit:cover;object-position:center 34%;transform:scale(1.04);will-change:transform}.hero-color{position:absolute;z-index:-1;right:0;top:8%;width:35%;height:65%;background:var(--rose)}.hero-card{position:absolute;left:0;bottom:9%;width:clamp(120px,16vw,205px);aspect-ratio:1;background:var(--lilac);padding:17px;display:flex;flex-direction:column;justify-content:space-between;transform:rotate(-5deg);box-shadow:0 18px 40px rgba(0,0,0,.08)}.hero-card .asterisk{font:48px/1 "Playfair Display",serif}.hero-card small{font-size:8px;line-height:1.5;letter-spacing:.14em;text-transform:uppercase}.hero-side{position:absolute;right:0;bottom:0;writing-mode:vertical-rl;font-size:8px;letter-spacing:.2em;text-transform:uppercase;color:var(--muted)}.hero-number{position:absolute;top:0;right:0;font:500 10px Manrope;letter-spacing:.16em}
.statement{background:var(--ink);color:#fff;padding:clamp(32px,5vw,64px) var(--gutter);display:flex;align-items:center;justify-content:space-between;gap:24px}.statement p{margin:0;font:500 clamp(30px,5vw,68px)/.98 "Playfair Display",serif;letter-spacing:-.045em}.statement-mark{width:clamp(40px,5vw,62px);height:clamp(40px,5vw,62px);flex:none;background:var(--rose);color:var(--ink);display:grid;place-items:center;font-size:25px}
.section{padding:clamp(78px,10vw,150px) var(--gutter)}.section-head{display:flex;align-items:flex-end;justify-content:space-between;gap:28px;margin-bottom:clamp(30px,4vw,54px)}.kicker{font-size:9px;letter-spacing:.2em;text-transform:uppercase;font-weight:700}.section-title{font:500 clamp(42px,6.4vw,88px)/.92 "Playfair Display",serif;letter-spacing:-.065em;margin:18px 0 0}.section-title span{font:800 .78em/.95 Manrope,sans-serif;letter-spacing:-.09em}.section-aside{font-size:11px;line-height:1.8;color:var(--muted);max-width:220px;margin:0 0 3px}
.gallery{display:grid;grid-template-columns:1.05fr .78fr 1fr;gap:clamp(14px,2.4vw,34px);align-items:start}.gallery-item{margin:0;min-width:0;perspective:1000px}.gallery-item:nth-child(2){margin-top:clamp(55px,8vw,112px)}.gallery-item:nth-child(3){margin-top:22px}.gallery-image{position:relative;overflow:hidden;background:var(--rose);transform-style:preserve-3d;will-change:transform}.gallery-item:nth-child(1) .gallery-image{aspect-ratio:4/5;background:var(--peach)}.gallery-item:nth-child(2) .gallery-image{aspect-ratio:3/4;background:var(--lilac)}.gallery-item:nth-child(3) .gallery-image{aspect-ratio:4/5;background:var(--mint)}.gallery-image img{width:100%;height:100%;object-fit:cover;transition:transform 1.2s var(--ease),filter .7s}.gallery-item:hover .gallery-image img{transform:scale(1.055)}.gallery-caption{display:flex;justify-content:space-between;gap:10px;padding-top:14px;font-size:9px;letter-spacing:.14em;text-transform:uppercase}.gallery-caption span:last-child{color:var(--muted)}.gallery-note{font-size:9px;letter-spacing:.08em;color:var(--muted);margin:26px 0 0}
.feature{display:grid;grid-template-columns:1.1fr .9fr;min-height:580px;background:var(--peach);overflow:hidden}.feature-visual{min-height:580px;position:relative;overflow:hidden;background:var(--rose)}.feature-visual img{width:100%;height:100%;position:absolute;inset:0;object-fit:cover;object-position:center 35%}.feature-copy{padding:clamp(36px,6vw,86px);display:flex;flex-direction:column;justify-content:space-between}.feature-copy .section-title{font-size:clamp(42px,5.5vw,74px);max-width:530px}.feature-copy p{font-size:12px;line-height:1.9;max-width:290px;color:#51453f;margin:32px 0}.feature-index{font-size:9px;letter-spacing:.18em;text-transform:uppercase}
.visit{padding:clamp(80px,10vw,145px) var(--gutter)}.visit-layout{display:grid;grid-template-columns:1fr 1fr;gap:clamp(35px,7vw,100px);align-items:start}.visit-title{font:500 clamp(52px,8vw,112px)/.88 "Playfair Display",serif;letter-spacing:-.075em;margin:20px 0 32px}.visit-title span{font:800 .78em/.9 Manrope,sans-serif;letter-spacing:-.09em}.visit-intro{font-size:12px;line-height:1.8;color:var(--muted);max-width:280px}.visit-panel{border-top:1px solid var(--ink)}.visit-row{padding:23px 0;border-bottom:1px solid var(--line);display:grid;grid-template-columns:110px 1fr;gap:20px}.visit-label{font-size:8px;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);padding-top:4px}.visit-value{font-size:12px;line-height:1.8}.visit-value a{border-bottom:1px solid rgba(17,17,15,.35)}.visit-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}.secondary{display:inline-flex;align-items:center;gap:18px;padding:15px 18px;border:1px solid var(--ink);font-size:9px;letter-spacing:.1em;text-transform:uppercase;transition:background .3s,color .3s}.secondary:hover{background:var(--ink);color:#fff}
.footer{background:var(--ink);color:#fff;padding:clamp(50px,7vw,90px) var(--gutter) 24px}.footer-top{display:flex;justify-content:space-between;align-items:flex-start;gap:24px;padding-bottom:55px}.footer-brand{font:800 clamp(32px,6vw,76px)/.9 Manrope,sans-serif;letter-spacing:-.1em}.footer-brand small{display:block;font:500 9px "DM Sans",sans-serif;letter-spacing:.2em;margin-top:14px;color:#c5c0ba}.footer-cta{font:500 clamp(25px,4vw,48px)/1.05 "Playfair Display",serif;max-width:320px;text-align:right}.footer-cta a{border-bottom:1px solid var(--rose);padding-bottom:5px}.footer-bottom{border-top:1px solid rgba(255,255,255,.22);padding-top:20px;display:flex;justify-content:space-between;gap:20px;font-size:8px;letter-spacing:.15em;text-transform:uppercase;color:#bdb8b1}
.progress{position:fixed;z-index:40;top:0;left:0;width:100%;height:3px;pointer-events:none}.progress span{display:block;width:0;height:100%;background:var(--rose);transform-origin:left}.mobile-action{display:none}
.reveal{will-change:transform,opacity}.image-mask{clip-path:inset(0 0 0 0)}
@media(max-width:850px){.hero{grid-template-columns:.9fr 1.1fr;gap:26px}.hero-visual{height:68vw;min-height:420px}.feature{grid-template-columns:1fr 1fr}.feature-visual{min-height:520px}.feature-copy{padding:35px}.visit-layout{gap:36px}}
@media(max-width:650px){html{scroll-padding-top:70px}.nav{height:66px}.nav-links{gap:0}.nav-links a:not(.nav-cta){display:none}.nav-cta{padding:12px 14px;font-size:9px}.hero{display:flex;flex-direction:column;align-items:stretch;padding-top:54px;gap:34px;min-height:auto}.hero-copy{max-width:550px}.hero h1{font-size:clamp(65px,16vw,104px);margin:26px 0 22px}.hero-copy>p{font-size:12px;max-width:280px}.hero-visual{height:112vw;min-height:390px;max-height:580px;margin:0 3% 0 2%}.hero-frame{inset:0 8% 0 7%}.hero-card{width:112px;padding:12px}.hero-card .asterisk{font-size:38px}.hero-side{font-size:7px}.statement{padding:28px var(--gutter)}.section-head{align-items:flex-start;flex-direction:column}.section-aside{max-width:280px}.gallery{grid-template-columns:1fr 1fr;gap:24px 13px}.gallery-item:nth-child(2){margin-top:48px}.gallery-item:nth-child(3){grid-column:1/-1;width:76%;margin:0 auto}.feature{grid-template-columns:1fr}.feature-visual{min-height:110vw;max-height:560px}.feature-copy{min-height:380px;padding:35px var(--gutter)}.feature-copy .section-title{font-size:clamp(44px,11vw,68px)}.visit-layout{grid-template-columns:1fr;gap:40px}.visit-title{font-size:clamp(58px,14vw,90px)}.visit-row{grid-template-columns:90px 1fr}.footer-top{flex-direction:column;padding-bottom:42px}.footer-cta{text-align:left}.footer-bottom{flex-wrap:wrap}.mobile-action{display:flex;position:fixed;z-index:35;left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom));justify-content:center;align-items:center;gap:12px;background:var(--ink);color:#fff;padding:15px 18px;font-size:10px;letter-spacing:.1em;text-transform:uppercase;box-shadow:0 8px 28px rgba(0,0,0,.18)}body{padding-bottom:72px}}
@media(max-width:390px){.hero-actions{gap:15px}.primary{padding:15px 14px;gap:14px;font-size:9px}.quiet-link{font-size:9px}.gallery{gap:18px 10px}.gallery-item:nth-child(3){width:84%}.visit-row{grid-template-columns:78px 1fr}}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}.reveal{opacity:1!important;transform:none!important}.image-mask{clip-path:none!important}}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<div class="topline" aria-hidden="true"></div>
<div class="progress" aria-hidden="true"><span id="progress"></span></div>
<header class="nav">
<a class="brand" href="#" aria-label="Plaza home"><span class="brand-mark">P</span><span class="brand-name">PLAZA<small>LADIES BEAUTY PARLOUR</small></span></a>
<nav class="nav-links" aria-label="Main navigation"><a href="#visuals">Visual story</a><a href="#visit">Find us</a><a class="nav-cta" href="https://wa.me/919433466168?text=Hello%20Plaza%2C%20I%27d%20like%20to%20enquire.">Say hello <b>↗</b></a></nav>
</header>
<main id="main">
<section class="hero">
<div class="hero-copy">
<div class="eyebrow reveal">Bhatpara · West Bengal · 01 / 04</div>
<h1 class="reveal">Beauty is <span>personal.</span></h1>
<p class="reveal">Plaza Ladies Beauty Parlour. A place to take a breath, find your rhythm and make a little time for yourself.</p>
<div class="hero-actions reveal"><a class="primary" href="https://wa.me/919433466168?text=Hello%20Plaza%2C%20I%27d%20like%20to%20enquire%20about%20an%20appointment.">Start a conversation <span>↗</span></a><a class="quiet-link" href="#visuals">Explore the space</a></div>
</div>
<div class="hero-visual" data-depth>
<div class="hero-color"></div>
<div class="hero-frame image-mask"><img src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1500&q=90" alt="Beauty editorial portrait in soft natural light" fetchpriority="high"></div>
<div class="hero-card"><span class="asterisk">✳</span><small>A moment<br>that is yours.<br>Plaza / Bhatpara</small></div>
<div class="hero-number">PLZ — 001</div><div class="hero-side">Beauty · Care · Confidence</div>
</div>
</section>
<section class="statement" aria-label="Plaza's point of view"><p>Beauty is personal.</p><span class="statement-mark" aria-hidden="true">✳</span></section>
<section class="section" id="visuals">
<div class="section-head"><div><div class="kicker reveal">01 / Visual story</div><h2 class="section-title reveal">A little care.<br><span>A little colour.</span></h2></div><p class="section-aside reveal">A visual mood for Plaza — thoughtful details, expressive portraits and the feeling of a fresh start.</p></div>
<div class="gallery">
<figure class="gallery-item reveal" data-tilt><div class="gallery-image image-mask"><img src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1000&q=88" alt="Beauty products and tools arranged as a still life" loading="lazy"></div><figcaption class="gallery-caption"><span>01 / The details</span><span>Beauty</span></figcaption></figure>
<figure class="gallery-item reveal" data-tilt><div class="gallery-image image-mask"><img src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1000&q=88" alt="Close editorial portrait with natural makeup" loading="lazy"></div><figcaption class="gallery-caption"><span>02 / Your moment</span><span>Care</span></figcaption></figure>
<figure class="gallery-item reveal" data-tilt><div class="gallery-image image-mask"><img src="https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=1100&q=88" alt="Expressive beauty portrait in soft light" loading="lazy"></div><figcaption class="gallery-caption"><span>03 / The feeling</span><span>Confidence</span></figcaption></figure>
</div>
<p class="gallery-note">Editorial reference photography · Replace with approved Plaza photographs for the final client handoff.</p>
</section>
<section class="feature">
<div class="feature-visual image-mask"><img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=88" alt="Portrait in warm natural light" loading="lazy"></div>
<div class="feature-copy"><div><div class="kicker reveal">02 / The Plaza feeling</div><h2 class="section-title reveal">Make room<br>for <span>yourself.</span></h2><p class="reveal">The best details are the ones that feel like you. Discover a little inspiration, then come say hello.</p></div><div class="feature-index reveal">PLAZA · BHATPARA · WEST BENGAL</div></div>
</section>
<section class="visit" id="visit">
<div class="visit-layout">
<div><div class="kicker reveal">03 / Find your way</div><h2 class="visit-title reveal">See you<br><span>at Plaza.</span></h2><p class="visit-intro reveal">For enquiries and appointment details, reach out directly. We look forward to hearing from you.</p></div>
<div class="visit-panel reveal">
<div class="visit-row"><div class="visit-label">Address</div><div class="visit-value">24/3 Sadgope Para Road<br>Bhatpara, West Bengal 743123</div></div>
<div class="visit-row"><div class="visit-label">Phone</div><div class="visit-value"><a href="tel:+919433466168">+91 94334 66168</a></div></div>
<div class="visit-row"><div class="visit-label">Connect</div><div class="visit-value"><a href="https://wa.me/919433466168?text=Hello%20Plaza%2C%20I%27d%20like%20to%20enquire." target="_blank" rel="noopener">WhatsApp ↗</a></div></div>
<div class="visit-actions"><a class="primary" href="tel:+919433466168">Call Plaza <span>↗</span></a><a class="secondary" href="https://www.google.com/maps/search/?api=1&query=24%2F3%20Sadgope%20Para%20Road%2C%20Bhatpara%2C%20West%20Bengal%20743123" target="_blank" rel="noopener">Open in Maps ↗</a></div>
</div>
</div>
</section>
</main>
<footer class="footer">
<div class="footer-top"><div class="footer-brand">PLAZA<small>LADIES BEAUTY PARLOUR · BHATPARA</small></div><div class="footer-cta">A little time<br>for <a href="https://wa.me/919433466168?text=Hello%20Plaza.">yourself ↗</a></div></div>
<div class="footer-bottom"><span>PLAZA · WEST BENGAL</span><span>© 2026</span><span>Made with care.</span></div>
</footer>
<a class="mobile-action" href="https://wa.me/919433466168?text=Hello%20Plaza%2C%20I%27d%20like%20to%20enquire.">WhatsApp Plaza <span>↗</span></a>
<script type="module">
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const progress = document.querySelector('#progress');
const updateProgress = () => {
 const max = document.documentElement.scrollHeight - innerHeight;
 progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
};
addEventListener('scroll', updateProgress, {passive:true});
addEventListener('resize', updateProgress, {passive:true});
updateProgress();
if (!reduced) {
 try {
  const [{gsap},{ScrollTrigger},{default:Lenis}] = await Promise.all([
   import('https://esm.sh/gsap@3.14.2'),
   import('https://esm.sh/gsap@3.14.2/ScrollTrigger'),
   import('https://esm.sh/lenis@1.3.11')
  ]);
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({lerp:.09,smoothWheel:true,smoothTouch:false});
  lenis.on('scroll',ScrollTrigger.update);
  const raf = time => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  gsap.utils.toArray('.reveal').forEach(el => {
   gsap.from(el,{y:24,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}});
  });
  gsap.utils.toArray('.image-mask').forEach(el => {
   gsap.from(el,{clipPath:'inset(0 0 100% 0)',duration:1.2,ease:'power3.inOut',scrollTrigger:{trigger:el,start:'top 86%',once:true}});
  });
  gsap.to('.hero-frame img',{yPercent:8,ease:'none',scrollTrigger:{trigger:'.hero-visual',start:'top bottom',end:'bottom top',scrub:true}});
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  if (fine) {
   document.querySelectorAll('[data-tilt]').forEach(card => {
    const frame = card.querySelector('.gallery-image');
    card.addEventListener('pointermove',e=>{
     const r=card.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
     gsap.to(frame,{rotateY:x*5,rotateX:-y*5,duration:.45,ease:'power2.out',transformPerspective:900});
    });
    card.addEventListener('pointerleave',()=>gsap.to(frame,{rotateX:0,rotateY:0,duration:.7,ease:'elastic.out(1,.55)'}));
   });
   const hero = document.querySelector('[data-depth]');
   hero.addEventListener('pointermove',e=>{
    const r=hero.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
    gsap.to('.hero-frame',{rotateY:x*2.2,rotateX:-y*2.2,duration:.6,ease:'power2.out',transformPerspective:1200});
    gsap.to('.hero-card',{x:x*9,y:y*9,rotate:-5+x*2,duration:.7,ease:'power2.out'});
   });
   hero.addEventListener('pointerleave',()=>gsap.to(['.hero-frame','.hero-card'],{rotateX:0,rotateY:0,x:0,y:0,duration:.8,ease:'power3.out'}));
  }
  addEventListener('load',()=>ScrollTrigger.refresh(),{once:true});
 } catch (error) {
  console.warn('Motion enhancement unavailable; the full static layout remains available.',error);
 }
}
</script>
</body>
</html>\`;
const FAVICON = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#11110f"/><circle cx="32" cy="32" r="25" fill="none" stroke="#f0b8c8" stroke-width="1.5"/><path d="M23 46V18h15c7 0 11 4 11 10s-4 10-11 10h-7v8zm8-15h6c2.5 0 4-1 4-3s-1.5-3-4-3h-6z" fill="#fff"/></svg>\`;
export default {
 async fetch(request) {
  const url = new URL(request.url);
  const headers = {'x-content-type-options':'nosniff','referrer-policy':'strict-origin-when-cross-origin','x-frame-options':'SAMEORIGIN'};
  if (url.pathname === '/favicon.svg') return new Response(FAVICON,{headers:{...headers,'content-type':'image/svg+xml;charset=utf-8','cache-control':'public,max-age=86400'}});
  if (url.pathname === '/site.webmanifest') return new Response(JSON.stringify({name:'Plaza Ladies Beauty Parlour',short_name:'Plaza',start_url:'/',display:'standalone',background_color:'#f7f5f1',theme_color:'#f7f5f1',icons:[{src:'/favicon.svg',sizes:'any',type:'image/svg+xml',purpose:'any'}]}),{headers:{...headers,'content-type':'application/manifest+json;charset=utf-8','cache-control':'public,max-age=86400'}});
  if (url.pathname === '/robots.txt') return new Response('User-agent: *\\nAllow: /',{headers:{...headers,'content-type':'text/plain;charset=utf-8'}});
  if (url.pathname !== '/' && url.pathname !== '/index.html') return new Response('Not found',{status:404,headers});
  return new Response(HTML,{headers:{...headers,'content-type':'text/html;charset=utf-8','cache-control':'no-store, no-cache, must-revalidate'}});
 }
};