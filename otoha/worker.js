// Visual build: premium monochrome reference photography, served through same-origin media routes.
const MEDIA = {
  "/media/01-earbuds.png": "https://images.pexels.com/photos/30009009/pexels-photo-30009009.jpeg?cs=srgb&dl=pexels-nascimento-jr-1451812733-30009009.jpg&fm=jpg",
  "/media/02-headphones.jpg": "https://images.pexels.com/photos/3721941/pexels-photo-3721941.jpeg?cs=srgb&dl=pexels-daniel-reche-718241-3721941.jpg&fm=jpg",
  "/media/03-wired-iems.png": "https://images.pexels.com/photos/37217131/pexels-photo-37217131.jpeg?cs=srgb&dl=pexels-tu-nguyen-477344610-37217131.jpg&fm=jpg",
  "/media/04-speaker.jpg": "https://images.pexels.com/photos/4917455/pexels-photo-4917455.jpeg?cs=srgb&dl=pexels-curayagjovan-4917455.jpg&fm=jpg"
};

const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", ...headers }
});
const fail = (message, status = 400) => json({ error: message }, status);
const uuidOk = (value) => typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
const textField = (value, max = 180) => typeof value === "string" ? value.trim().slice(0, max) : "";
const emailOk = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;

async function rateLimit(db, request, bucket, limit = 6) {
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip + ":" + bucket));
  const key = [...new Uint8Array(digest)].map((v) => v.toString(16).padStart(2, "0")).join("").slice(0, 40);
  const slot = Math.floor(Date.now() / 600000);
  await db.prepare("INSERT INTO request_limits (key_hash, window_slot, hits) VALUES (?, ?, 1) ON CONFLICT(key_hash, window_slot) DO UPDATE SET hits = hits + 1")
    .bind(key, slot).run();
  const row = await db.prepare("SELECT hits FROM request_limits WHERE key_hash = ? AND window_slot = ?").bind(key, slot).first();
  return Number(row?.hits || 0) <= limit;
}

async function ensureCart(db, cartId) {
  if (!uuidOk(cartId)) throw new Error("A valid cart session is required.");
  await db.prepare("INSERT OR IGNORE INTO carts (id) VALUES (?)").bind(cartId).run();
}

