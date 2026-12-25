import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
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
const oldFonts = /IBM\s*Plex\s*Mono|VT323|Archivo|Unbounded|monospace|system-ui|Georgia|Arial|Times New Roman|Segoe UI|Consolas/gi;

test('Helix Paper covers shipped styles, script colours and both compiled result views', () => {
  const problems = new Set();
  function check(path, doc) {
    // Check literals in scripts as well as declarations. Canvas and shadow DOM use both.
    const source = doc.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\\(["'])/g, '$1');
    for (const match of source.matchAll(oldFonts)) problems.add(path + ' ' + match[0]);
    for (const [value] of source.matchAll(colour)) {
      if (!paper.has(value.replace(/\s/g, '').toUpperCase())) problems.add(path + ' ' + value);
    }
    for (const [, value] of source.matchAll(/(?:font-family|--(?:display|serif))\s*:\s*([^;}<]+)/gi)) {
      if (!/^(?:(?:Fraunces|Instrument Sans)(?:,\s*(?:sans-)?serif)?|inherit|var\(--(?:display|serif)\))$/i.test(value.replace(/["']/g, '').trim())) {
        problems.add(path + ' ' + value);
      }
    }
    for (const [, value] of source.matchAll(/(?:[;{"'`]\s*(?:[\w-]*color|background(?:-image)?|fill|stroke|(?:box|text)-shadow|outline|border(?:-top|-right|-bottom|-left)?)\s*:|(?:fillStyle|strokeStyle|color|background|fill|stroke)\s*=\s*["'])([^;{}<"']+)/gi)) {
      // A literal colour keyword bypasses the hex/functional palette above.
      const words = value.replace(colour, '').replace(/var\([^)]+\)|url\([^)]+\)/g, '');
      for (const [word] of words.matchAll(/\b[a-z][a-z-]*\b/gi)) {
        if (!/^(?:url|none|transparent|currentcolor|inherit|initial|unset|auto|important|solid|dotted|dashed|double|hidden|thin|medium|thick|inset|outset|border-box|content-box|padding-box|round|left|right|top|bottom|center|local|scroll|repeat|no-repeat|fixed|cover|contain|linear-gradient|radial-gradient|repeating-linear-gradient|circle|ellipse|at|to|farthest-side|closest-side|calc|clamp|min|max|normal|collapse|separate|px|rem|em|from|text|pointer|ease|ease-in-out|all|smooth|row|column|visible)$/i.test(word)) {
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
    check('src/' + name, read('src/' + name + '.ts'));
    check('dist/' + name, html);
  }
  assert.deepEqual([...problems], []);
});
