import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import handler from '../netlify/functions/mcp.mjs';
import { rpc } from './p1-regions-cases.mjs';
import { expectedHandoffInventory, segmentToolName } from './helpers/segment-handoff-inventory.mjs';

test('only the seven seller handoff descriptions differ from the December 1 inventory', async () => {
  const archived = JSON.parse(readFileSync(new URL('../docs/live-tools-list-20261201.json', import.meta.url))).result;
  const current = await rpc(handler, 'tools/list');
  assert.deepEqual(current, expectedHandoffInventory());

  // Restore exactly the seven text fields in a copy. Any change to types,
  // required fields, other descriptions or another tool must still fail.
  const compare = structuredClone(current);
  const segment = inventory => inventory.tools.find(tool => tool.name === segmentToolName);
  const before = segment(archived);
  const after = segment(compare);
  const original = before.inputSchema.properties;
  const fields = after.inputSchema.properties;
  const pairs = [
    [before, after],
    [original.stage, fields.stage],
    [original.choices, fields.choices],
    ...['confirmed', 'champion', 'champion_segment', 'alternative'].map(key =>
      [original.choices.properties[key], fields.choices.properties[key]]),
  ];
  for (const [oldField, newField] of pairs) {
    assert.notEqual(newField.description, oldField.description);
    newField.description = oldField.description;
  }
  assert.deepEqual(compare, archived);
});