async function handleApi(request, env, url) {
  if (!env.DB) return fail("Store database is not configured.", 503);
  const { pathname, searchParams } = url;
  const method = request.method;

  if (method === "GET" && pathname === "/api/health") {
    const row = await env.DB.prepare("SELECT 1 AS ok").first();
    const productCount = await env.DB.prepare("SELECT COUNT(*) AS count FROM products WHERE active = 1").first();
    return json({ ok: row?.ok === 1, database: "connected", products: Number(productCount?.count || 0) });
  }

  if (method === "GET" && pathname === "/api/products") {
    const result = await env.DB.prepare(
      "SELECT id, slug, name, category, description, details, price, compare_at AS compareAt, image, badge FROM products WHERE active = 1 ORDER BY sort_order ASC"
    ).all();
    return json({ products: result.results || [] }, 200, { "cache-control": "public, max-age=60, s-maxage=300" });
  }

  if (method === "GET" && pathname === "/api/cart") {
    const cartId = searchParams.get("cartId") || "";
    await ensureCart(env.DB, cartId);
    const result = await env.DB.prepare(
      "SELECT p.id AS productId, p.slug, p.name, p.category, p.price, p.image, ci.quantity, (p.price * ci.quantity) AS lineTotal FROM cart_items ci JOIN products p ON p.id = ci.product_id WHERE ci.cart_id = ? AND p.active = 1 ORDER BY p.sort_order ASC"
    ).bind(cartId).all();
    const items = result.results || [];
    return json({ cartId, items, count: items.reduce((sum, item) => sum + Number(item.quantity), 0), subtotal: items.reduce((sum, item) => sum + Number(item.lineTotal), 0) });
  }

  if (method === "POST" && pathname === "/api/cart/items") {
    const body = await request.json().catch(() => null);
    if (!body) return fail("Invalid JSON body.");
    const cartId = textField(body.cartId, 64);
    const productId = Number(body.productId);
    const quantity = Math.max(1, Math.min(10, Number(body.quantity) || 1));
    await ensureCart(env.DB, cartId);
    if (!Number.isInteger(productId) || productId < 1) return fail("Choose a valid product.");
    const product = await env.DB.prepare("SELECT id FROM products WHERE id = ? AND active = 1").bind(productId).first();
    if (!product) return fail("That product is no longer available.", 404);
    await env.DB.batch([
      env.DB.prepare("INSERT INTO cart_items (cart_id, product_id, quantity) VALUES (?, ?, ?) ON CONFLICT(cart_id, product_id) DO UPDATE SET quantity = MIN(10, cart_items.quantity + excluded.quantity), updated_at = CURRENT_TIMESTAMP")
        .bind(cartId, productId, quantity),
      env.DB.prepare("UPDATE carts SET updated_at = CURRENT_TIMESTAMP WHERE id = ?").bind(cartId)
    ]);
    return json({ ok: true, ...(await getCart(env.DB, cartId)) });
  }

  if (method === "PATCH" && pathname === "/api/cart/items") {
    const body = await request.json().catch(() => null);
    if (!body) return fail("Invalid JSON body.");
    const cartId = textField(body.cartId, 64);
    const productId = Number(body.productId);
    const quantity = Number(body.quantity);
    await ensureCart(env.DB, cartId);
    if (!Number.isInteger(productId) || productId < 1 || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
      return fail("Quantity must be between 1 and 10.");
    }
    await env.DB.prepare("UPDATE cart_items SET quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE cart_id = ? AND product_id = ?")
      .bind(quantity, cartId, productId).run();
    return json({ ok: true, ...(await getCart(env.DB, cartId)) });
  }

  if (method === "DELETE" && pathname === "/api/cart/items") {
    const cartId = searchParams.get("cartId") || "";
    const productId = Number(searchParams.get("productId"));
    await ensureCart(env.DB, cartId);
    if (!Number.isInteger(productId) || productId < 1) return fail("Choose a valid product.");
    await env.DB.prepare("DELETE FROM cart_items WHERE cart_id = ? AND product_id = ?").bind(cartId, productId).run();
    return json({ ok: true, ...(await getCart(env.DB, cartId)) });
  }

  if (method === "DELETE" && pathname === "/api/cart") {
    const cartId = searchParams.get("cartId") || "";
    await ensureCart(env.DB, cartId);
    await env.DB.prepare("DELETE FROM cart_items WHERE cart_id = ?").bind(cartId).run();
    return json({ ok: true, ...(await getCart(env.DB, cartId)) });
  }

  if (method === "POST" && pathname === "/api/checkout") {
    if (!await rateLimit(env.DB, request, "checkout", 5)) return fail("Too many order attempts. Please try again in a few minutes.", 429);
    const body = await request.json().catch(() => null);
    if (!body) return fail("Invalid order details.");
    const cartId = textField(body.cartId, 64);
    const customerName = textField(body.name, 120);
    const email = textField(body.email, 254).toLowerCase();
    const phone = textField(body.phone, 30);
    const address = textField(body.address, 300);
    const city = textField(body.city, 100);
    const postalCode = textField(body.postalCode, 16);
    const notes = textField(body.notes, 500);
    if (!uuidOk(cartId)) return fail("Your cart session has expired. Refresh and try again.");
    if (customerName.length < 2 || !emailOk(email) || phone.replace(/\D/g, "").length < 8 || address.length < 8 || city.length < 2 || postalCode.length < 4) {
      return fail("Please complete all required contact and delivery details.");
    }
    await ensureCart(env.DB, cartId);
    const cart = await getCart(env.DB, cartId);
    if (!cart.items.length) return fail("Your cart is empty.", 409);
    const subtotal = cart.items.reduce((sum, item) => sum + Number(item.lineTotal), 0);
    const orderId = crypto.randomUUID();
    const orderNumber = "OTO-" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + "-" + crypto.randomUUID().slice(0, 5).toUpperCase();
    const statements = [
      env.DB.prepare("INSERT INTO orders (id, order_number, cart_id, customer_name, email, phone, address, city, postal_code, notes, subtotal, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'awaiting_confirmation')")
        .bind(orderId, orderNumber, cartId, customerName, email, phone, address, city, postalCode, notes, subtotal),
      ...cart.items.map((item) => env.DB.prepare(
        "INSERT INTO order_items (order_id, product_id, product_name, unit_price, quantity, line_total) VALUES (?, ?, ?, ?, ?, ?)"
      ).bind(orderId, item.productId, item.name, item.price, item.quantity, item.lineTotal)),
      env.DB.prepare("DELETE FROM cart_items WHERE cart_id = ?").bind(cartId),
      env.DB.prepare("UPDATE carts SET updated_at = CURRENT_TIMESTAMP WHERE id = ?").bind(cartId)
    ];
    await env.DB.batch(statements);
    return json({
      ok: true,
      order: { id: orderId, number: orderNumber, status: "awaiting_confirmation", subtotal, currency: "INR" },
      message: "Your order request has been saved. Our team will contact you to confirm availability and payment."
    }, 201);
  }

  if (method === "POST" && pathname === "/api/newsletter") {
    if (!await rateLimit(env.DB, request, "newsletter", 8)) return fail("Please wait before trying again.", 429);
    const body = await request.json().catch(() => null);
    const email = textField(body?.email, 254).toLowerCase();
    if (!emailOk(email)) return fail("Enter a valid email address.");
    await env.DB.prepare("INSERT OR IGNORE INTO newsletter_subscribers (email) VALUES (?)").bind(email).run();
    return json({ ok: true, message: "You're on the list. Watch your inbox for OTOHA notes." }, 201);
  }

  return fail("API route not found.", 404);
}

