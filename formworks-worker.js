const RATE = new Map();
// Shared CTA presentation is normalized after the app hydrates.
const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
});

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let path;
    try { path = decodeURIComponent(url.pathname); }
    catch { return new Response("Bad request", { status: 400 }); }

    if (path === "/api/enquiry") {
      if (request.method !== "POST") return json({ ok: false, error: "Method not allowed." }, 405);
      const origin = request.headers.get("Origin");
      if (origin && new URL(origin).origin !== url.origin) return json({ ok: false, error: "Cross-origin request blocked." }, 403);
      const len = Number(request.headers.get("Content-Length") || 0);
      if (len > 12000) return json({ ok: false, error: "The enquiry is too large." }, 413);
      const ip = request.headers.get("CF-Connecting-IP") || "unknown";
      const now = Date.now();
      const slot = RATE.get(ip);
      if (slot && now - slot.start < 600000 && slot.count >= 5) return json({ ok: false, error: "Please wait a few minutes before sending another enquiry." }, 429);
      if (!slot || now - slot.start >= 600000) RATE.set(ip, { start: now, count: 1 });
      else slot.count++;
      let d;
      try { d = await request.json(); }
      catch { return json({ ok: false, error: "Please send a valid enquiry." }, 400); }
      if (d.company && String(d.company).trim()) return json({ ok: true, reference: "FW-RECEIVED" });
      const name = String(d.name || "").trim();
      const email = String(d.email || "").trim().toLowerCase();
      const business = String(d.business || "").trim().slice(0, 120);
      const type = String(d.project_type || "");
      const details = String(d.details || "").trim();
      const budget = String(d.budget || "").trim().slice(0, 80);
      const timeline = String(d.timeline || "").trim().slice(0, 80);
      const allowed = ["launch_page", "business_site", "web_platform", "ecommerce", "other", "privacy_request"];
      const featureSet = new Set(["Brand and visual direction", "3D / motion experience", "Online store / payments", "Bookings / scheduling", "Accounts / dashboard", "CMS / blog"]);
      const features = Array.isArray(d.features) ? d.features.filter(x => featureSet.has(x)).slice(0, 6) : [];
      if (name.length < 2 || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || !allowed.includes(type) || details.length < 12 || details.length > 4000 || d.consent !== true) {
        return json({ ok: false, error: "Check your name, email, project type, description and consent, then try again." }, 400);
      }
      if (d.started_at && now - Number(d.started_at) < 1200) return json({ ok: false, error: "Please take a moment to review the details before sending." }, 400);
      if (!env.DB) return json({ ok: false, error: "The enquiry service is temporarily unavailable. Please try again later." }, 503);
      const reference = "FW-" + crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase();
      try {
        await env.DB.prepare("INSERT INTO enquiries (reference,name,email,business,project_type,features,budget,timeline,details,consent_at) VALUES (?,?,?,?,?,?,?,?,?,?)")
          .bind(reference, name, email, business, type, JSON.stringify(features), budget, timeline, details, new Date().toISOString()).run();
        return json({ ok: true, reference, message: "Your enquiry has been received." }, 201);
      } catch (error) {
        console.error("Enquiry insert failed", error);
        return json({ ok: false, error: "We could not save your enquiry. Please try again shortly." }, 500);
      }
    }

    const assetResponse = await env.ASSETS.fetch(request);
    const contentType = assetResponse.headers.get("Content-Type") || "";
    if (request.method === "GET" && contentType.includes("text/html")) {
      let html = await assetResponse.text();
      const unifyButtons = `<script id="formworks-unified-cta">
(() => {
  const clean = el => (el.innerText || el.textContent || '').replace(/\\s+/g, ' ').trim().toLowerCase();
  const candidates = () => [...document.querySelectorAll('button, a, [role="button"]')].filter(el => /open portal|start my project|start the project|start a project/i.test(clean(el)));
  const sync = () => {
    const items = candidates();
    const reference = items.find(el => clean(el).includes('open portal')) || items.find(el => clean(el).includes('start my project'));
    if (!reference) return;
    for (const el of items) {
      if (el === reference) continue;
      el.className = reference.className;
      const style = reference.getAttribute('style') || '';
      if (style) el.setAttribute('style', style);
      else el.removeAttribute('style');
    }
  };
  const start = () => {
    sync();
    new MutationObserver(sync).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
</script>`;
      if (!html.includes("formworks-unified-cta")) html = html.replace("</body>", unifyButtons + "\\n</body>");
      const headers = new Headers(assetResponse.headers);
      headers.delete("Content-Length");
      headers.delete("Content-Encoding");
      headers.delete("ETag");
      return new Response(html, { status: assetResponse.status, statusText: assetResponse.statusText, headers });
    }
    return assetResponse;
  }
};
