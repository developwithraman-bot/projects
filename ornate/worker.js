const ORIGIN = "https://raw.githubusercontent.com/developwithraman-bot/projects/main/ornate";
const MIME = {".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp",".avif":"image/avif",".gif":"image/gif",".ico":"image/x-icon",".json":"application/json; charset=utf-8",".xml":"application/xml; charset=utf-8",".txt":"text/plain; charset=utf-8"};
export default { async fetch(request) {
  const url = new URL(request.url);
  if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed",{status:405,headers:{Allow:"GET, HEAD"}});
  let path; try { path=decodeURIComponent(url.pathname); } catch { return new Response("Bad request",{status:400}); }
  if(path==="/") path="/index.html";
  if(path.includes("..")||path.includes("\\")||path.startsWith("//")) return new Response("Not found",{status:404});
  if(!/^\/(index\.html|favicon\.svg|robots\.txt|sitemap\.xml|assets\/[a-zA-Z0-9._/-]+)$/.test(path)) return new Response("Not found",{status:404});
  const upstream=await fetch(ORIGIN+path,{headers:{"User-Agent":"OrnateFashionLoft-Worker"},cf:{cacheTtl:path==="/index.html"?60:300,cacheEverything:true}});
  if(!upstream.ok){
    if(path.startsWith("/assets/")) return new Response("Image not uploaded yet. Add this file to the Ornate assets folder in GitHub.",{status:404,headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"no-store"}});
    return new Response("Ornate is getting ready. Please try again shortly.",{status:502});
  }
  const ext=path.slice(path.lastIndexOf(".")).toLowerCase(),headers=new Headers(upstream.headers);
  headers.set("Content-Type",MIME[ext]||"application/octet-stream");headers.set("X-Content-Type-Options","nosniff");headers.set("Referrer-Policy","strict-origin-when-cross-origin");headers.set("X-Frame-Options","SAMEORIGIN");headers.set("Cache-Control",path==="/index.html"?"public, max-age=60, s-maxage=60":"public, max-age=300, s-maxage=300");
  return new Response(request.method==="HEAD"?null:upstream.body,{status:upstream.status,headers});
} };