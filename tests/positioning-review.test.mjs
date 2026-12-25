import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer, namedTeams } from '../dist/index.js';
import { A, C, D } from './positioning-inputs.mjs';
import { inputs } from './hardening-20261224/examples.mjs';

const server = createServer();
test.after(() => server.close());
const call = (name, args) => server._requestHandlers.get('tools/call')({
  method: 'tools/call', params: { name, arguments: args },
}, {});
async function answer(name, args) {
  const result = await call(name, args);
  assert.ok(!result.isError, result.content[0].text);
  return result.content[0].text;
}

for (const [label, segment] of [['semicolon', 'banks; software firms'], ['line break', 'banks\nsoftware firms']]) {
  test('MF1 refuses a ' + label + ' in one segment item', async () => {
    const result = await call('impact_build_segment_message', { ...D, brief: { ...D.brief, segments: [segment] } });
    assert.equal(result.isError, true);
    assert.equal(result.content[0].text, 'One segment per run. Choose the segment to work on first.');
    assert.equal(result.structuredContent, undefined);
  });
}

async function headline(key_benefit) {
  const text = await answer('impact_translate_execution', {
    target_customer: 'operations leaders', positioning_statement: 'We help operations leaders improve results.',
    key_benefit, channels: ['website'],
  });
  const line = text.match(/\*\*Headline\*\*\n> "(.+)"/)?.[1];
  assert.ok(line);
  assert.ok(line.split(/\s+/).length <= 12, line);
  return line;
}
const actions = 'cut onboarding time, reduce churn, improve renewal rates and raise expansion revenue';
test('m1 keeps all four verb phrases at twelve words', async () => {
  assert.equal(await headline(actions), 'Cut onboarding time, reduce churn, improve renewal rates and raise expansion revenue');
});
test('m1 retains the full action list before a long qualifier', async () => {
  assert.equal(await headline('cut onboarding time, reduce churn, improve renewal rates and raise expansion revenue across every account in the portfolio with automated playbooks'),
    'Cut onboarding time, reduce churn, improve renewal rates and raise expansion revenue');
});
test('m1 uses the complete first clause before an audience list', async () => {
  assert.equal(await headline('faster, cheaper and safer releases for platform teams, for security teams and for finance teams'),
    'Faster, cheaper and safer releases');
});

test('m3 deck prompts tell the seller where to supply each missing part', async () => {
  const text = await answer('impact_translate_execution', C);
  const deck = text.split('## Sales Deck Execution')[1].split('## Channel Priority')[0];
  const prompts = deck.split('\n').filter(line => line.includes('To add:'));
  assert.ok(prompts.length >= 7);
  for (const line of prompts) assert.match(line, /\([^)]*(?:statement|slide|deck)[^)]*\)/i);
  assert.match(deck, /^To add: what sets you apart \(write it after 'What sets it apart:' in the statement\)$/m);
  assert.match(deck, /^To add: the alternative.*'Alternatives buyers use today:'.*statement/m);
  const filled = await answer('impact_translate_execution', {
    ...C, positioning_statement: 'Alternatives buyers use today: spreadsheets. What sets it apart: one shared decision log.',
  });
  assert.doesNotMatch(filled, /To add: (?:the alternative|what sets you apart)/);
});

test('m4 heading counts only visible tagline options', async () => {
  const single = await answer('impact_full_audit', A);
  assert.match(single, /### Tagline option\n1\. "Agencies sell hours\. We ship GTM tools"\n\n---/);
  const multiple = await answer('impact_full_audit', inputs.impact_full_audit);
  assert.match(multiple, /### Tagline Options\n1\. .+\n2\. /);
});

test('m6 tool names remain intact without assigning an engineering buyer', async () => {
  for (const name of ['Visual Studio Code', 'VS Code', 'Acme Code']) {
    const product_description = A.product_description.replace('VS Code', name);
    const text = await answer('impact_build_segment_message', { ...D, brief: { ...D.brief, product_description } });
    assert.ok(text.includes(product_description));
    assert.doesNotMatch(text, /Engineering or Platform Lead|release frequency|escaped defects/);
    assert.ok(!namedTeams(name).includes('engineering'));
  }
  assert.ok(namedTeams('code review').includes('engineering'));
});

test('m1 keeps every action without moving a claimed figure into the headline', async () => {
  assert.equal(await headline('cut onboarding time, reduce churn, improve renewal rates and raise expansion revenue by 40% (page claim)'),
    'Cut onboarding time, reduce churn, improve renewal rates and raise expansion revenue');
});
