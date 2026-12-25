// SOLSTICE — Beyond the Stars entry experience.
// This Worker wraps the existing ASSETS binding; it does not replace site assets.

const THEME_CSS = String.raw`@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Space+Grotesk:wght@400;500;600;700&display=swap');
:root{color-scheme:dark!important;--solstice-void:#050609;--solstice-ink:#080a0f;--solstice-paper:#edf0f5;--solstice-muted:#9299a6;--solstice-silver:#c7ccd5;--solstice-line:rgba(220,228,240,.19);--solstice-display:'Space Grotesk',Arial,sans-serif;--solstice-mono:'DM Mono',monospace}
html,body{color-scheme:dark!important;background-color:var(--solstice-void)}
html[data-theme='dark'],html.dark{color-scheme:dark!important;background:#050609}
body{background-color:var(--solstice-void);color:var(--solstice-paper);font-family:var(--solstice-display);text-rendering:optimizeLegibility;-webkit-font-smoothing:antialiased;font-feature-settings:'ss01' on}
::selection{color:#050609;background:#dce2ec}:focus-visible{outline:1px solid #e8edf6;outline-offset:4px}
button,input,select,textarea{font:inherit}button{-webkit-tap-highlight-color:transparent}
h1,h2,h3,h4,h5,h6{font-family:var(--solstice-display);font-weight:500;letter-spacing:-.045em;text-wrap:balance}
small,time,[data-mono],.mono,.eyebrow,.overline,.caption,.metadata{font-family:var(--solstice-mono);letter-spacing:.12em;text-transform:uppercase}
hr{border:0;border-top:1px solid var(--solstice-line)}
body.solstice-entry-locked{overflow:hidden!important}
#solstice-entry{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;overflow:hidden;background:#050609;color:#edf0f5;opacity:1;visibility:visible;transition:opacity .8s cubic-bezier(.22,1,.36,1),visibility .8s;isolation:isolate}
#solstice-entry:before{content:'';position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 48%,rgba(119,139,171,.105),transparent 56%),linear-gradient(180deg,rgba(255,255,255,.018),transparent 32%,rgba(255,255,255,.012))}
#solstice-entry:after{content:'';position:absolute;width:min(78vw,760px);aspect-ratio:1;border:1px solid rgba(214,224,241,.075);border-radius:50%;box-shadow:0 0 0 54px rgba(214,224,241,.018),0 0 0 108px rgba(214,224,241,.012);pointer-events:none;animation:solstice-orbit 22s linear infinite}
.solstice-entry-core{position:relative;z-index:1;width:min(680px,calc(100% - 48px));padding:48px 0;text-align:center;display:flex;flex-direction:column;align-items:center}
.solstice-entry-mark{width:42px;height:42px;margin-bottom:34px;position:relative;display:grid;place-items:center}
.solstice-entry-mark:before,.solstice-entry-mark:after{content:'';position:absolute;inset:6px;border:1px solid rgba(226,234,246,.72);transform:rotate(45deg)}
.solstice-entry-mark:after{inset:13px;border-color:rgba(226,234,246,.35);transform:rotate(0)}
.solstice-entry-kicker{margin:0 0 24px;color:#9da8b9;font:10px/1.4 var(--solstice-mono);letter-spacing:.23em;text-transform:uppercase}
.solstice-entry-title{margin:0;color:#f0f2f6;font:500 clamp(54px,9vw,112px)/.91 var(--solstice-display);letter-spacing:-.085em;display:flex;flex-direction:column;align-items:center}
.solstice-entry-title span{display:block;overflow:hidden;padding:0 .08em .11em;animation:solstice-word-in 1s cubic-bezier(.16,1,.3,1) both}
.solstice-entry-title span+span{animation-delay:.13s;color:#aeb7c5}
.solstice-entry-subtitle{margin:26px 0 0;color:#8993a3;font:11px/1.7 var(--solstice-mono);letter-spacing:.11em;text-transform:uppercase}
.solstice-entry-loading{width:min(260px,70%);margin:47px 0 0}
.solstice-entry-loading-label{display:flex;justify-content:space-between;gap:16px;color:#737f90;font:9px/1.4 var(--solstice-mono);letter-spacing:.14em;text-transform:uppercase}
.solstice-entry-track{height:1px;margin-top:12px;background:rgba(220,228,240,.17);overflow:hidden}
.solstice-entry-progress{height:100%;width:0;background:#d9e0ec;box-shadow:0 0 12px rgba(217,224,236,.5);transition:width 1.2s cubic-bezier(.16,1,.3,1)}
#solstice-entry.is-ready .solstice-entry-progress{width:100%}
.solstice-entry-enter{display:inline-flex;align-items:center;justify-content:center;gap:18px;min-height:48px;margin-top:34px;padding:0 22px;border:1px solid rgba(220,228,240,.36);border-radius:0;background:transparent;color:#eef2f8;font:10px/1 var(--solstice-mono);letter-spacing:.15em;text-transform:uppercase;cursor:pointer;opacity:0;transform:translateY(8px);pointer-events:none;transition:opacity .55s,transform .55s,background .3s,border-color .3s}
#solstice-entry.is-ready .solstice-entry-enter{opacity:1;transform:translateY(0);pointer-events:auto}
.solstice-entry-enter:hover{background:#edf0f5;color:#050609;border-color:#edf0f5}
.solstice-entry-enter span{font-size:16px;transition:transform .3s}.solstice-entry-enter:hover span{transform:translateX(4px)}
.solstice-entry-foot{margin:34px 0 0;color:#596474;font:9px/1.5 var(--solstice-mono);letter-spacing:.16em;text-transform:uppercase}
#solstice-entry.is-leaving{opacity:0;visibility:hidden;pointer-events:none}
.solstice-text-reveal{clip-path:inset(0 0 100% 0);transition:clip-path .9s cubic-bezier(.16,1,.3,1)}
.solstice-text-reveal.solstice-text-visible{clip-path:inset(0 -2% -3% -2%)}
@keyframes solstice-word-in{from{transform:translateY(110%);opacity:0;filter:blur(8px)}to{transform:translateY(0);opacity:1;filter:blur(0)}}
@keyframes solstice-orbit{to{transform:rotate(360deg)}}
@media(max-width:600px){.solstice-entry-core{width:calc(100% - 36px)}.solstice-entry-mark{margin-bottom:28px}.solstice-entry-loading{margin-top:38px}.solstice-entry-foot{font-size:8px;letter-spacing:.1em}#solstice-entry:after{width:88vw}}
@media(prefers-reduced-motion:reduce){#solstice-entry:after{animation:none}.solstice-entry-title span{animation:none}.solstice-entry-progress{transition:none}.solstice-text-reveal{clip-path:none!important;transition:none!important}.solstice-entry-enter{transition:none}}
`;

