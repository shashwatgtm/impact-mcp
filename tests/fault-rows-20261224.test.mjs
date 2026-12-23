import assert from "node:assert/strict";
import { test } from "node:test";
import { call } from "./run22-impact-common.mjs";
import rows from "./fixtures/fault-rows-20261224.json" with { type: "json" };

const format = n => n.toLocaleString("en-US");
const base = rows["L01-004"].A01.input;

function assertUnsized(answer) {
  assert.match(answer, /TAM: cannot be calculated yet/);
  assert.doesNotMatch(answer, /TAM = [\d$€₹]|TAM by segment|market value \$/);
  assert.match(answer, /give one count per segment/i);
}

const cases = { ...rows["L01-004"] };
for (const [id, { counts, ...overrides }] of Object.entries(rows["L01-004 guards"])) {
  const { input, usd } = cases.A05;
  cases[id] = { input: { ...input, ...overrides }, counts, usd };
}

for (const [id, { input, counts, usd }] of Object.entries(cases)) {
  test(`L01-004 ${id} impact_anchor_market`, async () => {
    const answer = await call("impact_anchor_market", input);
    if (!counts) {
      assertUnsized(answer);
      if (id === "A09") assert.match(answer, /1,401 does not divide into 2 equal whole numbers of companies/i);
      return;
    }

    // Look up the chosen segment by name, even when the scores tie.
    const chosen = answer.match(/^\| Companies in (.+?) \| ([\d,]+) \| your company counts \|$/m);
    assert.ok(chosen, "Missing count for the sized segment");
    const index = input.potential_segments.indexOf(chosen[1]);
    assert.ok(index >= 0, chosen[1]);
    const count = counts[index];
    assert.equal(chosen[2], format(count));
    assert.ok(answer.includes(`TAM = ${format(count)} companies × ${input.average_deal_size}\nTAM = $${format(count * usd)} (`));
    for (const [i, name] of input.potential_segments.entries()) {
      const millions = (counts[i] * usd / 1e6).toFixed(1);
      assert.ok(answer.includes(`| ${name} | ${format(counts[i])} | $${millions}M |`), name);
    }
  });
}

for (const [row, prefix] of [["L01-011", "₹"], ["L01-013", "€"]]) {
  for (const [id, { deal, amount }] of Object.entries(rows[row])) {
    test(`${row} ${id} impact_anchor_market reads ${deal}`, async () => {
      const answer = await call("impact_anchor_market", { ...base, average_deal_size: deal });
      const tam = 700 * amount;
      const sam = tam * 0.4;
      const som = sam * 0.05;
      assert.ok(answer.includes(`TAM = 700 companies × ${deal}\n`));
      for (const [name, value] of Object.entries({ TAM: tam, SAM: sam, SOM: som })) {
        const expected = `${name} = ${prefix}${format(value)} (${prefix}`;
        assert.ok(answer.includes(expected), expected);
      }
      for (const name of base.potential_segments) {
        assert.ok(answer.includes(`| ${name} | 700 | ${prefix}`));
      }
      assert.equal(answer.split(`market value ${prefix}${format(tam)} from your counts`).length - 1, 2);
      assert.ok(answer.includes(`Revenue: ${prefix}`));
      assert.doesNotMatch(answer, /\$|\bUSD\b|US dollars/i);
    });

    test(`${row} ${id} impact_identify_champions reads ${deal}`, async () => {
      const answer = await call("impact_identify_champions", {
        product_description: base.product_description,
        problem_solved: base.customer_pain,
        price_point: deal,
      });
      const price = amount.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(amount) ? 0 : 2 });
      assert.ok(answer.includes(`**Price Point**: ${deal} (${prefix}${price})`));
      assert.doesNotMatch(answer, /\$|\bUSD\b|US dollars/i);
    });
  }
}
