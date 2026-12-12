const SITE_URL = "https://raw.githubusercontent.com/developwithraman-bot/projects/main/oemlinker/index.html";
const ORIGIN = "https://oemlinker.ramans.workers.dev";
const json = (data,status=200,extra={}) => new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store",...extra}});
const security = {
 "X-Content-Type-Options":"nosniff",
 "Referrer-Policy":"strict-origin-when-cross-origin",
 "X-Frame-Options":"DENY",
 "Permissions-Policy":"camera=(), microphone=(), geolocation=()",
 "Content-Security-Policy":"default-src 'self'; img-src 'self' https://images.unsplash.com data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; script-src 'self' 'unsafe-inline' https://esm.sh; connect-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
};
const normalise = value => String(value || "").trim();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
async function hashIp(ip) {
 const digest = await crypto.subtle.digest("SHA-256",new TextEncoder().encode(ip+"|oemlinker-v1"));
 return [...new Uint8Array(digest)].map(x=>x.toString(16).padStart(2,"0")).join("");
}
async function submit(request,env) {
 if (!env.DB) return json({error:"Enquiry service is not configured."},503);
 const length = Number(request.headers.get("content-length") || 0);
 if (length > 16000) return json({error:"The project brief is too large."},413);
 let body;
 try { body = await request.json(); } catch { return json({error:"Please send a valid project brief."},400); }
 if (normalise(body.website)) return json({ok:true,reference:"received"});
 const name=normalise(body.name), email=normalise(body.email).toLowerCase(), details=normalise(body.details);
 if (name.length<2 || name.length>160) return json({error:"Please enter your name."},422);
 if (!emailPattern.test(email) || email.length>254) return json({error:"Please enter a valid email address."},422);
 if (details.length<15 || details.length>5000) return json({error:"Please add at least 15 characters of project detail."},422);
 const ip=request.headers.get("CF-Connecting-IP") || "unknown";
 const ipHash=await hashIp(ip), now=Math.floor(Date.now()/1000);
 const limit=await env.DB.prepare("INSERT INTO request_limits (ip_hash,window_start,hits) VALUES (?, ?, 1) ON CONFLICT(ip_hash) DO UPDATE SET hits=CASE WHEN excluded.window_start-request_limits.window_start>=3600 THEN 1 ELSE request_limits.hits+1 END, window_start=CASE WHEN excluded.window_start-request_limits.window_start>=3600 THEN excluded.window_start ELSE request_limits.window_start END RETURNING hits").bind(ipHash,now).first();
 if (limit && limit.hits>5) return json({error:"Too many enquiries from this connection. Please try again in an hour."},429,{"Retry-After":"3600"});
 const id=crypto.randomUUID();
 await env.DB.prepare("INSERT INTO inquiries (id,name,email,company,phone,process,material,quantity,timeline,details,source) VALUES (?,?,?,?,?,?,?,?,?,?,?)")
 .bind(id,name,email,normalise(body.company).slice(0,180),normalise(body.phone).slice(0,60),normalise(body.process).slice(0,80),normalise(body.material).slice(0,160),normalise(body.quantity).slice(0,80),normalise(body.timeline).slice(0,120),details,"website").run();
 return json({ok:true,reference:id},201);
}
export default {
 async fetch(request,env) {
  const url=new URL(request.url);
  if (url.pathname.startsWith("/api/")) {
   const requestOrigin=request.headers.get("Origin");\n   if (requestOrigin && requestOrigin!==ORIGIN) return json({error:"Origin not allowed."},403);
   if (request.method==="OPTIONS") return new Response(null,{status:204,headers:{"Access-Control-Allow-Origin":ORIGIN,"Access-Control-Allow-Methods":"POST, GET, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Access-Control-Max-Age":"86400"}});
   if (url.pathname==="/api/health" && request.method==="GET") {
    try { await env.DB.prepare("SELECT 1 AS ok").first(); return json({ok:true,service:"oemlinker-api",database:"connected"}); }
    catch { return json({ok:false,service:"oemlinker-api",database:"unavailable"},503); }
   }
   if (url.pathname==="/api/inquiries" && request.method==="POST") {
    if (!(request.headers.get("content-type")||"").includes("application/json")) return json({error:"Content-Type must be application/json."},415);
    return submit(request,env);
   }
   return json({error:"Not found."},url.pathname==="/api/inquiries"?405:404);
  }
  if (request.method!=="GET" && request.method!=="HEAD") return new Response("Method not allowed",{status:405,headers:security});
  if (url.pathname!=="/" && url.pathname!=="/index.html") return new Response("Not found",{status:404,headers:security});
  const upstream=await fetch(SITE_URL,{cf:{cacheTtl:0,cacheEverything:false},headers:{"Cache-Control":"no-cache"}});
  if(!upstream.ok)return new Response("OEMLinker source unavailable",{status:502,headers:security});
  const headers=new Headers(upstream.headers);
  headers.set("Content-Type","text/html; charset=utf-8");headers.set("Cache-Control","no-store, no-cache, must-revalidate");headers.set("CDN-Cache-Control","no-store");
  for(const [key,value] of Object.entries(security))headers.set(key,value);
  return new Response(request.method==="HEAD"?null:upstream.body,{status:200,headers});
 }
};