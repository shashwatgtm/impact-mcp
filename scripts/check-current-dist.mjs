import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
// Keep the existing command name and check the profile shipped from this branch.
execFileSync(process.execPath, ['scripts/build-profile.mjs'], {
  env: { ...process.env, HELIX_PROFILE: 'slice', WAVE_PAYLOAD: 'meta', WIDGET_UI_DOMAIN: 'on' },
  stdio: 'inherit',
});
const files = execFileSync('git', ['ls-files', 'dist'], { encoding: 'utf8' }).trim().split('\n').filter(Boolean);
for (const file of ['src/build-profile.ts', ...files]) {
  const committed = execFileSync('git', ['show', `HEAD:${file}`], { maxBuffer: 20 * 1024 * 1024 });
  assert.deepEqual(readFileSync(file), committed, `Committed production build differs: ${file}`);
}
console.log(`PASS ${files.length} committed dist files and the source profile equal a fresh production build`);
