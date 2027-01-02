import assert from 'node:assert/strict';
import test from 'node:test';
import { containsFigure } from '../dist/segment-message.js';
import { pick, segment, sellers } from './helpers/seller-texts.mjs';

const buyerLines = (run) => run.data.buyer_lines.join('\n');
const question = /Region context: Which region applies/g;

for (const id of pick(3, 11)) test(`repair 7: B2B in the segment of ${id} is no figure`, async () => {
  const run = await segment(id);
  assert.equal(run.refused, false, run.message);
  assert.match(buyerLines(run), new RegExp(`helps ${sellers[id].segment[0]} `));
});
for (const id of pick(2, 4, 5, 7, 8, 12)) test(`repair 7: nothing is blanked in the message of ${id}`, async () => {
  const run = await segment(id);
  assert.doesNotMatch(run.message, /the (?:outcome|capability|problem) to test|needs review before use/i);
  assert.ok(run.message.toLowerCase().includes(sellers[id].problem.toLowerCase().replace(/\.$/, '')), 'the problem keeps its own figures');
  assert.equal(run.data.held.length, id === 'Seller 04' ? 1 : 0);
});
test('repair 7: an unproved figure in the claim of Seller 04 stays held, and its line is left out', async () => {
  const run = await segment('Seller 04');
  assert.match(sellers['Seller 04'].positioning, /190\+ markets/);
  assert.match(run.data.held[0], /^Workshop claim: remove the figure/);
  assert.doesNotMatch(buyerLines(run), /\d/);
  assert.doesNotMatch(run.message, /agreed workshop claim above/);
  assert.equal(run.data.buyer_lines.length, 3);
});
test('repair 7: a promise with a figure is held in every spelling', () => {
  for (const text of ['cut days to 3', '10x faster', 'save $5', 'USD5m saved', 'R2M saved', '190+ markets', 'twelve days down to one day', 'one working day', 'two to three weeks', 'ten times faster', 'twenty-five percent less', 'one in four calls', 'forty customers cut cost', 'half the cost', 'double your pipeline', 'zero errors', 'a quarter of the cost', 'one-third less', 'a hundred stores']) assert.equal(containsFigure(text), true, text);
  for (const text of ['B2B software companies', 'B2C and D2C brands', 'P2P lenders', 'B2B2C platforms', 'keep one record', 'one platform', 'from day one', 'zero trust access', 'one third-party tool']) assert.equal(containsFigure(text), false, text);
});
test('repair 7: a held outcome leaves out its lines and no stand-in reaches the drafts', async () => {
  const run = await segment('Seller 08', { outcome: 'cut outages by 40%' });
  assert.equal(run.data.held.length, 1);
  assert.equal(run.data.buyer_lines.length, run.data.buyer_lines.filter((line) => !/outcome to test|40%/.test(line)).length);
  assert.ok(run.data.buyer_lines.length >= 1);
  assert.doesNotMatch(run.message.split('## Steps and handoffs')[0], /the outcome to test/);
});

for (const id of pick(1, 2, 4, 7, 8, 9, 10, 12)) test(`repair 8: the result of ${id} is shown with its link and its label`, async () => {
  const run = await segment(id), { result, source } = sellers[id].proof;
  assert.ok(run.message.includes(`Result you supplied, period missing: ${result} Source: ${source}`));
  assert.match(run.message, /- Supply the period actually measured\./);
  assert.doesNotMatch(run.message, /none given for the result|No real customer result|supplied no customer result|No outcome proof/);
  assert.match(run.message, /Unproved value hypothesis\. The result you supplied has no period yet/);
  assert.ok(run.data.buyer_lines.every((line) => line.startsWith('Unproved hypothesis: ')));
  assert.ok(!buyerLines(run).includes(result));
  assert.equal(run.data.proof_status, 'unproved_hypothesis');
});

for (const id of pick(1, 2, 6, 7, 9, 10, 12)) test(`repair 10: the champion that ${id} chose is named`, async () => {
  const { message } = await segment(id), { champion } = sellers[id];
  assert.ok(message.includes(`Champion you chose: ${champion}`));
  assert.ok((message.match(/\*\*For the champion[^\n]*:\*\*/g) || []).length >= 1);
  for (const line of message.match(/\*\*For the champion[^\n]*:\*\*/g)) assert.equal(line, `**For the champion you chose (${champion}):**`);
});

for (const id of pick(4, 5, 6, 7, 12)) test(`repair 15: the region of ${id} is read for the whole map`, async () => {
  assert.equal(((await segment(id)).map.match(question) || []).length, 0);
});
test('repair 15: a map without a region asks for it once', async () => {
  for (const id of pick(1, 2, 3, 8, 9, 10, 11)) assert.equal(((await segment(id)).map.match(question) || []).length, 1, id);
});
