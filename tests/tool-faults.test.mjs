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
