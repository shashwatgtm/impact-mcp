import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import { BUILD_PROFILE } from '../dist/build-profile.js';
import { createServer } from '../dist/index.js';
import { inputs, segment } from './hardening-20261224/examples.mjs';

// Compare the complete result, including the audit panel, in the release profile.
const original = { ...BUILD_PROFILE };
Object.assign(BUILD_PROFILE, { profile: 'slice', payload: 'meta', domainEnabled: true });
const server = createServer();
test.after(async () => {
  Object.assign(BUILD_PROFILE, original);
  await server.close();
});
const sha = text => createHash('sha256').update(text).digest('hex');
const booking = 'Which software fits your case is a judgement call. Ask Shashwat: book 45 minutes at https://calendly.com/shashwat-gtmhelix/45min';
const outside = 'This tool and Helix do not advise on software in that category. Please ask a specialist in that field.';
const question = 'Which CRM should we buy?';
const quoted = '"Which CRM should we buy?"';

async function call(name, args) {
  const result = await server._requestHandlers.get('tools/call')({
    method: 'tools/call', params: { name, arguments: args },
  }, {});
  assert.ok(!result.isError);
  return result;
}

for (const [name, field] of Object.entries({
  impact_get_framework: 'sector',
  impact_identify_champions: 'product_description',
  impact_map_alternatives: 'your_product',
  impact_pinpoint_value: 'category',
  impact_anchor_market: 'product_description',
  impact_craft_message: 'target_customer',
  impact_translate_execution: 'positioning_statement',
  impact_full_audit: 'product_description',
})) {
  test('M1 quoted CRM question in ' + name + '.' + field + ' retains the release response', async () => {
    const expected = name === 'impact_full_audit'
      ? '953844b976b1a3874977355c8fcd31b52cf6bf615d837f5d26ce6db5632df33d'
      : 'd27f8bc9c21908afbadcb9e34c1d876194a6b82c7b81ae48aef9abfb3754fdf8';
    for (const value of [question, quoted]) {
      const result = await call(name, { ...inputs[name], [field]: value });
      assert.deepEqual(result.content, [{ type: 'text', text: booking }]);
      assert.equal(sha(JSON.stringify(result)), expected);
    }
  });
}

test('M1 explicit requests distinguish quoted text from a real question', async () => {
  const name = 'impact_craft_message';
  const run = async extra => (await call(name, { ...inputs[name], ...extra })).content[0].text;
  const normal = await run({});
  assert.match(normal, /## Message Hierarchy/);
  assert.equal(await run({ request: quoted }), normal);
  assert.equal(await run({ request: '“Which ERP should we buy?”' }), normal);
  assert.equal(await run({ request: question }), normal + '\n\n' + booking);
  assert.equal(await run({ request: 'Which ERP should we buy?' }), normal + '\n\n' + outside);
  for (const extra of [{ competitor: quoted }, { customer_need: 'Customers ask: ' + question },
    { target_customer: quoted, request: 'Write our positioning.' }]) {
    const text = await run(extra);
    assert.match(text, /## Message Hierarchy/);
    assert.ok(!text.includes(booking) && !text.includes(outside));
  }
});

test('M1 segment legacy fields keep the outside category for quoted ERP requests', async () => {
  for (const field of ['problem', 'trigger']) {
    const brief = { ...inputs[segment].brief, [field]: '"Which ERP should we buy?"' };
    const result = await call(segment, { stage: 'map', brief });
    assert.deepEqual(result.content, [{ type: 'text', text: outside }]);
  }
});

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

for (const [probe, name, args, length, hash] of [
  ['T8', 'impact_full_audit', audit, 7661, '6c445296e77204009c54a6ead3bc0ead4dcf23a8bb2f34d435b817424692540e'],
  ['V8', 'impact_craft_message', craft, 7225, '1b0736ed3fff9ea425fa408d5f7e3afd67d895a4456cf4916937cbe4e5e9e85e'],
]) {
  test('M1 preserves the complete reviewed ' + probe + ' answer', async () => {
    const result = await call(name, args);
    const text = result.content.map(c => c.text).join('\n');
    assert.equal(text.length, length);
    assert.equal(sha(text), hash);
    assert.ok(!text.includes(booking) && !text.includes(outside));
  });
}
