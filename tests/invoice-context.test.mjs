import assert from 'node:assert/strict';
import test from 'node:test';
import { createServer } from '../src/index.ts';

const server = createServer();
test.after(() => server.close());

async function answer(tool, args, saas = true) {
  const params = { name: 'impact_' + tool, arguments: saas ? { ...args, your_sector: 'saas' } : args };
  const result = await server._requestHandlers.get('tools/call')({ method: 'tools/call', params }, {});
  assert.ok(!result.isError, tool);
  return result.content[0].text;
}

async function team(product_description, problem_solved, saas = true, target_company_type) {
  const text = await answer('identify_champions', { product_description, problem_solved, target_company_type }, saas);
  return text.match(/^### Team view: (.+)$/m)?.[1] ?? null;
}

function scenarios(product, problem, target_customer) {
  const audience = { product_name: 'Task queue', target_customer };
  const description = { product_description: product, problem_solved: problem };
  return {
    identify_champions: { ...description, target_company_type: target_customer },
    pinpoint_value: { ...audience, category: product, key_outcome: problem, unique_capability: 'Named owners' },
    craft_message: { ...audience, product_category: product, customer_need: problem,
      key_benefit: 'Faster approvals', differentiation: 'Named owners' },
    translate_execution: { ...audience, positioning_statement: product, key_benefit: problem, channels: ['email'] },
    full_audit: { ...description, target_customer },
  };
}

// A null team leaves the sector committee in place.
for (const [product, problem, saasTeam, inferredTeam] of [
  ['email security software', 'Phishing attacks with fake vendor invoices reach staff and the security team finds threats late', 'security', null],
  ['security monitoring software', 'A fake supplier invoice', null, null],
  ['HR onboarding software', 'vendor invoices from recruiters pile up too', null, 'people'],
  ['HR onboarding software', 'HR also handles vendor invoices', null, 'people'],
  ['recruiting software', 'recruiter vendor invoices go missing', null, null],
  ['recruitment software', 'invoice approval for agency fees', null, null],
  ['audit and risk control software', 'a duplicate supplier invoice', null, 'risk'],
  ['sales forecasting software', 'finance blames purchase invoices', 'finance', 'finance'],
]) {
  test(`An invoice example preserves the team for ${product} given ${problem}`, async () => {
    assert.equal(await team(product, problem), saasTeam);
    assert.equal(await team(product, problem, false), inferredTeam);
  });
}

const financeNotes = /accounts payable|head of billing operations|billing errors|days to close the books|share of invoices matched|match exceptions per 100 invoices|supplier invoices arrive/i;
test('Project planning excludes work the product does not handle', async () => {
  const product = 'project planning software. It does not handle supplier invoices or payments';
  const problem = 'Project dates slip each month';
  const cases = {
    ...scenarios(product, problem, 'project leads'),
    map_alternatives: { your_product: product, category: 'project planning software', competitor_weaknesses: problem },
    anchor_market: { product_description: product, customer_pain: problem, potential_segments: ['project leads'] },
  };
  for (const [tool, args] of Object.entries(cases)) assert.doesNotMatch(await answer(tool, args), financeNotes, tool);
});

test('A denied product capability is distinct from a failed match', async () => {
  for (const verb of ['handle', 'process', 'support', 'cover', 'include']) {
    const product = 'Workflow software. It does not ' + verb + ' supplier invoices or payments';
    assert.equal(await team(product, 'Requests get lost'), null, verb);
  }
  assert.equal(await team('Workflow software', 'Supplier invoices do not match purchase orders'), 'accounts payable');
});

const backlog = 'Invoices pile up and late invoices cost early payment discounts';
for (const product of [
  'software that matches incoming invoices to orders', 'software that matches incoming freight invoices',
  'software that routes invoices for approval', 'software for approving invoices',
  'three way matching software', 'invoice automation software', 'AP automation software',
]) {
  test(`Payables wording in ${product}`, async () => {
    assert.equal(await team(product, backlog), 'accounts payable');
  });
}

for (const target of ['invoice clerks', 'invoice teams', 'invoice department', 'invoice manager', 'head of invoices']) {
  test(`A target of ${target} names the team`, async () => {
    const cases = scenarios('workflow software', 'Requests get lost', target);
    for (const [tool, args] of Object.entries(cases)) {
      assert.match(await answer(tool, args), /head of billing operations|billing errors|days to close the books/i, tool);
    }
    assert.equal(await team('Invoice automation software', backlog, true, target), 'accounts payable');
  });
}

test('An invoice industry in a company description does not name a team', async () => {
  const cases = scenarios('workflow software', 'Requests get lost', 'supplier invoice matching companies');
  for (const [tool, args] of Object.entries(cases)) assert.doesNotMatch(await answer(tool, args), financeNotes, tool);
});

for (const [product, problem, expected] of [
  ['cash application software that matches invoices to customer payments', 'The ledger shows open invoices that customers already paid', 'finance'],
  ['collections software', 'invoice exceptions for disputed customer invoices', 'finance'],
  ['accounts receivable software', 'invoice matching for customer payments', null],
  ['outgoing invoice approval software for law firms', backlog, 'finance'],
]) {
  test(`Receivables retain the usual committee for ${product}`, async () => {
    assert.equal(await team(product, problem), expected);
  });
}
