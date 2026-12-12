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

test('the segment page links the author to the organisation definition', async () => {
  const { readFileSync } = await import('node:fs');
  const html = readFileSync(new URL('../public/tools/build-segment-message/index.html', import.meta.url), 'utf8');
  const entities = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(([, data]) => JSON.parse(data)).flatMap(item => item['@graph'] ?? [item]);
  const app = entities.find(item => item['@type'] === 'WebApplication');
  const organisation = entities.find(item => item['@type'] === 'Organization');
  assert.equal(app.author['@type'], 'Person');
  assert.ok(app.author.jobTitle);
  assert.ok(organisation['@id']);
  assert.equal(app.author.worksFor['@id'], organisation['@id']);
});
