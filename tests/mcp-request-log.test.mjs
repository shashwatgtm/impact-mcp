import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import handler from '../netlify/functions/mcp.mjs';

const marker = randomUUID();
async function request(method, params) {
  const response = await handler(new Request('http://localhost/mcp', {
    method: 'POST',
    headers: {
      'content-type': 'application/json', accept: 'application/json, text/event-stream',
      'user-agent': 'ChatGPT/' + marker, 'mcp-session-id': marker, 'x-forwarded-for': '192.0.2.1',
    },
    body: JSON.stringify({ jsonrpc: '2.0', id: marker, method, params }),
  }));
  return response.json();
}

test('log exactly one safe line per parsed request', async t => {
  const lines = [];
  for (const method of ['log', 'error', 'warn', 'info']) {
    t.mock.method(console, method, (...args) => lines.push([method, ...args]));
  }
  const name = 'impact_get_framework', uri = 'ui://helix/results/chains/v1.html';
  const call = await request('tools/call', { name, arguments: { note: marker }, uri: marker });
  assert.ok(call.result && !call.result.isError);
  assert.equal(lines.length, 1);
  const read = await request('resources/read', { uri, name });
  assert.equal(read.result.contents[0].uri, uri);
  assert.equal(lines.length, 2);
  await request('tools/call', { name: marker });
  await request('resources/read', { uri: 'x'.repeat(200) + marker });
  await request(marker, {});
  assert.ok(!JSON.stringify(lines).includes(marker));
  assert.deepEqual(lines, [
    { method: 'tools/call', tool: name, app: 'chatgpt' },
    { method: 'resources/read', uri, app: 'chatgpt' },
    { method: 'tools/call', app: 'chatgpt' },
    { method: 'resources/read', uri: 'x'.repeat(200), app: 'chatgpt' },
    { method: 'unknown', app: 'chatgpt' },
  ].map(entry => ['log', 'helix-mcp ' + JSON.stringify(entry)]));
});

test('a broken console does not change the tool response', async t => {
  const params = { name: 'impact_get_framework', arguments: {} };
  const log = t.mock.method(console, 'log', () => {});
  const expected = await request('tools/call', params);
  assert.ok(expected.result && !expected.result.isError);
  log.mock.mockImplementation(() => { throw new Error('unavailable'); });
  assert.deepEqual(await request('tools/call', params), expected);
});
