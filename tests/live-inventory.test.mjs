import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import handler from '../netlify/functions/mcp.mjs';
import { rpc } from './p1-regions-cases.mjs';
import { expectedHandoffInventory } from './helpers/segment-handoff-inventory.mjs';

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8');
const snapshot = JSON.parse(read('docs/live-tools-list-20261212.json'));
const sha256 = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');

test('the December inventory matches the archived tools with the seller handoff', async () => {
  const inventory = await rpc(handler, 'tools/list');
  assert.deepEqual(inventory, expectedHandoffInventory());
  assert.equal(inventory.tools.length, 9);
  assert.deepEqual(inventory.tools.map(tool => ({ name: tool.name, sha256: sha256(tool) })), snapshot.tools);
  assert.equal(sha256(inventory), snapshot.sha256);
});

test('every listed tool has a canonical page in the sitemap', () => {
  const map = read('public/sitemap.xml');
  const paths = snapshot.tools.map(({ name }) => name === 'impact_build_segment_message'
    ? 'build-segment-message' : name.replaceAll('_', '-'));
  assert.equal(new Set(paths).size, 9);
  for (const path of ['', 'docs/', ...paths.map(path => path + '/')]) {
    const file = path && path !== 'docs/' ? 'tools/' + path : path;
    const url = 'https://gtmhelix.com/tools/impact/' + path;
    assert.ok(read('public/' + file + 'index.html').includes('rel="canonical" href="' + url + '"'), path);
    assert.ok(map.includes('<loc>' + url + '</loc>'), path);
  }
});

test('all three message examples retain the lowercase article after a comma', () => {
  const page = read('public/tools/impact-craft-message/index.html');
  assert.equal(page.match(/, the platform offers/g)?.length, 3);
  assert.doesNotMatch(page, /, The platform offers/);
});
