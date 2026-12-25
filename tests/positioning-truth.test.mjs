import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from '../dist/index.js';
import { A, B, C, D } from './positioning-inputs.mjs';

const server = createServer();
test.after(() => server.close());
async function call(tool, args) {
  const result = await server._requestHandlers.get('tools/call')({
    method: 'tools/call', params: { name: 'impact_' + tool, arguments: args },
  }, {});
  assert.ok(!result.isError, result.content[0].text);
  return result.content[0].text;
}
const map = brief => call('build_segment_message', { ...D, brief });
const support = /first response time|time to resolution|escalation|Which tickets|first response take/i;
const ai = /as AI native|cost per case|accuracy on the buyer's own data|AI gets answers wrong/;

test('I1 keeps one segment intact across punctuation and conjunctions', async () => {
  for (const segment of [...D.brief.segments, 'CMOs, CROs and founders', 'CMOs/CROs']) {
    const answer = await map({ ...D.brief, segments: [segment] });
    assert.ok(answer.includes('Segment: ' + segment));
    assert.ok(answer.includes('Proof you have: none given for the result yet.'));
    assert.ok(answer.includes('Pause for your choices'));
  }
});

test('I2 hosting inside AI assistants does not select the seller sector', async () => {
  for (const answer of [await call('full_audit', A), await call('craft_message', B)]) {
    assert.match(answer, /Sector: not clear/);
    assert.doesNotMatch(answer, ai);
    assert.doesNotMatch(answer, support);
  }
});

test('I2 a product that performs AI document review is AI native', async () => {
  const answer = await call('full_audit', {
    ...A, product_description: 'AI document review software for insurers', key_differentiation: 'reads documents',
  });
  assert.match(answer, /Sector: read from your inputs as AI native/);
});

test('I2 both maps use the same sector even on a segment accepted before I1', async () => {
  for (const segments of [['CMOs of growth stage B2B software firms'], D.brief.segments]) {
    const answer = await map({ ...D.brief, segments });
    assert.equal(answer.match(/\*Sector: not clear/g)?.length, 2);
    assert.doesNotMatch(answer, ai);
  }
});

test('I3 buyer lists do not override the product measures', async () => {
  const ticket = await call('translate_execution', { ...C, positioning_statement: 'ticket routing software for support teams' });
  for (const word of ['first response time', 'time to resolution', 'escalation']) assert.ok(ticket.includes(word));
  const answer = await call('translate_execution', C);
  assert.doesNotMatch(answer, support);
  assert.ok(answer.includes(C.target_customer));
  assert.ok(answer.includes('Region context: Which region applies'));
});

test('I4 the channel headline keeps the whole list even over nine words', async () => {
  const answer = await call('translate_execution', C);
  const headline = 'Make the weekly GTM calls on motion, customers, message and closing';
  assert.ok(answer.includes('**Headline**\n> "' + headline + '"'));
  assert.ok(answer.includes('| 1 | Title | ' + C.product_name + ': ' + headline + ' |'));
});

test('I5 deck gaps are seller prompts and never a made up alternative or claim', async () => {
  const deck = (await call('translate_execution', C)).split('## Sales Deck Execution')[1].split('## Channel Priority')[0];
  assert.doesNotMatch(deck, /what your positioning statement says you offer|staying with the current provider|the usual alternative/i);
  assert.match(deck, /^To add: what sets you apart \(write it after 'What sets it apart:' in the statement\)$/m);
  assert.match(deck, /^To add: the alternative/m);
  assert.match(deck, /Results \| To add:/);
});

test('I6 a complete benefit follows so while a noun phrase follows get', async () => {
  const noun = await call('craft_message', { ...B, key_benefit: 'fewer delays' });
  assert.match(noun, / get fewer delays/);
  const answer = await call('craft_message', B);
  assert.doesNotMatch(answer, /get your team works/);
  const lines = answer.split('## Positioning Statement')[1].split('---')[0].split('\n').filter(s => s.startsWith('>'));
  assert.equal(lines.length, 2);
  for (const line of lines) {
    assert.ok(line.startsWith('> Unproved value hypothesis: '));
    assert.ok(line.includes(', so ' + B.key_benefit + '.'));
  }
});

test('I6 audit taglines exclude bare verbs even in fallback phrases', async () => {
  const tags = (await call('full_audit', A)).split('### Tagline option')[1].split('---')[0];
  assert.match(tags, /Agencies sell hours/);
  assert.doesNotMatch(tags, /"(?:Ships?|Runs?|Offers?) /i);
});
