import assert from 'node:assert/strict';
import test from 'node:test';
import { all, answer, pick, segment, sellers } from './helpers/seller-texts.mjs';

const champion = (text) => /\*\*For the champion \(([^\n]+)\):\*\*/.exec(text)?.[1];
const role = (text) => /\*\*Most Likely Role\*\*: ([^\n]+)/.exec(text)[1];
const matrix = (text) => text.split('## Value Quantification Matrix')[1].split('## ')[0].split('\n').filter((line) => line.startsWith('| ')).slice(2);

const HEADS = { 'Seller 02': 'Head of IT', 'Seller 03': 'Head of professional services', 'Seller 05': 'Head of HR or People Operations', 'Seller 09': 'Head of communication and localization', 'Seller 11': 'Head of sales development' };
for (const [id, head] of Object.entries(HEADS)) test(`repair 12: ${id} hears about the team it named`, async () => {
  assert.equal(champion(await answer(id, 'value')), head);
  assert.equal(champion(await answer(id, 'message')), head);
});
test('repair 12: Seller 10 names no team, so its role stays general', async () => {
  assert.equal(champion(await answer('Seller 10', 'message')), 'department head who feels the daily problem');
});
test('repair 12: a team the list knows keeps its known title', async () => {
  for (const [buyers, title] of [['finance teams at retailers', 'Finance Controller or Head of Billing Operations'], ['marketing and product teams at retailers', 'Head of Marketing or Demand Generation']]) {
    assert.equal(champion(await answer('Seller 03', 'value', { target_customer: buyers })), title);
  }
});

test('repair 13: the team that Seller 11 named gives the signer and the measures of an AI native product', async () => {
  for (const tool of ['value', 'message']) {
    const text = await answer('Seller 11', tool);
    assert.match(text, /\*\*For the economic buyer \(Chief Revenue Officer\):\*\*/);
    assert.match(text, /win rate/);
  }
});
test('repair 13: warehouse management software is read as the warehouse trade for Seller 12', async () => {
  for (const tool of ['value', 'message']) {
    const text = await answer('Seller 12', tool);
    assert.equal(champion(text), 'head of warehouse or fulfilment operations');
    assert.match(text, /order accuracy/);
  }
});

for (const id of pick(3, 6, 7, 9, 10)) test(`repair 14: a result of ${id} stands beside a measure only when they share a word`, async () => {
  const rows = matrix(await answer(id, 'value'));
  const stems = (text) => new Set((text.toLowerCase().match(/[a-z]{4,}/g) || []).map((word) => word.slice(0, 5)));
  for (const row of rows) {
    const [, measure, said] = row.split('|').map((cell) => cell.trim());
    if (/^(?:Your stated outcome|Result you supplied)$/.test(measure)) continue;
    assert.ok([...stems(measure)].some((word) => stems(said).has(word)), row);
  }
  for (const result of sellers[id].results.split('; ')) assert.ok(rows.some((row) => row.includes(result.split(',')[0].split(':')[0])), result);
});

const WRONG = { 'Seller 02': /HR|CHRO|time to hire/, 'Seller 03': /Head of Operations|COO or the business owner|adoption across teams/, 'Seller 05': /Head of Operations|\(COO\)|cost per transaction handled/, 'Seller 09': /Modernization|applications moved per wave/ };
for (const [id, wrong] of Object.entries(WRONG)) test(`repair 16: one word no longer picks the people of ${id}`, async () => {
  for (const tool of ['champions', 'value', 'message', 'audit']) assert.doesNotMatch(await answer(id, tool), wrong, tool);
});
test('repair 16: two different words of a problem still name its team', async () => {
  assert.match(role(await answer('Seller 05', 'champions')), /^Head of HR or People Operations/);
  assert.match(role(await answer('Seller 11', 'champions')), /^Head of Sales Operations or Revenue Operations/);
});

for (const id of pick(3, 6, 8, 10)) test(`repair 17: ${id} gets no notice of another trade`, async () => {
  for (const tool of ['champions', 'market', 'execution', 'audit']) assert.doesNotMatch(await answer(id, tool), /Sector conflict/, tool);
});
test('repair 17: a text that names a different trade still gives the notice', async () => {
  assert.match(await answer('Seller 03', 'champions', { product_description: 'Developer tools for version control and automated testing' }), /Sector conflict:\*\* You selected SaaS, but the description reads as Software/);
  assert.match(await answer('Seller 03', 'champions', { product_description: 'We are not a SaaS vendor.' }), /explicitly excludes that sector/);
});

for (const id of pick(5, 6, 12)) test(`repair 19: the value of ${id} is not framed for finance or a support centre`, async () => {
  assert.doesNotMatch(await answer(id, 'value'), /## (?:Finance|Operational) framing/);
});
test('repair 19: finance people and support teams keep their framing', async () => {
  assert.match(await answer('Seller 06', 'value', { target_customer: 'chief financial officers at utilities' }), /## Finance framing/);
  assert.match(await answer('Seller 06', 'value', { target_customer: 'heads of customer support at utilities' }), /## Operational framing/);
});

for (const id of pick(3, 12)) test(`repair 20: "real time" alone answers no weakness of ${id}`, async () => {
  const leads = (await answer(id, 'alternatives')).split('\n').filter((line) => line.startsWith('- Where you can lead:'));
  for (const line of leads) assert.doesNotMatch(line, /Real-time .*(?:slowing down|slower processing)/);
});
test('repair 20: a direct opposite still counts', async () => {
  assert.match(await answer('Seller 03', 'alternatives'), /Agents that convert SOWs into project plans automatically" \(your words\) is a hypothesis to test against the weakness you reported \("Spreadsheets: require constant manual effort"\)/);
});

test('every segment map still names a role for each seller', async () => {
  for (const id of all) assert.ok(role((await segment(id)).map).length > 3, id);
});
