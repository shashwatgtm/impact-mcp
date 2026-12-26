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

const sky = ['#F2C6BF', '#F8E1DA', '#F3F0EB', '#D8E8EE'];
const paper = new Set([
  '#FBF7F1', '#F3EADF', '#FFFDF9', '#1D1416', '#5A4B4E', '#641220', '#4D0D18',
  '#EADFD6', '#E3D3CA',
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

// The existing 8% ink shadow is not a general purpose palette entry.
function outsidePaper(css) {
  const paints = css.replace(/(?:box-shadow|--shadow)\s*:[^;{}]*/gi,
    declaration => declaration.replaceAll('rgba(29,20,22,.08)', '#1D1416'));
  return [...paints.matchAll(colour)].map(([value]) => value)
    .filter(value => !paper.has(value.toUpperCase()));
}

test('M3 palette rejects the former dot and label paints, even in inline declarations', () => {
  assert.equal(paper.size, 13);
  for (const token of paper) assert.deepEqual(outsidePaper('color:' + token.toLowerCase()), []);
  for (const paint of ['rgba(176,52,44,.42)', 'rgba(60,38,34,.22)', '#f6e1dd', '#C1121F', '#FFF', '#000']) {
    assert.deepEqual(outsidePaper('<span style="background:' + paint + '">'), [paint]);
  }
  assert.deepEqual(outsidePaper('box-shadow:0 4px 16px rgba(29,20,22,.08)'), []);
  assert.deepEqual(outsidePaper('color:rgba(29,20,22,.08)'), ['rgba(29,20,22,.08)']);
});

const heroStyles = [
  ['site', read('public/assets/helix.css')],
  ['page overrides', read('public/assets/helix-look.css')],
  ['segment', read('public/assets/chain-tools.css')],
  ['widget template', read('scripts/widget-paper.css')],
  ['Full Audit v2', WIDGET_HTML],
  ['chain results', CHAIN_RESULTS_HTML],
];
for (const [name, source] of heroStyles) {
  test('M3 Paper gradient and dot layers in ' + name, () => {
    const css = source.replace(/\s/g, '');
    const gradients = css.match(/linear-gradient\(165deg,[^;}]+/g) ?? [];
    assert.ok(gradients.length, 'missing hero gradient');
    for (const gradient of gradients) {
      assert.match(gradient, /^linear-gradient\(165deg,var\(--line\)(?:0%)?,var\(--(?:clay|sand)\)38%,var\(--paper\)62%,var\(--(?:white|cream)\)(?:100%)?\)$/);
    }
    for (const [side, token, alpha] of [['before', 'ox', '.42'], ['after', 'ink', '.22']]) {
      const layers = css.split('}').filter(rule =>
        (rule.includes('hero::' + side) || rule.includes('headerh1::' + side)) &&
        rule.includes('radial-gradient(circle,var(--' + token + ')'));
      assert.equal(layers.length, gradients.length);
      assert.ok(layers.every(rule => rule.includes('opacity:' + alpha)));
    }
  });
}

test('M3 home chips and FAQ labels use sand without changing the oxblood foreground', () => {
  assert.match(read('public/assets/helix.css'), /--rose:\s*var\(--clay\)/);
  const look = read('public/assets/helix-look.css');
  for (const selector of ['.hx11-chip', '.hx-card-kicker']) {
    const rule = look.split('}').find(part => part.includes(selector + ' {'));
    assert.match(rule, /background: var\(--rose\); color: var\(--ox-d\)/);
  }
});

test('Helix Paper covers shipped styles, script colours and both compiled result views', () => {
  const problems = new Set();
  function check(path, doc) {
    // Check literals in scripts as well as declarations. Canvas and shadow DOM use both.
    const source = doc.replace(/%23/gi, '#').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\\(["'])/g, '$1');
    // Only the literal official rules may use signal red, white and Georgia.
    const themed = source.replace(markRule, '').replace(markTheme, '');
    for (const match of themed.matchAll(oldFonts)) problems.add(path + ' ' + match[0]);
    // The audit script decodes the numeric HTML entity for a pipe.
    const paints = themed.replace(/\|#124\|#96/g, '').replace(/"#124":\s*"\|"/g, '');
    for (const value of outsidePaper(paints)) problems.add(path + ' ' + value);
    for (const [, selector, declarations] of themed.matchAll(/(?:^|[{}])([^{}]*)\{([^{}]+)(?=\})/g)) {
      const compact = declarations.toUpperCase().replace(/\s/g, '');
      if (sky.some(stop => compact.includes(stop))
          && !/\bhero\b|header h1/.test(selector)) problems.add(path + ' sky outside hero');
    }
    for (const [, key, raw] of themed.matchAll(/(?:^|[;{"'`])\s*(font(?:-family)?|--display|--serif)\s*:\s*([^;}<]+)/gi)) {
      const value = raw.replace(/["']/g, '').trim();
      // The shorthand places the family after the size and optional line height.
      const family = key === 'font' ? value.replace(/^.*(?:\d(?:px|rem|pt)|\))\s*(?:\/[.\d]+)?\s+(?=[A-Za-z])/, '') : value;
      if (!families.test(family)) problems.add(path + ' ' + value);
    }
    const paint = /(?:[;{"'`]\s*(?:[\w-]*color|background(?:-image)?|fill|stroke|(?:box|text)-shadow|outline|border(?:-top|-right|-bottom|-left)?)\s*:|(?:fillStyle|strokeStyle|color|background|fill|stroke)\s*=\s*["'])([^;{}<"']+)/gi;
    for (const [, value] of themed.matchAll(paint)) {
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

// gtmhelix-main b53242a public/assets/helix.css and helix-look.css.
// Keep the colour variable local so the logo cannot recolour page controls.
const mark = '<span class="hx9-mark" aria-hidden="true">h</span>';
const markRule = '.hx9-mark { width: 40px; height: 40px; display: grid; place-items: center; background: var(--signal); color: #FFFFFF; font: italic 700 30px/1 Georgia, "DejaVu Serif", serif; padding-bottom: 3px; }';
const markTheme = '.hx9-mark { --signal: #C1121F; border-radius: 9px; }';
const mobileMark = '.hx9-mark { width: 34px; height: 34px; font-size: 26px; }';
const views = [CHAIN_RESULTS_HTML, WIDGET_HTML];

test('B1 official mark in each public header and footer and both result headers', () => {
  const css = read('public/assets/helix-mark.css').trim();
  assert.equal(css, [markTheme, markRule, '@media (max-width: 900px) {', '  ' + mobileMark, '}'].join('\n'));
  for (const file of files('public')) {
    if (!file.endsWith('.html')) continue;
    const html = read(file);
    for (const tag of ['header', 'footer']) {
      const areas = [...html.matchAll(new RegExp('<' + tag + '\\b[^>]*>([\\s\\S]*?)</' + tag + '>', 'g'))];
      // The sample reports have their own footers before the site footer.
      const area = areas.at(tag === 'header' ? 0 : -1)?.[1];
      assert.equal(area?.split(mark).length, 2, file + ' ' + tag);
    }
    assert.doesNotMatch(html, /class="mark"/);
  }
  for (const file of ['helix', 'chain-tools']) {
    assert.match(read('public/assets/' + file + '.css'), /@import url\("\/assets\/helix-mark\.css\?v=[a-f0-9]+"\);/);
  }
  for (const view of views) {
    assert.ok(view.includes(css));
    assert.equal(view.match(/<header>([\s\S]*?)<\/header>/)[1].split(mark).length, 2);
  }
});

test('B1 unchanged hub SVG and company ICO and Apple icon bytes', () => {
  for (const [file, sha] of Object.entries({
    'favicon.svg': '43403cc661d58cf12ec4c8bdfbf1a1f2aa8999b0cdfcb42f2cee04568a43c27b',
    'favicon.ico': '51ca84ab6f66054702c28be90735bdf86e26c1a74dbbc10a9defb67cbaced28e',
    'apple-touch-icon.png': 'd1caed5a0aaa89087377c923a117a8c68733725ddffe2cd2652bb4d8a3e820d3',
  })) assert.equal(createHash('sha256').update(readFileSync('public/' + file)).digest('hex'), sha, file);
});

test('B2 plain navigation and one contact action remain available on small screens', () => {
  const page = read('public/tools/build-segment-message/index.html');
  for (const html of [page, ...views]) {
    const header = html.match(/<header[^>]*>([\s\S]*?)<\/header>/)[1];
    assert.ok(header.includes('<nav'));
    const links = [...header.matchAll(/<a [^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)]
      .map(([,href, label]) => [new URL(href, 'https://impact.gtmhelix.com').href, label]);
    assert.deepEqual(links, [
      ['https://impact.gtmhelix.com/#tools', 'All tools'],
      ['https://gtmhelix.com/guides/', 'Guides'],
      ['https://impact.gtmhelix.com/connect/', 'Connect'],
      ['https://gtmhelix.com/lets-get-started/', 'Work with Shashwat'],
    ]);
    assert.equal(header.split('class="button"').length, 2);
  }
  assert.doesNotMatch(read('public/assets/chain-tools.css'), /\.links\s*\{[^}]*display:\s*none/);
});

test('M2 the segment caption and recovery links have opaque cream surfaces and sand carries ink', () => {
  const caption = read('public/assets/chain-tools.css').match(/\.hero \.caption\s*\{([^}]+)\}/)?.[1];
  assert.ok(caption?.includes('color:var(--ink)') && caption.includes('background:#FFFDF9'));
  const look = read('public/assets/helix-look.css');
  assert.match(look, /\.hx10-404 \{[^}]*background: var\(--white\)/);
  assert.match(look, /\.hx-wash-top\) [^{]*\.hx-prose[^}]*color: var\(--ink\)/);
  for (const view of views) {
    assert.ok(/footer \{[^}]*color: var\(--ink\)[^}]*background: var\(--sand\)/.test(view));
    assert.ok(/#status, #filter-status \{ color: var\(--ink\)/.test(view));
  }
});
