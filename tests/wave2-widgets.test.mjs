import {BUILD_PROFILE} from '../dist/build-profile.js';
import test from 'node:test';import assert from 'node:assert/strict';import {parseSections,splitRow,widgetPayload} from '../dist/widget-model.js';import {WIDGET_HTML} from '../dist/widget-document.js';import {WIDGETS} from '../dist/widget-registry.js';
import {Client} from '@modelcontextprotocol/sdk/client/index.js';import {InMemoryTransport} from '@modelcontextprotocol/sdk/inMemory.js';
const entry=process.env.WAVE_SERVER_ENTRY||'index';const mod=await import(`../dist/${entry}.js`);const createServer=mod.createServer??mod.default?.createServer;
test('presentation parser retains text, tables, empty values and escaped pipes without recalculating',()=>{const text='# Review\nEvidence incomplete\n\n| Measure | Value |\n| --- | --- |\n| Retention | 40% |\n| Unknown | |\n| A\\|B | not supplied |\n';const p=widgetPayload('test','Test result',text);assert.equal(p.plainText,text);assert.equal(p.sections[0].tables[0].rows[0][1],'40%');assert.equal(p.sections[0].tables[0].rows[1][1],'');assert.deepEqual(splitRow('| A\\|B | C |'),['A\\|B','C']);assert.doesNotMatch(JSON.stringify(p),/healthy|recommended|probability/);});
test('weak and hostile source results remain data with a visible complete fallback',()=>{const text='## Missing facts\nNo baseline supplied. <script>alert(1)</script>\n';const p=widgetPayload('x','Result',text);assert.equal(p.plainText,text);assert.match(p.sections[0].body,/<script>/);assert.doesNotMatch(WIDGET_HTML,/innerHTML|eval\(|localStorage|sessionStorage|document\.cookie|fetch\(/);assert.match(WIDGET_HTML,/textContent/);assert.match(WIDGET_HTML,/event\.source\s*!==\s*window\.parent/);assert.match(WIDGET_HTML,/ui\/notifications\/tool-result/);assert.match(WIDGET_HTML,/ui\/initialize/);assert.match(WIDGET_HTML,/word-break:\s*normal/);});
test('metadata and resources over local MCP preserve names and input schemas', async () => {
  const server = createServer();
  const client = new Client({name: 'wave-widget-test', version: 'test'});
  const [a, b] = InMemoryTransport.createLinkedPair();
  await Promise.all([server.connect(a), client.connect(b)]);
  try {
    const tools = (await client.listTools()).tools;
    const selected = Object.keys(WIDGETS).filter(name => BUILD_PROFILE.profile === 'wave' ||
      (BUILD_PROFILE.profile === 'slice' && ['tam_sam_som_calculator', 'impact_full_audit'].includes(name)));
    const resources = (await client.listResources()).resources.map(r => r.uri);
    const chain = 'ui://helix/results/chains/v1.html';
    if (!selected.length) {
      assert.deepEqual(resources, [chain]);
      assert.equal(tools.filter(t => t.name !== 'impact_build_segment_message' && t._meta?.ui?.resourceUri).length, 0);
      return;
    }
    assert.equal(resources.filter(uri => uri !== chain).length, selected.length);
    for (const name of selected) {
      const t = tools.find(t => t.name === name);
      assert.ok(t, name);
      const uri = t._meta.ui.resourceUri;
      assert.equal(t._meta['openai/outputTemplate'], uri);
      assert.ok(resources.includes(uri));
      const {contents: [panel]} = await client.readResource({uri});
      assert.equal(panel.uri, uri);
      assert.equal(panel.mimeType, 'text/html;profile=mcp-app');
      assert.equal(panel.text, WIDGET_HTML);
      assert.deepEqual(panel._meta.ui.csp, {connectDomains: [], resourceDomains: []});
      if (name === 'impact_full_audit') {
        assert.equal(uri, 'ui://helix/impact-full-audit/v2.html');
        const legacy = 'ui://helix-wave3-6b8120611bee/impact_full_audit.html';
        for (const address of ['ui://helix/impact-full-audit/v1.html', legacy]) {
          assert.ok(!resources.includes(address));
          const alias = await client.readResource({uri: address});
          assert.deepEqual(alias.contents, [{...panel, uri: address}]);
        }
        // Watcher R, T-239: wave3 addresses follow a strict pattern. T-244: the all zero hash is a valid shaped address, not a special case.
        for (const nearMiss of [legacy.replace('6b8120611bee', '6b8120611be'), legacy.replace('6b8120611bee', '6B8120611BEE')])
          await assert.rejects(client.readResource({uri: nearMiss}), {code: -32602});
        const zero = legacy.replace('6b8120611bee', '000000000000');
        assert.deepEqual((await client.readResource({uri: zero})).contents, [{...panel, uri: zero}], 'all zero hash serves the v2 panel by design');
      } else {
        assert.match(uri, new RegExp(`^ui://helix-wave3-[a-f0-9]{12}/${name}\\.html$`));
      }
    }
    await assert.rejects(() => client.readResource({uri: 'ui://helix-wave2/unknown.html'}));
  } finally {
    await client.close();
    await server.close();
  }
});

import {createHash} from 'node:crypto';
test('embedded script and style match their declared CSP hashes',()=>{for(const tag of ['script','style']){const body=WIDGET_HTML.match(new RegExp('<'+tag+'>([\\s\\S]*?)</'+tag+'>'))?.[1];assert.ok(body);const digest=createHash('sha256').update(body).digest('base64');assert.ok(WIDGET_HTML.includes(tag+"-src 'sha256-"+digest+"'"));}assert.match(WIDGET_HTML,/connect-src 'none'/);assert.match(WIDGET_HTML,/SIL OPEN FONT LICENSE/);});
