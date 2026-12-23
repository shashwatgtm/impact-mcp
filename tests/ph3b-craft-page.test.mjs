import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('Craft page keeps the three generic articles lowercase', () => {
  const page = readFileSync(new URL('../public/tools/impact-craft-message/index.html', import.meta.url), 'utf8');
  assert.equal(page.split('Unlike periodic manual cloud audits, the platform offers').length - 1, 2);
  assert.equal(
    page.split('If you lose days chasing low-risk cloud alerts, the platform offers').length - 1,
    1,
  );
  assert.doesNotMatch(page, /, The platform offers/);
});
