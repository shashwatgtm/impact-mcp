# Helix Paper build review

The comparison starts at `638568d910a5c23cca834f2a02bffd90e539872a`. [Browser checks and screenshots](browser.md) cover all 16 public pages and 9 widget views. The [MCP review](mcp.md) covers the actual resources, aliases, invalid requests and tool answers.

## Every shipped colour

A scan of the public stylesheets, HTML, scripts, generated widget sources, compiled HTML strings and declarations found **18 distinct colour literals** after normalising case and whitespace. The four sky stops and both dot colours occur only in hero rules. The site uses the same light palette for both device preferences.

| Role | Shipped value |
| --- | --- |
| Page | `#FBF7F1` |
| Second band, tables and footer | `#F3EADF` |
| Cards, header, inputs and button text | `#FFFDF9` |
| Ink and opaque mask stops | `#1D1416` |
| Muted type, control outlines and second chart series | `#5A4B4E` |
| Primary actions, links, focus and first chart series | `#641220` |
| Hover and pressed state | `#4D0D18` |
| Fine line | `#EADFD6` |
| Stronger line | `#E3D3CA` |
| Rose for notes, status and selection | `#F6E1DD` |
| Hero sky in gradient order | `#F2C6BF`, `#F8E1DA`, `#F3F0EB`, `#D8E8EE` |
| Hero dots | `rgba(176,52,44,.42)`, `rgba(60,38,34,.22)` |
| Signal red on the existing mark | `#C1121F` |
| Soft ink shadow on raised surfaces and scroll edges | `rgba(29,20,22,.08)` |

The only additional warm roles are the mark and shadow. No extra status colour is needed. `transparent` leaves the underlying surface visible. `currentColor` inherits the foreground. The audit decoder's `#124` is the numeric HTML entity for a vertical bar. It is never assigned as a colour. The encoded SVG stroke in the stylesheet is oxblood.

## Font inventory and marks

| Use | Family and fallback | Repository WOFF2 files in `public/assets/fonts/` |
| --- | --- | --- |
| Headings and italic audience lines | `Fraunces, serif` | `fraunces-normal-latin.woff2`, `fraunces-italic-latin.woff2` |
| Body, buttons and form controls | `"Instrument Sans", sans-serif` | `instrumentsans-normal-latin.woff2`, `instrumentsans-italic-latin.woff2` |
| Offline result views | Same two families with the same generic fallbacks | `chain-fraunces-normal-latin.woff2`, `chain-instrumentsans-normal-latin.woff2` |

The public CSP retains `font-src 'self'`. Each self contained widget registers the local font bytes through the browser FontFace API. Both documents have `font-src 'self'`, a hashed stylesheet and two hashed scripts. There are no external font requests. The tests verify font bytes and every inline block hash.

The official mark could not be verified or downloaded. Two HTTPS requests to `https://gtmhelix.com/` returned HTTP 403. The existing text marks remain in place, including the oxblood mark on the segment builder. The shared styles use the required local face and cream foreground for live text. The favicon and touch icon assets are unchanged. In particular the separate `public/favicon.svg` asset retains its own `#C1121F`, `#FAF8F6` and `Georgia, serif`. It is outside the stylesheet and inline style inventory. No logo was redrawn or substituted.

## Baseline colour mapping

The mapping follows the original role. A colour used for more than one role may appear in several rows. The explicit night theme overrides were removed so the same core colours apply under either device preference.

