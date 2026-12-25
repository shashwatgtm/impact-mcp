import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BUILD_PROFILE } from '../dist/build-profile.js';
import { createServer } from '../dist/index.js';

const read = path => readFileSync(path, 'utf8');

test('M1 wave listings keep the reviewed addresses across document rebuilds', async () => {
  const original = {...BUILD_PROFILE};
  try {
    for (const [payload, domainEnabled, id, previous] of [
      ['meta', false, '1dc5523889b3', 'b4a62b462ade'], ['meta', true, 'c4fdd52d4214', '96b9fd6a43b2'],
      ['full', false, '3354fb8423d8', 'f6fe342d9393'], ['full', true, '9c248485d127', '7a70196fade7'],
    ]) {
      Object.assign(BUILD_PROFILE, {profile:'wave', payload, domainEnabled, buildHash:'123456789abc'});
      const server = createServer();
      const call = (method, params = {}) => server._requestHandlers.get(method)({method, params}, {});
      try {
        const {tools} = await call('tools/list');
        const {resources} = await call('resources/list');
        for (const name of ['impact_identify_champions', 'impact_map_alternatives', 'impact_anchor_market']) {
          const uri = 'ui://helix-wave3-' + id + '/' + name + '.html';
          const meta = tools.find(t => t.name === name)._meta;
          assert.equal(meta.ui.resourceUri, uri);
          assert.equal(meta['openai/outputTemplate'], uri);
          assert.ok(resources.some(r => r.uri === uri));
          const [panel] = (await call('resources/read', {uri})).contents;
          for (const alias of ['6467ddcfacf7', previous]) {
            const legacy = uri.replace(id, alias);
            assert.deepEqual((await call('resources/read', {uri:legacy})).contents, [{...panel, uri:legacy}]);
          }
        }
      } finally {
        await server.close();
      }
    }
  } finally {
    Object.assign(BUILD_PROFILE, original);
  }
});

test('m1 README distinguishes the default and committed builds', () => {
  const doc = read('README.md');
  assert.match(doc, /plain `npm run build` selects `current`/i);
  assert.ok(doc.includes('python3 scripts/build-chain-view.py\nHELIX_PROFILE=slice WAVE_PAYLOAD=meta WIDGET_UI_DOMAIN=on npm run build\nnpm run check:current-dist'));
  assert.doesNotMatch(read('src/build-profile.ts'), /Committed builds must use current/);
});
