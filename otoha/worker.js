const MEDIA = {
  "/media/01-earbuds.png": "https://audiospares.co.uk/cdn/shop/files/o1_abcce7b5-80b2-44cd-aa91-8ffa394adf84_1000x1000.png?v=1696884568",
  "/media/02-headphones.jpg": "https://dfnqgzctqh74q.cloudfront.net/files/67bc699a3787030008ca05eb/Amiron-wireless-copper-slide-1-xs.jpg",
  "/media/03-wired-iems.png": "https://www.headphonezone.in/cdn/shop/files/Hedaphone-Zone-KZ-Thunder-Type-C-001.png?v=1773741456&width=1160",
  "/media/04-speaker.jpg": "https://images.unsplash.com/photo-1558537348-c0f8e733989d?fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDI1fHx8ZW58MHx8fHx8&ixlib=rb-4.1.0&q=60&w=1800"
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/media/")) {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return new Response("Method not allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
      }
      const source = MEDIA[url.pathname];
      if (!source) return new Response("Media not found", { status: 404 });
      const cache = caches.default;
      const cacheKey = new Request(url.toString(), { method: "GET" });
      let response = await cache.match(cacheKey);
      if (!response) {
        const upstreamUrl = new URL(source);
        const upstream = await fetch(source, {
          headers: {
            Accept: "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
            Referer: upstreamUrl.origin + "/"
          },
          cf: { cacheTtl: 86400, cacheEverything: true }
        });
        if (!upstream.ok) {
          return new Response("Upstream image unavailable", {
            status: 502,
            headers: { "Cache-Control": "no-store", "X-Image-Source": upstreamUrl.hostname }
          });
        }
        const headers = new Headers(upstream.headers);
        headers.set("Cache-Control", "public, max-age=86400, s-maxage=604800");
        headers.set("Access-Control-Allow-Origin", "*");
        headers.set("Cross-Origin-Resource-Policy", "cross-origin");
        headers.set("X-Content-Type-Options", "nosniff");
        response = new Response(upstream.body, { status: 200, headers });
        ctx.waitUntil(cache.put(cacheKey, response.clone()));
      }
      if (request.method === "HEAD") return new Response(null, { status: response.status, headers: response.headers });
      return response;
    }
    return env.ASSETS.fetch(request);
  }
};