| Baseline literals and roles | Paper replacement |
| --- | --- |
| Page `#FAF8F6`, night page `#211B20` or `#1A0E10` | `#FBF7F1` |
| Warm surfaces `#F8F2E9`, `#EFE2D4`, `#F1E7E5`, `#EEE5E3`, bands `#E6EAF2`, `#CFE6F5`, night bands `#2A1216`, `#3A2226`, `#392D34` | `#F3EADF` |
| White keyword, `#FFF`, `#FFFFFF`, `#FFF8F4`, `#FFF4EE`, `#FFF8F2`, night panels `#261619`, `#30282E` | `#FFFDF9` |
| Ink and masks `#000`, `#1A0E10`, `#1A1A1A`, `#301D22`, `#3C2622`, `#14213D`, night type `#FAF8F6`, `#FFF4EF` | `#1D1416` |
| Secondary type `#625154`, night labels `#CBB9BC`, `#E2D2D2`, `#9A8A8D`, input edge `#8F7C7E` | `#5A4B4E` |
| Links, focus and actions `#0B57D0`, `#8A1C2B`, `#A73347`, `#1A1A1A`, `#C1121F`, night equivalents `#F2AAB3`, `#F6D4D8`, `#FFC6BE`, `#FFD699`, `#E0303D`, `#EE6A76` | `#641220` |
| Hover `#4A0C17`, night hover `#553B46` | `#4D0D18` |
| Rules `#EAD9D5`, `#E4D6D6`, `#D0D0D0` | `#EADFD6` |
| Borders `#D9CBC2`, `#DCCBCC`, `#746873`, night borders `#BAABB1`, `#AA959E` | `#E3D3CA` or `#EADFD6` by weight |
| Rose labels and notes `#F6D4D8`, `#F2AAB3`, `#EDBEB4`, `#F6D9D2`, `#EBC6BE` | `#F6E1DD` for callouts, `#F3EADF` for bands |
| Canvas strand `#14213D`, chart series `#A85660`, audit chart `#C1121F` and `#1A0E10` | `#5A4B4E` for the second strand or series and `#1D1416` for ink |
| Hero `#F4B9C0`, `#F8DADD`, `#EEF1F6`, `#CFE6F5`. Night hero `#3A0F1A`, `#2A1020`, `#15182A`, `#0E1B2B` | `#F2C6BF`, `#F8E1DA`, `#F3F0EB`, `#D8E8EE` respectively |
| Dots `rgba(193,18,31,.72)`, `rgba(176,52,44,.08)` and `rgba(26,14,16,.38)` | `rgba(176,52,44,.42)` and `rgba(60,38,34,.22)` |
| Shadows `#1A0E102B`, `#1A0E1033`, `#64122008`, translucent black, ink, navy, oxblood and warm brown including the earlier widget shadow at .05 | `rgba(29,20,22,.08)` |
| Translucent navy and sky washes, pale rose overlays, ink and oxblood alpha variants | Sand on bands, paper on the page, exact line colours for edges, oxblood for focus and link decoration. Fades end at `transparent`. |

## Generation and checks

1. Run `npm ci` with the tracked lockfile. There is no new dependency.
2. Run `python scripts/build-chain-view.py`. The pinned audit template now lives in `scripts/widget-base.html` because its original external generator is absent from this repository. The chain template and audit template use `scripts/widget-paper.css`.
3. Run `HELIX_PROFILE=slice WAVE_PAYLOAD=meta WIDGET_UI_DOMAIN=on npm run build` to reproduce the profile committed at the base. The unchanged resource handlers import the two regenerated modules. The audit rendering script changes only the two chart literals. The chain rendering script is byte identical.
4. Run `node --test tests/helix-paper.test.mjs`. Both tests failed against the baseline and pass on the restyle. For the committed build run `npm run check:current-dist`.
5. Compare `npm test` at both revisions and run `npm audit` and `npm audit --omit=dev`. See the [build results](README.md).

The only HTML edits on the public pages refresh local asset cache keys. Public navigation, form destinations, external resource references and canonical URLs are unchanged. All 16 HTML files match byte for byte after dropping the version query on the changed local assets. The existing site CSP blocks inline style injection, so the assistant now uses its shadow root stylesheet alone. The two equal cookie choices both use the primary treatment.

## Assistant checks

The local assistant module is available separately from the public page templates. The browser harness loaded the existing module on the home, connect and full audit pages in both worktrees. With a dark device preference at 375 and 1440 px, the panel maintained the Paper palette. All six comparisons matched on DOM text, headings and targets. The role control toggled and Escape closed the panel. [375 px](assistant-375.png) and [1440 px](assistant-1440.png) show the open panel.
