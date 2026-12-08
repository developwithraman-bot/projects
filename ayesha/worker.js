const SOURCE = "https://raw.githubusercontent.com/developwithraman-bot/projects/main/ayesha/index.html";
const VERSION = "0.2.0";
export default {
 async fetch(request, env, ctx) {
  const url = new URL(request.url);
  if (url.pathname === "/healthz") return Response.json({ok:true,service:"ayesha",version:VERSION});
  if (url.pathname !== "/" && url.pathname !== "/index.html") return new Response("Not found",{status:404});
  const cache = caches.default;
  const key = new Request("https://ayesha-site-cache.invalid/"+VERSION+"/index.html");
  let response = await cache.match(key);
  if (!response) {
   const upstream = await fetch(SOURCE,{cf:{cacheTtl:60,cacheEverything:true}});
   if (!upstream.ok) return new Response("Site source unavailable",{status:502});
   response = new Response(upstream.body,{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=60","x-content-type-options":"nosniff","referrer-policy":"strict-origin-when-cross-origin","permissions-policy":"camera=(), microphone=(), geolocation=()","x-ayesha-version":VERSION}});
   ctx.waitUntil(cache.put(key,response.clone()));
  }
  return response;
 }
};