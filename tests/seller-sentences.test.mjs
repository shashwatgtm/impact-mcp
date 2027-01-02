import assert from 'node:assert/strict';
import test from 'node:test';
import { all, answer, pick, segment, sellers } from './helpers/seller-texts.mjs';

const TOOLS = ['champions', 'alternatives', 'value', 'market', 'message', 'execution', 'audit'];

for (const id of all) {
  test(`repair 1: the closing section uses the words of ${id}, no stand-ins`, async () => {
    for (const tool of TOOLS) {
      const text = await answer(id, tool);
      const closing = text.slice(text.indexOf('## Reading the answer'));
      assert.doesNotMatch(closing, /"the (?:stated|supplied|proposed|unsupported) [a-z ]+"|the supplied (?:product|sector)|the proposed buyer|the unstated |the displayed /, tool);
      assert.ok((closing.match(/^(?:Founder|CEO|CMO|CRO|Demand generation head): /gm) || []).length === 5, tool);
    }
  });
  test(`repair 2: the alternatives answer for ${id} opens with a name`, async () => {
    const opening = (text) => text.split('## In short')[1].trim().split(' is mapped against')[0];
    const names = [sellers[id].name, `${sellers[id].name} Translator`];
    assert.ok([...names, 'Your product'].includes(opening(await answer(id, 'alternatives'))));
    assert.doesNotMatch(await answer(id, 'market'), /[a-z] Your product/);
    assert.ok(names.includes(opening((await segment(id)).map)));
  });
  test(`repair 3: doing nothing is no named competitor for ${id}`, async () => {
    const { map } = await segment(id);
    assert.match(map, /### Against Doing nothing\n\*\*Doing nothing\*\*\n- What you told us about them: a way your buyers cope today/);
    assert.match(map, /is mapped against [12] (?:competitors?|alternatives?) you (?:named|described) and \d ways? your buyers cope/);
  });
  test(`repair 4: the audit gives ${id} one sentence to use`, async () => {
    const draft = (await answer(id, 'audit')).split('## Recommended Positioning')[1].split('###')[0];
    const lines = draft.split('\n').filter((line) => line.startsWith('> '));
    assert.equal(lines.length, 1);
    assert.match(lines[0], /^> For [^"*]+, [^"*]+; unlike [^"*]+, it [^"*]+[^.]\.$/);
    assert.match(draft, /^- Difference described: ".+Use this claim only if you can support it\.$/m);
  });
}

const VERB = '(?:act|book|connect|enforce|focus|fulfil|keep|map|rank|route|see|unify)';
for (const id of pick(1, 2, 4, 6, 8, 9, 10, 11, 12)) test(`repair 6: no two verbs collide for ${id}`, async () => {
  const texts = [await answer(id, 'message'), await answer(id, 'execution'), await answer(id, 'value'), (await segment(id)).message];
  for (const text of texts) {
    assert.doesNotMatch(text, new RegExp(`\\b(?:offers|delivers|get) ${VERB} `));
    assert.doesNotMatch(text, /\bcan better service\b/);
  }
});
test('repair 6: the segment message uses the same verb check as the message tool', async () => {
  const line = (await segment('Seller 01', { outcome: 'run payroll and hiring from one record' })).data.buyer_lines;
  assert.ok(line.every((text) => !text.includes('reach this result')));
});
test('repair 6: a noun that looks like one of the new verbs stays a noun', async () => {
  for (const capability of ['map data for every region', 'book value reports', 'focus groups']) {
    assert.match(await answer('Seller 08', 'message', { differentiation: capability }), new RegExp(`offers ${capability}`));
  }
});

// The problem text of these sellers is from their own pages.
for (const id of pick(2, 3, 4, 7, 8, 10, 12)) test(`repair 9: the need of ${id} is never stated as something else`, async () => {
  const wish = await answer(id, 'message'), problem = await answer(id, 'message', { customer_need: sellers[id].problem });
  assert.match(wish, new RegExp(`Their need, in your words: ${sellers[id].need}\\.`));
  assert.match(wish, new RegExp(`"Do you need to ${sellers[id].need}\\?"`));
  assert.ok(!wish.includes(`They ${sellers[id].need}`));
  assert.doesNotMatch(problem, /struggl(?:e|ing) with (?:each new market added|too many contractors finish|heavy reliance|nearly 1 in 4)/);
});
test('repair 9: a list in the question is quoted to its end', async () => {
  const text = await answer('Seller 12', 'message', { customer_need: sellers['Seller 12'].problem });
  assert.match(text, /Does this sound familiar: heavy reliance on manual processes across inbound, picking, packing, and shipping resulted in /);
});
test('repair 9: a clear pain is still said as what buyers do', async () => {
  assert.match(await answer('Seller 10', 'message', { customer_need: 'lose days chasing paperwork' }), /They lose days chasing paperwork\./);
});

for (const id of pick(1, 3, 4, 5, 8, 10, 12)) test(`repair 11: the next step for ${id} is one step`, async () => {
  const text = await answer(id, 'execution');
  assert.match(text, /The next step is a demo\./);
  assert.doesNotMatch(text, /demo or talk to us/);
});
for (const id of pick(2, 5, 7, 9)) test(`repair 18: one full stop ends the quoted sentence of ${id}`, async () => {
  for (const text of [await answer(id, 'champions'), (await segment(id)).map]) assert.doesNotMatch(text, /[a-z]\.\.(?!\.)/);
});
