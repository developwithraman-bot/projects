import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(fileURLToPath(import.meta.url));
const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
const token = process.env.DEVELOPWITHRAMAN;
if (!accountId || !token) throw new Error("Missing CLOUDFLARE_ACCOUNT_ID or DEVELOPWITHRAMAN.");
const script = await readFile(join(root, "worker.js"));
const metadata = { main_module: "worker.js", compatibility_date: "2026-12-08", workers_dev: true, bindings: [], observability: { enabled: true, head_sampling_rate: 1, logs: { enabled: true, head_sampling_rate: 1, invocation_logs: true, persist: true } } };
const form = new FormData();
form.append("metadata", new Blob([JSON.stringify(metadata)], { type: "application/json" }));
form.append("worker.js", new Blob([script], { type: "application/javascript+module" }), "worker.js");
const response = await fetch("https://api.cloudflare.com/client/v4/accounts/" + accountId + "/workers/scripts/foxglobal", { method: "PUT", headers: { Authorization: "Bearer " + token }, body: form });
const result = await response.json();
if (!response.ok || !result.success) throw new Error("Cloudflare deploy failed: " + JSON.stringify(result.errors || result));
const routeResponse = await fetch("https://api.cloudflare.com/client/v4/accounts/" + accountId + "/workers/scripts/foxglobal/subdomain", {
  method: "POST",
  headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
  body: JSON.stringify({ enabled: true, previews_enabled: true })
});
const routeResult = await routeResponse.json();
if (!routeResponse.ok || !routeResult.success || !routeResult.result?.enabled) {
  throw new Error("Cloudflare workers.dev route could not be enabled: " + JSON.stringify(routeResult.errors || routeResult));
}
console.log("Deployed https://foxglobal.ramans.workers.dev (public workers.dev route enabled)");
