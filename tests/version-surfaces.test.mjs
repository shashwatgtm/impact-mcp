// Run 15 R15-14 (Codex C-IMP-01, Claude chat M1): every version statement in this repo equals package.json.
// Surfaces: package-lock.json, manifest.json and server.json (when present), SERVER_VERSION in src, the serverInfo that /mcp
// initialize returns, README.md line 1 and its "newest version" sentence, the /docs/ "Server: ... version" line, and
// softwareVersion in the home page JSON-LD. Release-history rows are exempt (they list every version on purpose).
// Run: node --test (npm test).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
const has = (p) => existsSync(new URL(p, root));
const pkg = JSON.parse(read("package.json"));
const V = pkg.version;

test("package.json has a version", () => assert.match(V, /^\d+\.\d+\.\d+$/));

test("package-lock.json states the same version", () => {
  const lock = JSON.parse(read("package-lock.json"));
  assert.equal(lock.version, V);
  assert.equal(lock.packages[""].version, V);
});

test("manifest.json and server.json state the same version (when present)", () => {
  if (has("manifest.json")) assert.equal(JSON.parse(read("manifest.json")).version, V);
  if (has("server.json")) {
    const s = JSON.parse(read("server.json"));
    assert.equal(s.version, V);
    for (const p of s.packages || []) if (p.version) assert.equal(p.version, V);
  }
});

test("SERVER_VERSION in src states the same version", () => {
  const found = readdirSync(new URL("src/", root)).filter((f) => f.endsWith(".ts"))
    .map((f) => read("src/" + f).match(/export const SERVER_VERSION = ['"]([^'"]+)['"]/)).filter(Boolean);
  assert.ok(found.length >= 1, "SERVER_VERSION found");
  for (const m of found) assert.equal(m[1], V);
});

test("/mcp initialize returns serverInfo.version equal to package.json", async () => {
  const { default: handler } = await import(new URL("netlify/functions/mcp.mjs", root));
  const r = await handler(new Request("https://x.gtmhelix.com/mcp", {
    method: "POST", headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "t", version: "1" } } }),
  }));
  const j = await r.json();
  assert.equal(j.result.serverInfo.version, V);
});

test("README.md line 1 and its newest-version sentence state the same version", () => {
  const readme = read("README.md");
  assert.equal(readme.split(/\r?\n/, 1)[0], `# IMPACT MCP v${V}`);
  const m = readme.match(/To check whether this release \(([^)]+)\) is still the newest version, ([^\n]+)/);
  assert.ok(m, "newest-version sentence present");
  assert.equal(m[1], V);
  assert.match(m[2], /`serverInfo.version` in the hosted MCP `initialize` response/);
  assert.match(m[2], /npm version badge/);
  assert.ok(readme.includes(`https://img.shields.io/npm/v/${pkg.name})`));
  assert.doesNotMatch(readme, /always runs the newest version|the npm package below is an older version/i);
  for (const t of readme.matchAll(/against `tools\/list` of [a-z-]+ (\d+\.\d+\.\d+)/g)) assert.equal(t[1], V);
});

test("the registry and README lead to the tool pages and list all nine tools", async () => {
  const { default: handler } = await import(new URL("netlify/functions/mcp.mjs", root));
  const response = await handler(new Request("https://local.invalid/mcp", {
    method: "POST", headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/list", params: {} }),
  }));
  const { result } = await response.json();
  const readme = read("README.md");
  const names = Array.from(readme.matchAll(/^\| \d+ \| `(impact_\w+)` \|/gm), match => match[1]);
  assert.equal(names.length, 9);
  assert.deepEqual(names.sort(), result.tools.map(tool => tool.name).sort());
  assert.match(readme, /nine tools to help sellers of B2B software and IT services/);
  assert.match(readme, /eight standalone tools\. To use the ninth tool, ask in chat/);
  const { websiteUrl } = JSON.parse(read("server.json"));
  assert.equal(websiteUrl, "https://gtmhelix.com/tools/impact/");
  assert.ok(readme.includes(`[web forms](${websiteUrl})`));
  assert.ok(read("public/sitemap.xml").includes(`<loc>${websiteUrl}</loc>`));
});

test("the /docs/ Server line and the home JSON-LD softwareVersion state the same version", () => {
  const docs = read("public/docs/index.html");
  const s = docs.match(/Server: <code>[^<]+<\/code> version ([0-9.]+)\./);
  assert.ok(s, "docs Server line present");
  assert.equal(s[1], V);
  assert.match(docs, new RegExp(`<td>${V.replace(/\./g, "\\.")} \\(this site\\)</td>`), "docs release history marks this version as this site");
  const home = read("public/index.html").match(/"softwareVersion": *"([^"]+)"/);
  assert.ok(home, "softwareVersion present");
  assert.equal(home[1], V);
});
