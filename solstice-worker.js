// SOLSTICE — The Glass Observatory entry experience.
// This Worker wraps the existing ASSETS binding; it does not replace site assets.

const THEME_CSS = String.raw`@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@300;400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap');
:root{color-scheme:dark!important;--solstice-void:#090909;--solstice-panel:#111;--solstice-paper:#ededed;--solstice-muted:rgba(237,237,237,.48);--solstice-line:rgba(237,237,237,.15);--solstice-display:"Space Grotesk",Arial,sans-serif;--solstice-body:"Manrope",Arial,sans-serif;--solstice-mono:"DM Mono",monospace;--solstice-pad:clamp(20px,4vw,64px)}
html,body{background:#090909!important;color:#ededed!important}
body{font-family:var(--solstice-body)!important;font-weight:300;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;overflow-x:hidden}
::selection{background:#ededed;color:#090909}
:focus-visible{outline:1px solid #ededed!important;outline-offset:4px}
h1,h2,h3,h4,h5,h6,[class*="heading"],[class*="title"]{font-family:var(--solstice-display);font-weight:400;letter-spacing:-.065em;text-wrap:balance}
small,time,[data-mono],.mono,.eyebrow,.overline,.caption,.metadata,[class*="eyebrow"],[class*="label"]{font-family:var(--solstice-mono);letter-spacing:.14em;text-transform:uppercase}
hr{border:0;border-top:1px solid var(--solstice-line)}
button,input,select,textarea{font:inherit}
button,a,[role="button"]{-webkit-tap-highlight-color:transparent}
a{color:inherit}
button{border-radius:0}
img,video,canvas{max-width:100%}
body.solstice-entry-locked{overflow:hidden!important}
#solstice-entry{position:fixed;inset:0;z-index:2147483000;background:#090909;color:#ededed;opacity:1;visibility:visible;isolation:isolate;transition:opacity .9s cubic-bezier(.22,1,.36,1),visibility .9s;overflow:hidden}
#solstice-entry:before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 18% 22%,rgba(255,255,255,.035),transparent 38%),linear-gradient(180deg,rgba(255,255,255,.012),transparent 38%,rgba(255,255,255,.018))}
#solstice-entry:after{content:"";position:absolute;left:var(--solstice-pad);right:var(--solstice-pad);top:clamp(82px,13vh,132px);height:1px;background:rgba(237,237,237,.13);transform:scaleX(0);transform-origin:left;transition:transform 1.05s cubic-bezier(.16,1,.3,1) .72s}
.solstice-entry-core{position:absolute;inset:0;padding:clamp(22px,4.2vh,48px) var(--solstice-pad) clamp(24px,4vh,44px);display:flex;flex-direction:column;align-items:stretch;justify-content:space-between}
.solstice-entry-brand{position:relative;z-index:2;display:flex;align-items:center;gap:12px;width:max-content;min-height:28px;color:#ededed}
.solstice-entry-mark{width:26px;height:26px;flex:none;overflow:visible}
.solstice-entry-mark circle,.solstice-entry-mark path{fill:none;stroke:currentColor;stroke-width:1.35;stroke-linecap:square;stroke-dasharray:180;stroke-dashoffset:180}
.solstice-entry-mark circle{transition:stroke-dashoffset 1.15s cubic-bezier(.16,1,.3,1) .12s}
.solstice-entry-mark path{transition:stroke-dashoffset .85s cubic-bezier(.16,1,.3,1) .38s}
.solstice-entry-word{display:block;overflow:hidden;color:#ededed;font:500 11px/1 var(--solstice-display);letter-spacing:.25em;clip-path:inset(0 100% 0 0);transition:clip-path 1.05s cubic-bezier(.16,1,.3,1) .42s}
.solstice-entry-word span{display:block;transform:translateX(-12px);opacity:0;transition:transform .85s cubic-bezier(.16,1,.3,1) .48s,opacity .65s ease .48s}
.solstice-entry-middle{position:absolute;left:var(--solstice-pad);top:50%;transform:translateY(-42%);max-width:min(560px,72vw);pointer-events:none}
.solstice-entry-index{display:flex;align-items:center;gap:10px;margin:0 0 20px;color:rgba(237,237,237,.45);font:8px/1.4 var(--solstice-mono);letter-spacing:.18em;text-transform:uppercase;opacity:0;transform:translateY(8px);transition:opacity .6s ease .95s,transform .7s cubic-bezier(.16,1,.3,1) .95s}
.solstice-entry-index:before{content:"";width:22px;height:1px;background:currentColor}
.solstice-entry-title{margin:0;color:#ededed;font:400 clamp(44px,8vw,104px)/.91 var(--solstice-display);letter-spacing:-.085em;max-width:8ch;opacity:0;transform:translateY(18px);filter:blur(5px);transition:opacity .9s ease 1.05s,transform 1s cubic-bezier(.16,1,.3,1) 1.05s,filter 1s ease 1.05s}
.solstice-entry-title span{display:block;color:rgba(237,237,237,.58)}
.solstice-entry-foot{display:flex;justify-content:space-between;align-items:flex-end;gap:24px}
.solstice-entry-meta{margin:0;color:rgba(237,237,237,.36);font:8px/1.7 var(--solstice-mono);letter-spacing:.15em;text-transform:uppercase;opacity:0;transform:translateY(8px);transition:opacity .65s ease 1.35s,transform .7s cubic-bezier(.16,1,.3,1) 1.35s}
.solstice-entry-enter{display:inline-flex;align-items:center;gap:24px;min-height:44px;padding:0 0 0 16px;border:1px solid rgba(237,237,237,.25);background:transparent;color:#ededed;font:8px/1 var(--solstice-mono);letter-spacing:.17em;text-transform:uppercase;cursor:pointer;opacity:0;transform:translateY(10px);pointer-events:none;transition:opacity .7s ease 1.48s,transform .8s cubic-bezier(.16,1,.3,1) 1.48s,border-color .25s,background .25s,color .25s}
.solstice-entry-enter span:first-child{padding-right:2px}
.solstice-entry-enter span:last-child{display:grid;place-items:center;width:44px;height:44px;border-left:1px solid rgba(237,237,237,.2);font-size:15px;transition:transform .3s,border-color .3s}
.solstice-entry-enter:hover{background:#ededed;color:#090909;border-color:#ededed}
.solstice-entry-enter:hover span:last-child{border-color:rgba(9,9,9,.2);transform:translateX(2px)}
#solstice-entry.is-ready:after{transform:scaleX(1)}
#solstice-entry.is-ready .solstice-entry-mark circle,#solstice-entry.is-ready .solstice-entry-mark path{stroke-dashoffset:0}
#solstice-entry.is-ready .solstice-entry-word{clip-path:inset(0 0 0 0)}
#solstice-entry.is-ready .solstice-entry-word span{transform:translateX(0);opacity:1}
#solstice-entry.is-ready .solstice-entry-index,#solstice-entry.is-ready .solstice-entry-title,#solstice-entry.is-ready .solstice-entry-meta,#solstice-entry.is-ready .solstice-entry-enter{opacity:1;transform:translateY(0);filter:blur(0);pointer-events:auto}
#solstice-entry.is-leaving{opacity:0;visibility:hidden;pointer-events:none}
.solstice-action-reveal{opacity:0;transform:translateY(12px);transition:opacity .7s ease,transform .8s cubic-bezier(.16,1,.3,1)}
.solstice-action-reveal.solstice-action-visible{opacity:1;transform:translateY(0)}
.solstice-ui-line{border-color:var(--solstice-line)!important}
@media(max-width:700px){:root{--solstice-pad:20px}.solstice-entry-core{padding:calc(20px + env(safe-area-inset-top)) var(--solstice-pad) calc(22px + env(safe-area-inset-bottom))}.solstice-entry-middle{max-width:82vw}.solstice-entry-title{font-size:clamp(48px,14vw,76px)}.solstice-entry-foot{align-items:flex-start;flex-direction:column;gap:22px}.solstice-entry-meta{font-size:7px}.solstice-entry-enter{align-self:flex-end}.solstice-entry-word{font-size:10px}#solstice-entry:after{top:calc(72px + env(safe-area-inset-top))}}
@media(prefers-reduced-motion:reduce){#solstice-entry,#solstice-entry:before,#solstice-entry:after,.solstice-entry-mark circle,.solstice-entry-mark path,.solstice-entry-word,.solstice-entry-word span,.solstice-entry-index,.solstice-entry-title,.solstice-entry-meta,.solstice-entry-enter,.solstice-action-reveal{transition:none!important;animation:none!important;filter:none!important;transform:none!important}#solstice-entry:after{transform:scaleX(1)}.solstice-entry-mark circle,.solstice-entry-mark path{stroke-dashoffset:0}.solstice-entry-word{clip-path:none}.solstice-entry-word span,.solstice-entry-index,.solstice-entry-title,.solstice-entry-meta,.solstice-entry-enter{opacity:1;pointer-events:auto}}
`;

