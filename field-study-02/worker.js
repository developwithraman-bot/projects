const PAGE_URL = "https://raw.githubusercontent.com/developwithraman-bot/projects/main/field-study-02/index.html?rev=KINTSU-20261227";
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/health") {
      return Response.json({ ok: true, site: "KINTSU", worker: "field-study-02" });
    }
    const cache = caches.default;
    const key = new Request(PAGE_URL);
    let page = await cache.match(key);
    if (!page) {
      page = await fetch(PAGE_URL, { headers: { accept: "text/html" } });
      if (page.ok) {
        page = new Response(page.body, {
          status: page.status,
          headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600" }
        });
        ctx.waitUntil(cache.put(key, page.clone()));
      }
    }
    return new Response(page.body, {
      status: page.status,
      headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" }
    });
  }
};