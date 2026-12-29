import assert from 'node:assert/strict';
import test from 'node:test';
import { createServer } from '../src/index.ts';

const server = createServer();
test.after(() => server.close());

const recruitment = 'recruitment software with invoice approval for agency fees';
const hiring = 'Hiring managers wait for candidates';
const backlog = 'Invoices pile up and late invoices cost early payment discounts';

async function identify(product_description, problem_solved) {
  const params = {
    name: 'impact_identify_champions',
    arguments: { product_description, problem_solved, your_sector: 'saas' },
  };
  const result = await server._requestHandlers.get('tools/call')({ method: 'tools/call', params }, {});
  assert.ok(!result.isError);
  return result.content[0].text;
}

function checkGeneral(text) {
  assert.match(text, /Most Likely Role\*\*: Team lead who feels the problem/);
  assert.doesNotMatch(text, /Team view: (?:accounts payable|finance)|match exceptions per 100 invoices|billing errors/i);
}

function checkPayables(text) {
  assert.match(text, /Most Likely Role\*\*: Head of Accounts Payable or Finance Controller/);
  assert.match(text, /Team view: accounts payable/);
  assert.match(text, /match exceptions per 100 invoices/);
  assert.doesNotMatch(text, /billing operations|billing errors/i);
}

test('Recruitment keeps its usual committee when invoice approval is a feature', async () => {
  checkGeneral(await identify(recruitment, hiring));
});

for (const product of [
  'HR onboarding software with vendor invoice approval',
  'security monitoring software with invoice capture',
  'sales forecasting software with supplier invoice storage',
  'audit and risk control software with invoice approvals',
  'marketing campaign software with purchase invoice storage',
  'warehouse software with invoice matching',
]) {
  for (const problem of [hiring, 'The team works from old data']) {
    test(`The invoice feature keeps the usual committee for ${product} given ${problem}`, async () => {
      checkGeneral(await identify(product, problem));
    });
  }
}

for (const problem of ['Invoices are matched by hand', 'Invoices do not match orders', 'Staff match invoices by hand']) {
  test(`The problem describes invoice matching when ${problem}`, async () => {
    checkPayables(await identify(recruitment, problem));
  });
}

for (const join of [' and', ', it', ' but']) {
  test(`Invoice work resumes after a denial followed by "${join.trim()} matches"`, async () => {
    checkPayables(await identify('software that does not cover payroll' + join + ' matches supplier invoices to orders', backlog));
  });
}

for (const verb of ['routes', 'approves', 'captures', 'codes', 'processes', 'handles']) {
  test(`A separate capability remains visible when software ${verb} supplier invoices`, async () => {
    checkPayables(await identify('software that does not cover payroll and ' + verb + ' supplier invoices', backlog));
  });
}

for (const denial of ['does not handle supplier invoices or payments', 'does not process supplier invoices and payments']) {
  test(`A list of excluded tasks stays excluded when software ${denial}`, async () => {
    checkGeneral(await identify('project planning software. It ' + denial, 'Project dates slip each month'));
  });
}
