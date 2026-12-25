[Round F1 fixes and current browser evidence](F1.md) cover the follow up to review `4dbec266`. The original review below describes `3185852f`.

# IMPACT review for 25 December 2026

The Helix Paper restyle covers 16 public pages and both served HTML documents. The same documents also supply the optional wave panels. The reference is `638568d910a5c23cca834f2a02bffd90e539872a`. There is no distinct Claude build.

| Evidence | Result |
| --- | --- |
| [Every colour, font, mapping and build step](palette.md) | 18 colour literals and two local families. The existing marks remain because the official source returned HTTP 403. |
| [Screenshots, DOM comparisons and contrast](browser.md) | All 50 comparisons passed. The lowest body contrast was 5.33∶1. Primary buttons measured 12.53∶1 and 14.91∶1 on hover. |
| [Assistant panel](palette.md#assistant-checks) | Six additional comparisons passed. The review folder contains 54 PNGs including two assistant and two consent screenshots. |
| [Tool lists, addresses and answer bytes](mcp.md) | No changes to hosted or default tool lists. Three optional wave addresses changed in two fields each. All prior addresses resolved. All 13,247 text answers and 49 rejections matched. |

## Tests

The two runs used Node 24.19.0 and the same locked dependencies. The comparison matched each test outcome by name and multiplicity. Every baseline pass remained a pass. Both new Paper checks failed against the base and passed against the restyle.

| Run | Tests | Passed | Failed | Skipped |
| --- | ---: | ---: | ---: | ---: |
| Baseline `npm test` | 8,961 | 8,945 | 1 | 15 |
| Restyle `npm test` | 8,963 | 8,947 | 1 | 15 |
| Focused widget, alias, refusal, protocol and segment tests | 117 | 117 | 0 | 0 |
| PH3 and PH3b with `PH3_BASE` set to the built baseline | 33 | 33 | 0 | 0 |
| Final Paper checks | 2 | 2 | 0 | 0 |

The only failure on both revisions was `scripts/test-in-field.mjs`. Its private run20, run21 and run22 fixtures are absent and neither `HELIX_WORK` nor `HELIX_POOL_DIR` provides them. The tests were left intact. Both full runs exited with status 1.

The same 15 tests skipped in both full runs. Ten require private fixtures. Three require tools outside IMPACT. Two require the separate PH3 reference path. The last two suites were then run with the reference path and passed all 33 cases. Separate rows in the table overlap the full suite and should not be added to it.

Both `npm audit` and `npm audit --omit=dev` reported `found 0 vulnerabilities`. No browser, library or other package was added. The generated profile is `slice` with `meta` payload and widget domains on. The repository checks 140 emitted files against Git in addition to `src/build-profile.ts`.

## File inventory

The 54 paths below cover public files, templates, the generator, generated sources, compiled files and tests. All other additions are in this review folder. It sits outside `public/`, `dist/` and the package file list. No tool implementation, input schema, resource handler, region rule, lockfile or deployment setting changed.

| Change | Path |
| --- | --- |
| Modified | `dist/build-profile.js` |
| Modified | `dist/chain-results-html.d.ts` |
| Modified | `dist/chain-results-html.d.ts.map` |
| Modified | `dist/chain-results-html.js` |
| Modified | `dist/chain-results-html.js.map` |
| Modified | `dist/widget-document.d.ts` |
| Modified | `dist/widget-document.d.ts.map` |
| Modified | `dist/widget-document.js` |
| Modified | `dist/widget-document.js.map` |
| Modified | `public/404.html` |
| Modified | `public/assets/analytics.js` |
| Modified | `public/assets/chain-tools.css` |
| Modified | `public/assets/consent.css` |
| Modified | `public/assets/fonts.css` |
| Removed | `public/assets/fonts/Archivo-latin-1.woff2` |
| Removed | `public/assets/fonts/Archivo-latin-ext-0.woff2` |
| Removed | `public/assets/fonts/IBMPlexMono-latin-3.woff2` |
| Removed | `public/assets/fonts/IBMPlexMono-latin-5.woff2` |
| Removed | `public/assets/fonts/IBMPlexMono-latin-7.woff2` |
| Removed | `public/assets/fonts/IBMPlexMono-latin-ext-2.woff2` |
| Removed | `public/assets/fonts/IBMPlexMono-latin-ext-4.woff2` |
| Removed | `public/assets/fonts/IBMPlexMono-latin-ext-6.woff2` |
| Removed | `public/assets/fonts/VT323-OFL.txt` |
| Removed | `public/assets/fonts/VT323-latin-400.woff2` |
| Modified | `public/assets/helix-look.css` |
| Modified | `public/assets/helix-report.css` |
| Modified | `public/assets/helix.css` |
| Modified | `public/assets/jtbd.css` |
| Modified | `public/assets/look.js` |
| Modified | `public/assets/site-access.css` |
| Modified | `public/assistant/launcher.css` |
| Modified | `public/connect/index.html` |
| Modified | `public/docs/index.html` |
| Modified | `public/faq/index.html` |
| Modified | `public/index.html` |
| Modified | `public/privacy/index.html` |
| Modified | `public/terms/index.html` |
| Modified | `public/tools/build-segment-message/index.html` |
| Modified | `public/tools/impact-anchor-market/index.html` |
| Modified | `public/tools/impact-craft-message/index.html` |
| Modified | `public/tools/impact-full-audit/index.html` |
| Modified | `public/tools/impact-get-framework/index.html` |
| Modified | `public/tools/impact-identify-champions/index.html` |
| Modified | `public/tools/impact-map-alternatives/index.html` |
| Modified | `public/tools/impact-pinpoint-value/index.html` |
| Modified | `public/tools/impact-translate-execution/index.html` |
| Modified | `scripts/build-chain-view.py` |
| Modified | `scripts/chain-results-base.html` |
| Added | `scripts/widget-base.html` |
| Added | `scripts/widget-paper.css` |
| Modified | `src/build-profile.ts` |
| Modified | `src/chain-results-html.ts` |
| Modified | `src/widget-document.ts` |
| Added | `tests/helix-paper.test.mjs` |

## Review files

All paths in this section are relative to `qa/helix-paper-restyle-20261225/`. The screenshot links for every page and result are in [the browser review](browser.md). The local checks used existing Chromium and Python Playwright. No preview service was published.

* [README.md](README.md)
* [browser-dom.json](browser-dom.json)
* [browser-fixtures.mjs](browser-fixtures.mjs)
* [browser.md](browser.md)
* [browser.py](browser.py)
* [inspect-dom.js](inspect-dom.js)
* [mcp.md](mcp.md)
* [palette.md](palette.md)
* [replay.mjs](replay.mjs)
