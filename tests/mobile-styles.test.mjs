import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const css = path => readFileSync(new URL('../public/' + path, import.meta.url), 'utf8');
const look = css('assets/helix-look.css');

test('Only hero labels get the deeper text colour over the dots', () => {
  assert.match(look, /\.hx-look \.tag\s*\{[^}]*color:\s*var\(--ox\);/);
  assert.match(look, /\.hx-look \.hero \.tag\s*\{[^}]*color:\s*var\(--ox-d\);/);
});

test('The breadcrumb can wrap the current page name on small screens', () => {
  const base = css('assets/helix.css');
  assert.match(base, /\.hx9-crumbs > \[aria-current\]\s*\{[^}]*white-space:\s*normal;/);
  const narrow = look.match(/@media \(max-width: 600px\)\s*\{\s*\.hx-look \.hx9-row2-in:has\(\.hx9-crumbs\)[^}]*\}[^}]*\}/)?.[0];
  assert.ok(narrow);
  assert.match(narrow, /flex-wrap:\s*wrap;/);
  assert.match(narrow, /\.hx9-crumbs \[aria-current\]\s*\{[^}]*overflow-wrap:\s*anywhere;/);
});
