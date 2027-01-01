import assert from 'node:assert/strict';
import test from 'node:test';
import { createServer } from '../src/index.ts';

const server = createServer();
test.after(() => server.close());

async function roles(product_description, problem_solved, sector = { your_sector: 'saas' }) {
  const params = { name: 'impact_identify_champions', arguments: { product_description, problem_solved, ...sector } };
  const result = await server._requestHandlers.get('tools/call')({ method: 'tools/call', params }, {});
  assert.ok(!result.isError);
  return result.content[0].text;
}

const payables = /Most Likely Role\*\*: Head of Accounts Payable or Finance Controller/;
const usual = async (product, problem) => {
  const text = await roles(product, problem);
  assert.match(text, /Most Likely Role\*\*: Team lead who feels the problem/);
  assert.doesNotMatch(text, /accounts payable/i);
};

const features = {
  plus: (product, feature) => `${product} plus ${feature}`,
  including: (product, feature) => `${product} including ${feature}`,
  'and also': (product, feature) => `${product} and also ${feature}`,
  'that also handles': (product, feature) => `${product} that also handles ${feature}`,
  'a second sentence': (product, feature) => `${product}. It also has ${feature}`,
};
for (const [product, problem] of [
  ['payroll software for restaurants', 'Shifts are paid late'],
  ['threat detection platform for hospitals', 'Analysts see too many alerts'],
  ['webinar software for training firms', 'Few people register'],
  ['fleet software for couriers', 'Vans stand idle on Mondays'],
]) {
  for (const [join, describe] of Object.entries(features)) {
    test(`Supplier invoices as a side feature keep the usual roles for ${product} joined by ${join}`, async () => {
      await usual(describe(product, 'supplier invoice approval'), problem);
    });
  }
}

for (const product of [
  'event planning software without supplier invoices',
  'event planning software, no supplier invoices',
  'event planning software. It excludes supplier invoices',
  'event planning software. It is not for supplier invoices',
  'event planning software. It leaves supplier invoices to your ERP',
  'event planning software. It cannot process supplier invoices',
  'seat booking app. Supplier invoices stay in your ERP',
]) {
  test(`Excluded supplier invoices keep the usual roles for ${product}`, async () => {
    await usual(product, 'Guests get the wrong schedule');
  });
}

for (const [product, problem] of [
  ['software that reads, codes, matches, and files invoices', 'Clerks retype every line'],
  ['Zorvane gives finance teams tighter controls with budget checks and vendor invoice approval', 'Requests wait for a signature'],
]) {
  test(`Accounts payable people are named for ${product}`, async () => {
    assert.match(await roles(product, problem), payables);
  });
}

// These already worked. They keep the side feature rule from reaching products made for supplier invoices.
for (const [product, problem] of [
  ['cloud platform that captures supplier invoices', 'Approvals take nine days'],
  ['software for processing supplier invoices', 'Approvals take nine days'],
  ['document processing software for supplier invoices', 'Supplier invoices are typed by hand'],
  ['Platform for finance teams. It processes supplier invoices', 'Approvals take nine days'],
]) {
  test(`The main product still names accounts payable people for ${product}`, async () => {
    assert.match(await roles(product, problem), payables);
  });
}

test('Without a sector a job management app that sends invoices keeps its finance team', async () => {
  const text = await roles('Zorvane is a visit planning app for gardeners. It keeps visits, photos and invoices in one place', 'Notes are written down twice', {});
  assert.match(text, /Most Likely Role\*\*: Finance Controller or Head of Billing Operations/);
});
