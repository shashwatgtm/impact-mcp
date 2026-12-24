import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { BUILD_PROFILE } from '../dist/build-profile.js';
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
    { method: 'resources/read', uri: 'invalid', app: 'chatgpt' },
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

test('an internal error logs one fixed line with only the class, code and route', async t => {
  const { logError } = await import('../netlify/lib/error-log.mjs');
  const lines = [];
  for (const method of ['log', 'error', 'warn', 'info', 'debug']) {
    t.mock.method(console, method, (...args) => lines.push([method, ...args]));
  }
  const body = new ReadableStream({ start(controller) { controller.error(new TypeError('body failed ' + marker)); } });
  const response = await handler(new Request('https://host.invalid/mcp', {
    method: 'POST', body, duplex: 'half',
    headers: { 'content-type': 'application/json', 'user-agent': 'ChatGPT ' + marker },
  }));
  assert.equal(response.status, 500);
  logError(Object.assign(new Error('bad input ' + marker), { code: -32602 }), 'mcp');
  logError(Object.assign(new RangeError(marker), { code: 'ERR ' + marker }), 'mcp');
  logError({ name: marker, code: marker }, 'mcp');
  assert.deepEqual(lines, [
    ['error', 'helix-mcp error ' + JSON.stringify({ class: 'TypeError', route: 'mcp' })],
    ['error', 'helix-mcp error ' + JSON.stringify({ class: 'Error', code: -32602, route: 'mcp' })],
    ['error', 'helix-mcp error ' + JSON.stringify({ class: 'RangeError', route: 'mcp' })],
    ['error', 'helix-mcp error ' + JSON.stringify({ class: 'Error', route: 'mcp' })],
  ]);
  assert.ok(!JSON.stringify(lines).includes(marker));
});

test('a resources/read address is logged only in address form', async t => {
  const lines = [];
  for (const method of ['log', 'error', 'warn', 'info', 'debug']) {
    t.mock.method(console, method, (...args) => lines.push([method, ...args]));
  }
  const legacy = 'ui://helix-wave3-6b8120611bee/impact_full_audit.html';
  const read = await request('resources/read', { uri: legacy });
  // 37632d3 logs valid address forms even when 1fa45a1 disables the panel.
  if (BUILD_PROFILE.profile === 'current') {
    assert.deepEqual(read.error, { code: -32602, message: 'MCP error -32602: Unknown result resource' });
  } else {
    assert.equal(read.result.contents[0].uri, legacy);
  }
  for (const bad of ['ui://helix/' + marker + ' free text', 'ui://helix/results/v2.html\n' + marker, 'https://example.com/' + marker, '', 42]) {
    await request('resources/read', { uri: bad });
  }
  await request('resources/read', {});
  const line = uri => ['log', 'helix-mcp ' + JSON.stringify({ method: 'resources/read', uri, app: 'chatgpt' })];
  assert.deepEqual(lines.filter(([kind]) => kind === 'log'), [line(legacy), ...Array(6).fill(line('invalid'))]);
  assert.ok(!JSON.stringify(lines).includes(marker));
});
