"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const projectRoot = path.resolve(__dirname, "..");
const htmlPath = path.join(projectRoot, "index.html");
const workerPath = path.join(projectRoot, "worker.js");
const html = fs.readFileSync(htmlPath, "utf8");
const worker = fs.readFileSync(workerPath, "utf8");

function checkSyntax(source, label) {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "sable-check-"));
  const tempFile = path.join(tempDir, label + ".mjs");

  try {
    fs.writeFileSync(tempFile, source, "utf8");
    const result = spawnSync(process.execPath, ["--check", tempFile], {
      encoding: "utf8",
    });
    assert.equal(
      result.status,
      0,
      label + " syntax check failed:\n" + result.stderr + result.stdout
    );
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
}

const embeddedHtmlMatch = worker.match(/^const HTML = ("(?:\\.|[^"\\])*");/);
assert.ok(embeddedHtmlMatch, "Worker must contain its embedded HTML document");
assert.equal(
  JSON.parse(embeddedHtmlMatch[1]),
  html,
  "worker.js must embed the exact canonical index.html source"
);

const scriptTags = [...html.matchAll(/<script\\b([^>]*)>([\\s\\S]*?)<\\/script>/gi)];
assert.equal(scriptTags.length, 1, "SABLE should have one page script");
assert.match(scriptTags[0][1], /\\btype=["']module["']/i);
checkSyntax(scriptTags[0][2], "page");
checkSyntax(worker, "worker");

const ids = [...html.matchAll(/\\bid=["']([^"']+)["']/g)].map((match) => match[1]);
assert.equal(new Set(ids).size, ids.length, "HTML element IDs must be unique");

const mediaMatch = worker.match(/^const MEDIA = (\\{[^\\n]+\\});/m);
assert.ok(mediaMatch, "Worker media allowlist must exist");
const media = JSON.parse(mediaMatch[1]);
for (const key of Object.keys(media)) {
  assert.ok(html.includes(key), "Allowlisted media is not referenced by the page: " + key);
}
assert.ok(
  fs.existsSync(path.join(projectRoot, "media", "never-still-portrait.png")),
  "The local portrait asset must exist"
);

assert.doesNotMatch(scriptTags[0][2], /\\bdebugger\\b/, "Remove debugger statements");
assert.doesNotMatch(scriptTags[0][2], /console\\.log\\s*\\(/, "Remove debug logging");

console.log("SABLE checks passed: source parity, JavaScript syntax, unique IDs, and media assets.");
