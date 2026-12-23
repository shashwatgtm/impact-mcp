import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { relative, sep } from 'node:path';
import test from 'node:test';

const committed = file => execFileSync('git', ['show', 'HEAD:' + file], { maxBuffer: 20 * 1024 * 1024 });

test('every compiled file matches the committed build profile and dist', () => {
  // Use the settings recorded in Git even after a local build with other settings.
  const source = 'src/build-profile.ts';
  const settings = committed(source).toString().match(
    /= \{ profile: "(current|slice|wave)", payload: "(meta|full)", domainEnabled: (true|false),/,
  );
  assert.ok(settings, 'Cannot read the committed build profile');
  const [, profile, payload, domain] = settings;
  const output = execFileSync(process.execPath, ['scripts/build-profile.mjs', '--listEmittedFiles'], {
    env: { ...process.env, HELIX_PROFILE: profile, WAVE_PAYLOAD: payload, WIDGET_UI_DOMAIN: domain === 'true' ? 'on' : 'off' },
    encoding: 'utf8',
  });

  // Git alone misses new output. A directory walk alone includes stale files.
  const emitted = output.split(/\r?\n/).filter(line => line.startsWith('TSFILE: '))
    .map(line => relative(process.cwd(), line.slice(8)).split(sep).join('/')).sort();
  const tracked = execFileSync('git', ['ls-tree', '-r', '--name-only', '-z', 'HEAD', 'dist'], { encoding: 'utf8' })
    .split('\0').filter(Boolean).sort();
  assert.ok(emitted.length, 'TypeScript emitted no files');
  assert.deepEqual(emitted, tracked, 'Compiled files differ from the committed dist inventory');
  for (const file of [source, ...emitted]) {
    assert.ok(readFileSync(file).equals(committed(file)), 'Committed build differs: ' + file);
  }
  console.log(`Verified ${emitted.length} compiled files and ${source} (${profile})`);
});
