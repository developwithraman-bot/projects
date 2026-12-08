const ROUTES={
 "/":"/index.html",
 "/collections":"/collections/index.html",
 "/collections/":"/collections/index.html",
 "/bespoke":"/bespoke/index.html",
 "/bespoke/":"/bespoke/index.html",
 "/story":"/story/index.html",
 "/story/":"/story/index.html",
 "/visit":"/visit/index.html",
 "/visit/":"/visit/index.html",
 "/size-guide":"/size-guide/index.html",
 "/size-guide/":"/size-guide/index.html",
 "/faq":"/faq/index.html",
 "/faq/":"/faq/index.html"
};
const ALLOWED=/^\/(index\.html|site\.css|site\.js|favicon\.svg|robots\.txt|sitemap\.xml|(collections|bespoke|story|visit|size-guide|faq)\/index\.html|assets\/[a-zA-Z0-9._/-]+)$/;
export default {
 async fetch(request,env){
  const incoming=new URL(request.url);
  if(request.method!=="GET"&&request.method!=="HEAD"){
   return new Response("Method not allowed",{status:405,headers:{"Allow":"GET, HEAD"}});
  }
  let path;
  try{path=decodeURIComponent(incoming.pathname)}catch{return new Response("Bad request",{status:400})}
  path=ROUTES[path]||path;
  if(path.includes("..")||path.includes("\\")||path.startsWith("//")||!ALLOWED.test(path)){
   return new Response("Not found",{status:404,headers:{"Content-Type":"text/plain; charset=utf-8","Cache-Control":"no-store"}});
  }
  const assetURL=new URL(incoming);
  assetURL.pathname=path;
  const assetRequest=new Request(assetURL,request);
  const response=await env.ASSETS.fetch(assetRequest);
  const headers=new Headers(response.headers);
  headers.set("X-Content-Type-Options","nosniff");
  headers.set("Referrer-Policy","strict-origin-when-cross-origin");
  headers.set("X-Frame-Options","SAMEORIGIN");
  headers.set("Permissions-Policy","camera=(), microphone=(), geolocation=()");
  if(path.endsWith(".html"))headers.set("Cache-Control","public, max-age=60, s-maxage=300");
  else if(path.endsWith(".css")||path.endsWith(".js"))headers.set("Cache-Control","public, max-age=600, s-maxage=3600");
  else headers.set("Cache-Control","public, max-age=3600, s-maxage=86400");
  return new Response(request.method==="HEAD"?null:response.body,{status:response.status,statusText:response.statusText,headers});
 }
};