import assert from 'node:assert/strict';
import test from 'node:test';
import { createServer, functionOf } from '../src/index.ts';

const product = 'Zorvane Match, invoice matching software for distributors';
const problem = 'Supplier invoices do not match purchase orders, so approvals take nine days';
const champion = 'Head of Accounts Payable or Finance Controller';
const measures = [
  'share of invoices matched without a person', 'match exceptions per 100 invoices',
  'invoice approval time', 'duplicate or wrong payments found',
];
const questions = [
  'How many supplier invoices arrive in a month, and what share needs a person before it can be paid?',
  'What are the three most frequent reasons for a match exception?',
  'How long does an invoice wait for approval, and with whom?',
];
const proof = "Match exceptions, approval time or cost per invoice before and after for one entity, on the buyer's own supplier invoices, signed off by the finance controller.";
const forbidden = /subscription migration|live subscriptions|dunning|proration|failed payments|revenue recognition|usage metering|billing cycle|billing errors|billing operations|revenue operations/i;
const server = createServer();
test.after(() => server.close());

async function call(tool, args) {
  const params = { name: 'impact_' + tool, arguments: { your_sector: 'saas', ...args } };
  const result = await server._requestHandlers.get('tools/call')({ method: 'tools/call', params }, {});
  assert.ok(!result.isError);
  assert.doesNotMatch(JSON.stringify(result), forbidden);
  return result.content[0].text;
}

function checkNotes(text) {
  for (const phrase of [...measures, ...questions, proof, 'Team view: accounts payable',
    'supplier invoice, purchase order, goods receipt, two way and three way match, match exception, approval routing, duplicate invoice, payment run, ERP posting']) {
    assert.ok(text.includes(phrase), phrase);
  }
}

const identify = (product_description, problem_solved, target_company_type) =>
  call('identify_champions', { product_description, problem_solved, target_company_type });

test('Supplier invoice matching identifies the finance decision makers and ERP owner', async () => {
  const text = await identify(product, problem, 'distributors');
  assert.deepEqual([...text.matchAll(/Most Likely Role\*\*: (.+)/g)].map(m => m[1]),
    ['Head of Accounts Payable or Finance Controller (read from the team your problem text names: accounts payable)', 'CFO', 'The owner of the ERP and IT']);
  assert.ok(text.includes('a change to supplier payments in the middle of a close, and the quality of the purchase order data'));
  checkNotes(text);
});

const audience = { product_name: 'Zorvane Match', target_customer: 'distributors' };
const capability = 'Route exceptions to the right person';
test('Alternatives compare payables measures and ask about exceptions', async () => {
  checkNotes(await call('map_alternatives', { your_product: product, category: 'invoice matching software',
    competitors: ['spreadsheets'], competitor_weaknesses: problem, your_strengths: capability }));
});

test('Value uses payables proof and measures', async () => {
  const text = await call('pinpoint_value', { ...audience, category: product, key_outcome: problem, unique_capability: capability });
  for (const phrase of [champion, proof, ...measures]) assert.ok(text.includes(phrase), phrase);
});

test('Market selection keeps its sector view free of billing claims', async () => {
  const text = await call('anchor_market', { product_description: product, customer_pain: problem, potential_segments: ['distributors'] });
  assert.match(text, /What to check in each segment \(sector view\): SaaS/);
});

test('Messaging uses a supplier invoice measure', async () => {
  const text = await call('craft_message', { ...audience, product_category: product, customer_need: problem,
    key_benefit: 'Faster approvals', competitor: 'spreadsheets', differentiation: capability });
  assert.ok(text.includes(champion));
  assert.ok(text.includes(measures[0]));
});

test('Execution asks a payables discovery question', async () => {
  const text = await call('translate_execution', { ...audience, positioning_statement: product,
    key_benefit: problem, channels: ['email'] });
  assert.ok(questions.some(question => text.includes(question)));
});

test('Audit tracks the four payables measures', async () => {
  const text = await call('full_audit', { product_description: product, target_customer: 'distributors',
    problem_solved: problem, key_differentiation: capability, competitors: ['spreadsheets'] });
  for (const phrase of [champion, ...measures]) assert.ok(text.includes(phrase), phrase);
});

for (const description of ['accounts payable automation with three way match', 'vendor invoice approval software']) {
  test('Payables roles from ' + description, async () => {
    const text = await identify(description, 'Approvals take nine days');
    assert.ok(text.includes(champion));
    checkNotes(text);
  });
}

test('A field service product sending invoices has no finance team signal', async () => {
  const description = 'field service software that also sends invoices';
  const issue = 'Technicians fill in job sheets twice';
  const text = await identify(description, issue);
  assert.doesNotMatch(text, /accounts payable|finance controller/i);
  assert.equal(functionOf(issue, description), null);
});

test('An invoice mention in both fields still leaves the team open', async () => {
  const text = await identify('Scheduling software that prints invoices', 'An invoice is printed twice and invoices are delayed');
  assert.doesNotMatch(text, /accounts payable|finance controller/i);
});

test('The named team wins and finance uses the seller’s payables workflow', async () => {
  const marketing = await identify(product, problem, 'marketing');
  assert.match(marketing, /Head of Marketing or Demand Generation/);
  assert.doesNotMatch(marketing, /accounts payable/i);
  checkNotes(await identify(product, problem, 'finance'));
});

test('Only seller words distinguish payables from billing', async () => {
  const text = await identify('Workflow software', 'Supplier invoices do not match purchase orders', 'distributors');
  assert.ok(text.includes(champion));
  const other = await identify('Scheduling software', 'Calendars overlap', 'supplier invoice matching companies');
  assert.ok(!other.includes(champion));
});

test('Independent billing terms keep the finance entry', () => {
  for (const word of ['billing', 'invoicing', 'dunning', 'proration', 'revenue recognition',
    'quote-to-cash', 'subscription management', 'recurring invoices']) {
    assert.equal(functionOf(word + ' software that also matches supplier invoices')?.id, 'finance', word);
  }
  assert.equal(functionOf('month-end close and reconciliation software')?.id, 'finance');
});

test('Supplier invoicing and matching phrases select payables', () => {
  for (const phrase of ['supplier invoicing', 'vendor invoices', 'purchase invoice', 'invoice matching',
    'match invoices', 'matches invoices', 'invoice exceptions', 'invoice approvals', 'invoice capture',
    'invoice coding', 'invoice processing', 'two way match', 'three-way match', 'payables']) {
    assert.equal(functionOf(phrase + ' software')?.id, 'accounts payable', phrase);
  }
});
