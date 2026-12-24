// Every panel address any IMPACT version served must still draw the current v2 panel for its tool.
// The list comes from PANEL-ALIAS-HISTORY.md (git log -p -S "ui://" over all branches and tags).
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { createServer } from '../dist/index.js';
import { LEGACY_PANEL_ADDRESSES } from '../dist/legacy-panel-addresses.js';
import { WIDGETS } from '../dist/widget-registry.js';
import { randomBytes } from 'node:crypto';

const HISTORY_ALIASES = [
  { tool: 'impact_full_audit', uri: 'ui://helix/positioning/v1.html' },
  { tool: 'impact_full_audit', uri: 'ui://helix-wave2/impact_full_audit.html' },
  { tool: 'impact_full_audit', uri: 'ui://helix-wave3-88383ada2f02/impact_full_audit.html' },
  { tool: 'impact_full_audit', uri: 'ui://helix-wave3-6b8120611bee/impact_full_audit.html' },
  { tool: 'impact_full_audit', uri: 'ui://helix/impact-full-audit/v1.html' },
  { tool: 'impact_full_audit', uri: 'ui://helix-wave3-36c31f41269e/impact_full_audit.html' },
];
const MIME = 'text/html;profile=mcp-app';
let client, current = new Map();

before(async () => {
  const server = createServer();
  client = new Client({ name: 'panel-alias-history', version: '1.0.0' });
  const [serverSide, clientSide] = InMemoryTransport.createLinkedPair();
  await server.connect(serverSide);
  await client.connect(clientSide);
  for (const tool of (await client.listTools()).tools) {
    const uri = tool._meta?.ui?.resourceUri;
    if (uri) current.set(tool.name, { uri, read: await client.readResource({ uri }) });
  }
});
after(async () => client?.close());

test('every alias in the server list is covered by this history test', () => {
  for (const alias of LEGACY_PANEL_ADDRESSES)
    assert.ok(HISTORY_ALIASES.some(a => a.tool === alias.tool && a.uri === alias.uri), `untested alias ${alias.uri}`);
});

for (const alias of HISTORY_ALIASES) {
  test(`${alias.uri} serves the current v2 panel for ${alias.tool}`, async () => {
    const v2 = current.get(alias.tool);
    assert.ok(v2, `${alias.tool} has a current panel`);
    assert.match(v2.uri, /\/v2\.html$/);
    const result = await client.readResource({ uri: alias.uri });
    assert.equal(result.contents.length, 1);
    const [content] = result.contents, [expected] = v2.read.contents;
    assert.equal(content.uri, alias.uri);
    assert.equal(content.mimeType, MIME);
    assert.equal(expected.mimeType, MIME);
    assert.equal(content.text, expected.text);
    assert.deepEqual(content._meta, expected._meta);
  });
}

// Watcher R, T-239: serve wave3 addresses by a strict pattern, since each deploy computed its own build hash.
// Watcher R, T-244: the all zero hash is a valid shaped address and is not special cased.
// The 35 candidates come from REVIEW-PANEL-ALIAS-HISTORY-20261224.md (IMPACT review da320b96), finding 1.
const REVIEW_CANDIDATE_HASHES = [
  'f3bc2ea9507c', '9f6a9279146e', '4e87300a8020', '5bf6866e5e0e', '4abec868141c', '4317b7f1c9ac', '97f6bceee518',
  '68d18aa7ccc1', 'f166d12d8c05', 'f6670d48869c', '34cf493f5fdb', '689fec1b078a', '3e47ac2ed07e', 'a1ad7b57e811',
  '07b8f8a6b5b2', '948e61c21063', 'c1cbb67b2ebc', 'f977232c64e3', '16fbca4383a0', '0a772f691b29', '9bd9bd93aacb',
  'a5c6b2e273e8', 'e41378d5e225', 'aae311ce556f', '6ee51003e70b', 'bd2812e07307', '0be743bf452a', '03c8d930c730',
  'a5d12947969c', '87478461a36e', 'f78bee253e93', 'cf598a288448', '5a7edf9c1c9d', '0894973c98e4', 'e79ce931e05f',
];
const wave3 = (hash, tool) => `ui://helix-wave3-${hash}/${tool}.html`;
const panelTools = () => [...current.keys()].filter(name => Object.hasOwn(WIDGETS, name));

async function assertServesCurrent(uri, tool) {
  const v2 = current.get(tool);
  const result = await client.readResource({ uri });
  assert.equal(result.contents.length, 1);
  const [content] = result.contents, [expected] = v2.read.contents;
  assert.equal(content.uri, uri);
  assert.equal(content.mimeType, MIME);
  assert.equal(content.text, expected.text);
  assert.deepEqual(content._meta, expected._meta);
}
async function assertUnknown(uri) {
  await assert.rejects(client.readResource({ uri }), err => err.code === -32602 && /Unknown result resource/.test(err.message), uri);
}

test('the review lists 35 distinct candidate hashes', () => assert.equal(new Set(REVIEW_CANDIDATE_HASHES).size, 35));

test('a random valid 12 hex hash serves each panel tool its current view', async () => {
  assert.ok(panelTools().length >= 1);
  for (const tool of panelTools()) await assertServesCurrent(wave3(randomBytes(6).toString('hex'), tool), tool);
});

test('pattern addresses are never listed in resources/list', async () => {
  const listed = (await client.listResources()).resources.map(r => r.uri);
  assert.equal(listed.filter(uri => uri.startsWith('ui://helix-wave3-')).length, 0);
});

test('near misses of the wave3 pattern get the normal unknown resource error', async () => {
  const hash = randomBytes(6).toString('hex');
  const noPanel = ['impact_identify_champions', 'impact_get_framework', 'impact_build_segment_message', 'not_a_tool']
    .filter(name => !panelTools().includes(name));
  for (const tool of panelTools()) {
    for (const uri of [
      wave3(hash.slice(0, 11), tool),
      wave3(hash + 'a', tool),
      wave3('ABCDEF012345', tool),
      wave3(hash.slice(0, 11) + 'A', tool),
      `ui://helix-wave2-${hash}/${tool}.html`,
      `ui://helix-wave3-${hash}/../${tool}.html`,
      `ui://helix-wave3-${hash}/../../helix/impact-full-audit/v2.html`,
      `ui://helix-wave3-${hash}/%2e%2e/${tool}.html`,
      `ui://helix-wave3-${hash}/extra/${tool}.html`,
      `ui://helix-wave3-${hash}/${tool}.html/extra`,
      `${wave3(hash, tool)}?v=1`,
      `${wave3(hash, tool)}\n`,
    ]) await assertUnknown(uri);
  }
  for (const tool of noPanel) await assertUnknown(wave3(hash, tool));
});

for (const hash of REVIEW_CANDIDATE_HASHES) {
  test(`review candidate ${wave3(hash, 'impact_full_audit')} serves the current v2 panel`, async () => {
    await assertServesCurrent(wave3(hash, 'impact_full_audit'), 'impact_full_audit');
  });
}
