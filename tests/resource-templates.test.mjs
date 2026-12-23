import test from 'node:test';
import assert from 'node:assert/strict';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { ListResourceTemplatesRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { createServer } from '../dist/index.js';
import { composeResources } from '../dist/resource-handlers.js';
import handler from '../netlify/functions/mcp.mjs';

async function templates(server) {
  const client = new Client({ name: 'resource-discovery', version: '1' });
  const [a, b] = InMemoryTransport.createLinkedPair();
  try {
    await Promise.all([server.connect(a), client.connect(b)]);
    return await client.listResourceTemplates();
  } finally {
    await client.close();
    await server.close();
  }
}

test('compiled and hosted discovery return an empty template list', async () => {
  const response = await handler(new Request('https://local.invalid/mcp', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'resources/templates/list', params: {} }),
  }));
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.error, undefined);
  assert.deepEqual(body.result, { resourceTemplates: [] });
  assert.deepEqual(await templates(createServer()), body.result);
});

test('the discovery fallback preserves a registered template provider', async () => {
  const server = new Server({ name: 'provider', version: '1' }, { capabilities: { resources: {} } });
  const resourceTemplates = [{ name: 'example', uriTemplate: 'ui://example/{id}' }];
  server.setRequestHandler(ListResourceTemplatesRequestSchema, async () => ({ resourceTemplates }));
  composeResources(server, async () => ({ resources: [] }), async () => ({ contents: [] }));
  assert.deepEqual(await templates(server), { resourceTemplates });
});

test('the registry includes both the local and hosted transports', async () => {
  const { readFileSync } = await import('node:fs');
  const manifest = JSON.parse(readFileSync(new URL('../server.json', import.meta.url)));
  assert.equal(manifest.packages[0].transport.type, 'stdio');
  assert.deepEqual(manifest.remotes, [{ type: 'streamable-http', url: 'https://impact.gtmhelix.com/mcp' }]);
});

test('production lock pins patched Hono, Node server, cross-spawn and semver', async () => {
  const { readFileSync } = await import('node:fs');
  const { packages } = JSON.parse(readFileSync(new URL('../package-lock.json', import.meta.url)));
  const version = name => packages['node_modules/' + name].version;
  const [major, minor, patch] = version('hono').split('.').map(Number);
  assert.ok(major === 4 && (minor > 13 || (minor === 13 && patch >= 26)), version('hono'));
  assert.equal(version('@hono/node-server'), '2.1.11');
  assert.equal(version('cross-spawn'), '7.1.2');
  const [semverMajor, semverMinor, semverPatch] = version('semver').split('.').map(Number);
  assert.ok(semverMajor === 7 && (semverMinor > 8 || (semverMinor === 8 && semverPatch >= 6)), version('semver'));
});
