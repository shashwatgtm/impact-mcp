// Run 15 R15-15 (Codex C-IMP-03): impact_anchor_market shows current_customers and sales_cycle for context only. The answer says so
// in one sentence, and the two input descriptions say "Shown in the output; not used in the scoring", as the ROI tool does.
// Metamorphic check: changing those two inputs changes no score, total, ranking or market size.
// Tested in-process through netlify/functions/mcp.mjs (no network, no deploy). Run: node --test tests/impact-anchor-context.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

const { default: handler } = await import(new URL("../netlify/functions/mcp.mjs", import.meta.url));
const ACCEPT = "application/json, text/event-stream";
let nextId = 1;
const rpc = async (method, params) => {
  const r = await handler(new Request("https://x.gtmhelix.com/mcp", {
    method: "POST", headers: { "content-type": "application/json", accept: ACCEPT },
    body: JSON.stringify({ jsonrpc: "2.0", id: nextId++, method, params }),
  }));
  return (await r.json()).result;
};
const call = async (args) => (await rpc("tools/call", { name: "impact_anchor_market", arguments: args })).content.map((c) => c.text).join("\n");
const BASE = { product_description: "Cloud security monitoring for fintech teams", potential_segments: ["Mid-market SaaS (50-500 employees)", "Enterprise Finance", "Retail chains"], average_deal_size: "$24,000", current_customers: "Three lenders in Pune" };

test("C-IMP-03: absent customer pain is named and the scoring method is explicit", async () => {
  const out = await call({ ...BASE, sales_cycle: "2 months" });
  assert.match(out, /^MISSING: customer pain$/m);
  assert.match(out, /Method used:\s+keyword presets/);
});

test("C-IMP-03: changing just the sales cycle preserves segment scores", async () => {
  const scoreRows = text => text.split("## Segment Scoring Matrix")[1]?.split("\n\n").find(part => part.includes("| Segment |")) ?? '';
  const a = scoreRows(await call({ ...BASE, customer_pain: "Enterprise finance teams miss audit evidence", sales_cycle: "2 months" }));
  const b = scoreRows(await call({ ...BASE, customer_pain: "Enterprise finance teams miss audit evidence", sales_cycle: "18 months" }));
  assert.match(a, /Mid-market SaaS|Enterprise Finance|Retail chains/);
  assert.deepEqual(a, b);
});

// Run 20 (ledger A17-O23): the leading "Optional: " is gone from every input hint (the form already says "(optional)"); the rest is unchanged.
test("C-IMP-03 (updated for D94): the input descriptions say what is used", async () => {
  const t = (await rpc("tools/list", {})).tools.find((x) => x.name === "impact_anchor_market");
  // Run 21c, D94: the customers hint now says when it ranks the segments (with customer_pain and average_deal_size); the sales cycle hint is unchanged.
  assert.equal(t.inputSchema.properties.current_customers.description, "Description of your current/best customers. With customer pain and average deal size it ranks the segments (the answer says which method it used); without them it is shown only and the keyword presets score the segments");
  assert.equal(t.inputSchema.properties.sales_cycle.description, "Typical sales cycle length. Shown in the output; not used in the scoring");
});
