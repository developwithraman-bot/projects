import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));
const html = await readFile(join(root, "index.html"), "utf8");

const inlineScripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
if (inlineScripts.length === 0) throw new Error("No inline application script was found.");
for (const [, script] of inlineScripts) new Function(script);

const redirects = {
  "/our-portfolio": "/work",
  "/portfolio": "/work",
  "/career": "/careers",
  "/about-us": "/studio",
  "/team": "/studio",
  "/blogs": "/insights",
  "/blog": "/insights",
  "/contact-us": "/contact",
  "/web-development": "/services?focus=web-development",
  "/wordpress": "/services?focus=web-development",
  "/wordpress-website-development": "/services?focus=web-development",
  "/ecommerce-development-services": "/services?focus=web-development",
  "/shopify-website-development": "/services?focus=web-development",
  "/corporate-website-development": "/services?focus=web-development",
  "/web-app-development": "/services?focus=web-development",
  "/app-development": "/services?focus=web-development",
  "/ui-ux-design": "/services?focus=web-development",
  "/digital-marketing": "/services?focus=growth-marketing",
  "/seo": "/services?focus=growth-marketing",
  "/ai-annotation": "/services?focus=ai-data",
  "/bpo": "/services?focus=business-operations",
  "/bpo-companies": "/services?focus=business-operations",
  "/assignment-writing": "/services?focus=academic-support"
};

const sitemap = "<?xml version=\"1.0\" encoding=\"UTF-8\"?><urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">" +
  ["", "services", "work", "studio", "contact", "careers", "insights"]
    .map((path) => "<url><loc>https://foxglobal.ramans.workers.dev/" + path + "</loc></url>")
    .join("") + "</urlset>";

const favicon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="10" fill="#090a0a"/><path d="M7 19 13 5l11 9L35 5l6 14-5 16-12 8L12 35 7 19Z" fill="none" stroke="#d28d65" stroke-width="2"/><path d="m13 23 8 4 3 6 3-6 8-4" fill="none" stroke="#eee9df" stroke-width="2"/></svg>';

const lines = [
  "const HTML = " + JSON.stringify(html) + ";",
  "const REDIRECTS = " + JSON.stringify(redirects) + ";",
  "const SITEMAP = " + JSON.stringify(sitemap) + ";",
  "const FAVICON = " + JSON.stringify(favicon) + ";",
  "export default {",
  " async fetch(request) {",
  "  const url = new URL(request.url);",
  "  const method = request.method;",
  "  if (method !== 'GET' && method !== 'HEAD') return new Response('Method not allowed', {status:405, headers:{allow:'GET, HEAD'}});",
  "  if (url.pathname === '/health') return new Response(JSON.stringify({ok:true, project:'foxglobal'}), {headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});",
  "  if (url.pathname === '/robots.txt') return new Response('User-agent: *\\nAllow: /\\nSitemap: https://foxglobal.ramans.workers.dev/sitemap.xml\\n', {headers:{'content-type':'text/plain; charset=utf-8'}});",
  "  if (url.pathname === '/sitemap.xml') return new Response(method === 'HEAD' ? null : SITEMAP, {headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public, max-age=3600'}});",
  "  if (url.pathname === '/favicon.svg') return new Response(method === 'HEAD' ? null : FAVICON, {headers:{'content-type':'image/svg+xml','cache-control':'public, max-age=86400'}});",
  "  const path = url.pathname.replace(/\\/+$/, '') || '/';",
  "  const legacy = REDIRECTS[path];",
  "  if (legacy) return Response.redirect(new URL(legacy, url), 301);",
  "  const headers = {",
  "   'content-type':'text/html; charset=utf-8', 'cache-control':'no-store, max-age=0',",
  "   'x-content-type-options':'nosniff', 'x-frame-options':'DENY', 'referrer-policy':'strict-origin-when-cross-origin',",
  "   'permissions-policy':'camera=(), microphone=(), geolocation=()',",
  "   'content-security-policy':\"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self' mailto:; frame-ancestors 'none'\"",
  "  };",
  "  return new Response(method === 'HEAD' ? null : HTML, {headers});",
  " }",
  "};"
];
await writeFile(join(root, "worker.js"), lines.join("\n") + "\n");
console.log("Built worker.js from index.html");
