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
  assert.match(out, /Method used: comparison withheld/);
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
  assert.match(t.description, /If evidence is missing, the answer names it and gives checks for each segment/);
  assert.match(t.inputSchema.properties.current_customers.description, /alongside customer pain and average deal size. Supply all three to rank the segments/);
  assert.match(t.inputSchema.properties.customer_pain.description, /alongside current customers and average deal size. Supply all three to rank the segments/);
  assert.match(t.inputSchema.properties.sales_cycle.description, /^Typical sales cycle length\. Shown in the output; not used in the scoring\./);
});

const changeApproval = {
  product_description: 'Software that routes change approvals to the responsible team',
  potential_segments: ['Enterprise operations teams', 'SMB operations teams'],
  current_customers: 'Enterprise operations teams',
  customer_pain: 'Enterprise operations teams miss reviews when approvals have no owner',
  average_deal_size: 'USD 12,000 per year',
};

function assertWithholdsRanking(text) {
  assert.match(text, /No beachhead is recommended/);
  assert.match(text, /### Segment by segment/);
  assert.doesNotMatch(text, /Recommended Beachhead:|Segment Scoring Matrix|Beachhead Expansion Path|ICP Hypothesis for|\b\d+(?:\/25| of 25)\b|\(beachhead\)/);
}

test('the reported omitted deal size does not produce a preset score or an expansion plan', async () => {
  // Current customers and pain both name Enterprise operations. Without an observed price, budget fit is missing.
  const text = await call({ ...changeApproval, average_deal_size: undefined });
  assert.match(text, /^MISSING: average deal size$/m);
  assertWithholdsRanking(text);
});

test('the reported omitted pain leaves the comparison open but sizes a named segment', async () => {
  // Forty companies times $12,000 is $480,000. One quarter fits ($120,000); one tenth of that is $12,000 and one customer.
  const text = await call({ ...changeApproval, customer_pain: undefined, company_counts: 'Enterprise operations teams: 40', percent_matching_icp: 25, year_one_share_percent: 10 });
  assert.match(text, /^MISSING: customer pain$/m);
  assertWithholdsRanking(text);
  assert.match(text, /\| Enterprise operations teams \| 40 companies \| \$480,000 .* \| \$120,000 .* \| \$12,000 .* \| 1 customer \|/);
  assert.match(text, /\| SMB operations teams \| MISSING \| MISSING \| MISSING \| MISSING \| MISSING \|/);
});

test('whitespace evidence and an unnamed count stay missing for both segments', async () => {
  // A blank customer description cannot establish references. Forty companies with no label could belong to either segment.
  const text = await call({ ...changeApproval, current_customers: '  ', company_counts: '40', percent_matching_icp: 25, year_one_share_percent: 10 });
  assert.match(text, /^MISSING: current customers$/m);
  assert.match(text, /^MISSING: company counts$/m);
  assertWithholdsRanking(text);
  assert.doesNotMatch(text, /40 companies|\$480,000/);
});

test('unavailable pain and price do not count as comparison inputs', async () => {
  // The seller says pain is unknown and deal size is to be determined; neither can contribute to a comparison.
  const text = await call({ ...changeApproval, customer_pain: 'Unknown.', average_deal_size: 'TBD' });
  assert.match(text, /^MISSING: customer pain$/m);
  assert.match(text, /^MISSING: average deal size$/m);
  assertWithholdsRanking(text);
});

test('digits in formatting, notes or multiple amounts do not establish a deal size', async () => {
  for (const amount of [
    // The digits label items in the text; the seller supplied no price.
    'alpha,-,+,#,##,1.,1),beta',
    // A date describes when to revisit the deal size and does not supply an amount.
    'revisit the deal size in 2027',
    // The quoted price and the second price cannot be read as a single supplied ACV.
    '$12,000 plus $500',
  ]) {
    const text = await call({ ...changeApproval, average_deal_size: amount });
    assert.match(text, /^MISSING: average deal size$/m);
    assertWithholdsRanking(text);
  }
});

test('case evidence supports a non-preset comparison once all three inputs are supplied', async () => {
  // Enterprise shares three words with both customers and pain, worth 5 each. SMB shares two, worth 4 each. Three equal criteria add 9, so the totals are 19 and 17.
  const text = await call(changeApproval);
  assert.match(text, /Recommended Beachhead: Enterprise operations teams/);
  assert.match(text, /\| \*\*Enterprise operations teams\*\* \(beachhead\) \| 5 \| 3 \| 3 \| 5 \| 3 \| \*\*19\*\* \|/);
  assert.match(text, /\| SMB operations teams \| 4 \| 3 \| 3 \| 4 \| 3 \| \*\*17\*\* \|/);
});