const ENTRY_JS = String.raw`(() => {
  const root = document.documentElement;
  root.dataset.theme = 'dark';
  root.classList.add('dark');
  root.style.colorScheme = 'dark';

  const install = () => {
    if (document.getElementById('solstice-entry')) return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const loader = document.createElement('div');
    loader.id = 'solstice-entry';
    loader.setAttribute('role', 'dialog');
    loader.setAttribute('aria-modal', 'true');
    loader.setAttribute('aria-label', 'Enter the Solstice observatory');
    loader.innerHTML = '<div class="solstice-entry-core">' +
      '<div class="solstice-entry-mark" aria-hidden="true"></div>' +
      '<p class="solstice-entry-kicker">SOLSTICE <span aria-hidden="true">/</span> THE GLASS OBSERVATORY</p>' +
      '<h1 class="solstice-entry-title"><span>Beyond</span><span>the Stars</span></h1>' +
      '<p class="solstice-entry-subtitle">An observation in light, space and time.</p>' +
      '<div class="solstice-entry-loading"><div class="solstice-entry-loading-label"><span id="solstice-entry-status">Aligning the observatory</span><span>01 / 01</span></div><div class="solstice-entry-track" role="progressbar" aria-label="Preparing the observatory" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="solstice-entry-progress"></div></div></div>' +
      '<button class="solstice-entry-enter" type="button" id="solstice-enter">Enter the observatory <span aria-hidden="true">→</span></button>' +
      '<p class="solstice-entry-foot">A QUIETER PLACE BEYOND THE VISIBLE</p>' +
      '</div>';
    document.body.classList.add('solstice-entry-locked');
    document.body.appendChild(loader);
    const enter = loader.querySelector('#solstice-enter');
    const progress = loader.querySelector('[role="progressbar"]');
    let dismissed = false;
    const showEnter = () => {
      if (dismissed || loader.classList.contains('is-ready')) return;
      loader.classList.add('is-ready');
      progress.setAttribute('aria-valuenow', '100');
      loader.querySelector('#solstice-entry-status').textContent = 'The observatory is ready';
      enter.focus({ preventScroll: true });
    };
    const started = performance.now();
    const readyOnLoad = () => setTimeout(showEnter, Math.max(0, (reduced ? 120 : 1150) - (performance.now() - started)));
    if (document.readyState === 'complete') readyOnLoad();
    else window.addEventListener('load', readyOnLoad, { once: true });
    window.setTimeout(showEnter, reduced ? 350 : 1900);

    const leave = () => {
      if (dismissed || !loader.classList.contains('is-ready')) return;
      dismissed = true;
      document.body.classList.remove('solstice-entry-locked');
      loader.classList.add('is-leaving');
      window.setTimeout(() => loader.remove(), reduced ? 0 : 850);
    };
    enter.addEventListener('click', leave);

    if (!reduced && 'IntersectionObserver' in window) {
      const headings = Array.from(document.querySelectorAll('h1,h2,h3,[data-solstice-reveal]'))
        .filter((el) => !el.closest('#solstice-entry') && !el.hasAttribute('data-no-reveal') && !el.closest('[data-no-reveal]'));
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('solstice-text-visible');
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.16, rootMargin: '0px 0px -5% 0px' });
      headings.forEach((el, index) => {
        el.classList.add('solstice-text-reveal');
        el.style.transitionDelay = Math.min(index % 5, 4) * 75 + 'ms';
        observer.observe(el);
      });
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', install, { once: true });
  else install();
})();`;

function textAsset(body, contentType, request) {
  const headers = new Headers({
    "content-type": contentType,
    "cache-control": "public, max-age=3600, stale-while-revalidate=86400",
    "x-content-type-options": "nosniff"
  });
  return new Response(request.method === "HEAD" ? null : body, { status: 200, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/__solstice/experience.css" || url.pathname === "/__solstice/experience.js") {
      const isCss = url.pathname.endsWith(".css");
      const asset = await env.ASSETS.fetch(request);
      const expectedType = isCss ? "text/css" : "javascript";
      if (asset.status === 200 && (asset.headers.get("content-type") || "").toLowerCase().includes(expectedType)) {
        return asset;
      }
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
      '<link rel="stylesheet" href="/__solstice/experience.css" data-solstice-entry-layer>';
    const injectedScript = '<script defer src="/__solstice/experience.js" data-solstice-entry-layer></script>';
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
    return new Response(html, { status: response.status, statusText: response.statusText, headers });
  }
};