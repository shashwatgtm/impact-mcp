import assert from 'node:assert/strict';
import test from 'node:test';
import { createServer } from '../dist/index.js';
import { classifySoftwareQuestion, SOFTWARE_OUTSIDE_SCOPE, SOFTWARE_REFERRAL } from '../dist/software-policy.js';
import { inputs } from './hardening-20261224/examples.mjs';

const audit = {
  product_description: 'Expense and corporate card SaaS with automatic VAT reclaim',
  target_customer: 'French and Belgian mid-market companies',
  problem_solved: 'Finance teams lose time reclaiming VAT on expenses',
  key_differentiation: 'Automatic VAT reclaim',
  competitors: ['Manual VAT reclaim'],
  customer_feedback: 'Customers keep asking: which ERP systems do you integrate with?',
  business_model: 'saas',
  your_sector: 'saas',
};
const craft = {
  target_customer: 'Finance teams',
  key_benefit: 'Resolve invoice exceptions before month end',
  differentiation: 'Checks invoice exceptions before approval',
  competitor: 'Which CRM should we buy instead?',
};
const server = createServer();
test.after(() => server.close());
async function call(name, args) {
  const result = await server._requestHandlers.get('tools/call')({
    method: 'tools/call', params: { name, arguments: args },
  }, {});
  const text = result.content.map(c => c.text).join('\n');
  assert.ok(!result.isError, text);
  return { text, panel: result.structuredContent };
}
function noAdvice(text) {
  assert.ok(!text.includes(SOFTWARE_REFERRAL));
  assert.ok(!text.includes(SOFTWARE_OUTSIDE_SCOPE));
}

test('QA1 T8 returns the full positioning audit with the ERP question intact', async () => {
  const { text, panel } = await call('impact_full_audit', audit);
  assert.match(text, /# IMPACT Positioning Audit/);
  assert.ok(text.includes(audit.customer_feedback));
  assert.match(text, /## Recommended Positioning/);
  assert.match(text, /## 30-Day Action Plan/);
  if (panel) assert.equal(panel.positioningAudit.kind, 'positioning-audit');
  noAdvice(text);
});

test('QA1 V8 returns the message and objection handling for a CRM competitor note', async () => {
  const { text } = await call('impact_craft_message', craft);
  assert.match(text, /## Positioning Statement/);
  assert.match(text, /## Message Hierarchy/);
  assert.match(text, /## Objection Handling/);
  noAdvice(text);
});

test('QA1 ignores evidence regardless of category, nesting or wording', () => {
  for (const question of ['Which CRM should we buy?', 'Which ERP should we buy?']) {
    for (const field of ['customer_feedback', 'competitor', 'competitors', 'competitor_weaknesses',
      'customer_metrics', 'current_customers', 'customer_pain', 'current_positioning',
      'common_objections', 'known_objections', 'competitor_objections', 'objections', 'blockers',
      'alternatives', 'weak_points', 'proof', 'account_notes', 'other_evidence']) {
      for (const value of [question, [question], { request: question, notes: question }]) {
        assert.equal(classifySoftwareQuestion({ [field]: value }), 'none', field);
      }
    }
  }
});

test('QA1 competitor lists and objections cannot replace the requested work', async () => {
  const question = 'Which CRM should we buy?';
  const { text } = await call('impact_full_audit', {
    ...audit, competitors: [question], common_objections: question, known_objections: question,
  });
  assert.match(text, /## Recommended Positioning/);
  noAdvice(text);
  const map = await call('impact_map_alternatives', {
    ...inputs.impact_map_alternatives, competitors: [question], competitor_weaknesses: question,
  });
  assert.match(map.text, /alternatives/i);
  noAdvice(map.text);
});

test('QA1 segment maps ignore alternatives, proof and weak points', async () => {
  const name = 'impact_build_segment_message';
  const { brief } = inputs[name];
  const question = 'Which CRM should we buy?';
  const { text } = await call(name, { stage: 'map', brief: {
    ...brief, alternatives: [question], weak_points: question, proof: { ...brief.proof, result: question },
  } });
  assert.match(text, /## Champion map/);
  assert.match(text, /## Alternatives map/);
  noAdvice(text);
});

test('QA1 appends only the requested category after the complete answer', async () => {
  for (const [name, args, request, expected] of [
    ['impact_full_audit', audit, 'Which CRM should we buy?', SOFTWARE_REFERRAL],
    ['impact_craft_message', craft, 'Which ERP should we buy?', SOFTWARE_OUTSIDE_SCOPE],
  ]) {
    const normal = await call(name, args);
    const answer = await call(name, { ...args, request });
    assert.equal(answer.text, normal.text + '\n\n' + expected);
    if (answer.panel?.positioningAudit) assert.equal(answer.panel.positioningAudit.kind, 'positioning-audit');
  }
});

test('QA1 a reported question in the request does not count as software selection', async () => {
  const { text } = await call('impact_craft_message', { ...craft, request: audit.customer_feedback });
  assert.match(text, /## Message Hierarchy/);
  noAdvice(text);
  assert.equal(classifySoftwareQuestion({ request: '“Which CRM should we buy?”' }), 'none');
});

test('QA1 derived segment inputs are evidence during internal tool calls', async () => {
  const name = 'impact_build_segment_message';
  const { brief } = inputs[name];
  const { text } = await call(name, { stage: 'map', brief: {
    ...brief, product_description: 'Which CRM should we buy?',
  } });
  assert.match(text, /## Champion map/);
  noAdvice(text);
});

test('QA1 a software request alongside market sizing gets one final note', async () => {
  const name = 'impact_anchor_market';
  for (const [request, expected] of [
    ['Which CRM should we buy?', SOFTWARE_REFERRAL],
    ['Which ERP should we buy?', SOFTWARE_OUTSIDE_SCOPE],
  ]) {
    const { text } = await call(name, { ...inputs[name], request });
    assert.match(text, /## Beachhead Expansion Path/);
    assert.ok(text.endsWith('\n\n' + expected));
    noAdvice(text.slice(0, -expected.length));
  }
});
