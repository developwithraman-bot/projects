export default { async fetch(request) {
  const url = new URL(request.url);
  if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed", {status:405});
  if (url.pathname !== "/" && url.pathname !== "/index.html") return new Response("Not found", {status:404});
  const upstream = await fetch("https://raw.githubusercontent.com/developwithraman-bot/projects/main/oemlinker/index.html", {cf:{cacheTtl:0,cacheEverything:false}, headers:{"Cache-Control":"no-cache"}});
  if (!upstream.ok) return new Response("OEMLinker source unavailable", {status:502});
  const headers = new Headers(upstream.headers);
  headers.set("Content-Type","text/html; charset=utf-8");
  headers.set("Cache-Control","no-store, no-cache, must-revalidate");
  headers.set("CDN-Cache-Control","no-store");
  headers.set("X-Content-Type-Options","nosniff");
  headers.set("Referrer-Policy","strict-origin-when-cross-origin");
  headers.set("Permissions-Policy","camera=(), microphone=(), geolocation=()");
  headers.set("Content-Security-Policy","default-src 'self' https: data:; img-src 'self' https://images.unsplash.com data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; script-src 'self' 'unsafe-inline'; connect-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'");
  return new Response(request.method === "HEAD" ? null : upstream.body,{status:200,headers});
} };