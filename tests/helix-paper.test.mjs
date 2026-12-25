import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { WIDGET_HTML } from '../dist/widget-document.js';
import { CHAIN_RESULTS_HTML } from '../dist/chain-results-html.js';

const read = path => readFileSync(path, 'utf8');
function* files(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(path);
    else yield path;
  }
}

const sky = ['#F2C6BF', '#F8E1DA', '#F3F0EB', '#D8E8EE', 'RGBA(176,52,44,.42)', 'RGBA(60,38,34,.22)'];
const paper = new Set([
  '#FBF7F1', '#F3EADF', '#FFFDF9', '#1D1416', '#5A4B4E', '#641220', '#4D0D18',
  '#EADFD6', '#E3D3CA', '#F6E1DD', '#C1121F', // rose status, signal red for the mark
  'RGBA(29,20,22,.08)', // soft shadow
  ...sky,
]);
const colour = /(?<!&)#[\da-f]{3,8}\b|\b(?:rgba?|hsla?|hwb|(?:ok)?l(?:ab|ch)|color(?:-mix)?|light-dark)\([^)]*\)/gi;
const paintWords = new Set(`
  transparent currentcolor inherit initial unset auto important none solid dotted dashed double
  hidden thin medium thick inset outset border-box content-box padding-box round left right top
  bottom center local scroll repeat no-repeat fixed cover contain linear-gradient radial-gradient
  repeating-linear-gradient circle ellipse at to farthest-side closest-side calc clamp min max
  normal collapse separate px rem em from text url
`.trim().split(/\s+/));
const families = /^(?:Fraunces(?:,\s*serif)?|Instrument Sans(?:,\s*sans-serif)?|inherit|var\(--(?:display|serif)\))$/i;
const oldFonts = /IBM\s*Plex\s*Mono|VT323|Archivo|Unbounded|monospace|system-ui|Georgia|\bArial\b|Times New Roman|Segoe UI|Consolas/gi;

test('Helix Paper covers shipped styles, script colours and both compiled result views', () => {
  const problems = new Set();
  function check(path, doc) {
    // Check literals in scripts as well as declarations. Canvas and shadow DOM use both.
    const source = doc.replace(/%23/gi, '#').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\\(["'])/g, '$1');
    for (const match of doc.matchAll(oldFonts)) problems.add(path + ' ' + match[0]);
    // The audit script decodes the numeric HTML entity for a pipe.
    const paints = source.replace(/\|#124\|#96/g, '').replace(/"#124":\s*"\|"/g, '');
    for (const [value] of paints.matchAll(colour)) {
      if (!paper.has(value.replace(/\s/g, '').toUpperCase())) problems.add(path + ' ' + value);
    }
    for (const [, selector, declarations] of source.matchAll(/(?:^|[{}])([^{}]*)\{([^{}]+)(?=\})/g)) {
      const compact = declarations.toUpperCase().replace(/\s/g, '');
      if (sky.some(stop => compact.includes(stop))
          && !/\bhero\b|header h1/.test(selector)) problems.add(path + ' sky outside hero');
    }
    for (const [, key, raw] of source.matchAll(/(?:^|[;{"'`])\s*(font(?:-family)?|--display|--serif)\s*:\s*([^;}<]+)/gi)) {
      const value = raw.replace(/["']/g, '').trim();
      // The shorthand places the family after the size and optional line height.
      const family = key === 'font' ? value.replace(/^.*(?:\d(?:px|rem|pt)|\))\s*(?:\/[.\d]+)?\s+(?=[A-Za-z])/, '') : value;
      if (!families.test(family)) problems.add(path + ' ' + value);
    }
    const paint = /(?:[;{"'`]\s*(?:[\w-]*color|background(?:-image)?|fill|stroke|(?:box|text)-shadow|outline|border(?:-top|-right|-bottom|-left)?)\s*:|(?:fillStyle|strokeStyle|color|background|fill|stroke)\s*=\s*["'])([^;{}<"']+)/gi;
    for (const [, value] of source.matchAll(paint)) {
      // A literal colour keyword bypasses the hex/functional palette above.
      const words = value.replace(colour, '').replace(/var\([^)]+\)|url\([^)]+\)/g, '');
      for (const [word] of words.matchAll(/\b[a-z][a-z-]*\b/gi)) {
        if (!paintWords.has(word.toLowerCase())) {
          problems.add(path + ' unexpected colour or style keyword ' + word);
        }
      }
    }
  }
  for (const file of files('public')) {
    if (/\.(?:css|html|m?js)$/.test(file)) check(file, read(file));
    if (/\.(?:woff2?|ttf|otf)$|VT323-OFL\.txt$/i.test(file) && file.match(oldFonts)) problems.add(file);
  }
  for (const [name, html] of [['widget-document', WIDGET_HTML], ['chain-results-html', CHAIN_RESULTS_HTML]]) {
    const generated = read('src/' + name + '.ts');
    assert.ok(JSON.parse(generated.match(/ = (".*");/s)[1]) === html, name + ' has stale dist');
    check('dist/' + name, html);
    check('dist/' + name + '.d.ts', read('dist/' + name + '.d.ts'));
  }
  assert.deepEqual([...problems], []);
});

test('Paper fonts stay local and widget CSP hashes cover every inline block', () => {
  assert.match(read('public/_headers'), /font-src 'self';/);
  const css = read('public/assets/fonts.css');
  for (const family of ['fraunces', 'instrumentsans']) {
    for (const style of ['normal', 'italic']) {
      const path = '/assets/fonts/' + family + '-' + style + '-latin.woff2';
      assert.ok(css.includes(path) && readFileSync('public' + path).length > 0, path);
    }
  }
  for (const html of [CHAIN_RESULTS_HTML, WIDGET_HTML]) {
    const policy = html.match(/Content-Security-Policy" content="([^"]+)"/)[1];
    assert.match(policy, /font-src 'self';/);
    for (const family of ['fraunces', 'instrumentsans']) {
      const bytes = readFileSync('public/assets/fonts/chain-' + family + '-normal-latin.woff2');
      assert.ok(html.includes(bytes.toString('base64')), family);
    }
    for (const [, tag, block] of html.matchAll(/<(script|style)>([\s\S]*?)<\/\1>/g)) {
      const digest = createHash('sha256').update(block).digest('base64');
      const directive = policy.split(';').find(part => part.trim().startsWith(tag + '-src '));
      assert.ok(directive.includes("'sha256-" + digest + "'"), tag + ' CSP mismatch');
    }
  }
});
