import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { after, before, mock, test } from 'node:test';
import { call, fixture, rpc } from './helpers/field-evals.mjs';

// Hash the entire serialized MCP result, including structured content and metadata.
const baseline = fixture('tool-faults-baseline.json');
const digest = result => createHash('sha256').update(JSON.stringify(result)).digest('hex');
const cases = fixture('round5-reader-cases.json').filter(({ tool }) => tool !== 'impact_full_audit');
const segmentTool = 'impact_build_segment_message';

before(() => mock.timers.enable({ apis: ['Date'], now: Date.parse(baseline.clock) }));
after(() => mock.timers.reset());

test('complete tool definitions match the sync branch and every other tool has a baseline', async () => {
  const list = await rpc('tools/list');
  assert.equal(digest(list), baseline.toolsListSha256, baseline.base);
  assert.deepEqual([...cases.map(({ tool }) => tool), segmentTool].sort(), list.tools.map(({ name }) => name).filter(name => name !== 'impact_full_audit').sort());
});

for (const { tool, args } of cases) {
  test(`${tool} returns the same bytes as the sync branch`, async () => {
    assert.equal(digest(await call(tool, args)), baseline.resultSha256[tool], baseline.base);
  });
}

test('both stages of the segment message tool return the same bytes as the sync branch', async () => {
  const brief = fixture('segment-message-known.json');
  const map = await call(segmentTool, { stage: 'map', brief });
  assert.equal(digest(map), baseline.resultSha256[`${segmentTool}:map`], baseline.base);
  const choices = { confirmed: true, champion: 'Security lead', champion_segment: brief.segments[0], alternative: brief.alternatives[0] };
  const message = await call(segmentTool, { stage: 'message', brief, choices, review_receipt: map.structuredContent.review_receipt });
  assert.equal(digest(message), baseline.resultSha256[`${segmentTool}:message`], baseline.base);
});
