import { test } from "node:test";
import assert from "node:assert/strict";
import { call } from "./run22-impact-common.mjs";

// Red team case U-impact_anchor_market.average_deal_size.11
const base = {
  product_description: "Beryl Folio provides a contract renewal tracker for subscription vendors to route renewal exceptions to the account owner.",
  your_sector: "saas",
  customer_pain: "Renewal dates sit in three spreadsheets and late exceptions slip.",
  current_customers: "subscription vendors with 100 to 499 employees; 20 paying accounts",
  average_deal_size: "S$400,000",
  potential_segments: ["subscription vendors with 100 to 499 employees", "subscription vendors with 500 to 999 employees"],
  sales_cycle: "60 days",
  company_counts: "subscription vendors with 100 to 499 employees: 1,000; subscription vendors with 500 to 999 employees: 1,000",
  percent_matching_icp: 40,
  year_one_share_percent: 5,
};

// Each segment has 1,000 companies. 40% match and 5% of those are in reach.
const at42k = ["42,000,000", "16,800,000", "840,000", "42.0M", "16.8M", "0.84M"];
const at400k = ["400,000,000", "160,000,000", "8,000,000", "400.0M", "160.0M", "8.0M"];
const at18Lakh = ["1,800,000,000", "720,000,000", "36,000,000", "1.8B", "720.0M", "36.0M"];
for (const [deal, prefix, tam, sam, som, shortTam, shortSam, shortSom] of [
  [base.average_deal_size, "S$", ...at400k],
  ["₹18 lakh", "₹", ...at18Lakh],
  ["£750k", "£", "750,000,000", "300,000,000", "15,000,000", "750.0M", "300.0M", "15.0M"],
  ["$42k", "$", ...at42k],
  ["SGD 400k", "S$", ...at400k],
  ["Rs. 1.5 crore", "₹", "15,000,000,000", "6,000,000,000", "300,000,000", "15.0B", "6.0B", "300.0M"],
  ["18 lakh", "₹", ...at18Lakh],
  ["Rs 42,000", "₹", ...at42k],
  ["INR 42k", "₹", ...at42k],
  ["GBP 42k", "£", ...at42k],
  ["€42k", "€", ...at42k],
  ["42k EUR", "€", ...at42k],
  ["AED 42k", "AED ", ...at42k],
  ["USD 42k", "$", ...at42k],
  ["42k", "", ...at42k],
]) {
  test(`impact_anchor_market keeps the currency and scale of ${deal} throughout`, async () => {
    const answer = await call("impact_anchor_market", { ...base, average_deal_size: deal });
    assert.equal(answer.split(`market value ${prefix}${tam} from your counts and deal size`).length - 1, 2);
    assert.ok(answer.includes(`TAM = ${prefix}${tam} (${prefix}${shortTam})`));
    assert.ok(answer.includes(`SAM = ${prefix}${shortTam} × 40%`));
    assert.ok(answer.includes(`SAM = ${prefix}${sam} (${prefix}${shortSam})`));
    assert.ok(answer.includes(`SOM = ${prefix}${shortSam} × 5%`));
    assert.ok(answer.includes(`SOM = ${prefix}${som} (${prefix}${shortSom})`));
    for (const name of base.potential_segments) {
      assert.ok(answer.includes(`| ${name} | 1,000 | ${prefix}${shortTam} |`));
    }
    assert.ok(answer.includes(`Revenue: ${prefix}${shortSom} (SOM`));
    if (prefix !== "$") assert.doesNotMatch(answer.replaceAll("\\$", "$"), /(?<!S)\$|\bUSD\b|US dollars/i);
    if (!prefix) assert.match(answer, /currency was not given/i);
  });
}

test("impact_anchor_market flags a missing currency even before segments are supplied", async () => {
  const answer = await call("impact_anchor_market", { product_description: base.product_description, average_deal_size: "42000" });
  assert.match(answer, /currency was not given/i);
  assert.doesNotMatch(answer, /[$₹€£]/);
});

test("impact_anchor_market does not treat a monthly price as annual", async () => {
  const answer = await call("impact_anchor_market", { ...base, average_deal_size: "€42k per month" });
  assert.match(answer, /monthly amount/);
  assert.doesNotMatch(answer, /\$|US dollars|TAM = €/i);
});

test("impact_anchor_market refuses a range in lakh", async () => {
  const answer = await call("impact_anchor_market", { ...base, average_deal_size: "₹12 lakh to ₹18 lakh" });
  assert.match(answer, /one amount/i);
  assert.doesNotMatch(answer, /\$|US dollars|TAM = ₹/i);
});

const champion = { product_description: base.product_description, problem_solved: base.customer_pain };

test("impact_identify_champions keeps the price period and expands lakh in rupees", async () => {
  const answer = await call("impact_identify_champions", { ...champion, price_point: "₹18 lakh a year" });
  assert.match(answer, /₹18 lakh a year/);
  assert.match(answer, /₹1,800,000/);
  assert.doesNotMatch(answer, /\$|\bUSD\b|US dollars/i);
});

test("impact_identify_champions flags a price without a currency", async () => {
  const answer = await call("impact_identify_champions", { ...champion, price_point: "42k per month" });
  assert.match(answer, /42k per month/);
  assert.match(answer, /currency was not given/i);
  assert.doesNotMatch(answer, /[$₹€£]/);
});
