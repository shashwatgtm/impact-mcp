import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import { parseHTML } from 'linkedom';
import { createServer } from '../../dist/index.js';
import { BUILD_PROFILE } from '../../dist/build-profile.js';
import { WIDGETS } from '../../dist/widget-registry.js';
import { LEGACY_PANEL_ADDRESSES } from '../../dist/legacy-panel-addresses.js';
import { audit, inputs, message, segment } from './examples.mjs';
import { checkResult } from './contracts.mjs';

function render(html, result, chain) {
  const { window: dom, document } = parseHTML(html);
  const window = {
    addEventListener: dom.addEventListener,
    openai: { toolOutput: result.structuredContent, toolResponseMetadata: result._meta },
  };
  window.parent = window;
  document.body.getBoundingClientRect = () => ({ height: 700 });
  const source = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  vm.runInNewContext(source, { window, document, setTimeout, clearTimeout, console }, { timeout: 2000 });
  const root = document.querySelector(chain ? '#result' : '#sections');
  assert.ok(root.textContent.trim(), 'missing rendered content');
  assert.equal(root.querySelector('script,iframe,img'), null);
  return document;
}

function snapshot(document) {
  // Preserve semantic ids and fixture dates. Only normalize generated references and timestamps.
  return [...document.querySelectorAll('body > header, body > main, body > #status, body > #viewer-controls, body > #full')]
    .map(el => el.outerHTML).join('\n')
    .replace(/\b[a-f0-9]{64}\b/g, 'REFERENCE')
    .replace(/\b\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?Z\b/g, 'TIMESTAMP')
    .replace(/></g, '>\n<') + '\n';
}

async function panel(server, name, variant, uriOverride) {
  const request = (method, params = {}) => server._requestHandlers.get(method)({method, params}, {});
  const tool = (await request('tools/list')).tools.find(t => t.name === name);
  const uri = tool._meta.ui.resourceUri;
  assert.equal(uri, tool._meta['openai/outputTemplate']);
  assert.ok((await request('resources/list')).resources.some(r => r.uri === uri));
  const { contents: [resource] } = await request('resources/read', {uri: uriOverride ?? uri});
  assert.equal(resource.uri, uriOverride ?? uri);
  assert.equal(resource.mimeType, 'text/html;profile=mcp-app');
  const run = async args => {
    const r = await request('tools/call', {name, arguments: args});
    checkResult(tool, args, r, 'success');
    return r;
  };
  const args = structuredClone(inputs[name]);
  if (variant === 'unavailable') args.product_description = 'Which CRM should we buy?';
  if (variant === 'unproved') args.brief.proof = {kind: 'none'};
  const first = await run(args);
  const result = ['message','unproved'].includes(variant) ? await run(message(first)) : first;
  if (name === audit) {
    assert.equal(result.structuredContent.positioningAudit.kind, variant === 'unavailable' ? 'unavailable' : 'positioning-audit');
  }
  if (tool.outputSchema) {
    const copy = structuredClone(result);
    copy.structuredContent.plainText += 'changed';
    assert.throws(() => checkResult(tool, args, copy, 'success'), /widget text mismatch/);
    delete copy.structuredContent.plainText;
    assert.throws(() => checkResult(tool, args, copy, 'success'), /outputSchema/);
  }
  const document = render(resource.text, result, name === segment);
  const file = new URL('./snapshots/' + name + '.' + variant + '.html', import.meta.url);
  const expected = readFileSync(file, 'utf8');
  const verify = () => assert.equal(snapshot(document), expected);
  verify();
  document.querySelector('main').setAttribute('data-tampered', 'true');
  assert.throws(verify, assert.AssertionError);
}

// Exercise dormant registrations without rebuilding files used by concurrent test processes.
function scenario(name, variant, profile, payload = 'meta', alias) {
  test([name, variant, profile, payload, alias ? 'legacy' : 'registered'].join(' '), async () => {
    const original = { ...BUILD_PROFILE };
    Object.assign(BUILD_PROFILE, {profile, payload});
    try {
      const server = createServer();
      try { await panel(server, name, variant, alias); }
      finally { await server.close(); }
    } finally { Object.assign(BUILD_PROFILE, original); }
  });
}

for (const variant of ['map', 'message', 'unproved']) scenario(segment, variant, 'slice');
scenario(audit, 'summary', 'slice');
scenario(audit, 'unavailable', 'slice');
for (const {tool, uri} of LEGACY_PANEL_ADDRESSES) scenario(tool, 'summary', 'slice', 'meta', uri);
for (const name of Object.keys(WIDGETS)) {
  for (const mode of ['meta','full']) scenario(name, name === audit ? 'summary' : 'result', 'wave', mode);
}
