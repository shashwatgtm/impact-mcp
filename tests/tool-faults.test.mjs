import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answerText, assertAnswerRules, call } from './helpers/field-evals.mjs';

const audit = {
  company_name: 'CrowdStrike',
  product_description: 'CrowdStrike Falcon. A customer story describes how a fintech reduced alert triage time.',
  target_customer: 'Security operations leaders at enterprise companies',
  problem_solved: 'Analysts have to collect alerts from separate consoles',
  your_sector: 'cybersecurity',
};

async function answer(args) {
  const result = await call('impact_full_audit', { ...audit, ...args });
  const text = answerText(result);
  assert.ok(!result.isError, text);
  assertAnswerRules(text);
  return text;
}

test('a CrowdStrike customer story does not make the seller a fintech', async () => {
  const text = await answer({});
  assert.doesNotMatch(text, /\*\*Sector conflict:\*\*/);
  assert.match(text, /a fintech reduced alert triage time/);
});

test('the audit flags a conflicting seller description alongside a customer story', async () => {
  const text = await answer({
    company_name: 'Example Pay',
    product_description: 'We are a financial technology provider. Customer story: A security operations team centralized alert triage.',
  });
  assert.match(text, /\*\*Sector conflict:\*\* You selected Cybersecurity, but the description reads as Fintech/);
  assert.match(text, /Sentence read: "We are a financial technology provider\."/);
});

test('the audit still flags an explicit seller exclusion', async () => {
  const text = await answer({ product_description: 'We are not a cybersecurity vendor.' });
  assert.match(text, /\*\*Sector conflict:\*\*.*explicitly excludes that sector/);
});

test('the audit reads a named seller description after a customer story', async () => {
  const text = await answer({
    company_name: 'Aster',
    product_description: 'A customer story describes how a regional retailer cut manual review. Aster is a fintech payments processor.',
  });
  assert.match(text, /\*\*Sector conflict:\*\* You selected Cybersecurity, but the description reads as Fintech/);
  assert.match(text, /Sentence read: "Aster is a fintech payments processor\."/);
});

test('the audit reads an explicit seller exclusion after a customer story', async () => {
  const text = await answer({
    product_description: 'A customer story describes how a regional retailer cut manual review. The company is not a cybersecurity provider.',
  });
  assert.match(text, /\*\*Sector conflict:\*\*.*explicitly excludes that sector/);
});

test('a description of the named customer after a story label stays out of the sector check', async () => {
  const text = await answer({
    product_description: 'CrowdStrike Falcon. Customer story: Alert triage at Aster. Aster is a fintech payments processor.',
  });
  assert.doesNotMatch(text, /\*\*Sector conflict:\*\*/);
});

test('all sentences in a quoted customer story stay out of the sector check', async () => {
  const text = await answer({
    company_name: 'Example Security',
    product_description: 'Customer story: "We implemented the cybersecurity product. We are a fintech payments processor."',
  });
  assert.doesNotMatch(text, /\*\*Sector conflict:\*\*/);
  assert.match(text, /We are a fintech payments processor/);
});

test('the audit reads a seller description after a multiline customer quote ends', async () => {
  const text = await answer({
    company_name: 'Example Pay',
    product_description: 'Customer quote:\n“We implemented the software.\nWe are a cybersecurity provider.” Example Pay is a fintech payments processor.',
  });
  assert.match(text, /\*\*Sector conflict:\*\* You selected Cybersecurity, but the description reads as Fintech/);
  assert.match(text, /Sentence read: "Example Pay is a fintech payments processor\."/);
});

test('the audit reads a seller exclusion after a single quoted customer story ends', async () => {
  const text = await answer({
    company_name: 'Example Security',
    product_description: "Customer story: 'We're using the software on our users' systems. We are a cybersecurity provider.' The company is not a cybersecurity provider.",
  });
  assert.match(text, /\*\*Sector conflict:\*\*.*explicitly excludes that sector/);
  assert.match(text, /Sentence read: "The company is not a cybersecurity provider\."/);
});

test('possessive apostrophes stay inside a customer story', async () => {
  for (const product_description of [
    "Customer story: 'Our users' IT systems improved. We are a fintech payments processor.'",
    'Customer story: ‘Our users’ IT systems improved. We are a fintech payments processor.’',
    "Customer story: 'Our users' reported timings improved. We are a fintech payments processor.'",
  ]) {
    const text = await answer({ company_name: 'Example Seller', product_description });
    assert.doesNotMatch(text, /\*\*Sector conflict:\*\*/);
  }
});

test('a closing single quote followed directly by the seller statement ends the story', async () => {
  const text = await answer({
    company_name: 'Example Pay',
    product_description: "Customer story: 'Our users' IT systems improved' Example Pay is a fintech payments processor.",
  });
  assert.match(text, /\*\*Sector conflict:\*\* You selected Cybersecurity, but the description reads as Fintech/);
  assert.match(text, /Sentence read: "Example Pay is a fintech payments processor\."/);
});
