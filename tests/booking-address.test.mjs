import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../', import.meta.url).pathname;
const files = (folder) => readdirSync(root + folder).flatMap((name) => {
  const path = `${folder}/${name}`;
  return statSync(root + path).isDirectory() ? files(path) : [path];
}).filter((path) => /\.(?:html|m?js|ts|json|txt|xml|md)$/.test(path));

test('no public page, tool answer or function links to the old booking address', () => {
  const old = ['public', 'src', 'dist', 'netlify'].flatMap(files)
    .filter((path) => /https?:\/\/(?:www\.)?calendly\.com/i.test(readFileSync(root + path, 'utf8')));
  assert.deepEqual(old, []);
});

test('every tool page links to the Helix booking page', () => {
  const pages = files('public/tools').filter((path) => /^public\/tools\/[^/]+\/index\.html$/.test(path));
  const without = pages.filter((path) => !readFileSync(root + path, 'utf8').includes('href="https://gtmhelix.com/book/"'));
  assert.equal(pages.length, 9);
  assert.deepEqual(without, []);
});
