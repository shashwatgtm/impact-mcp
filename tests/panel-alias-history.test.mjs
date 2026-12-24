// Every panel address any IMPACT version served must still draw the current v2 panel for its tool.
// The list comes from PANEL-ALIAS-HISTORY.md (git log -p -S "ui://" over all branches and tags).
import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { createServer } from '../dist/index.js';
import { LEGACY_PANEL_ADDRESSES } from '../dist/legacy-panel-addresses.js';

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
