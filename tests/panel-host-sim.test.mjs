import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { before, describe, test } from 'node:test';
import vm from 'node:vm';
import { parseHTML } from 'linkedom';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { BUILD_PROFILE } from '../dist/build-profile.js';
import { createServer } from '../dist/index.js';

const stamp = 'Helix Full Audit view v2 r1 (24 Dec 2026)';
const disconnected = 'Full Audit view loaded. The host has not connected.';
const waiting = 'Connected to the host. Waiting for the tool result.';
const unsupported = 'Result received, but this view version cannot draw it. Read the tool response in the conversation.';
const missing = 'Result received without panel data. Read the tool response in the conversation.';
const args = JSON.parse(readFileSync(new URL('./fixtures/wave2-widgets.json', import.meta.url))).impact_full_audit.normal;

function mount(html, openai) {
  const { document } = parseHTML(html);
  const messages = [], listeners = new Map(), timers = new Set();
  const parent = { postMessage(message) { messages.push(message); } };
  const window = { parent, openai, addEventListener(type, handler) { listeners.set(type, handler); } };
  vm.runInNewContext(document.querySelector('script').textContent, {
    window, document,
    setTimeout(fn) { timers.add(fn); return fn; },
    clearTimeout(fn) { timers.delete(fn); },
  });
  const init = messages.find(m => m.method === 'ui/initialize');
  assert.ok(init);
  function send(message) {
    listeners.get('message')({ source: parent, origin: 'https://host.invalid', data: { jsonrpc: '2.0', ...message } });
  }
  function check(status) {
    const footer = document.querySelector('footer > p:last-child');
    assert.equal(footer.textContent, stamp);
    assert.equal(footer.closest('[hidden]'), null);
    assert.equal(document.getElementById('status').textContent, status);
  }
  return {
    document, check,
    async connect() {
      send({ id: init.id, result: { hostCapabilities: {} } });
      await Promise.resolve();
      assert.ok(messages.some(m => m.method === 'ui/notifications/initialized'));
    },
    async timeout() {
      assert.equal(timers.size, 1);
      for (const callback of timers) callback();
      await Promise.resolve();
      await Promise.resolve();
    },
    input() { send({ method: 'ui/notifications/tool-input', params: { arguments: args } }); },
    result(params) { send({ method: 'ui/notifications/tool-result', params }); },
    globals(globals) { listeners.get('openai:set_globals')({ detail: { globals } }); },
  };
}

// The current profile exposes only the separate chain view.
describe('Full Audit served panel', { skip: BUILD_PROFILE.profile === 'current' }, () => {
  let html, answer, globals;
  before(async () => {
    const server = createServer(), client = new Client({ name: 'panel-host-sim', version: '1' });
    const [a, b] = InMemoryTransport.createLinkedPair();
    await Promise.all([server.connect(a), client.connect(b)]);
    try {
      const panel = await client.readResource({ uri: 'ui://helix/impact-full-audit/v2.html' });
      html = panel.contents[0].text;
      answer = await client.callTool({ name: 'impact_full_audit', arguments: args });
      assert.ok(!answer.isError);
      globals = { toolOutput: answer.structuredContent, toolResponseMetadata: answer._meta };
    } finally {
      await client.close();
      await server.close();
    }
  });
  function checkAnswer(view) {
    view.check('');
    const data = answer._meta?.plainText ? answer._meta : answer.structuredContent;
    assert.equal(view.document.getElementById('title').textContent, 'Impact Full Audit');
    assert.equal(view.document.querySelector('#sections .audit-result h2').textContent, data.positioningAudit.label);
    assert.equal(view.document.querySelectorAll('#sections > section').length, 4);
    assert.equal(view.document.querySelectorAll('#sections .audit-gap').length, data.positioningAudit.gaps.length);
    assert.ok(view.document.querySelector('#sections blockquote').textContent.trim());
  }
  test('initialize, input and actual result draw the audit', async () => {
    const view = mount(html);
    view.check(disconnected);
    await view.connect();
    view.check(waiting);
    view.input();
    view.check(waiting);
    view.result(answer);
    checkAnswer(view);
  });
  test('ChatGPT globals draw the same audit even if initialization times out', async () => {
    const view = mount(html, globals);
    checkAnswer(view);
    await view.timeout();
    checkAnswer(view);
  });
  test('S1 before and after an unanswered handshake', async () => {
    const view = mount(html);
    view.check(disconnected);
    await view.timeout();
    view.check(disconnected);
  });
  test('S2 on a handshake reply, input alone or globals without a result', async () => {
    const view = mount(html);
    await view.connect();
    view.check(waiting);
    const input = mount(html);
    input.input();
    await input.timeout();
    input.check(waiting);
    const chat = mount(html, { toolOutput: null });
    chat.check(waiting);
    chat.globals(globals);
    checkAnswer(chat);
  });
  test('S3 for unrenderable fields in either payload, including a broken section', async () => {
    for (const key of ['_meta', 'structuredContent']) {
      for (const data of [{ plainText: 'only text' }, { sections: null }, { positioningAudit: {} },
                          { plainText: 'bad section', sections: [null] }]) {
        const view = mount(html);
        view.result({ [key]: data, content: [{ type: 'text', text: 'conversation only' }] });
        view.check(unsupported);
        await view.connect();
        view.check(unsupported);
      }
    }
    mount(html, { toolOutput: { plainText: 'only text' } }).check(unsupported);
  });
  test('S4 for a result without panel fields, including a text response', async () => {
    const view = mount(html);
    view.result({ structuredContent: {}, content: [{ type: 'text', text: 'conversation only' }] });
    await view.timeout();
    view.check(missing);
    mount(html, { toolOutput: {} }).check(missing);
  });
  test('input errors keep their own message and the stamp', async () => {
    const view = mount(html);
    view.result({ isError: true });
    await view.connect();
    view.check('The tool reported an input error. Review its text response and correct the inputs.');
  });
});