const ENTRY_JS = String.raw`(() => {
  const root = document.documentElement;
  root.dataset.theme = "dark";
  root.classList.add("dark");
  root.style.colorScheme = "dark";

  const install = () => {
    if (document.getElementById("solstice-entry")) return;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const loader = document.createElement("div");
    loader.id = "solstice-entry";
    loader.setAttribute("role", "dialog");
    loader.setAttribute("aria-modal", "true");
    loader.setAttribute("aria-label", "Solstice — The Glass Observatory");
    loader.innerHTML = '<div class="solstice-entry-core">' +
      '<div class="solstice-entry-brand" aria-label="Solstice"><svg class="solstice-entry-mark" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="23"></circle><path d="M32 5v12M32 47v12M5 32h12M47 32h12"></path></svg><span class="solstice-entry-word"><span>SOLSTICE</span></span></div>' +
      '<div class="solstice-entry-middle"><p class="solstice-entry-index">THE GLASS OBSERVATORY <span>—</span> 01 / 01</p><h1 class="solstice-entry-title">A quieter view<br><span>of the infinite.</span></h1></div>' +
      '<div class="solstice-entry-foot"><p class="solstice-entry-meta">AN INTERACTIVE OBSERVATION<br>LIGHT / SPACE / TIME</p><button class="solstice-entry-enter" type="button" id="solstice-enter"><span>ENTER THE OBSERVATORY</span><span aria-hidden="true">→</span></button></div>' +
      '</div>';
    document.body.classList.add("solstice-entry-locked");
    document.body.appendChild(loader);
    const enter = loader.querySelector("#solstice-enter");
    let dismissed = false;
    let ready = false;
    const showEnter = () => {
      if (dismissed || ready) return;
      ready = true;
      loader.classList.add("is-ready");
      enter.focus({ preventScroll: true });
    };
    const started = performance.now();
    const readyOnLoad = () => window.setTimeout(showEnter, Math.max(0, (reduced ? 80 : 1250) - (performance.now() - started)));
    if (document.readyState === "complete") readyOnLoad();
    else window.addEventListener("load", readyOnLoad, { once: true });
    window.setTimeout(showEnter, reduced ? 180 : 1900);

    const revealActions = () => {
      const candidates = Array.from(document.querySelectorAll("a,button,[role='button'],input[type='submit'],[data-action]"))
        .filter(el => !el.closest("#solstice-entry") && !el.closest("[aria-hidden='true']") && !el.hasAttribute("data-no-reveal"));
      candidates.forEach((el, i) => {
        if (el.dataset.solsticeRevealDone) return;
        el.dataset.solsticeRevealDone = "1";
        el.classList.add("solstice-action-reveal");
        el.style.transitionDelay = Math.min(i % 7, 6) * 55 + "ms";
      });
      if (!("IntersectionObserver" in window)) {
        candidates.forEach(el => el.classList.add("solstice-action-visible"));
        return;
      }
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("solstice-action-visible");
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: "0px 0px -3% 0px" });
      candidates.forEach(el => observer.observe(el));
    };

    const leave = () => {
      if (dismissed || !ready) return;
      dismissed = true;
      document.body.classList.remove("solstice-entry-locked");
      loader.classList.add("is-leaving");
      window.setTimeout(() => {
        loader.remove();
        document.body.classList.add("solstice-experience-entered");
        revealActions();
      }, reduced ? 0 : 880);
    };
    enter.addEventListener("click", leave);
    loader.addEventListener("keydown", event => {
      if (event.key === "Escape" && ready) leave();
    });
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install, { once: true });
  else install();
})();`;