async function getCart(db, cartId) {
  const result = await db.prepare(
    "SELECT p.id AS productId, p.slug, p.name, p.category, p.price, p.image, ci.quantity, (p.price * ci.quantity) AS lineTotal FROM cart_items ci JOIN products p ON p.id = ci.product_id WHERE ci.cart_id = ? AND p.active = 1 ORDER BY p.sort_order ASC"
  ).bind(cartId).all();
  const items = result.results || [];
  return {
    cartId,
    items,
    count: items.reduce((sum, item) => sum + Number(item.quantity), 0),
    subtotal: items.reduce((sum, item) => sum + Number(item.lineTotal), 0)
  };
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/")) {
      const origin = request.headers.get("Origin");
      if (origin && origin !== url.origin) return fail("Cross-origin requests are not allowed.", 403);
      if (request.method === "OPTIONS") {
        return new Response(null, { status: 204, headers: { "Allow": "GET, POST, PATCH, DELETE, OPTIONS" } });
      }
      try {
        return await handleApi(request, env, url);
      } catch (error) {
        console.error("OTOHA API error:", error);
        return fail(error instanceof Error ? error.message : "The request could not be completed.", 500);
      }
    }

    if (url.pathname.startsWith("/media/")) {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return new Response("Method not allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
      }
      const source = MEDIA[url.pathname];
      if (!source) return new Response("Media not found", { status: 404 });
      const cacheKey = new Request(url.toString(), { method: "GET" });
      let response = await caches.default.match(cacheKey);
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
          return new Response("Product image unavailable", {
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
        ctx.waitUntil(caches.default.put(cacheKey, response.clone()));
      }
      if (request.method === "HEAD") return new Response(null, { status: response.status, headers: response.headers });
      return response;
    }

    const asset = await env.ASSETS.fetch(request);
    const headers = new Headers(asset.headers);
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("X-Frame-Options", "DENY");
    headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    return new Response(asset.body, { status: asset.status, statusText: asset.statusText, headers });
  }
};