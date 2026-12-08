const ORIGIN = "https://raw.githubusercontent.com/developwithraman-bot/projects/main/ornate";
const ROUTES = {
  "/": "/index.html",
  "/collections": "/collections/index.html",
  "/collections/": "/collections/index.html",
  "/bespoke": "/bespoke/index.html",
  "/bespoke/": "/bespoke/index.html",
  "/story": "/story/index.html",
  "/story/": "/story/index.html",
  "/visit": "/visit/index.html",
  "/visit/": "/visit/index.html",
  "/size-guide": "/size-guide/index.html",
  "/size-guide/": "/size-guide/index.html",
  "/faq": "/faq/index.html",
  "/faq/": "/faq/index.html"
};
const MIME = {
  ".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",
  ".js":"text/javascript; charset=utf-8",".svg":"image/svg+xml",
  ".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",
  ".webp":"image/webp",".avif":"image/avif",".gif":"image/gif",
  ".ico":"image/x-icon",".json":"application/json; charset=utf-8",
  ".xml":"application/xml; charset=utf-8",".txt":"text/plain; charset=utf-8"
};
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", { status: 405, headers: { "Allow": "GET, HEAD" } });
    }
    let path;
    try { path = decodeURIComponent(url.pathname); }
    catch { return new Response("Bad request", { status: 400 }); }
    if (ROUTES[path]) path = ROUTES[path];
    if (path.includes("..") || path.includes("\\") || path.startsWith("//")) {
      return new Response("Not found", { status: 404 });
    }
    const allowed = /^\/(index\.html|site\.css|site\.js|favicon\.svg|robots\.txt|sitemap\.xml|(collections|bespoke|story|visit|size-guide|faq)\/index\.html|assets\/[a-zA-Z0-9._/-]+)$/.test(path);
    if (!allowed) return new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
    const response = await fetch(ORIGIN + path, {
      headers: { "User-Agent": "OrnateFashionLoft-CloudflareWorker" },
      cf: { cacheEverything: true, cacheTtl: path === "/index.html" ? 60 : 300 }
    });
    if (!response.ok) {
      return new Response(path.startsWith("/assets/") ? "This image is not in the Ornate assets folder yet." : "Page not found.", {
        status: response.status === 404 ? 404 : 502,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" }
      });
    }
    const extension = path.slice(path.lastIndexOf(".")).toLowerCase();
    const headers = new Headers(response.headers);
    headers.set("Content-Type", MIME[extension] || "application/octet-stream");
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("X-Frame-Options", "SAMEORIGIN");
    headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    headers.set("Cache-Control", path === "/index.html" ? "public, max-age=60, s-maxage=60" : "public, max-age=300, s-maxage=300");
    if (request.method === "HEAD") return new Response(null, { status: response.status, headers });
    return new Response(response.body, { status: response.status, headers });
  }
};