function textAsset(body, contentType, request) {
  const headers = new Headers({
    "content-type": contentType,
    "cache-control": "private, no-store, no-cache, max-age=0, must-revalidate",
    "pragma": "no-cache",
    "expires": "0",
    "x-content-type-options": "nosniff"
  });
  return new Response(request.method === "HEAD" ? null : body, { status: 200, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/__solstice/experience.css" || url.pathname === "/__solstice/experience.js") {
      const isCss = url.pathname.endsWith(".css");
      return isCss
        ? textAsset(THEME_CSS, "text/css; charset=utf-8", request)
        : textAsset(ENTRY_JS, "application/javascript; charset=utf-8", request);
    }

    const response = await env.ASSETS.fetch(request);
    const contentType = response.headers.get("content-type") || "";
    if (request.method !== "GET" || response.status !== 200 || !contentType.toLowerCase().includes("text/html")) {
      return response;
    }

    let html = await response.text();
    if (html.includes("data-solstice-entry-layer")) {
      return new Response(html, { status: response.status, statusText: response.statusText, headers: response.headers });
    }

    const injectedHead = '<link rel="preconnect" href="https://fonts.googleapis.com">' +
      '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
      '<link rel="stylesheet" href="/__solstice/experience.css?v=20261225-2" data-solstice-entry-layer>';
    const injectedScript = '<script defer src="/__solstice/experience.js?v=20261225-2" data-solstice-entry-layer></script>';
    const headClose = html.toLowerCase().indexOf("</head>");
    if (headClose >= 0) html = html.slice(0, headClose) + injectedHead + html.slice(headClose);
    else html = injectedHead + html;
    const bodyClose = html.toLowerCase().lastIndexOf("</body>");
    if (bodyClose >= 0) html = html.slice(0, bodyClose) + injectedScript + html.slice(bodyClose);
    else html += injectedScript;

    const headers = new Headers(response.headers);
    headers.delete("content-length");
    headers.delete("content-encoding");
    headers.delete("etag");
    headers.delete("last-modified");
    headers.set("cache-control", "private, no-store, no-cache, max-age=0, must-revalidate");
    headers.set("pragma", "no-cache");
    headers.set("expires", "0");
    return new Response(html, { status: response.status, statusText: response.statusText, headers });
  }
};