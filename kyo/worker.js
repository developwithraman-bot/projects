const html = "<!doctype html>
<html lang=\"en\">
<head>
<meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">
<meta name=\"theme-color\" content=\"#090909\"><link rel=\"icon\" type=\"image/svg+xml\" href=\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org/2000/svg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20rx%3D%2213%22%20fill%3D%22%23090909%22%20stroke%3D%22%23c7cbd1%22%20stroke-width%3D%222%22%2F%3E%3Cpath%20d%3D%22M13%2015h38v7H35v27h-7V22H13z%22%20fill%3D%22%23ffffff%22%2F%3E%3Cpath%20d%3D%22M13%2029h38v7H13z%22%20fill%3D%22%23aeb4bc%22%2F%3E%3Cpath%20d%3D%22M13%2043h23v7H13z%22%20fill%3D%22%23ffffff%22%2F%3E%3C%2Fsvg%3E\"><meta name=\"description\" content=\"KYO — Tokyo culture, image-making and new visual language.\">
<title>KYO — Tokyo Afterimage / Issue 001</title>
<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\"><link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>
<link href=\"https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&family=DM+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap\" rel=\"stylesheet\">






<style id=\"kyo-canonical-styles\">

:root{--red:#f22b20;--black:#101010;--paper:#f0eee7;--blue:#304dff;--acid:#e2f04a;--pink:#ff75b9;--display:'Anton',Impact,sans-serif;--wide:'Archivo Black',sans-serif;--body:'Space Grotesk',sans-serif;--mono:'DM Mono',monospace;--serif:'Instrument Serif',serif;--ease:cubic-bezier(.76,0,.24,1)}
*{box-sizing:border-box}html{scroll-behavior:auto;background:var(--black)}body{margin:0;background:var(--paper);color:var(--black);font-family:var(--body);overflow-x:hidden}body.lock{overflow:hidden}a{color:inherit;text-decoration:none}button{font:inherit;border:0;cursor:pointer}img{display:block;width:100%;height:100%;object-fit:cover}::selection{background:var(--acid);color:#000}

.cursor{position:fixed;z-index:90;left:0;top:0;width:16px;height:16px;border-radius:50%;background:var(--acid);mix-blend-mode:difference;pointer-events:none;transform:translate(-50%,-50%);opacity:0}
.nav{position:absolute;z-index:30;top:0;left:0;width:100%;padding:22px 3vw;display:flex;justify-content:space-between;align-items:center;color:#fff;font:10px var(--mono);letter-spacing:.12em;border-bottom:1px solid #ffffff45}.logo{font:900 25px var(--wide);letter-spacing:-.1em}.nav-right{display:flex;align-items:center;gap:30px}.nav button{color:inherit;background:none;font:10px var(--mono);letter-spacing:.1em}.nav .dot{display:inline-block;width:7px;height:7px;background:var(--acid);border-radius:50%;margin-right:9px}
.scroll-word{position:absolute;bottom:4svh;left:50%;transform:translateX(-50%);font:9px var(--mono);letter-spacing:.2em;z-index:5;white-space:nowrap}
.manifesto{background:var(--black);color:var(--paper);padding:15svh 5vw 13svh;position:relative;overflow:hidden;min-height:90svh}.micro{font:10px var(--mono);letter-spacing:.16em;text-transform:uppercase;color:#999}.manifesto h2{font:clamp(4.5rem,13vw,14rem)/.83 var(--display);letter-spacing:-.025em;text-transform:uppercase;max-width:1200px;margin:9svh 0 6svh}.manifesto h2 em{font:italic clamp(5rem,13vw,14rem)/.8 var(--serif);text-transform:none;color:var(--red);letter-spacing:-.06em}.manifesto-bottom{display:flex;justify-content:space-between;align-items:end;border-top:1px solid #ffffff45;padding-top:18px}.manifesto-bottom p{max-width:300px;font:12px/1.8 var(--body);color:#aaa}.manifesto-bottom strong{font:10px var(--mono);letter-spacing:.12em}
.section-head{display:flex;justify-content:space-between;align-items:start;padding:9svh 4vw 5svh}.section-head h2{font:clamp(4rem,11vw,11rem)/.78 var(--display);letter-spacing:-.025em;text-transform:uppercase;margin:0}.section-head p{font:10px/1.7 var(--mono);max-width:170px}
.story{background:var(--paper);padding-bottom:12svh}.story .section-head h2 span{color:var(--red)}.story-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:1.1vw;padding:0 2vw}.story-large{height:82svh;position:relative;overflow:hidden;background:#222}.story-large img,.story-card img{transition:transform 1.3s var(--ease);filter:saturate(.8)}.story-large:hover img,.story-card:hover img{transform:scale(1.05)}.story-large .overline{position:absolute;inset:0;background:linear-gradient(transparent 55%,#000a);display:flex;flex-direction:column;justify-content:end;padding:4vw;color:white}.overline .tag{font:10px var(--mono);letter-spacing:.14em}.overline h3{font:clamp(3rem,7vw,8rem)/.8 var(--display);margin:16px 0 0;letter-spacing:-.02em}.story-stack{display:grid;gap:1.1vw}.story-card{height:40.45svh;position:relative;overflow:hidden;background:#333;color:white}.story-card:after{content:\"\";position:absolute;inset:0;background:linear-gradient(transparent 40%,#0009)}.story-card .caption{position:absolute;z-index:2;left:20px;right:20px;bottom:20px;display:flex;justify-content:space-between;align-items:end}.caption b{font:clamp(1.8rem,3vw,3rem)/.85 var(--display);text-transform:uppercase}.caption small{font:9px var(--mono)}
.interlude{height:78svh;min-height:550px;background:var(--blue);color:white;position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center}.interlude-bg{position:absolute;inset:0}.interlude-bg img{filter:grayscale(1);mix-blend-mode:screen;opacity:.48;transform:scale(1.18)}.interlude:after{content:\"\";position:absolute;inset:0;background:linear-gradient(120deg,#304dff88,#10101055)}.interlude-word{position:relative;z-index:2;font:clamp(5rem,18vw,20rem)/.75 var(--display);letter-spacing:-.04em;text-align:center;text-transform:uppercase}.interlude-word span{display:block;color:var(--acid);font:italic clamp(4rem,13vw,14rem)/.8 var(--serif);text-transform:none;transform:rotate(-7deg)}
.archive{background:var(--paper);padding:11svh 3vw 14svh}.archive-title{display:flex;justify-content:space-between;align-items:end;margin-bottom:5svh}.archive-title h2{font:clamp(4rem,11vw,11rem)/.8 var(--display);letter-spacing:-.03em;margin:0}.archive-title p{font:10px/1.7 var(--mono)}.archive-grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:1vw}.archive-item:nth-child(2){margin-top:10svh}.archive-item:nth-child(3){margin-top:3svh}.archive-image{height:55svh;overflow:hidden;background:#ccc}.archive-image img{transition:transform 1.2s var(--ease);filter:saturate(.72)}.archive-item:hover img{transform:scale(1.06)}.archive-item h3{font:clamp(1.6rem,2.6vw,2.7rem)/.9 var(--display);text-transform:uppercase;margin:18px 0 8px}.archive-item p{font:9px var(--mono);letter-spacing:.12em;color:#666}
.footer{background:var(--black);color:white;padding:9svh 4vw 3svh;overflow:hidden}.footer-top{display:flex;justify-content:space-between;align-items:start;border-bottom:1px solid #ffffff44;padding-bottom:8svh}.footer-logo{font:clamp(9rem,28vw,30rem)/.7 var(--display);letter-spacing:-.04em;color:var(--red)}.footer-mark{font:10px var(--mono);writing-mode:vertical-rl;letter-spacing:.16em}.footer-bottom{display:flex;justify-content:space-between;padding-top:22px;color:#888;font:9px var(--mono);letter-spacing:.12em}
.menu{position:fixed;inset:0;z-index:60;background:var(--acid);color:var(--black);display:flex;flex-direction:column;justify-content:center;padding:8vw;clip-path:inset(0 0 100% 0);transition:clip-path .85s var(--ease)}.menu.open{clip-path:inset(0 0 0 0)}.menu nav{display:flex;flex-direction:column}.menu nav a{font:clamp(4rem,11vw,12rem)/.86 var(--display);text-transform:uppercase;letter-spacing:-.03em;transition:padding .35s}.menu nav a:hover{padding-left:4vw;color:var(--red)}.menu-close{position:absolute;right:4vw;top:4svh;background:none;font:10px var(--mono);letter-spacing:.12em}
@media(max-width:760px){.nav{padding:17px 5vw}.nav-right{gap:14px}.nav-right .issue{display:none}.manifesto{padding:12svh 6vw;min-height:auto}.manifesto h2{font-size:clamp(4.4rem,17vw,8rem);margin:9svh 0}.manifesto h2 em{font-size:1.05em}.manifesto-bottom{gap:20px;align-items:start;flex-direction:column}.section-head{padding:9svh 5vw 4svh;display:block}.section-head h2{font-size:clamp(4rem,17vw,7rem)}.section-head p{margin-top:24px}.story-grid{grid-template-columns:1fr;padding:0 3vw;gap:3vw}.story-large{height:65svh}.story-large .overline{padding:7vw}.story-stack{grid-template-columns:1fr 1fr;gap:3vw}.story-card{height:32svh}.caption b{font-size:1.8rem}.caption small{font-size:7px}.interlude{height:68svh;min-height:500px}.interlude-word{font-size:22vw}.interlude-word span{font-size:17vw}.archive{padding:9svh 5vw}.archive-title{display:block}.archive-title h2{font-size:17vw}.archive-title p{margin-top:20px}.archive-grid{grid-template-columns:1fr 1fr;gap:14px}.archive-item:nth-child(2){margin-top:8svh}.archive-item:nth-child(3){grid-column:1/-1;margin:0 12vw}.archive-image{height:34svh}.archive-item:nth-child(2) .archive-image{height:42svh}.archive-item:nth-child(3) .archive-image{height:45svh}.archive-item h3{font-size:1.7rem}.footer{padding:8svh 5vw 4svh}.footer-logo{font-size:29vw}.footer-top{padding-bottom:7svh}.footer-bottom{gap:18px;flex-wrap:wrap}.menu{padding:12vw}.menu nav a{font-size:16vw}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*:before,*:after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}.cursor{display:none}}

/* KYO / portrait cutout art direction */
:root{--ease:cubic-bezier(.22,.72,.18,1)}html{scroll-behavior:auto}body{overscroll-behavior-y:none}.scroll-word{display:none!important}.manifesto{background:var(--acid);color:var(--black)}.manifesto h2 em{color:var(--red)}
.story{background:#101010;color:var(--paper)}.story .section-head p{color:#aaa}.story .section-head h2 span{color:var(--acid)}
.story-large,.story-card,.archive-image{background:#171717}.story-large img,.story-card img,.archive-image img{object-fit:cover;transition:transform 1.8s cubic-bezier(.22,.72,.18,1);will-change:transform;backface-visibility:hidden}
.interlude{background:var(--red)}.footer{background:var(--red);color:var(--black)}.footer-logo{color:var(--acid);text-shadow:5px 5px 0 #090909}.menu{background:var(--acid)}
@media(max-width:760px){.manifesto{min-height:0}}.image-page{position:fixed;inset:0;z-index:100;background:#101010;color:#f0eee7;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(280px,.65fr);opacity:0;visibility:hidden;pointer-events:none;transition:opacity .5s,visibility .5s}.image-page.open{opacity:1;visibility:visible;pointer-events:auto}.image-page-visual{height:100%;overflow:hidden;background:#171717;position:relative}.image-page-visual img{object-fit:contain;transition:transform .8s;cursor:zoom-in}.image-page-visual.zoomed img{transform:scale(1.55);cursor:zoom-out}.image-page-copy{padding:9svh 4vw 5svh;display:flex;flex-direction:column;justify-content:space-between}.image-page-kicker{font:10px var(--mono);letter-spacing:.16em;color:var(--acid)}.image-page-copy h2{font:clamp(3.5rem,7vw,8rem)/.82 var(--display);text-transform:uppercase;letter-spacing:-.03em;margin:6svh 0 2svh}.image-page-copy p{font:13px/1.8 var(--body);color:#aaa;max-width:34ch}.image-page-controls{display:flex;justify-content:space-between;align-items:center;border-top:1px solid #ffffff55;padding-top:18px;font:10px var(--mono);letter-spacing:.12em}.image-page-controls button,.image-page-close{background:none;color:inherit;font:10px var(--mono);letter-spacing:.12em;padding:12px 0}.image-page-close{position:absolute;z-index:3;right:3vw;top:3svh}.story-large,.story-card,.archive-item{cursor:pointer}.story-large:before,.story-card:before,.archive-item:before{content:\"VIEW ↗\";position:absolute;z-index:8;top:18px;right:18px;background:var(--acid);color:#101010;padding:9px 12px;font:9px var(--mono);letter-spacing:.12em;opacity:0;transform:translateY(8px);transition:.3s}.story-large:hover:before,.story-card:hover:before,.archive-item:hover:before{opacity:1;transform:none}.story-large,.story-card,.archive-item{transition:transform .5s}.story-large:hover,.story-card:hover,.archive-item:hover{transform:translateY(-5px)}@media(max-width:760px){.image-page{grid-template-columns:1fr;grid-template-rows:58svh 1fr}.image-page-copy{padding:3svh 6vw 4svh}.image-page-copy h2{font-size:14vw;margin:2svh 0}.image-page-copy p{font-size:11px}.image-page-close{right:6vw;top:2svh}.image-page-controls{padding-top:10px}}.image-page{transition:opacity .42s cubic-bezier(.22,.72,.18,1),visibility .42s}.image-page-visual img{width:100%;height:100%;object-fit:contain;will-change:transform}.image-page-copy,.image-page-visual{min-width:0}.image-page.open .image-page-copy{animation:imageCopyIn .65s cubic-bezier(.22,.72,.18,1) both}@keyframes imageCopyIn{from{opacity:0;transform:translate3d(22px,0,0)}to{opacity:1;transform:translate3d(0,0,0)}}@media(prefers-reduced-motion:reduce){.image-page.open .image-page-copy{animation:none}}
.kyo-char{display:inline-block;will-change:transform,opacity;backface-visibility:hidden;}
@media(max-width:760px){.kyo-char{will-change:auto}}
@media(prefers-reduced-motion:reduce){.kyo-char{transform:none!important;opacity:1!important;will-change:auto}}





/* PERFORMANCE PASS — stable viewport units and bounded compositing */
html{scroll-padding-top:env(safe-area-inset-top)}
body{min-height:100%;overscroll-behavior-x:none}
img{backface-visibility:hidden}
.story-large img,.story-card img,.archive-image img{will-change:auto}
@media(max-width:760px){
 .story-large{height:65svh}
 .story-card{height:32svh}
 .interlude{height:68svh}
 .archive-image{height:34svh}
 .archive-item:nth-child(2) .archive-image{height:42svh}
 .archive-item:nth-child(3) .archive-image{height:45svh}
}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{scroll-behavior:auto!important;animation-duration:.01ms!important;transition-duration:.01ms!important}}




/* KYO performance correction: remove full-viewport SVG turbulence and costly glow layers. */
.noise{display:none!important}



/* KYO identity system — compact editorial wordmark and matching monogram favicon */
.nav .logo{display:inline-flex!important;align-items:center!important;gap:10px!important;letter-spacing:normal!important;font:inherit!important}
.logo-symbol{width:38px;height:38px;display:grid;place-items:center;background:#f22b20;color:#f4f1eb;flex:0 0 auto;transform:rotate(-4deg);box-shadow:3px 3px 0 #080808}
.logo-symbol svg{width:29px;height:29px;display:block}
.logo-type{display:flex;flex-direction:column;gap:1px;line-height:1}
.logo-type b{font:900 25px/.88 var(--wide);letter-spacing:-.09em;color:currentColor}
.logo-type b span{font:9px var(--mono);vertical-align:top;letter-spacing:0;margin-left:2px}
.logo-type small{font:8px/1.2 var(--mono);letter-spacing:.16em;color:currentColor;opacity:.78}
.nav-jp{font:11px var(--body);letter-spacing:.18em;color:#e2f04a;margin:0 8px}
.footer-lockup{display:flex;flex-direction:column;align-items:flex-start;gap:14px}
.footer-lockup>span{font:13px var(--body);letter-spacing:.14em;color:#f4f1eb}
.footer-lockup>span i{font:9px var(--mono);font-style:normal;letter-spacing:.1em;color:#101010;margin-left:8px}
.index-jp{display:block;margin-top:12px;font:clamp(1.15rem,2vw,1.7rem) var(--body);letter-spacing:.12em;color:#f4f1eb;opacity:.78}
@media(max-width:760px){
 .logo-symbol{width:33px;height:33px}.logo-symbol svg{width:25px;height:25px}
 .logo-type b{font-size:22px}.logo-type small{font-size:7px}
 .nav-jp{display:none}
 .footer-lockup{gap:10px}
 .footer-lockup>span{font-size:11px}
}




/* KYO motion system — one coherent responsive composition and its motion surfaces. */
html{overflow-x:clip!important}body{overflow-x:clip}
.hero-ambient-ring--outer{box-shadow:0 0 0 3.5vw #e2f04a08,0 0 0 8vw #ffffff05}
.hero-ambient-ring--inner{width:min(38vw,510px);right:14vw;border-color:#ffffff2c;border-style:dashed}.scroll-word{display:none!important}
@media(max-width:760px){.hero-ambient-ring--inner{right:-1vw;top:62%;width:76vw}
}




/* Footer lockup: keep English descriptor and KYO wordmark static. */
.footer-mark,.footer-logo{animation:none!important;transition:none!important}
/* Footer lockup: descriptor stays attached to KYO, with no entrance motion. */
.footer-lockup{display:flex!important;flex-direction:row!important;align-items:flex-end!important;gap:2.2vw!important}
.footer-lockup .footer-mark{position:static!important;writing-mode:horizontal-tb!important;transform:none!important;opacity:1!important;animation:none!important;transition:none!important;white-space:nowrap!important;margin:0 0 .8em!important}
.footer-logo{transform:none!important;animation:none!important;transition:none!important}
@media(max-width:760px){.footer-lockup{flex-direction:column!important;align-items:flex-start!important;gap:14px!important}.footer-lockup .footer-mark{font-size:8px!important;white-space:normal!important;margin:0!important}}
/* KYO logo palette: black, polished chrome and white */
.logo-symbol{background:linear-gradient(145deg,#090909 0%,#17191c 100%)!important;color:#fff!important;border:1px solid #c7cbd1;box-shadow:3px 3px 0 #aeb4bc!important}
.logo-symbol svg path:nth-child(2){fill:#aeb4bc!important}
.logo-type b{color:#fff!important}
.nav-jp{color:#fff!important}
.nav .dot{background:linear-gradient(135deg,#fff,#9299a2)!important}
.footer-logo{color:#f7f8fa!important;text-shadow:2px 2px 0 #8c929a!important}
.footer-lockup>span{color:#fff!important}
.footer-lockup>span i{color:#b9bec6!important}
@media(prefers-reduced-motion:reduce){.logo-symbol{transition:none!important}}



.nav{border-bottom:0!important;position:absolute}


/* KYO / 001 — canonical motion and composition layer */
html{overflow-x:clip!important}body{overflow-x:clip}
.hero{position:relative!important;display:block!important;width:100%!important;height:100svh!important;min-height:720px!important;max-height:960px!important;overflow:hidden!important;isolation:isolate!important;background:#050505!important;color:#f4f2ec!important}
.hero-bg{position:absolute!important;inset:0!important;z-index:0!important;display:block!important;background:radial-gradient(ellipse at 50% 54%,#222 0%,#101010 47%,#050505 100%)!important}
.hero-bg:before{content:\"\"!important;position:absolute;inset:0;display:block;background:linear-gradient(180deg,#050505b5 0%,transparent 22%,transparent 68%,#050505b8 100%)}
.hero-atmosphere{position:absolute;inset:0;z-index:1;overflow:hidden;pointer-events:none}
.hero-glow{position:absolute;left:50%;top:38%;width:min(75vw,1050px);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,#e2f04a1c 0%,#e2f04a0b 34%,transparent 68%);will-change:transform}
.hero-orbit{position:absolute;left:50%;top:51%;border:1px solid #e2f04a35;border-radius:50%;transform:translate(-50%,-50%)}
.hero-orbit--outer{width:min(82vw,1160px);aspect-ratio:1;box-shadow:0 0 0 4vw #ffffff05,0 0 0 9vw #e2f04a06}
.hero-orbit--inner{width:min(59vw,820px);aspect-ratio:1;border-style:dashed;border-color:#ffffff22}
.hero-crosshair{position:absolute;left:20%;top:30%;width:7px;height:7px;border:1px solid #e2f04a;border-radius:50%;box-shadow:0 0 20px #e2f04a55}
.hero-title{position:absolute!important;left:50%!important;top:48%!important;z-index:2!important;width:100%!important;max-width:none!important;margin:0!important;padding:0 1.5vw!important;transform:translate(-50%,-50%)!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:0!important;color:#e2f04a!important;text-align:center!important;font:normal clamp(8rem,21.5vw,25rem)/.69 var(--display)!important;letter-spacing:-.09em!important;white-space:nowrap!important;text-shadow:0 2px 28px #0008!important;pointer-events:none!important;opacity:1!important}
.hero-title-line{display:block!important;position:relative!important;overflow:hidden!important;width:max-content!important;max-width:100%!important;margin:0!important;padding:0!important;background:none!important;color:#e2f04a!important;text-align:center!important;line-height:.76!important;white-space:nowrap!important}
.hero-title-line:nth-child(2){margin-left:.18em!important}.hero-title-inner{display:block;will-change:transform,opacity}
.kyo-hero-model-wrap{position:absolute!important;left:50%!important;right:auto!important;top:0!important;bottom:0!important;z-index:3!important;display:flex!important;align-items:flex-end!important;justify-content:center!important;width:min(66vw,980px)!important;height:100%!important;margin:0!important;transform:translateX(-50%)!important;overflow:visible!important;pointer-events:none!important}
.kyo-hero-model{display:block!important;position:relative!important;width:100%!important;height:100%!important;max-width:100%!important;object-fit:contain!important;object-position:center bottom!important;filter:drop-shadow(0 18px 36px #0009)!important;transform-origin:50% 100%!important;backface-visibility:hidden;will-change:transform,opacity}
.hero-inner{position:absolute!important;z-index:5!important;inset:0!important;display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:space-between!important;padding:5.5svh 4.5vw 3.2svh!important;pointer-events:none!important}
.hero-kicker{display:flex!important;align-self:flex-start!important;align-items:center!important;gap:10px!important;color:#e6e5df!important;font:9px/1.4 var(--mono)!important;letter-spacing:.18em!important;text-shadow:0 1px 8px #000!important}
.hero-kicker:before{content:\"\"!important;width:28px!important;height:1px!important;background:var(--acid)!important}.hero-kicker [lang=\"ja\"]{color:var(--acid)!important}
.hero-foot{display:flex!important;position:relative!important;left:auto!important;right:auto!important;bottom:auto!important;width:100%!important;margin:0!important;padding:14px 0 0!important;justify-content:space-between!important;align-items:flex-end!important;gap:16px!important;border-top:1px solid #ffffff55;color:#d9d8d2!important;font:8px/1.6 var(--mono)!important;letter-spacing:.1em!important;text-shadow:0 1px 8px #000!important}
.hero-foot .vertical{display:block!important;position:static!important;writing-mode:vertical-rl!important;font-size:8px!important}.hero-sticker,.scroll-word{display:none!important}
.type-break{display:grid!important;grid-template-columns:minmax(0,1.1fr) minmax(260px,.75fr)!important;grid-template-rows:auto 1fr!important;align-items:center!important;column-gap:3vw!important;row-gap:2.6rem!important;min-height:0!important;padding:8.5svh 6vw 9svh!important;background:#080808!important;color:#f4f1eb!important;overflow:hidden!important}
.type-break>.tiny{grid-column:1/-1!important;grid-row:1!important;align-self:start!important;color:var(--acid)!important}.type-break>.tiny span{color:inherit!important}
.type-break h2{grid-column:1!important;grid-row:2!important;align-self:center!important;margin:0!important;order:0!important;font-size:clamp(4.6rem,9.4vw,10.5rem)!important;line-height:.78!important;color:#f4f1eb!important;z-index:2!important}
.type-break h2 span:not(.see-things-kicker){color:var(--acid)!important}
.type-break h2 .see-things-kicker{display:block!important;margin:0 0 2.2svh!important;color:var(--acid)!important;font:9px/1.5 var(--mono)!important;letter-spacing:.16em!important}
.circle-library{grid-column:2!important;grid-row:2!important;justify-self:center!important;align-self:center!important;position:relative!important;width:min(36vw,480px)!important;height:min(36vw,480px)!important;max-width:100%!important;aspect-ratio:1!important;margin:0!important;touch-action:pan-y!important;cursor:grab!important;user-select:none!important;outline:none!important;isolation:isolate!important;perspective:1100px!important;perspective-origin:50% 48%!important}
.circle-library:before,.circle-library:after{content:\"\";position:absolute;left:11%;width:78%;height:16%;border:1px solid #f22b2055;border-radius:50%;pointer-events:none;box-shadow:0 0 28px #f22b2010;transform:rotateX(4deg)}
.circle-library:before{top:12%}.circle-library:after{bottom:12%;border-style:dashed;opacity:.55}.library-orbit{position:absolute;inset:0;border-radius:50%;transform-style:preserve-3d;will-change:transform}
.library-item{position:absolute;left:50%;top:50%;width:29%;height:57%;padding:5px;background:#090909;color:#f4f1eb;text-align:left;border:1px solid #f22b20;border-radius:2px;box-shadow:0 6px 18px #0009;transform-origin:center;overflow:hidden;cursor:pointer;backface-visibility:hidden;transform-style:preserve-3d;transition:box-shadow .24s ease,border-color .24s ease}
.library-item img{display:block;width:100%;height:calc(100% - 19px);object-fit:cover;pointer-events:none;filter:saturate(.78) contrast(1.04)}
.library-item span{display:block;height:19px;padding:6px 1px 0;font:7px var(--mono);letter-spacing:.08em;white-space:nowrap;color:#f4f1eb}
.library-item.active{border-color:var(--acid);box-shadow:0 12px 24px #000c,0 0 0 1px var(--acid)}
.library-current{position:absolute;left:50%;bottom:-7%;transform:translateX(-50%);padding:8px 12px;background:#f22b20;color:#080808;font:8px var(--mono);letter-spacing:.12em;white-space:nowrap;z-index:40}
.circle-library:focus-visible{outline:2px solid var(--acid);outline-offset:8px;border-radius:50%}.circle-library.dragging{cursor:grabbing}
.story-large,.story-card,.archive-item{transform-style:preserve-3d;backface-visibility:hidden}.story-large img,.story-card img,.archive-image img{will-change:transform;backface-visibility:hidden}
.image-page{transition:none!important}
.kyo-scroll-progress{position:fixed;z-index:95;right:clamp(12px,1.5vw,22px);top:50%;width:2px;height:clamp(86px,16vh,144px);transform:translateY(-50%);pointer-events:none;mix-blend-mode:difference;opacity:.72}
.kyo-scroll-progress-track,.kyo-scroll-progress-fill{position:absolute;inset:0;width:2px;display:block}.kyo-scroll-progress-track{background:#ffffff55}.kyo-scroll-progress-fill{background:var(--acid);transform:scaleY(0);transform-origin:top center}
@media(max-width:1050px) and (min-width:761px){
 .hero{min-height:680px!important}.hero-title{font-size:clamp(7rem,20vw,18rem)!important}.kyo-hero-model-wrap{width:min(74vw,850px)!important}
 .type-break{grid-template-columns:minmax(0,1fr) minmax(240px,.72fr)!important;column-gap:2vw!important}
 .type-break h2{font-size:clamp(4.6rem,8.4vw,8rem)!important}.circle-library{width:min(34vw,360px)!important;height:min(34vw,360px)!important}
}
@media(max-width:760px){
 .hero{height:100svh!important;min-height:780px!important;max-height:none!important}.hero-bg{background:radial-gradient(ellipse at 50% 60%,#242424 0%,#0b0b0b 58%,#050505 100%)!important}
 .hero-glow{left:50%;top:58%;width:115vw}.hero-orbit{left:50%;top:58%}.hero-orbit--outer{width:112vw}.hero-orbit--inner{width:82vw}.hero-crosshair{left:15%;top:41%}
 .hero-title{left:50%!important;top:38%!important;width:100%!important;padding:0 1vw!important;font-size:clamp(5.5rem,20vw,9rem)!important;line-height:.76!important}.hero-title-line:nth-child(2){margin-left:.12em!important}
 .kyo-hero-model-wrap{left:50%!important;right:auto!important;top:0!important;bottom:0!important;width:min(100vw,500px)!important;height:100%!important;transform:translateX(-50%)!important}
 .kyo-hero-model{object-position:center bottom!important}.hero-inner{padding:7svh 5vw 3svh!important}
 .hero-kicker{font-size:7px!important;letter-spacing:.13em!important;gap:7px!important}.hero-kicker:before{width:16px!important}
 .hero-foot{font-size:7px!important;gap:8px!important;padding-top:10px!important}.hero-foot .vertical{display:none!important}
 .type-break{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:2.2rem!important;padding:8svh 5vw 9svh!important;min-height:0!important}
 .type-break>.tiny{order:0!important}.type-break h2{order:1!important;font-size:clamp(4.3rem,16vw,6.8rem)!important;margin:0!important}
 .circle-library{order:2!important;align-self:center!important;width:min(76vw,330px)!important;height:min(76vw,330px)!important;margin:0 auto 1.2rem!important}
 .library-current{bottom:-8%!important;font-size:7px!important;padding:7px 9px!important}
 .kyo-scroll-progress{right:6px;width:1px;height:68px;opacity:.42}.kyo-scroll-progress-track,.kyo-scroll-progress-fill{width:1px}
}
@media(prefers-reduced-motion:reduce){
 .kyo-scroll-progress{display:none!important}.hero-orbit{display:none!important}
 
}


/* KYO / 003 — quiet black stage and continuous motion */
.hero,.hero-bg{background:#000!important}
.hero-bg:before,.hero-atmosphere,.hero-glow,.hero-orbit,.hero-crosshair,
.hero-ambient-ring,.hero-ambient-ring--outer,.hero-ambient-ring--inner{display:none!important}
.hero-title{z-index:2!important}
.hero-title-line{overflow:hidden!important}
.hero-title-inner{display:block!important;opacity:1!important;will-change:transform}
.kyo-hero-model-wrap{z-index:3!important}
.kyo-hero-model{opacity:1!important;clip-path:none!important;filter:none!important;will-change:transform}
.hero-kicker,.hero-foot{opacity:1!important}
@media(prefers-reduced-motion:reduce){.hero-title-inner,.kyo-hero-model{will-change:auto!important}}


/* KYO final correction — no hero decoration; one absolute black surface. */
.hero,.hero-bg{background:#000!important;background-image:none!important}
.hero-bg:before,.hero-bg:after,.hero-atmosphere,.hero-glow,.hero-orbit,.hero-crosshair,.hero-ambient-ring,.hero-ambient-ring--outer,.hero-ambient-ring--inner,.hero-solid-shape{display:none!important;content:none!important;box-shadow:none!important;filter:none!important}
.hero{isolation:isolate!important}
.kyo-hero-model-wrap{background:transparent!important}
.hero-title{text-shadow:none!important}
.image-page{transition:opacity .62s cubic-bezier(.2,.72,.18,1),visibility .62s!important}
.image-page-visual img{transition:transform 1.05s cubic-bezier(.2,.72,.18,1)!important}
.story-large,.story-card,.archive-item{transition:transform .8s cubic-bezier(.2,.72,.18,1)!important}

/* Brand lockup: keep TOKYO / IMAGE CULTURE attached to the top-left logo, always static. */
.nav-brand{display:flex!important;align-items:center!important;gap:clamp(16px,2.4vw,36px)!important;min-width:0!important}
.nav-kicker{position:static!important;display:flex!important;align-items:center!important;gap:8px!important;margin:0!important;padding:0!important;font:9px/1.4 var(--mono)!important;letter-spacing:.15em!important;color:#f4f2ec!important;text-shadow:none!important;white-space:nowrap!important;opacity:1!important;transform:none!important;animation:none!important;transition:none!important;pointer-events:none!important}
.nav-kicker:before{width:18px!important;flex:0 0 18px!important}
.nav-kicker [lang=\"ja\"]{color:#b9bec6!important}
@media(max-width:760px){.nav-brand{gap:12px!important}.nav-kicker{font-size:7px!important;letter-spacing:.08em!important;white-space:normal!important;max-width:42vw!important;gap:5px!important}.nav-kicker:before{width:10px!important;flex-basis:10px!important}.nav-kicker [lang=\"ja\"]{display:none!important}}
/* Marquee/ticker strips are prohibited in KYO and future site builds. */
.kyo-marquee,.kyo-marquee-track,.kyo-marquee-group{display:none!important;animation:none!important}

/* Remove the navigation topbar divider completely. */
.nav,.nav:before,.nav:after{border:0!important;box-shadow:none!important;background-image:none!important}

/* KYO navigation: remove every header divider and pseudo-rule. */
header.nav,.nav,.nav::before,.nav::after{border:0!important;outline:0!important;box-shadow:none!important;background-image:none!important}
.nav{border-bottom:0!important}
.nav::before,.nav::after{content:none!important;display:none!important}
/* KYO cylinder: gestures belong to the carousel, not the document scroller. */
.circle-library{touch-action:none!important;overscroll-behavior:contain!important;overscroll-behavior-y:contain!important}
.library-orbit{pointer-events:none}
.library-item{pointer-events:auto}

/* The short rule beside the hero kicker must not appear in the navigation lockup. */
.nav-kicker::before{content:none!important;display:none!important;width:0!important;flex-basis:0!important}


/* KYO topbar hard reset: no divider, pseudo-rule, or motion anywhere in the header. */
header.nav{border:0!important;border-top:0!important;border-right:0!important;border-bottom:0!important;border-left:0!important;outline:0!important;box-shadow:none!important;background:transparent!important;background-image:none!important}
header.nav::before,header.nav::after,header.nav .nav-brand::before,header.nav .nav-brand::after,header.nav .nav-kicker::before,header.nav .nav-kicker::after{content:none!important;display:none!important;animation:none!important;transition:none!important}
header.nav,header.nav *{animation:none!important;transition:none!important}
header.nav .nav-kicker{opacity:1!important;transform:none!important;translate:none!important;border:0!important;outline:0!important;box-shadow:none!important;background:transparent!important;background-image:none!important}

/* KYO MOTION REBUILD — editorial split hero, transform/opacity-only animation system. */
#kyo-hero-root{position:relative;isolation:isolate;background:#050505}
#kyo-hero-root .hero{position:relative!important;display:block!important;width:100%!important;height:100svh!important;min-height:720px!important;max-height:980px!important;overflow:hidden!important;isolation:isolate!important;background:#050505!important;color:#f4f2ec!important}
#kyo-hero-root .hero-art{position:absolute;z-index:1;right:-1vw;bottom:0;width:min(58vw,900px);height:94%;display:flex;align-items:flex-end;justify-content:flex-end;pointer-events:none;transform:translateZ(0);will-change:transform,opacity}
#kyo-hero-root .hero-portrait{display:block;width:100%;height:100%;object-fit:contain;object-position:right bottom;backface-visibility:hidden;transform:translateZ(0);will-change:transform}
#kyo-hero-root .hero-content{position:relative;z-index:3;display:flex;min-height:inherit;flex-direction:column;justify-content:center;align-items:flex-start;padding:17svh 5vw 13svh;pointer-events:none}
#kyo-hero-root .hero-eyebrow{display:flex;align-items:center;gap:12px;margin:0 0 clamp(22px,4vh,48px);font:10px/1.4 var(--mono);letter-spacing:.16em;color:#c6c9cd;text-transform:uppercase}
#kyo-hero-root .hero-eyebrow-mark{width:7px;height:7px;flex:0 0 7px;border-radius:50%;background:#f4f2ec;box-shadow:0 0 0 4px #ffffff12}
#kyo-hero-root .hero-title{display:flex!important;flex-direction:column;align-items:flex-start;gap:0;margin:0!important;padding:0!important;width:auto!important;max-width:72vw!important;color:#f4f2ec!important;text-align:left!important;font:normal clamp(7rem,14vw,14.6rem)/.77 var(--display)!important;letter-spacing:-.055em!important;white-space:nowrap!important;text-shadow:none!important;transform:none!important;opacity:1!important}
#kyo-hero-root .hero-title-line{display:block;overflow:hidden;position:relative;width:max-content;max-width:100%;margin:0!important;padding:0!important;line-height:.78!important;background:none!important;color:inherit!important}
#kyo-hero-root .hero-title-line:last-child{color:var(--acid)!important}
#kyo-hero-root .hero-title-inner{display:block;will-change:transform}
#kyo-hero-root .hero-title-period{color:#f4f2ec}
#kyo-hero-root .hero-description{max-width:34ch;margin:clamp(22px,3.5vh,38px) 0 0;color:#aeb2b7;font:clamp(12px,.95vw,14px)/1.75 var(--body);letter-spacing:.015em}
#kyo-hero-root .hero-footer{position:absolute;z-index:4;left:5vw;right:5vw;bottom:4.2svh;display:grid;grid-template-columns:1fr 1fr auto;align-items:end;gap:24px;color:#c5c8cc;font:8px/1.65 var(--mono);letter-spacing:.12em}
#kyo-hero-root .hero-location{display:flex;flex-direction:column;gap:2px}
#kyo-hero-root .hero-location span+span{color:#777e86}
#kyo-hero-root .hero-issue{color:#8e949c}
#kyo-hero-root .hero-issue span{color:#fff;padding:0 6px}
#kyo-hero-root .hero-prompt{display:flex;align-items:center;gap:12px;color:#f4f2ec;white-space:nowrap}
#kyo-hero-root .hero-prompt span{font:16px/1 var(--body);color:var(--acid)}
#kyo-hero-root .hero-art,#kyo-hero-root .hero-title-inner{backface-visibility:hidden}
.kyo-scroll-progress{contain:layout paint}
.kyo-scroll-progress-fill{transform-origin:top center;will-change:transform}
.library-item{transition:border-color .22s ease,box-shadow .22s ease!important}
.library-item img{transform:translateZ(0);transform-origin:50% 50%;backface-visibility:hidden}
.library-item.is-hovered{border-color:#fff!important;box-shadow:0 12px 25px #000c,0 0 0 1px #ffffff88!important}
@media(max-width:1050px) and (min-width:761px){
 #kyo-hero-root .hero-title{font-size:clamp(6.7rem,13.3vw,11.5rem)!important;max-width:76vw!important}
 #kyo-hero-root .hero-art{width:min(62vw,760px);right:-7vw}
 #kyo-hero-root .hero-description{max-width:31ch}
}
@media(max-width:760px){
 #kyo-hero-root .hero{height:100svh!important;min-height:720px!important;max-height:none!important}
 #kyo-hero-root .hero-content{justify-content:flex-start;padding:17svh 5vw 0}
 #kyo-hero-root .hero-eyebrow{font-size:7px;letter-spacing:.12em;gap:8px;margin-bottom:24px}
 #kyo-hero-root .hero-title{font-size:clamp(4.55rem,18.4vw,7.2rem)!important;line-height:.78!important;max-width:95vw!important}
 #kyo-hero-root .hero-description{max-width:28ch;margin-top:18px;font-size:11px;line-height:1.65}
 #kyo-hero-root .hero-art{right:-16vw;width:112vw;height:62%;z-index:2}
 #kyo-hero-root .hero-portrait{object-position:right bottom}
 #kyo-hero-root .hero-footer{left:5vw;right:5vw;bottom:3.2svh;grid-template-columns:1fr auto;gap:12px;font-size:7px}
 #kyo-hero-root .hero-issue{display:none}
 #kyo-hero-root .hero-prompt{gap:7px}
}
@media(max-width:380px){
 #kyo-hero-root .hero-title{font-size:17.7vw!important}
 #kyo-hero-root .hero-art{right:-23vw;width:120vw;height:59%}
}
@media(prefers-reduced-motion:reduce){
 #kyo-hero-root .hero-art,#kyo-hero-root .hero-title-inner{will-change:auto!important}
 .library-item img{transition:none!important}
}


/* KYO / CENTRED THERMAL PORTRAIT + FULL-WIDTH 3D ARCHIVE */
#kyo-hero-root .hero{height:100svh!important;min-height:760px!important;max-height:1080px!important;overflow:hidden!important}
#kyo-hero-root .hero-art{position:absolute!important;inset:0!important;left:0!important;right:0!important;bottom:0!important;width:100%!important;height:100%!important;margin:0!important;display:flex!important;align-items:center!important;justify-content:center!important;pointer-events:none!important;transform:none!important;translate:var(--camera-x,0px) var(--camera-y,0px)!important;will-change:transform,translate}
#kyo-hero-root .hero-portrait{position:absolute!important;left:50%!important;top:50%!important;width:auto!important;height:116%!important;max-width:96vw!important;max-height:none!important;object-fit:contain!important;object-position:center center!important;transform:translate(-50%,-50%) translateZ(0)!important;filter:contrast(1.06) saturate(.82)!important}
#kyo-hero-root .hero-portrait{z-index:1!important}
 #kyo-hero-root .hero-thermal-reveal{position:absolute!important;left:0;top:0;width:0;height:0;max-width:none;transform:none!important;pointer-events:none!important;z-index:2!important;display:block;opacity:1;mix-blend-mode:normal}
#kyo-hero-root .hero-content{position:absolute!important;inset:0!important;min-height:0!important;display:flex!important;justify-content:flex-start!important;align-items:center!important;padding:18svh 5vw 18svh!important;pointer-events:none!important;z-index:3!important}
#kyo-hero-root .hero-title{max-width:92vw!important;font-size:clamp(6rem,12.4vw,13rem)!important;line-height:.76!important;mix-blend-mode:screen}
#kyo-hero-root .hero-description{max-width:27ch!important}
#kyo-hero-root .hero-footer{z-index:4!important}
#kyo-hero-root .hero-art::after{content:\"\";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(90deg,#050505b8 0%,#05050535 36%,transparent 62%),linear-gradient(0deg,#050505 0%,transparent 23%,transparent 82%,#05050566 100%)}
.kyo-cylinder-section.type-break{display:flex!important;flex-direction:column!important;align-items:stretch!important;justify-content:flex-start!important;gap:0!important;min-height:100svh!important;padding:9svh 0 7svh!important;overflow:hidden!important;background:#080808!important}
.cylinder-heading{position:relative;z-index:3;display:grid;grid-template-columns:1fr auto;align-items:end;gap:18px 4vw;padding:0 6vw 2.5svh}
.cylinder-heading .tiny{grid-column:1/-1;color:var(--acid);font:9px var(--mono);letter-spacing:.16em}
.cylinder-heading h2{grid-column:1;grid-row:2;margin:0;color:#f4f1eb;font:clamp(4.5rem,9vw,10rem)/.78 var(--display);letter-spacing:-.035em}
.cylinder-heading h2 em{font-family:var(--serif);font-weight:400;color:var(--acid);letter-spacing:-.045em}
.cylinder-heading .see-things-kicker{display:block;margin:0 0 2vh;color:var(--acid);font:9px/1.5 var(--mono);letter-spacing:.16em}
.cylinder-heading p{grid-column:2;grid-row:2;max-width:27ch;margin:0 0 .5em;color:#9da1a7;font:12px/1.65 var(--body)}
.circle-library{position:relative!important;display:block!important;width:100vw!important;height:min(70svh,760px)!important;min-height:510px!important;max-width:none!important;aspect-ratio:auto!important;margin:0!important;overflow:visible!important;perspective:1500px!important;perspective-origin:50% 47%!important;touch-action:pan-y!important;cursor:grab!important;isolation:isolate!important}
.circle-library::before,.circle-library::after{content:\"\";position:absolute;left:50%;top:50%;width:min(78vw,66svh,660px);height:min(78vw,66svh,660px);border:1px solid #e2f04a35;border-radius:50%;pointer-events:none;transform:translate(-50%,-50%);box-shadow:0 0 45px #e2f04a0c}
.circle-library::after{width:min(62vw,54svh,540px);height:min(62vw,54svh,540px);border-style:dashed;opacity:.45}
.library-orbit{position:absolute;inset:0;transform-style:preserve-3d!important;transform-origin:50% 50%;will-change:transform}
.library-item{position:absolute!important;left:50%!important;top:50%!important;width:clamp(220px,21vw,390px)!important;height:min(56svh,560px)!important;padding:0!important;margin:0!important;overflow:visible!important;border:0!important;border-radius:18px!important;background:transparent!important;box-shadow:none!important;transform-style:preserve-3d!important;backface-visibility:hidden!important;transition:none!important;cursor:pointer!important}
.library-card-face{position:absolute;inset:0;display:block!important;width:100%!important;height:100%!important;padding:0!important;overflow:hidden;border:1px solid #ffffff42;border-radius:18px;background:#101010;box-shadow:0 18px 45px #0009;transform-style:preserve-3d;backface-visibility:hidden;will-change:transform}
.library-card-face::before{content:\"\";position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(135deg,#ffffff28,transparent 24%,transparent 72%,#e2f04a20);opacity:.55}
.library-card-face::after{content:\"\";position:absolute;inset:0;z-index:3;pointer-events:none;background:linear-gradient(0deg,#050505e8 0%,#05050500 52%);opacity:.9}
.library-card-face img{display:block;width:100%!important;height:100%!important;object-fit:cover!important;pointer-events:none;filter:saturate(.88) contrast(1.06);transform:scale(1.015) translateZ(0);backface-visibility:hidden}
.library-card-label{position:absolute;z-index:4;left:17px;right:17px;bottom:17px;display:flex!important;flex-direction:column;gap:7px;height:auto!important;padding:0!important;font-family:var(--mono);color:#fff!important;white-space:normal!important}
.library-card-label b{font:clamp(11px,1vw,14px)/1.2 var(--mono);letter-spacing:.12em}
.library-card-label small{font:8px/1.4 var(--mono);letter-spacing:.12em;color:var(--acid)}
.library-card-reveal{position:absolute;z-index:5;left:17px;right:17px;bottom:70px;display:flex!important;flex-direction:column;gap:8px;height:auto!important;padding:0!important;color:#fff!important;opacity:0;transform:translate3d(0,18px,20px);transition:opacity .28s ease,transform .42s cubic-bezier(.2,.8,.2,1);white-space:normal!important}
.library-card-reveal i{font:8px var(--mono);letter-spacing:.13em;color:var(--acid);font-style:normal}
.library-card-reveal b{font:clamp(25px,3vw,46px)/.92 var(--display);letter-spacing:-.02em}
.library-card-reveal small{font:11px/1.5 var(--body);color:#d1d2d3}
.library-card-reticle{position:absolute;z-index:6;right:16px;top:16px;width:36px;height:36px;border:1px solid #ffffffa0;border-radius:50%;opacity:.7}
.library-card-reticle::before,.library-card-reticle::after{content:\"\";position:absolute;left:50%;top:50%;background:var(--acid);transform:translate(-50%,-50%)}
.library-card-reticle::before{width:18px;height:1px}.library-card-reticle::after{height:18px;width:1px}
.library-item.active .library-card-face{border-color:var(--acid);box-shadow:0 24px 65px #000b,0 0 0 1px #e2f04a55}
.library-item.is-hovered .library-card-reveal{opacity:1;transform:translate3d(0,0,24px)}
.library-item.is-hovered .library-card-label{opacity:.35;transition:opacity .2s ease}
.library-item.is-hovered .library-card-face::before{opacity:1}
.library-current{position:absolute!important;z-index:20!important;left:50%!important;bottom:4%!important;transform:translateX(-50%)!important;padding:10px 15px!important;background:#e2f04a!important;color:#080808!important;font:9px var(--mono)!important;letter-spacing:.12em!important;white-space:nowrap!important}
.library-core{position:absolute;z-index:1;left:50%;top:50%;width:150px;height:150px;transform:translate(-50%,-50%);border:1px solid #ffffff35;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;color:#f4f1eb;background:radial-gradient(circle,#242424 0%,#0b0b0b 72%);box-shadow:0 0 0 18px #ffffff05,0 0 65px #e2f04a0b;pointer-events:none}
.library-core small,.library-core span{font:7px var(--mono);letter-spacing:.16em;color:#aeb2b7}
.library-core b{font:24px/.82 var(--display);text-align:center}
.library-instructions{position:absolute;z-index:12;left:6vw;right:6vw;bottom:4%;display:flex;justify-content:space-between;color:#777e86;font:8px var(--mono);letter-spacing:.12em;pointer-events:none}
.circle-library.dragging{cursor:grabbing!important}
@media(max-width:1050px) and (min-width:761px){
 #kyo-hero-root .hero-portrait{height:108%!important}
 .library-item{width:clamp(210px,25vw,320px)!important;height:53svh!important}
 .circle-library{height:66svh!important}
}
@media(max-width:760px){
 #kyo-hero-root .hero{min-height:760px!important}
 #kyo-hero-root .hero-portrait{height:94%!important;max-width:100vw!important}
 #kyo-hero-root .hero-content{justify-content:flex-start!important;align-items:flex-start!important;padding:17svh 5vw 0!important}
 #kyo-hero-root .hero-title{font-size:clamp(5.2rem,17vw,7.8rem)!important;max-width:96vw!important}
 #kyo-hero-root .hero-description{max-width:24ch!important}
 #kyo-hero-root .hero-art::after{background:linear-gradient(0deg,#050505 0%,#05050555 22%,transparent 55%,#05050555 100%)}
 .kyo-cylinder-section.type-break{min-height:100svh!important;padding:8svh 0 7svh!important}
 .cylinder-heading{grid-template-columns:1fr;padding:0 5vw 2svh;gap:12px}
 .cylinder-heading .tiny{grid-column:1}
 .cylinder-heading h2{grid-column:1;grid-row:2;font-size:clamp(4rem,16vw,6rem)}
 .cylinder-heading p{grid-column:1;grid-row:3;max-width:32ch;font-size:11px}
 .circle-library{height:64svh!important;min-height:470px!important;perspective:1000px!important}
 .library-item{width:clamp(205px,58vw,280px)!important;height:48svh!important}
 .library-current{bottom:3%!important;font-size:8px!important}
 .library-instructions{left:5vw;right:5vw;bottom:0;font-size:6px;letter-spacing:.08em}
 .library-core{width:105px;height:105px}
 .library-core b{font-size:18px}
}
@media(prefers-reduced-motion:reduce){.library-card-reveal{transition:none!important}.library-card-face{will-change:auto!important}}

/* Hero depth stack, larger portrait and Lando-style pointer response. */
#kyo-hero-root .hero-art{position:absolute!important;inset:0!important;left:0!important;right:0!important;top:0!important;bottom:0!important;width:100%!important;height:100%!important;margin:0!important;display:block!important;z-index:3!important;pointer-events:none!important;transform:none!important;translate:none!important;perspective:1250px;transform-style:preserve-3d;will-change:opacity}
#kyo-hero-root .hero-portrait{height:122%!important;max-width:100vw!important;z-index:1!important;transform:perspective(1250px) translate3d(calc(-50% + var(--portrait-x,0px)),calc(-50% + var(--portrait-y,0px)),0) rotateX(var(--portrait-rx,0deg)) rotateY(var(--portrait-ry,0deg)) scale(1.025) translateZ(0)!important;transform-style:preserve-3d!important;will-change:transform}
#kyo-hero-root .hero-thermal-reveal{position:absolute!important;inset:0!important;left:0!important;top:0!important;width:100%!important;height:100%!important;max-width:none!important;transform:none!important;pointer-events:none!important;z-index:2!important;display:block!important;opacity:1!important;mix-blend-mode:normal!important}
#kyo-hero-root .hero-content{z-index:2!important}
#kyo-hero-root .hero-footer{z-index:4!important}
@media(max-width:1050px) and (min-width:761px){#kyo-hero-root .hero-portrait{height:114%!important}}
@media(max-width:760px){#kyo-hero-root .hero-art{inset:0!important;width:100%!important;height:100%!important;right:0!important;bottom:0!important;z-index:3!important}#kyo-hero-root .hero-portrait{height:100%!important;max-width:108vw!important}#kyo-hero-root .hero-content{z-index:2!important}}
@media(max-width:380px){#kyo-hero-root .hero-portrait{height:100%!important;max-width:112vw!important}}
@media(prefers-reduced-motion:reduce){#kyo-hero-root .hero-portrait{will-change:auto!important}}

#kyo-hero-root .kyo-liquid-fallback{display:none!important}
/* KYO portrait framing: show the complete cutout with breathing room. */
#kyo-hero-root .hero-portrait{height:94%!important;max-width:min(82vw,760px)!important;width:auto!important;object-fit:contain!important;object-position:center bottom!important;transform:perspective(1250px) translate3d(calc(-50% + var(--portrait-x,0px)),calc(-50% + var(--portrait-y,0px)),0) rotateX(var(--portrait-rx,0deg)) rotateY(var(--portrait-ry,0deg)) translateZ(0)!important}
@media(max-width:760px){#kyo-hero-root .hero-portrait{height:86%!important;max-width:94vw!important;object-position:center bottom!important}}
@media(max-width:380px){#kyo-hero-root .hero-portrait{height:82%!important;max-width:96vw!important}}

/* Translation-only parallax keeps the thermal composite registered to the portrait. */
#kyo-hero-root .hero-portrait{transform:translate3d(calc(-50% + var(--portrait-x,0px)),calc(-50% + var(--portrait-y,0px)),0)!important}
#kyo-hero-root .hero-thermal-reveal{transform:none!important}
/* KYO thermal canvas is anchored to the hero coordinate space for exact portrait registration. */
#kyoHero>.hero-thermal-reveal{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;z-index:2!important;display:block!important;opacity:1!important;transform:none!important;pointer-events:none!important}
#kyoHero .hero-art{z-index:1!important}
#kyoHero .hero-portrait{z-index:1!important}
#kyoHero .hero-content{z-index:3!important}
#kyoHero .hero-title-inner .kyo-pointer-char{display:inline-block;transform-origin:50% 75%;will-change:transform,color,text-shadow;transition:color .18s ease}
#kyoHero .hero-description,#kyoHero .hero-eyebrow,#kyoHero .hero-footer>div{will-change:transform}
@media(max-width:760px){#kyoHero .hero-title-inner .kyo-pointer-char{will-change:auto}}
@media(prefers-reduced-motion:reduce){#kyoHero .hero-title-inner .kyo-pointer-char{transform:none!important;transition:none!important}}
.cursor.cursor-text{width:38px;height:38px;display:grid;place-items:center;background:var(--acid);mix-blend-mode:difference}
.cursor.cursor-text:after{content:\"MOVE\";font:6px var(--mono);letter-spacing:.12em;color:#fff}
@media(max-width:760px){.cursor{display:none!important}}
/* KYO: native, direct scroll; keep input momentum and browser defaults. */
html,body{scroll-behavior:auto!important;overscroll-behavior-y:auto!important}
body{touch-action:pan-y!important}
#circleLibrary{touch-action:pan-y!important;overscroll-behavior: auto!important;cursor:grab}
#circleLibrary.dragging{cursor:grabbing}
#circleLibrary .library-orbit{transform-style:preserve-3d;will-change:transform}
#circleLibrary .library-item{will-change:transform,filter;transition:border-color .22s ease,box-shadow .22s ease}
#circleLibrary .library-item.is-hovered{border-color:var(--acid);box-shadow:0 20px 42px #000c,0 0 0 1px var(--acid),0 0 24px #e2f04a22}
@media(max-width:760px){#circleLibrary{touch-action:pan-y!important}}
/* Cursor proximity lighting and subtle magnetic response across the editorial system. */
.manifesto,.story,.interlude,.type-break,.archive,.footer{position:relative;isolation:isolate}
 .manifesto:after,.story:after,.interlude:after,.type-break:after,.archive:after,.footer:after{content:\"\";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.18;background:radial-gradient(360px circle at var(--section-x,50%) var(--section-y,50%),#ffffff18,transparent 72%);transition:opacity .25s ease}
.story-large,.story-card,.archive-item,.nav a,.menu a,.footer a{transition:transform .28s cubic-bezier(.2,.75,.25,1),border-color .22s ease,box-shadow .22s ease}
.story-large.pointer-near,.story-card.pointer-near,.archive-item.pointer-near{transform:translate3d(var(--pointer-tx,0px),var(--pointer-ty,0px),0) perspective(900px) rotateX(calc(var(--pointer-rx,0)*1deg)) rotateY(calc(var(--pointer-ry,0)*1deg)) translateZ(calc(var(--pointer-lift,0)*8px))}
.story-large img,.story-card img,.archive-item img{transition:transform .65s cubic-bezier(.2,.75,.25,1),filter .35s ease}
.story-large.pointer-near img,.story-card.pointer-near img,.archive-item.pointer-near img{transform:scale(1.035);filter:saturate(1.12) contrast(1.05)}
.nav a.pointer-near,.menu a.pointer-near,.footer a.pointer-near{transform:translate3d(0,-3px,0);color:var(--acid)}
@media(max-width:760px){.manifesto:after,.story:after,.interlude:after,.type-break:after,.archive:after,.footer:after{display:none}.story-large,.story-card,.archive-item{transform:none!important}}
@media(prefers-reduced-motion:reduce){.manifesto:after,.story:after,.interlude:after,.type-break:after,.archive:after,.footer:after{display:none}.story-large,.story-card,.archive-item{transform:none!important}}

/* KYO hero finish — restrained stage lighting, sharper portrait and quieter pointer. */
#kyoHero{background:#030303!important}
#kyoHero:before{content:\"\";position:absolute;inset:0;z-index:0;pointer-events:none;background:radial-gradient(ellipse 42% 62% at 50% 55%,#202020 0%,#0b0b0b 52%,#030303 100%);opacity:.62}
#kyoHero .hero-portrait{filter:contrast(1.045) saturate(1.035) drop-shadow(0 18px 42px #000b)!important}
#kyoHero .hero-prompt{letter-spacing:.16em!important;color:#f1f0e9!important}
#kyoHero .hero-prompt span{display:inline-block;margin-left:8px;color:var(--acid);transition:transform .35s cubic-bezier(.2,.7,.2,1)}
#kyoHero:has(.hero-prompt:hover) .hero-prompt span{transform:translate(3px,-3px)}
.cursor{width:9px!important;height:9px!important;transition:width .18s ease,height .18s ease,opacity .18s ease}
.cursor.cursor-text{width:30px!important;height:30px!important}
@media(max-width:760px){#kyoHero:before{background:radial-gradient(ellipse 68% 58% at 50% 62%,#1b1b1b 0%,#080808 62%,#030303 100%);opacity:.55}}
@media(prefers-reduced-motion:reduce){#kyoHero .hero-prompt span,.cursor{transition:none!important}}

/* KYO typography: remove the clipping window around the hero title. */
#kyo-hero-root .hero-title-line,
#kyoHero .hero-title-line,
.hero-title-line{
  overflow:visible!important;
  clip-path:none!important;
  -webkit-clip-path:none!important;
  mask:none!important;
  -webkit-mask:none!important;
  contain:none!important;
}
#kyo-hero-root .hero-title-inner,
#kyoHero .hero-title-inner,
.hero-title-inner{
  overflow:visible!important;
  clip-path:none!important;
  -webkit-clip-path:none!important;
  mask:none!important;
  -webkit-mask:none!important;
}

/* KYO — single-scene interactive installation */
#kyo-hero-root .hero{height:100svh!important;min-height:620px!important;max-height:none!important;touch-action:pan-y;cursor:crosshair}
#kyo-hero-root .hero-art{transform:translate3d(var(--kyo-scene-x,0px),var(--kyo-scene-y,0px),0)!important;transition:filter .65s cubic-bezier(.2,.7,.2,1);will-change:transform}
#kyo-hero-root .hero-portrait{transition:filter .7s cubic-bezier(.2,.7,.2,1),transform .18s ease-out;filter:none}
#kyo-hero-root .hero.mode-thermal .hero-portrait{filter:grayscale(1) contrast(1.22) sepia(.35) hue-rotate(315deg) saturate(3.2) brightness(.92)}
#kyo-hero-root .hero.mode-chrome .hero-portrait{filter:grayscale(1) contrast(1.42) brightness(1.08)}
#kyo-hero-root .hero.mode-thermal .hero-thermal-reveal{opacity:.95!important}
#kyo-hero-root .hero.mode-chrome .hero-thermal-reveal{opacity:.12!important}
#kyo-hero-root .kyo-scene-controls{position:absolute;z-index:12;right:5vw;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:flex-end;gap:9px;color:#f1f0e9;font:9px/1 var(--mono);letter-spacing:.13em}
#kyo-hero-root .kyo-control-label{color:#737b84;font-size:8px;margin-bottom:7px}
#kyo-hero-root .kyo-scene-controls button{appearance:none;background:transparent;color:#8d949c;border:1px solid #ffffff38;padding:11px 14px;min-width:92px;text-align:right;font:9px var(--mono);letter-spacing:.13em;transition:color .25s,border-color .25s,background .25s}
#kyo-hero-root .kyo-scene-controls button:hover,#kyo-hero-root .kyo-scene-controls button.is-active{color:#e2f04a;border-color:#e2f04a;background:#e2f04a0c}
#kyo-hero-root .kyo-control-hint{margin-top:12px;color:#626a73;font-size:7px}
#kyo-hero-root .hero-prompt{display:none!important}
#kyo-hero-root .hero-footer{grid-template-columns:1fr 1fr!important}
#kyo-hero-root .hero{user-select:none}
@media(max-width:760px){
 #kyo-hero-root .hero{min-height:650px!important}
 #kyo-hero-root .kyo-scene-controls{top:auto;right:5vw;bottom:12svh;transform:none;flex-direction:row;align-items:center;gap:5px}
 #kyo-hero-root .kyo-control-label,#kyo-hero-root .kyo-control-hint{display:none}
 #kyo-hero-root .kyo-scene-controls button{min-width:0;padding:10px 11px;font-size:8px}
 #kyo-hero-root .hero-footer{bottom:3.2svh!important;grid-template-columns:1fr!important}
 #kyo-hero-root .hero-art{transform:translate3d(var(--kyo-scene-x,0px),var(--kyo-scene-y,0px),0)!important}
}
@media(prefers-reduced-motion:reduce){
 #kyo-hero-root .hero-art,#kyo-hero-root .hero-portrait,#kyo-hero-root .kyo-scene-controls button{transition:none!important}
}
</style>
</head>
<body>
<div class=\"cursor\" id=\"cursor\"></div>
<header class=\"nav\"><div class=\"nav-brand\"><a href=\"#top\" class=\"logo\" aria-label=\"KYO — Tokyo Afterimage\"><span class=\"logo-symbol\" aria-hidden=\"true\"><svg viewBox=\"0 0 48 48\"><path d=\"M9 8h30v6H27v26h-6V14H9z\" fill=\"currentColor\"/><path d=\"M9 21h30v6H9z\" fill=\"#e2f04a\"/><path d=\"M9 34h18v6H9z\" fill=\"currentColor\"/></svg></span><span class=\"logo-type\"><b>KYO<span>®</span></b></span></a><div class=\"nav-kicker\">TOKYO / IMAGE CULTURE / <span lang=\"ja\">東京・視覚文化</span> / 2026</div></div><div class=\"nav-right\"><span class=\"issue\"><i class=\"dot\"></i>INDEPENDENT VISUAL JOURNAL <span class=\"nav-jp\" lang=\"ja\">東京の余韻</span> / ISSUE 001</span></div></header>
<main id=\"top\">
<div id=\"kyo-hero-root\">
<section class=\"hero\" id=\"kyoHero\" aria-label=\"KYO Tokyo Afterimage\">
 <div class=\"hero-art\" aria-hidden=\"true\"><img class=\"hero-portrait\" src=\"https://raw.githubusercontent.com/developwithraman-bot/projects/main/kyo/Futuristic%20Glossy%20Techwear%20Portrait.png\" alt=\"\" crossorigin=\"anonymous\" fetchpriority=\"high\" decoding=\"async\"><canvas class=\"hero-thermal-reveal\" aria-hidden=\"true\"></canvas></div>
 <div class=\"hero-content\">
  <p class=\"hero-eyebrow\"><span class=\"hero-eyebrow-mark\"></span>KYO / TOKYO AFTERIMAGE — ISSUE 001</p>
  <h1 class=\"hero-title\"><span class=\"hero-title-line\"><span class=\"hero-title-inner\">CITY</span></span><span class=\"hero-title-line\"><span class=\"hero-title-inner\">SIGNAL<span class=\"hero-title-period\">.</span></span></span></h1>
  <p class=\"hero-description\">A living index of street culture, image-making and the visual language of a restless city.</p>
 </div>
 <div class=\"kyo-scene-controls\" role=\"group\" aria-label=\"Portrait viewing modes\">
 <span class=\"kyo-control-label\">IMAGE MODE</span>
 <button type=\"button\" data-kyo-mode=\"reveal\" class=\"is-active\" aria-pressed=\"true\">REVEAL</button>
 <button type=\"button\" data-kyo-mode=\"thermal\" aria-pressed=\"false\">THERMAL</button>
 <button type=\"button\" data-kyo-mode=\"chrome\" aria-pressed=\"false\">CHROME</button>
 <span class=\"kyo-control-hint\">DRAG / MOVE</span>
</div>\
 <div class=\"hero-footer\">
  <div class=\"hero-location\"><span>35° 40' N / 139° 41' E</span><span>TOKYO, JAPAN</span></div>
  <div class=\"hero-issue\">INDEPENDENT IMAGE CULTURE <span>—</span> VOL. 001</div>
  <div class=\"hero-prompt\">DRAG TO EXPLORE <span>↔</span></div>
 </div>
</section>
</div>
</main>
<script crossorigin src=\"https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js\"></script>
<script crossorigin src=\"https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js\"></script>
<script src=\"https://cdn.jsdelivr.net/npm/lenis@1.3.30/dist/lenis.min.js\"></script><script src=\"https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/gsap.min.js\"></script><script src=\"https://cdn.jsdelivr.net/npm/gsap@3.15.1/dist/ScrollTrigger.min.js\"></script>
<script>



(()=> {
 \"use strict\";
 const reduce=matchMedia(\"(prefers-reduced-motion: reduce)\").matches;
 const finePointer=matchMedia(\"(hover:hover) and (pointer:fine)\").matches;
 const $=selector=>document.querySelector(selector);
 const menu=$(\"#menu\"),page=$(\"#imagePage\"),pageImg=$(\"#imagePageImage\"),pageVisual=$(\"#imagePageVisual\"),cursor=$(\"#cursor\");
 let activeImage=0,lenis=null,modalAnimation=null;

 
// React owns the hero composition. Static markup above remains as a resilient CDN fallback.
 const mount=$(\"#kyo-hero-root\");
 if(mount&&window.React&&window.ReactDOM?.createRoot){
  const h=React.createElement;
  const KyoHero=()=>h(\"section\",{className:\"hero\",id:\"kyoHero\", \"aria-label\":\"KYO Tokyo Afterimage\"},[
   h(\"div\",{className:\"hero-art\",\"aria-hidden\":\"true\",key:\"art\"},[h(\"img\",{className:\"hero-portrait\",src:\"https://raw.githubusercontent.com/developwithraman-bot/projects/main/kyo/Futuristic%20Glossy%20Techwear%20Portrait.png\",alt:\"\",crossOrigin:\"anonymous\",fetchPriority:\"high\",decoding:\"async\",key:\"portrait\"}),h(\"canvas\",{className:\"hero-thermal-reveal\",\"aria-hidden\":\"true\",key:\"thermal\"})]),
   h(\"div\",{className:\"hero-content\",key:\"content\"},[
    h(\"p\",{className:\"hero-eyebrow\",key:\"eyebrow\"},[h(\"span\",{className:\"hero-eyebrow-mark\",key:\"mark\"}),\"KYO / TOKYO AFTERIMAGE — ISSUE 001\"]),
    h(\"h1\",{className:\"hero-title\",key:\"title\"},[
     h(\"span\",{className:\"hero-title-line\",key:\"city\"},h(\"span\",{className:\"hero-title-inner\"},\"CITY\")),
     h(\"span\",{className:\"hero-title-line\",key:\"signal\"},h(\"span\",{className:\"hero-title-inner\"},[\"SIGNAL\",h(\"span\",{className:\"hero-title-period\",key:\"period\"},\".\")]))
    ]),
    h(\"p\",{className:\"hero-description\",key:\"description\"},\"A living index of street culture, image-making and the visual language of a restless city.\")
   ]),
   h(\"div\",{className:\"hero-footer\",key:\"footer\"},[
    h(\"div\",{className:\"hero-location\",key:\"location\"},[h(\"span\",{key:\"coords\"},\"35° 40' N / 139° 41' E\"),h(\"span\",{key:\"city\"},\"TOKYO, JAPAN\")]),
    h(\"div\",{className:\"hero-issue\",key:\"issue\"},[\"INDEPENDENT IMAGE CULTURE \",h(\"span\",{key:\"dash\"},\"—\"),\" VOL. 001\"]),
    h(\"div\",{className:\"hero-prompt\",key:\"prompt\"},[\"DRAG TO EXPLORE \",h(\"span\",{key:\"arrow\"},\"↔\")])
   ])
  ]);
  const root=ReactDOM.createRoot(mount);
  if(ReactDOM.flushSync)ReactDOM.flushSync(()=>root.render(h(KyoHero)));
  else root.render(h(KyoHero));
 }

 const overlaysOpen=()=>menu?.classList.contains(\"open\")||page?.classList.contains(\"open\");
 const syncScrollLock=()=>{document.body.classList.toggle(\"lock\",!!overlaysOpen());if(lenis){if(overlaysOpen())lenis.stop();else lenis.start();}};
 const toggleMenu=open=>{menu?.classList.toggle(\"open\",open);syncScrollLock();};
 $(\"#openMenu\")?.addEventListener(\"click\",()=>toggleMenu(true));
 $(\"#closeMenu\")?.addEventListener(\"click\",()=>toggleMenu(false));
 menu?.querySelectorAll(\"a\").forEach(link=>link.addEventListener(\"click\",()=>toggleMenu(false)));

 const imageItems=[...document.querySelectorAll(\".story-large img,.story-card img,.archive-item img\")];
 const imageMeta=img=>{
  const card=img.closest(\".story-large,.story-card,.archive-item\");
  return {title:card?.dataset.title||card?.querySelector(\"h3,.caption b\")?.innerText||img.alt||\"IMAGE STUDY\",
   kicker:card?.querySelector(\".tag,.caption small\")?.innerText||\"KYO / IMAGE STUDY\",
   src:img.currentSrc||img.src,alt:img.alt||\"KYO image\"};
 };
 const setPageOpen=open=>{
  if(!page)return;
  if(modalAnimation){modalAnimation.cancel();modalAnimation=null;}
  if(reduce||typeof page.animate!==\"function\"){
   page.classList.toggle(\"open\",open);page.setAttribute(\"aria-hidden\",String(!open));syncScrollLock();return;
  }
  if(open){
   page.classList.add(\"open\");page.setAttribute(\"aria-hidden\",\"false\");syncScrollLock();
   modalAnimation=page.animate([{opacity:0,clipPath:\"inset(0 0 6% 0)\"},{opacity:1,clipPath:\"inset(0 0 0 0)\"}],
    {duration:460,easing:\"cubic-bezier(.22,.72,.18,1)\"});
  }else if(page.classList.contains(\"open\")){
   modalAnimation=page.animate([{opacity:1,clipPath:\"inset(0 0 0 0)\"},{opacity:0,clipPath:\"inset(0 0 4% 0)\"}],
    {duration:300,easing:\"cubic-bezier(.4,0,.8,.2)\"});
   modalAnimation.onfinish=()=>{page.classList.remove(\"open\");page.setAttribute(\"aria-hidden\",\"true\");modalAnimation=null;syncScrollLock();};
  }
 };
 const showImage=index=>{
  if(!imageItems.length||!page||!pageImg)return;
  activeImage=(index+imageItems.length)%imageItems.length;
  const meta=imageMeta(imageItems[activeImage]),wasOpen=page.classList.contains(\"open\");
  pageImg.src=meta.src;pageImg.alt=meta.alt;
  const title=$(\"#imagePageTitle\"),kicker=$(\"#imagePageKicker\"),count=$(\"#imagePageCount\");
  if(title)title.textContent=meta.title;
  if(kicker)kicker.textContent=meta.kicker;
  if(count)count.textContent=String(activeImage+1).padStart(2,\"0\")+\" / \"+String(imageItems.length).padStart(2,\"0\");
  pageVisual?.classList.remove(\"zoomed\");
  if(!wasOpen)setPageOpen(true);
  else if(!reduce&&pageImg.animate)pageImg.animate([{opacity:.25,transform:\"scale(1.025)\"},{opacity:1,transform:\"scale(1)\"}],{duration:260,easing:\"cubic-bezier(.22,.72,.18,1)\"});
 };
 const closeImage=()=>setPageOpen(false);
 imageItems.forEach((img,index)=>{
  img.addEventListener(\"click\",event=>{event.preventDefault();event.stopPropagation();showImage(index);});
  img.tabIndex=0;img.setAttribute(\"role\",\"button\");
  img.addEventListener(\"keydown\",event=>{if(event.key===\"Enter\"||event.key===\" \"){event.preventDefault();showImage(index);}});
 });
 $(\"#imagePageClose\")?.addEventListener(\"click\",closeImage);
 $(\"#imagePrev\")?.addEventListener(\"click\",()=>showImage(activeImage-1));
 $(\"#imageNext\")?.addEventListener(\"click\",()=>showImage(activeImage+1));
 pageVisual?.addEventListener(\"click\",()=>pageVisual.classList.toggle(\"zoomed\"));
 addEventListener(\"keydown\",event=>{
  if(event.key===\"Escape\"){if(page?.classList.contains(\"open\"))closeImage();else if(menu?.classList.contains(\"open\"))toggleMenu(false);}
  if(page?.classList.contains(\"open\")&&event.key===\"ArrowRight\")showImage(activeImage+1);
  if(page?.classList.contains(\"open\")&&event.key===\"ArrowLeft\")showImage(activeImage-1);
 });

 if(!window.gsap||!window.ScrollTrigger)return;
 const gsap=window.gsap,ST=window.ScrollTrigger;
 gsap.registerPlugin(ST);
 gsap.ticker.lagSmoothing(0);
 ST.config({ignoreMobileResize:true,autoRefreshEvents:\"visibilitychange,DOMContentLoaded,load\"});
 const media=gsap.matchMedia();

 media.add({desktop:\"(min-width:761px)\",mobile:\"(max-width:760px)\",reduce:\"(prefers-reduced-motion: reduce)\"},context=>{
  const conditions=context.conditions||{},mobile=!!conditions.mobile,desktop=!!conditions.desktop,cleanup=[];
  if(conditions.reduce){
   gsap.set([\".hero-eyebrow\",\".hero-title-inner\",\".hero-description\",\".hero-footer > *\",\"[data-kyo-reveal]\"],{clearProps:\"all\"});
   return;
  }

  // Use native browser scrolling: no virtual scroll interpolation or wheel drag.
  let ticker=null;
  const nativeScrollUpdate=()=>ST.update();
  addEventListener(\"scroll\",nativeScrollUpdate,{passive:true});
  cleanup.push(()=>removeEventListener(\"scroll\",nativeScrollUpdate));

  const progress=document.createElement(\"div\");
  progress.className=\"kyo-scroll-progress\";progress.setAttribute(\"aria-hidden\",\"true\");
  progress.innerHTML='<span class=\"kyo-scroll-progress-track\"></span><span class=\"kyo-scroll-progress-fill\"></span>';
  document.body.appendChild(progress);
  gsap.to(progress.querySelector(\".kyo-scroll-progress-fill\"),{scaleY:1,ease:\"none\",scrollTrigger:{trigger:document.documentElement,start:\"top top\",end:\"max\",scrub:.25}});

  const hero=$(\"#kyoHero\"),portrait=hero?.querySelector(\".hero-portrait\"),art=hero?.querySelector(\".hero-art\"),content=hero?.querySelector(\".hero-content\");
  if(hero){
   const intro=gsap.timeline({defaults:{overwrite:\"auto\"}});
   intro.fromTo(art,{autoAlpha:0},{autoAlpha:1,duration:1.35,ease:\"power3.out\"},.02)
    .fromTo(hero.querySelector(\".hero-eyebrow\"),{autoAlpha:0,y:14},{autoAlpha:1,y:0,duration:.65,ease:\"power3.out\"},.14)
    .fromTo(hero.querySelectorAll(\".hero-title-inner\"),{yPercent:112},{yPercent:0,duration:1.12,ease:\"power4.out\",stagger:.14},.2)
    .fromTo(hero.querySelector(\".hero-description\"),{autoAlpha:0,y:16},{autoAlpha:1,y:0,duration:.72,ease:\"power3.out\"},.72)
    .fromTo(hero.querySelectorAll(\".hero-footer > *\"),{autoAlpha:0,y:12},{autoAlpha:1,y:0,duration:.65,ease:\"power3.out\",stagger:.08},.82);
   if(content){
    gsap.to(content,{yPercent:-10,autoAlpha:.35,ease:\"none\",scrollTrigger:{trigger:hero,start:\"top top\",end:\"bottom top\",scrub:.8}});
   }
  }

  // Small, reversible entrances. Only opacity and transform are animated.
  const reveal=(selector,{y=22,duration=.82,stagger=0,delay=0}={})=>{
   gsap.utils.toArray(selector).forEach((el,index)=>{
    gsap.fromTo(el,{autoAlpha:0,y},{autoAlpha:1,y:0,duration,delay:delay+index*stagger,ease:\"power3.out\",overwrite:\"auto\",
     scrollTrigger:{trigger:el,start:\"top 87%\",toggleActions:\"play none none reverse\",fastScrollEnd:true}});
   });
  };
  const revealImages=(selector)=>{
   gsap.utils.toArray(selector).forEach((el,index)=>{
    gsap.fromTo(el,{autoAlpha:.72,scale:1.055},{autoAlpha:1,scale:1,duration:1.05,delay:index*.04,ease:\"power3.out\",overwrite:\"auto\",
     scrollTrigger:{trigger:el,start:\"top 90%\",toggleActions:\"play none none reverse\",fastScrollEnd:true}});
   });
  };

  reveal(\".manifesto .micro,.manifesto h2,.manifesto-bottom p,.manifesto-bottom strong\",{stagger:.055});
  reveal(\".story .section-head h2,.story .section-head p,.story-large .overline,.story-card .caption\",{stagger:.06});
  revealImages(\".story-large img,.story-card img\");
  reveal(\".interlude-word\",{y:30,duration:1});
  reveal(\".type-break>.tiny,.type-break>h2,.library-current\",{stagger:.06});
  reveal(\".archive-title h2,.archive-title p,.archive-item h3,.archive-item p\",{stagger:.04});
  revealImages(\".archive-image img\");
  reveal(\".footer-bottom\",{y:14,duration:.75});

  if(desktop&&finePointer&&cursor){
   const setX=gsap.quickSetter(cursor,\"x\",\"px\"),setY=gsap.quickSetter(cursor,\"y\",\"px\");
   cursor.style.opacity=\"1\";
   const move=event=>{setX(event.clientX);setY(event.clientY);};
   addEventListener(\"pointermove\",move,{passive:true});
   const targets=[...document.querySelectorAll(\"a,button,[role='button']\")];
   const enter=()=>gsap.to(cursor,{scale:2.2,duration:.2,ease:\"power2.out\",overwrite:true});
   const leave=()=>gsap.to(cursor,{scale:1,duration:.2,ease:\"power2.out\",overwrite:true});
   targets.forEach(el=>{el.addEventListener(\"pointerenter\",enter);el.addEventListener(\"pointerleave\",leave);});
   cleanup.push(()=>{removeEventListener(\"pointermove\",move);targets.forEach(el=>{el.removeEventListener(\"pointerenter\",enter);el.removeEventListener(\"pointerleave\",leave);});cursor.style.opacity=\"0\";});
  }

  let active=true;
  const refresh=()=>{if(active)ST.refresh();};
  requestAnimationFrame(refresh);
  if(document.fonts?.ready)document.fonts.ready.then(refresh).catch(()=>{});
  addEventListener(\"load\",refresh,{once:true});
  document.querySelectorAll(\".hero-portrait,.story img,.interlude img,.archive img\").forEach(img=>{
   if(!img.complete)img.addEventListener(\"load\",refresh,{once:true});
  });
  const visibility=()=>{if(!document.hidden)refresh();};
  document.addEventListener(\"visibilitychange\",visibility);
  cleanup.push(()=>{active=false;removeEventListener(\"load\",refresh);document.removeEventListener(\"visibilitychange\",visibility);});
  return ()=>{
   cleanup.forEach(fn=>fn());progress.remove();
   if(ticker)gsap.ticker.remove(ticker);
   if(lenis){lenis.destroy();lenis=null;}
  };
 });
})();



</script>






<script type=\"module\">

/*
Adapted from \"liquid-cursor-reveal\" by Philip Nisevich.
https://github.com/philipnisevich/liquid-cursor-reveal

MIT License

Copyright (c) 2026 Philip Nisevich

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the \"Software\"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
// liquid cursor reveal
// A recreation of the landonorris.com hero effect (built by OFF+BRAND):
// a GPU Navier-Stokes fluid simulation is driven by the pointer, the fluid's
// density field is thresholded into a mask, and that mask reveals a second
// layer underneath the base image. The fluid dissipates, so the reveal
// \"heals\" closed again.
//
// Motion and mask tuning follow noth.in's fluid reveal: no vorticity
// confinement, a thin brush, slow density dissipation, and a clean
// smoothstep mask with no artificial edge noise. The torn-liquid edge comes
// from the fluid simulation itself, not from shader noise.
//
// Written from scratch on three.js. No assets or code from either site.

import * as THREE from \"https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js\";
const PORTRAIT_SRC = \"https://raw.githubusercontent.com/developwithraman-bot/projects/main/kyo/Futuristic%20Glossy%20Techwear%20Portrait.png\";

const CONFIG = {
  simResolution: 256,       // velocity/pressure grid (short side)
  dyeResolution: 512,       // density field resolution (short side)
  dt: 0.016,                // fixed timestep
  pressureIterations: window.matchMedia(\"(max-width: 760px)\").matches ? 12 : 20,
  curl: 0,                  // vorticity confinement off: calm flow, no eddies
  velocityDissipation: 0.965,
  densityDissipation: 0.988,
  mouseForce: 980,
  // A ~35px base brush, expanding with cursor velocity into a broader liquid stroke.
  splatRadius: 0.00030,
  splatAmount: 0.40,
  revealSize: 6.85,
  edgeSoftness: 0.185,
  edgeWidth: 0.026
};

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

// Semi-Lagrangian advection with optional BFECC error correction.
const ADVECT_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform sampler2D uSource;
  uniform vec2 texelSize;     // velocity grid texel
  uniform float dt;
  uniform float dissipation;
  uniform float bfecc;      // 1 = full BFECC correction, 0 = plain semi-Lagrangian

  void main() {
    vec2 vel = texture2D(uVelocity, vUv).xy;
    vec2 coord = vUv - dt * vel * texelSize;
    vec4 forward = texture2D(uSource, coord);

    // BFECC: advect the result back and correct with the error.
    vec4 back = texture2D(uSource, vUv + dt * vel * texelSize);
    vec4 src = texture2D(uSource, vUv);
    vec4 corrected = forward + 0.5 * (src - back);

    // clamp to the 4-neighborhood of the source to stay stable
    vec2 t = texelSize;
    vec4 n0 = texture2D(uSource, vUv + vec2(-t.x, 0.0));
    vec4 n1 = texture2D(uSource, vUv + vec2( t.x, 0.0));
    vec4 n2 = texture2D(uSource, vUv + vec2(0.0, -t.y));
    vec4 n3 = texture2D(uSource, vUv + vec2(0.0,  t.y));
    vec4 mn = min(min(n0, n1), min(n2, n3));
    vec4 mx = max(max(n0, n1), max(n2, n3));
    corrected = clamp(corrected, mn - 0.5, mx + 0.5);

    gl_FragColor = dissipation * mix(forward, corrected, bfecc);
  }
`;

const SPLAT_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uTarget;
  uniform float aspectRatio;
  uniform vec3 color;
  uniform vec2 point;
  uniform float radius;

  void main() {
    vec2 p = vUv - point;
    p.x *= aspectRatio;
    vec3 splat = exp(-dot(p, p) / radius) * color;
    vec4 base = texture2D(uTarget, vUv);
    gl_FragColor = vec4(base.xyz + splat, 1.0);
  }
`;

const CURL_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform vec2 texelSize;

  void main() {
    float L = texture2D(uVelocity, vUv - vec2(texelSize.x, 0.0)).y;
    float R = texture2D(uVelocity, vUv + vec2(texelSize.x, 0.0)).y;
    float T = texture2D(uVelocity, vUv + vec2(0.0, texelSize.y)).x;
    float B = texture2D(uVelocity, vUv - vec2(0.0, texelSize.y)).x;
    float vorticity = 0.5 * ((R - L) - (T - B));
    gl_FragColor = vec4(vorticity, 0.0, 0.0, 1.0);
  }
`;

const VORTICITY_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform sampler2D uCurl;
  uniform vec2 texelSize;
  uniform float curl;
  uniform float dt;

  void main() {
    float L = texture2D(uCurl, vUv - vec2(texelSize.x, 0.0)).x;
    float R = texture2D(uCurl, vUv + vec2(texelSize.x, 0.0)).x;
    float T = texture2D(uCurl, vUv + vec2(0.0, texelSize.y)).x;
    float B = texture2D(uCurl, vUv - vec2(0.0, texelSize.y)).x;
    float C = texture2D(uCurl, vUv).x;

    vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
    force /= length(force) + 0.0001;
    force *= curl * C;
    force.y *= -1.0;

    vec2 velocity = texture2D(uVelocity, vUv).xy + force * dt;
    velocity = clamp(velocity, vec2(-1000.0), vec2(1000.0));
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }
`;

const DIVERGENCE_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uVelocity;
  uniform vec2 texelSize;

  void main() {
    float L = texture2D(uVelocity, vUv - vec2(texelSize.x, 0.0)).x;
    float R = texture2D(uVelocity, vUv + vec2(texelSize.x, 0.0)).x;
    float T = texture2D(uVelocity, vUv + vec2(0.0, texelSize.y)).y;
    float B = texture2D(uVelocity, vUv - vec2(0.0, texelSize.y)).y;
    vec2 C = texture2D(uVelocity, vUv).xy;
    if (vUv.x - texelSize.x < 0.0) { L = -C.x; }
    if (vUv.x + texelSize.x > 1.0) { R = -C.x; }
    if (vUv.y - texelSize.y < 0.0) { B = -C.y; }
    if (vUv.y + texelSize.y > 1.0) { T = -C.y; }
    float div = 0.5 * (R - L + T - B);
    gl_FragColor = vec4(div, 0.0, 0.0, 1.0);
  }
`;

const PRESSURE_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uPressure;
  uniform sampler2D uDivergence;
  uniform vec2 texelSize;

  void main() {
    float L = texture2D(uPressure, vUv - vec2(texelSize.x, 0.0)).x;
    float R = texture2D(uPressure, vUv + vec2(texelSize.x, 0.0)).x;
    float T = texture2D(uPressure, vUv + vec2(0.0, texelSize.y)).x;
    float B = texture2D(uPressure, vUv - vec2(0.0, texelSize.y)).x;
    float divergence = texture2D(uDivergence, vUv).x;
    float pressure = (L + R + T + B - divergence) * 0.25;
    gl_FragColor = vec4(pressure, 0.0, 0.0, 1.0);
  }
`;

const GRADIENT_SUBTRACT_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uPressure;
  uniform sampler2D uVelocity;
  uniform vec2 texelSize;

  void main() {
    float L = texture2D(uPressure, vUv - vec2(texelSize.x, 0.0)).x;
    float R = texture2D(uPressure, vUv + vec2(texelSize.x, 0.0)).x;
    float T = texture2D(uPressure, vUv + vec2(0.0, texelSize.y)).x;
    float B = texture2D(uPressure, vUv - vec2(0.0, texelSize.y)).x;
    vec2 velocity = texture2D(uVelocity, vUv).xy - 0.5 * vec2(R - L, T - B);
    gl_FragColor = vec4(velocity, 0.0, 1.0);
  }
`;

const COMPOSITE_FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D tReveal;
  uniform sampler2D tDye;
  uniform vec4 portraitRect;
  uniform float revealSize;
  uniform float edgeSoftness;
  uniform float edgeWidth;
  // Continuous false-colour thermal ramp: cold blue, cyan, green,
  // then yellow and orange at the hottest highlights.
  vec3 thermalSpectrum(float v) {
    vec3 c = vec3(0.006, 0.018, 0.105);
    c = mix(c, vec3(0.015, 0.20, 0.78), smoothstep(0.04, 0.22, v));
    c = mix(c, vec3(0.00, 0.72, 0.78), smoothstep(0.19, 0.39, v));
    c = mix(c, vec3(0.08, 0.82, 0.30), smoothstep(0.36, 0.57, v));
    c = mix(c, vec3(0.88, 0.91, 0.08), smoothstep(0.54, 0.75, v));
    c = mix(c, vec3(1.00, 0.52, 0.025), smoothstep(0.72, 0.91, v));
    return mix(c, vec3(1.00, 0.84, 0.30), smoothstep(0.88, 0.99, v));
  }
  // Clothing is biased cooler on the same spectrum, preserving blue/green
  // separation without turning the suit into a flat monochrome cutout.
  vec3 coolFabric(float v) {
    return thermalSpectrum(clamp(v - 0.19, 0.0, 1.0));
  }
  void main() {
    float dye = texture2D(tDye, vUv).r;
    float raw = dye * revealSize;
    vec2 localUv = (vUv - portraitRect.xy) / max(portraitRect.zw, vec2(0.00001));
    bool onPortrait = localUv.x >= 0.0 && localUv.x <= 1.0 && localUv.y >= 0.0 && localUv.y <= 1.0;

    vec3 portraitColor = vec3(0.0);
    float portraitAlpha = 0.0;
    if (onPortrait) {
      float mask = smoothstep(edgeSoftness, edgeSoftness + edgeWidth, raw);
      vec4 portrait = texture2D(tReveal, localUv);
      float lum = dot(portrait.rgb, vec3(0.299, 0.587, 0.114));
      float hi = max(max(portrait.r, portrait.g), portrait.b);
      float lo = min(min(portrait.r, portrait.g), portrait.b);
      float chroma = hi - lo;
      float warmChroma = portrait.r - portrait.b;
      // Skin is explicitly separated before the neutral/highlight suit mask:
      // warm facial pixels stay ember-orange instead of being mistaken for fabric.
      float skinSignal = smoothstep(0.012, 0.115, warmChroma) * smoothstep(0.055, 0.30, lum);
      float neutralFabric = 1.0 - smoothstep(0.055, 0.22, chroma);
      float brightFabric = smoothstep(0.48, 0.72, lum);
      float suitMask = neutralFabric * brightFabric * (1.0 - skinSignal * 0.92);
      float darkMaterial = 1.0 - smoothstep(0.024, 0.17, lum);
      // Gradient detail keeps eyes, nose, lips and suit seams legible.
      float detail = length(vec2(dFdx(lum), dFdy(lum)));
      float thermalValue = clamp((lum - 0.026) * 1.34 + detail * 2.15, 0.0, 1.0);
      vec3 skinMap = thermalSpectrum(clamp(thermalValue + 0.24, 0.0, 1.0));
      vec3 fabricMap = coolFabric(clamp(thermalValue * 0.92 + 0.025, 0.0, 1.0));
      vec3 hairMap = mix(vec3(0.004,0.003,0.025), vec3(0.035,0.025,0.16), smoothstep(0.012,0.20,lum));
      portraitColor = mix(skinMap, fabricMap, suitMask * 0.98);
      portraitColor = mix(portraitColor, hairMap, darkMaterial * (1.0 - suitMask) * (1.0 - skinSignal) * 0.84);
      // Give face pixels a clear orange heat signature; reserve pale yellow/ivory for hot highlights.
      portraitColor = mix(portraitColor, skinMap, skinSignal * 0.94);
      portraitAlpha = mask * portrait.a;
    }

    // Thermal reveal stays strictly on the portrait; no background halo or sheen.
    gl_FragColor = vec4(portraitColor, portraitAlpha);
  }
`;

function fail() {
  const canvas = document.querySelector(\"#kyoHero .hero-thermal-reveal\");
  if (canvas) canvas.style.display = \"none\";
  console.warn(\"KYO thermal reveal unavailable on this device.\");
}

function main() {
  const hero = document.getElementById(\"kyoHero\");
  const art = hero?.querySelector(\".hero-art\");
  const portrait = hero?.querySelector(\".hero-portrait\");
  const canvas = hero?.querySelector(\".hero-thermal-reveal\");
  if (!hero || !art || !portrait || !canvas) return;
  // Render the WebGL layer in the hero's coordinate space, not the narrower
  // artwork wrapper; this keeps the thermal mask registered to the portrait.
  if (canvas.parentElement !== hero) hero.appendChild(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, premultipliedAlpha: false, powerPreference: \"high-performance\" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
  renderer.setClearColor(0x000000, 0);
  renderer.autoClear = false;
  const updatePortraitRect = () => {
    const heroRect = hero.getBoundingClientRect();
    const imageRect = portrait.getBoundingClientRect();
    if (!heroRect.width || !heroRect.height || !imageRect.width || !imageRect.height) return;
    compositeMat.uniforms.portraitRect.value.set(
      (imageRect.left - heroRect.left) / heroRect.width,
      1 - (imageRect.bottom - heroRect.top) / heroRect.height,
      imageRect.width / heroRect.width,
      imageRect.height / heroRect.height
    );
  };
  const resizeCanvas = () => {
    const heroRect = hero.getBoundingClientRect();
    if (!heroRect.width || !heroRect.height) return;
    canvas.style.left = \"0px\";
    canvas.style.top = \"0px\";
    canvas.style.width = heroRect.width + \"px\";
    canvas.style.height = heroRect.height + \"px\";
    renderer.setSize(heroRect.width, heroRect.height, false);
    updatePortraitRect();
  };
  const gl = renderer.getContext();
  const isWebGL2 = renderer.capabilities.isWebGL2;
  if (!isWebGL2) { fail(); return; }
  const floatTargets = gl.getExtension(\"EXT_color_buffer_float\");
  if (!floatTargets) { fail(); return; }
  const rtType = THREE.HalfFloatType;

  // ---- fullscreen triangle --------------------------------------------
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([
    -1, -1, 0, 3, -1, 0, -1, 3, 0,
  ]), 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array([
    0, 0, 2, 0, 0, 2,
  ]), 2));
  const quad = new THREE.Mesh(geo, null);
  quad.frustumCulled = false;
  const scene = new THREE.Scene();
  scene.add(quad);

  function blit(material, target) {
    quad.material = material;
    renderer.setRenderTarget(target);
    renderer.render(scene, camera);
  }

  // ---- render targets ---------------------------------------------------
  function createFBO(w, h, filter) {
    const f = filter || THREE.LinearFilter;
    return new THREE.WebGLRenderTarget(w, h, {
      wrapS: THREE.ClampToEdgeWrapping,
      wrapT: THREE.ClampToEdgeWrapping,
      minFilter: f,
      magFilter: f,
      format: THREE.RGBAFormat,
      type: rtType,
      depthBuffer: false,
      stencilBuffer: false,
    });
  }
  function createDoubleFBO(w, h, filter) {
    const a = createFBO(w, h, filter);
    const b = createFBO(w, h, filter);
    return {
      read: a, write: b,
      swap() { const t = this.read; this.read = this.write; this.write = t; },
    };
  }

  // the reference uses SQUARE fluid grids regardless of canvas aspect
  // (256x256 sim, 512x512 dye): advection distances are isotropic in uv,
  // which is part of how the streak spreads and sloshes the way it does
  function resolution(shortSide) {
    return { w: shortSide, h: shortSide };
  }

  const simSize = resolution(CONFIG.simResolution);
  const dyeSize = resolution(CONFIG.dyeResolution);

  const velocity = createDoubleFBO(simSize.w, simSize.h);
  const pressure = createDoubleFBO(simSize.w, simSize.h, THREE.NearestFilter);
  const divergence = createFBO(simSize.w, simSize.h, THREE.NearestFilter);
  const curl = createFBO(simSize.w, simSize.h, THREE.NearestFilter);
  const dye = createDoubleFBO(dyeSize.w, dyeSize.h);

  const simTexel = new THREE.Vector2(1 / simSize.w, 1 / simSize.h);
  const dyeTexel = new THREE.Vector2(1 / dyeSize.w, 1 / dyeSize.h);

  // ---- shader materials -------------------------------------------------
  function program(frag, uniforms) {
    return new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: frag,
      uniforms,
      depthTest: false,
      depthWrite: false,
      blending: THREE.NoBlending,
    });
  }

  // NOTE: advection dt is 1.0, matching the reference bundle (its uDt is
  // initialized to 1 and never reassigned). The fluid moves vel * texelSize
  // per frame, not 0.016 * vel * texelSize: that ~60x stronger advection is
  // what makes the reveal slosh and spread like water instead of drawing a
  // thin static line.
  const advectMat = program(ADVECT_FRAG, {
    uVelocity: { value: null },
    uSource: { value: null },
    texelSize: { value: simTexel },
    dt: { value: 1.0 },
    dissipation: { value: 1.0 },
    bfecc: { value: 1.0 },
  });
  const splatMat = program(SPLAT_FRAG, {
    uTarget: { value: null },
    aspectRatio: { value: window.innerWidth / window.innerHeight },
    color: { value: new THREE.Vector3() },
    point: { value: new THREE.Vector2() },
    radius: { value: CONFIG.splatRadius },
  });
  const curlMat = program(CURL_FRAG, {
    uVelocity: { value: null },
    texelSize: { value: simTexel },
  });
  const vorticityMat = program(VORTICITY_FRAG, {
    uVelocity: { value: null },
    uCurl: { value: null },
    texelSize: { value: simTexel },
    curl: { value: CONFIG.curl },
    dt: { value: CONFIG.dt },
  });
  const divergenceMat = program(DIVERGENCE_FRAG, {
    uVelocity: { value: null },
    texelSize: { value: simTexel },
  });
  const pressureMat = program(PRESSURE_FRAG, {
    uPressure: { value: null },
    uDivergence: { value: null },
    texelSize: { value: simTexel },
  });
  const gradientMat = program(GRADIENT_SUBTRACT_FRAG, {
    uPressure: { value: null },
    uVelocity: { value: null },
    texelSize: { value: simTexel },
  });

  // ---- images ------------------------------------------------------------
  const loader = new THREE.TextureLoader();
  function loadTexture(url) {
    return new Promise((resolve) => {
      loader.load(url, (tex) => {
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.generateMipmaps = false;
        resolve(tex);
      }, undefined, () => resolve(null));
    });
  }

  const compositeMat = program(COMPOSITE_FRAG, {
    tReveal: { value: null },
    tDye: { value: null },
    portraitRect: { value: new THREE.Vector4(0, 0, 1, 1) },
    revealSize: { value: CONFIG.revealSize },
    edgeSoftness: { value: CONFIG.edgeSoftness },
    edgeWidth: { value: CONFIG.edgeWidth },
  });

  // ---- pointer -----------------------------------------------------------
  const pointer = {
    x: 0.5, y: 0.5,   // latest pointer position
    px: 0.5, py: 0.5, // position at the last splat
    moved: false,
    interacted: false,
    strength: 1,
    hasSample: false,
  };

  let scheduleFrame = () => {};
  let lastActivity = performance.now();
  let camX = 0, camY = 0, camVX = 0, camVY = 0;
  let rotX = 0, rotY = 0, rotVX = 0, rotVY = 0;
  let targetCamX = 0, targetCamY = 0, targetRotX = 0, targetRotY = 0;
  function onMove(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    const heroRect = hero.getBoundingClientRect();
    if (clientX < heroRect.left || clientX > heroRect.right || clientY < heroRect.top || clientY > heroRect.bottom) return;
    const nx = (clientX - heroRect.left) / Math.max(1, heroRect.width) - 0.5;
    const ny = (clientY - heroRect.top) / Math.max(1, heroRect.height) - 0.5;
    const x = (clientX - rect.left) / Math.max(1, rect.width);
    const y = 1.0 - (clientY - rect.top) / Math.max(1, rect.height);
    const imageRect = portrait.getBoundingClientRect();
    // Cursor-led parallax: clear image drift with spring return.
    targetCamX = nx * 22; targetCamY = ny * 14;
    targetRotY = 0; targetRotX = 0;
    const outsideX = Math.max(imageRect.left - clientX, 0, clientX - imageRect.right) / Math.max(1, imageRect.width);
    const outsideY = Math.max(imageRect.top - clientY, 0, clientY - imageRect.bottom) / Math.max(1, imageRect.height);
    const outsideDistance = Math.hypot(outsideX, outsideY);
    // Full-strength reveal on the portrait; only a faint cursor wake just outside it.
    pointer.strength = outsideDistance < 0.052 ? (outsideDistance > 0 ? 0.12 : 1) : 0;
    lastActivity = performance.now();
    if (x >= 0 && x <= 1 && y >= 0 && y <= 1) {
      pointer.x = x; pointer.y = y;
      if (!pointer.hasSample) { pointer.px = x; pointer.py = y; pointer.hasSample = true; }
      pointer.moved = pointer.strength > 0; pointer.interacted = true;
    }
    scheduleFrame();
  }
  window.addEventListener(\"pointermove\", (e) => onMove(e.clientX, e.clientY), { passive: true });
  window.addEventListener(\"touchmove\", (e) => { if (e.touches.length) onMove(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  hero.addEventListener(\"pointerleave\", () => {
    targetCamX = targetCamY = targetRotX = targetRotY = 0;
    pointer.strength = 0;
    lastActivity = performance.now();
    scheduleFrame();
  }, { passive: true });

  function splat(x, y, dx, dy, amount) {
    // velocity
    splatMat.uniforms.uTarget.value = velocity.read.texture;
    const rect = renderer.domElement.getBoundingClientRect();
    splatMat.uniforms.aspectRatio.value = rect.width / Math.max(1, rect.height);
    splatMat.uniforms.point.value.set(x, y);
    const speed = Math.hypot(dx, dy);
    const velocityBoost = Math.min(1.0, speed / 30.0);
    splatMat.uniforms.radius.value = CONFIG.splatRadius * (1.0 + velocityBoost * 0.9);
    splatMat.uniforms.color.value.set(dx, dy, 0);
    blit(splatMat, velocity.write);
    velocity.swap();
    // dye
    splatMat.uniforms.uTarget.value = dye.read.texture;
    splatMat.uniforms.color.value.set(amount, amount, amount);
    blit(splatMat, dye.write);
    dye.swap();
  }

  // intro sweep so the effect demos itself on load (stops on first real input)
  const intro = { t: 0, active: false, lastX: 0.5, lastY: 0.5 };

  // flat per-frame dissipation, matching the reference (noth.in): the sim
  // advances one fixed step per frame, so decay is per frame too
  function step() {
    const velDecay = CONFIG.velocityDissipation;
    const dyeDecay = CONFIG.densityDissipation;
    // intro autopilot
    if (intro.active) {
      if (pointer.interacted) { intro.active = false; }
      else if (intro.t < 2.6) {
        intro.t += CONFIG.dt;
        const a = intro.t * 2.2;
        const x = 0.5 + 0.3 * Math.sin(a);
        const y = 0.55 + 0.24 * Math.sin(a * 1.7);
        const dx = x - intro.lastX;
        const dy = y - intro.lastY;
        if (Math.abs(dx) + Math.abs(dy) > 0.0001) {
          splat(x, y, dx * CONFIG.mouseForce, dy * CONFIG.mouseForce, CONFIG.splatAmount * 0.9);
        }
        intro.lastX = x;
        intro.lastY = y;
      }
    }

    if (pointer.moved) {
      const dx = pointer.x - pointer.px, dy = pointer.y - pointer.py;
      const strength = pointer.strength;
      const samples = Math.max(1, Math.min(18, Math.ceil(Math.hypot(dx, dy) * Math.max(renderer.domElement.width, renderer.domElement.height) / 8)));
      for (let i = 1; i <= samples; i++) {
        const t = i / samples;
        splat(pointer.px + dx * t, pointer.py + dy * t,
          (dx / samples) * CONFIG.mouseForce * strength,
          (dy / samples) * CONFIG.mouseForce * strength,
          CONFIG.splatAmount * strength);
      }
      pointer.px = pointer.x; pointer.py = pointer.y; pointer.moved = false;
    }

    // curl + vorticity confinement (curl: 0 keeps the flow calm)
    curlMat.uniforms.uVelocity.value = velocity.read.texture;
    blit(curlMat, curl);

    vorticityMat.uniforms.uVelocity.value = velocity.read.texture;
    vorticityMat.uniforms.uCurl.value = curl.texture;
    blit(vorticityMat, velocity.write);
    velocity.swap();

    // advect velocity with the raw splat force still in it, before the
    // pressure projection (plain advection: smooth, no sharpening)
    advectMat.uniforms.texelSize.value = simTexel;
    advectMat.uniforms.uVelocity.value = velocity.read.texture;
    advectMat.uniforms.uSource.value = velocity.read.texture;
    advectMat.uniforms.dissipation.value = velDecay;
    advectMat.uniforms.bfecc.value = 0.0;
    blit(advectMat, velocity.write);
    velocity.swap();

    // advect dye; the dye grid's own texel size keeps the streak where the
    // stroke put it instead of flinging it downwind
    advectMat.uniforms.texelSize.value = dyeTexel;
    advectMat.uniforms.uVelocity.value = velocity.read.texture;
    advectMat.uniforms.uSource.value = dye.read.texture;
    advectMat.uniforms.dissipation.value = dyeDecay;
    advectMat.uniforms.bfecc.value = 0.0;
    blit(advectMat, dye.write);
    dye.swap();
    advectMat.uniforms.texelSize.value = simTexel;

    // divergence
    divergenceMat.uniforms.uVelocity.value = velocity.read.texture;
    blit(divergenceMat, divergence);

    // pressure solve from a clean field each frame
    renderer.setRenderTarget(pressure.read);
    renderer.clear(true, false, false);
    renderer.setRenderTarget(null);
    pressureMat.uniforms.uDivergence.value = divergence.texture;
    for (let i = 0; i < CONFIG.pressureIterations; i++) {
      pressureMat.uniforms.uPressure.value = pressure.read.texture;
      blit(pressureMat, pressure.write);
      pressure.swap();
    }

    // subtract pressure gradient
    gradientMat.uniforms.uPressure.value = pressure.read.texture;
    gradientMat.uniforms.uVelocity.value = velocity.read.texture;
    blit(gradientMat, velocity.write);
    velocity.swap();
  }

  function render() {
    compositeMat.uniforms.tDye.value = dye.read.texture;
    renderer.setRenderTarget(null);
    renderer.clear(true, true, true);
    blit(compositeMat, null);
  }

  loadTexture(PORTRAIT_SRC).then((texture) => {
    if (!texture) { fail(); return; }
    compositeMat.uniforms.tReveal.value = texture;
    resizeCanvas();
    window.addEventListener(\"resize\", resizeCanvas, { passive: true });
    if (\"ResizeObserver\" in window) {
      const observer = new ResizeObserver(resizeCanvas);
      observer.observe(portrait); observer.observe(art);
    }
    let raf = 0, lastFrame = 0, simAccumulator = 0;
    const frame = (now) => {
      raf = 0; if (document.hidden) return;
      const dt = Math.min(50, now - (lastFrame || now)); lastFrame = now;
      const seconds = Math.max(0.001, dt / 1000);
      const stiffness = 88, damping = 16;
      camVX += ((targetCamX - camX) * stiffness - camVX * damping) * seconds;
      camVY += ((targetCamY - camY) * stiffness - camVY * damping) * seconds;
      rotVX += ((targetRotX - rotX) * stiffness - rotVX * damping) * seconds;
      rotVY += ((targetRotY - rotY) * stiffness - rotVY * damping) * seconds;
      camX += camVX * seconds; camY += camVY * seconds;
      rotX += rotVX * seconds; rotY += rotVY * seconds;
      portrait.style.setProperty(\"--portrait-x\", camX.toFixed(2) + \"px\");
      portrait.style.setProperty(\"--portrait-y\", camY.toFixed(2) + \"px\");
      portrait.style.setProperty(\"--portrait-rx\", rotX.toFixed(3) + \"deg\");
      portrait.style.setProperty(\"--portrait-ry\", rotY.toFixed(3) + \"deg\");
      updatePortraitRect();
      // Fixed 60 Hz simulation steps make the fluid behave consistently on
      // 60/90/120 Hz displays and recover smoothly from brief frame drops.
      simAccumulator += Math.min(seconds, 0.05);
      let substeps = 0;
      while (simAccumulator >= CONFIG.dt && substeps < 3) {
        step();
        simAccumulator -= CONFIG.dt;
        substeps++;
      }
      if (substeps === 3 && simAccumulator > CONFIG.dt * 3) simAccumulator = CONFIG.dt * 3;
      render();
      if (!window.__KYO_LIQUID_READY) {
        const glError = gl.getError();
        const programs = renderer.info.programs || [];
        const shaderFailed = !programs.length || programs.some(program => program.diagnostics && program.diagnostics.runnable === false);
        if (glError !== gl.NO_ERROR || shaderFailed) { fail(); return; }
        window.__KYO_LIQUID_READY = true;
        canvas.dataset.liquidReady = \"true\";
        document.querySelector(\".kyo-liquid-fallback\")?.remove();
      }
      if (intro.active && intro.t >= 2.6) intro.active = false;
      if (intro.active || now - lastActivity < 4800 || Math.abs(camX) + Math.abs(camY) + Math.abs(rotX) + Math.abs(rotY) > 0.12) raf = requestAnimationFrame(frame);
      else {
        camX = camY = rotX = rotY = camVX = camVY = rotVX = rotVY = 0;
        portrait.style.setProperty(\"--portrait-x\", \"0px\");
        portrait.style.setProperty(\"--portrait-y\", \"0px\");
        portrait.style.setProperty(\"--portrait-rx\", \"0deg\");
        portrait.style.setProperty(\"--portrait-ry\", \"0deg\");
        updatePortraitRect();
      }
    };
    const wake = () => { if (!raf) { lastFrame = 0; raf = requestAnimationFrame(frame); } };
    scheduleFrame = wake;
    document.addEventListener(\"visibilitychange\", () => {
      if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = 0; }
      else { lastActivity = performance.now(); wake(); }
    });
    lastActivity = performance.now(); wake();
  });
}

try {
  main();
} catch (e) {
  console.error(e);
  fail();
}





</script>
<script>
(()=> {
  \"use strict\";
  let active=false;
  window.__KYO_LIQUID_FALLBACK=()=>{
    if(active||window.__KYO_LIQUID_READY)return;
    const hero=document.getElementById(\"kyoHero\");
    const art=hero&&hero.querySelector(\".hero-art\");
    const portrait=hero&&hero.querySelector(\".hero-portrait\");
    if(!hero||!art||!portrait)return;
    active=true;
    window.__KYO_LIQUID_FALLBACK_ACTIVE=true;
    const canvas=document.createElement(\"canvas\");
    canvas.className=\"kyo-liquid-fallback\";
    canvas.setAttribute(\"aria-hidden\",\"true\");
    art.appendChild(canvas);
    const ctx=canvas.getContext(\"2d\",{alpha:true,desynchronized:true});
    const mask=document.createElement(\"canvas\");
    const mctx=mask.getContext(\"2d\",{alpha:true,desynchronized:true});
    const thermal=document.createElement(\"canvas\");
    const tctx=thermal.getContext(\"2d\",{willReadFrequently:true});
    if(!ctx||!mctx||!tctx)return;
    let ready=false,last=0,raf=0,prevX=null,prevY=null;
    const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
    const resize=()=>{
      const r=hero.getBoundingClientRect(),dpr=Math.min(1.25,devicePixelRatio||1);
      if(!r.width||!r.height)return;
      canvas.width=mask.width=Math.max(2,Math.round(r.width*dpr));
      canvas.height=mask.height=Math.max(2,Math.round(r.height*dpr));
      canvas.style.width=r.width+\"px\";canvas.style.height=r.height+\"px\";
      ctx.setTransform(dpr,0,0,dpr,0,0);mctx.setTransform(dpr,0,0,dpr,0,0);
    };
    const image=new Image();image.crossOrigin=\"anonymous\";
    image.onload=()=>{
      thermal.width=image.naturalWidth;thermal.height=image.naturalHeight;
      tctx.drawImage(image,0,0);
      try{
        const frame=tctx.getImageData(0,0,thermal.width,thermal.height),data=frame.data;
        for(let i=0;i<data.length;i+=4){
          const r=data[i]/255,g=data[i+1]/255,b=data[i+2]/255,alpha=data[i+3]/255;
          if(alpha<.01)continue;
          const y=.299*r+.587*g+.114*b;
          // Match the GPU shader's blue → cyan → green → yellow → orange ramp.
          const ramp=v=>{
            const stops=[[0,.006,.018,.105],[.18,.015,.20,.78],[.38,0,.72,.78],[.57,.08,.82,.30],[.76,.88,.91,.08],[.91,1,.52,.025],[1,1,.84,.30]];
            v=Math.max(0,Math.min(1,v));
            for(let j=1;j<stops.length;j++)if(v<=stops[j][0]){
              const a=stops[j-1],b=stops[j],t=(v-a[0])/(b[0]-a[0]);
              return [a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t,a[3]+(b[3]-a[3])*t];
            }
            const z=stops[stops.length-1];return [z[1],z[2],z[3]];
          };
          const skinSignal=smooth(.012,.115,r-b)*smooth(.055,.30,y);
          const neutralFabric=1-smooth(.055,.22,Math.max(r,g,b)-Math.min(r,g,b));
          const suitMask=neutralFabric*smooth(.48,.72,y)*(1-skinSignal*.92);
          const thermalValue=Math.max(0,Math.min(1,(y-.026)*1.34+Math.abs(y-.5)*.18));
          const skin=ramp(Math.min(1,thermalValue+.12));
          const fabric=ramp(Math.max(0,thermalValue-.19));
          const hair=ramp(.035+smooth(.012,.20,y)*.10);
          let mapped=[skin[0]*(1-suitMask)+fabric[0]*suitMask,skin[1]*(1-suitMask)+fabric[1]*suitMask,skin[2]*(1-suitMask)+fabric[2]*suitMask];
          const hairMix=(1-smooth(.024,.17,y))*(1-suitMask)*(1-skinSignal)*.84;
          mapped=mapped.map((v,k)=>v*(1-hairMix)+hair[k]*hairMix);
          mapped=mapped.map((v,k)=>v*(1-skinSignal*.94)+skin[k]*skinSignal*.94);
          let sr=mapped[0],sg=mapped[1],sb=mapped[2];
          data[i]=Math.round(Math.min(1,sr)*255);
          data[i+1]=Math.round(Math.min(1,sg)*255);
          data[i+2]=Math.round(Math.min(1,sb)*255);
        }
        tctx.putImageData(frame,0,0);ready=true;
      }catch(error){console.warn(\"KYO thermal fallback pixel mapping unavailable\",error);}
    };
    image.onerror=()=>console.warn(\"KYO fallback image could not be loaded\");
    image.src=portrait.currentSrc||portrait.src;
    const stamp=(x,y,dx,dy)=>{
      const speed=Math.hypot(dx,dy),radius=Math.max(18,Math.min(hero.clientWidth,hero.clientHeight)*.032),stretch=Math.min(1.75,1+speed*.026);
      mctx.save();mctx.translate(x,y);if(speed>1)mctx.rotate(Math.atan2(dy,dx));
      const gradient=mctx.createRadialGradient(0,0,radius*.10,0,0,radius*stretch);
      gradient.addColorStop(0,\"rgba(255,255,255,.94)\");
      gradient.addColorStop(.42,\"rgba(255,255,255,.66)\");
      gradient.addColorStop(.76,\"rgba(255,255,255,.22)\");
      gradient.addColorStop(1,\"rgba(255,255,255,0)\");
      mctx.fillStyle=gradient;mctx.beginPath();
      mctx.ellipse(0,0,radius*stretch,radius*.72,0,0,Math.PI*2);mctx.fill();mctx.restore();
    };
    const frame=now=>{
      raf=0;if(document.hidden)return;
      const dt=Math.min(32,now-(last||now));last=now;
      mctx.globalCompositeOperation=\"destination-out\";
      mctx.fillStyle=\"rgba(0,0,0,\"+(0.008+dt*.00013)+\")\";
      mctx.fillRect(0,0,hero.clientWidth,hero.clientHeight);
      mctx.globalCompositeOperation=\"source-over\";
      if(ready){
        const hr=hero.getBoundingClientRect(),ar=art.getBoundingClientRect(),ir=portrait.getBoundingClientRect();
        ctx.clearRect(0,0,hero.clientWidth,hero.clientHeight);
        ctx.drawImage(thermal,ir.left-ar.left,ir.top-ar.top,ir.width,ir.height);
        ctx.globalCompositeOperation=\"destination-in\";
        ctx.drawImage(mask,0,0,hero.clientWidth,hero.clientHeight);
        ctx.globalCompositeOperation=\"source-over\";ctx.globalAlpha=.09;
        ctx.globalCompositeOperation=\"screen\";
        ctx.drawImage(mask,0,0,hero.clientWidth,hero.clientHeight);
        ctx.globalAlpha=1;ctx.globalCompositeOperation=\"source-over\";
      }
      raf=requestAnimationFrame(frame);
    };
    hero.addEventListener(\"pointermove\",e=>{
      const r=hero.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
      if(prevX!==null&&prevY!==null){
        const dx=x-prevX,dy=y-prevY,n=Math.max(1,Math.min(10,Math.ceil(Math.hypot(dx,dy)/14)));
        for(let i=1;i<=n;i++){const t=i/n;stamp(prevX+dx*t,prevY+dy*t,dx,dy);}
      }else stamp(x,y,0,0);
      prevX=x;prevY=y;last=performance.now();
    },{passive:true});
    hero.addEventListener(\"pointerleave\",()=>{prevX=prevY=null;});
    window.addEventListener(\"resize\",resize,{passive:true});resize();
    if(!raf)raf=requestAnimationFrame(frame);
  };
  setTimeout(()=>{if(!window.__KYO_LIQUID_READY)window.__KYO_LIQUID_FALLBACK();},7000);
})();
</script>
<script>
(()=> {
  \"use strict\";
  const boot=()=>{
    const hero=document.getElementById(\"kyoHero\");
    if(!hero||hero.dataset.pointerTextReady)return;
    hero.dataset.pointerTextReady=\"1\";
    const title=[...hero.querySelectorAll(\".hero-title-inner\")];
    const chars=[];
    title.forEach(node=>{
      const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);
      const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
      nodes.forEach(textNode=>{
        const frag=document.createDocumentFragment();
        [...textNode.nodeValue].forEach(ch=>{
          const span=document.createElement(\"span\");
          span.className=\"kyo-pointer-char\";span.textContent=ch===\" \"?\"\\u00a0\":ch;
          frag.appendChild(span);if(ch!==\" \")chars.push(span);
        });
        textNode.parentNode.replaceChild(frag,textNode);
      });
    });
    const reduce=matchMedia(\"(prefers-reduced-motion: reduce)\").matches;
    const fine=matchMedia(\"(hover:hover) and (pointer:fine)\").matches;
    if(reduce||!fine)return;
    const cursor=document.querySelector(\".cursor\");
    const depth=[...hero.querySelectorAll(\".hero-eyebrow,.hero-description,.hero-footer>div\")];
    let px=-9999,py=-9999,raf=0;
    const render=()=>{
      raf=0;
      chars.forEach(el=>{
        const r=el.getBoundingClientRect(),dx=px-(r.left+r.width*.5),dy=py-(r.top+r.height*.5);
        const d=Math.hypot(dx,dy),influence=Math.max(0,1-d/190);
        const eased=influence*influence;
        const tx=d<190?(-dx/Math.max(1,d))*eased*13:0;
        const ty=d<190?(-dy/Math.max(1,d))*eased*10:0;
        const rot=d<190?Math.max(-2.5,Math.min(2.5,dx*.012*eased)):0;
        el.style.transform=\"translate3d(\"+tx.toFixed(2)+\"px,\"+ty.toFixed(2)+\"px,0) rotate(\"+rot.toFixed(2)+\"deg) scale(\"+(1+eased*.055).toFixed(3)+\")\";
        el.style.color=influence>.05?\"#fff\":\"\";
        el.style.textShadow=influence>.05?\"0 0 \"+(10*influence).toFixed(1)+\"px #e2f04a88\":\"\";
      });
      const hx=(px/innerWidth-.5),hy=(py/innerHeight-.5);
      depth.forEach((el,i)=>{
        const k=(i+1)*.9;
        el.style.transform=\"translate3d(\"+(-hx*k*5).toFixed(2)+\"px,\"+(-hy*k*4).toFixed(2)+\"px,0)\";
      });
    };
    const move=e=>{px=e.clientX;py=e.clientY;if(!raf)raf=requestAnimationFrame(render);};
    const leave=()=>{px=-9999;py=-9999;if(!raf)raf=requestAnimationFrame(render);};
    addEventListener(\"pointermove\",move,{passive:true});
    hero.addEventListener(\"pointerleave\",leave,{passive:true});
    if(cursor){
      const interactive=hero.querySelectorAll(\".hero-title-inner,.hero-description,.hero-eyebrow,.hero-footer\");
      interactive.forEach(el=>{
        el.addEventListener(\"pointerenter\",()=>cursor.classList.add(\"cursor-text\"));
        el.addEventListener(\"pointerleave\",()=>cursor.classList.remove(\"cursor-text\"));
      });
    }
  };
  if(document.readyState===\"loading\")document.addEventListener(\"DOMContentLoaded\",boot,{once:true});else boot();
})();
</script>
<script>
(()=> {
 const hero=document.getElementById(\"kyoHero\");
 if(!hero||hero.dataset.kyoInstallationReady)return;
 hero.dataset.kyoInstallationReady=\"1\";
 const art=hero.querySelector(\".hero-art\");
 const buttons=[...hero.querySelectorAll(\"[data-kyo-mode]\")];
 const modes=[\"reveal\",\"thermal\",\"chrome\"];
 const setMode=mode=>{
  if(!modes.includes(mode))return;
  hero.classList.remove(\"mode-thermal\",\"mode-chrome\");
  if(mode!==\"reveal\")hero.classList.add(\"mode-\"+mode);
  buttons.forEach(button=>{
   const active=button.dataset.kyoMode===mode;
   button.classList.toggle(\"is-active\",active);
   button.setAttribute(\"aria-pressed\",String(active));
  });
 };
 buttons.forEach((button,index)=>button.addEventListener(\"click\",()=>setMode(button.dataset.kyoMode)));
 let down=false,startX=0,startY=0,baseX=0,baseY=0,lastX=0,lastY=0,velocity=0,raf=0;
 const fine=matchMedia(\"(hover:hover) and (pointer:fine)\").matches;
 const reduced=matchMedia(\"(prefers-reduced-motion: reduce)\").matches;
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
 const move=(x,y)=>{
  const rect=hero.getBoundingClientRect();
  const nx=(x-rect.left)/rect.width-.5,ny=(y-rect.top)/rect.height-.5;
  if(!down&&fine){
   hero.style.setProperty(\"--kyo-scene-x\",(nx*-13).toFixed(1)+\"px\");
   hero.style.setProperty(\"--kyo-scene-y\",(ny*-9).toFixed(1)+\"px\");
  }
 };
 hero.addEventListener(\"pointermove\",event=>{
  move(event.clientX,event.clientY);
  if(!down||reduced)return;
  const dx=event.clientX-startX,dy=event.clientY-startY;
  velocity=Math.hypot(event.clientX-lastX,event.clientY-lastY);
  lastX=event.clientX;lastY=event.clientY;
  hero.style.setProperty(\"--kyo-scene-x\",clamp(baseX+dx*.22,-46,46).toFixed(1)+\"px\");
  hero.style.setProperty(\"--kyo-scene-y\",clamp(baseY+dy*.14,-24,24).toFixed(1)+\"px\");
  if(art)art.style.setProperty(\"--kyo-drag-speed\",clamp(velocity/20,0,1).toFixed(2));
 },{passive:true});
 hero.addEventListener(\"pointerdown\",event=>{
  if(event.target.closest(\".kyo-scene-controls\"))return;
  down=true;startX=lastX=event.clientX;startY=lastY=event.clientY;
  baseX=parseFloat(getComputedStyle(hero).getPropertyValue(\"--kyo-scene-x\"))||0;
  baseY=parseFloat(getComputedStyle(hero).getPropertyValue(\"--kyo-scene-y\"))||0;
  hero.classList.add(\"is-dragging\");
  try{hero.setPointerCapture(event.pointerId)}catch(_){}
 });
 const release=()=>{
  if(!down)return;down=false;hero.classList.remove(\"is-dragging\");
  hero.style.setProperty(\"--kyo-scene-x\",\"0px\");
  hero.style.setProperty(\"--kyo-scene-y\",\"0px\");
  if(art)art.style.removeProperty(\"--kyo-drag-speed\");
 };
 hero.addEventListener(\"pointerup\",release);
 hero.addEventListener(\"pointercancel\",release);
 hero.addEventListener(\"pointerleave\",()=>{if(!down&&!fine){hero.style.setProperty(\"--kyo-scene-x\",\"0px\");hero.style.setProperty(\"--kyo-scene-y\",\"0px\")}});
 addEventListener(\"keydown\",event=>{
  if(!hero.isConnected||event.altKey||event.ctrlKey||event.metaKey)return;
  if([\"1\",\"2\",\"3\"].includes(event.key))setMode(modes[Number(event.key)-1]);
  if(event.key===\"ArrowRight\"||event.key===\"ArrowLeft\"){
   const current=buttons.findIndex(button=>button.classList.contains(\"is-active\"));
   setMode(modes[(current+(event.key===\"ArrowRight\"?1:2))%3]);
  }
 });
 if(!fine){
  let touchX=0;
  hero.addEventListener(\"touchstart\",event=>{touchX=event.changedTouches[0].clientX},{passive:true});
  hero.addEventListener(\"touchend\",event=>{
   const dx=event.changedTouches[0].clientX-touchX;
   if(Math.abs(dx)>70){
    const current=buttons.findIndex(button=>button.classList.contains(\"is-active\"));
    setMode(modes[(current+(dx<0?1:2))%3]);
   }
  },{passive:true});
 }
})();
</script></body></html>";
export default {
 async fetch(request) {
  const url = new URL(request.url);
  if (url.pathname === "/health") return new Response("KYO_OK", {headers:{"content-type":"text/plain; charset=utf-8"}});
  if (url.pathname !== "/" && url.pathname !== "/index.html") return new Response("Not found", {status:404});
  return new Response(html,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"no-store, no-cache, must-revalidate, max-age=0","x-content-type-options":"nosniff","referrer-policy":"strict-origin-when-cross-origin"}});
 }
};