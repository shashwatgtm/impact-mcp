# IMPACT Helix Paper review, 25 December 2026

**NOT READY**

Two brand blockers, no other blockers, two majors and one minor.

I compared head `3185852f` with base `638568d9` in an isolated clone. Both named refs matched the dispatch. The review covers the 16 public pages, five widget registrations using two HTML documents, generated files and compiled output.

## Findings

| ID | Severity | Evidence | Required action |
| --- | --- | --- | --- |
| B1 | Brand blocker | `public/assets/helix.css` and `public/assets/helix-look.css` change the live h from its original face and white foreground to Fraunces and cream. `public/assets/chain-tools.css` draws an upright h on oxblood. Both variants are visible at 375 and 1440. | Use the unchanged official mark in the header and footer. Keep its internal colours and face outside the page theme. |
| B2 | Brand blocker, inherited | The headers in `scripts/widget-base.html` and `scripts/chain-results-base.html` contain a label and title only. Both lack the mark, plain navigation and consultation action specified for widgets. The segment page also hides its plain navigation at 375 px. | Resolve the header requirement with the owner. Adding links would violate the separate requirement to preserve all targets. |
| M1 | Major | `src/widget-layer.ts` derives three optional widget addresses from the build hash. Two listing fields changed for each. The old addresses still resolve. | Obtain owner approval before changing the listing. |
| M2 | Major | `public/assets/site-access.css` removes the light scheme rule for the segment hero caption. With `public/assets/chain-tools.css`, its contrast drops from 15.07:1 to 5.33:1 at the darkest sky stop. The 404 secondary action and widget text also lose contrast. All still pass AA. | Use ink on cream for the caption. Review the other decreases against the required colour roles and retest both widths. |
| m1 | Minor, inherited | On both revisions, a plain build changes four tracked profile files. The committed build passes its separate reproducibility check. | Align the default and committed build settings or document the required build choice. |

The mark issue is visible independently of network access. The company site checkout at `b53242a` uses the same live mark treatment as the base in `public/assets/helix.css` and `public/assets/helix-look.css`. Direct retrieval of the served file returned HTTP 403. I could compare the repository asset but could not certify the live bytes. The unchanged `public/favicon.svg` matches the company checkout after line ending normalization. That icon is separate from the h drawn in page markup.

## Palette and typography

I scanned public CSS, HTML, scripts, SVG, both templates, generated TypeScript, compiled JavaScript, declarations and maps. I also regenerated both documents in a scratch copy with `scripts/build-chain-view.py` and matched both generated sources byte for byte. The two new tests cover the embedded font bytes, inline policy digests and style inventory. The build declares its extra roles in `qa/helix-paper-restyle-20261225/palette.md`.

| Role | Every shipped styling literal |
| --- | --- |
| Page, second band and footer, cards and controls | `#FBF7F1`, `#F3EADF`, `#FFFDF9` |
| Ink and muted text | `#1D1416`, `#5A4B4E` |
| Action, link, focus and hover | `#641220`, `#4D0D18` |
| Lines | `#EADFD6`, `#E3D3CA` |
| Notes, status and selection | `#F6E1DD` |
| Hero sky only | `#F2C6BF`, `#F8E1DA`, `#F3F0EB`, `#D8E8EE` |
| Hero dots only | `rgba(176,52,44,.42)`, `rgba(60,38,34,.22)` |
| Signal red in the shared mark | `#C1121F` |
| Soft ink shadows and scroll edges | `rgba(29,20,22,.08)` |

These are 18 distinct literals. `transparent` and `currentColor` take their colour from the surface or foreground. The numeric entity for a vertical bar is not paint. No blue or navy occurs below a hero. The separate favicon uses `#C1121F`, `#FAF8F6` and Georgia with generic serif. It is unchanged logo artwork.

No near copies remain in styling. Examples of the base mappings by role follow.

| Former value | Exact replacement |
| --- | --- |
| Page `#FAF8F6` | `#FBF7F1` |
| Bands `#F8F2E9`, `#F1E7E5`, `#EFE2D4` | `#F3EADF` |
| White, `#FFF`, `#FFFFFF`, `#FFF8F2`, `#FFF8F4` | `#FFFDF9` |
| Black, `#000`, `#1A0E10`, `#1A1A1A`, `#301D22` in ink roles | `#1D1416` |
| Muted type `#625154` | `#5A4B4E` |
| Actions `#8A1C2B`, `#A73347` and hover `#4A0C17` | `#641220` and `#4D0D18` |
| Edges `#EAD9D5`, `#E4D6D6`, `#D9CBC2`, `#DCCBCC` | `#EADFD6` or `#E3D3CA` by weight |

The complete page and widget family list is Fraunces with generic serif and Instrument Sans with generic sans-serif. Inherited declarations use those same stacks. The public font sheet has four local normal and italic faces. Each widget embeds the two local normal faces. All six WOFF2 files are under `public/assets/fonts/`. The nine former font files and `public/assets/fonts/VT323-OFL.txt` are gone. No Archivo, VT323, IBM Plex Mono, Unbounded, monospace or named fallback remains in shipped page or widget type. No remote font source was found. Geographical strings in the reader and historical HTML fixtures are outside the styling inventory.

## Browser evidence

I used local Chromium at 375 by 812 and 1440 by 960 CSS pixels, with reduced motion and local responses only. I captured the head after font loading, dismissed consent for the full page images, and recorded both consent sizes separately. A capture timeout on the first run was resolved by resuming with a longer timeout. I used the repository browser fixture loader and DOM inspector, saved observed data separately and compared base and head directly. No images are included in the report commit.

The common public header has a cream bar and one oxblood consultation button. The shared desktop navigation becomes a menu on mobile. The segment builder hides the extra links on mobile and has no replacement menu. This is inherited and covered by the header finding. See B1 for the marks. The footer is sand. The page buttons have 8 or 10 px radii and cream type. Secondary text actions are underlined oxblood. The raised examples have 14 or 16 px corners, a thin warm border and soft shadow. The hero audience text uses italic Fraunces. Product acronyms and the existing wordmark retain their original casing.

Each row describes two separate screenshots. Public paths are relative to `public/`. Tool directories contain `index.html`.

| Page | 375 px | 1440 px |
| --- | --- | --- |
| `index.html` | Compact header, stacked hero and actions, then the tool rows. | Wide sky hero with an example on the right and sand below. |
| `404.html` | Short hero and stacked recovery actions above the footer. | The main button and two underlined alternatives share one sand band. |
| `connect/` | The installation heading wraps above a single column of examples. | Example cards sit together in the sand section below the hero. |
| `docs/` | The heading and primary action stack above the prompt panel. | The wide prompt panel precedes the server and form sections. |
| `faq/` | The audience line wraps above the action and stacked question groups. | Cream audience cards sit across the page above the disclosures. |
| `privacy/` | Legal paragraphs wrap in one column under the compact bar. | A constrained reading column separates the hero and sand footer. |
| `terms/` | The legal sections stack above the compact footer links. | Long text stays in the reading column below the wide hero. |
| `tools/build-segment-message/` | Upright oxblood mark and one action above stacked proof cards. | Proof card beside the title and three cards across the second band. See M2. |
| `tools/impact-anchor-market/` | The two hero actions stack above the market question. | The illustration sits beside the title. A bordered input panel follows the example. |
| `tools/impact-craft-message/` | The title and italic audience text wrap above the two actions. | The wide hero holds the message example at right. The question follows on sand. |
| `tools/impact-full-audit/` | The audit title and audience line stack above the primary action. | A row of dark red diagram cells appears in the right hand card. |
| `tools/impact-get-framework/` | Compact menu above a wrapped guide title and text action. | The framework tiles sit in the hero card above a wide sample section. |
| `tools/impact-identify-champions/` | The long title wraps above the stacked example and input actions. | A relationship diagram sits opposite the heading. The example precedes the form. |
| `tools/impact-map-alternatives/` | Two line title and stacked links lead into the explanation. | The comparison graphic is in a cream card above the sand question section. |
| `tools/impact-pinpoint-value/` | The title wraps above the audience and actions with a single column below. | The example diagram and heading share the hero above the form. |
| `tools/impact-translate-execution/` | The long heading wraps inside the hero. Actions stay within the screen. | The output example appears at right above the sand question section. |

Both result templates share a cream title strip, sky title, cream cards with a 1 px line, 14 px corners and a soft shadow, 10 px oxblood buttons, and a sand footer. B2 applies to both templates at both sizes. The action in a results card does not replace the missing consultation action in the header.

| Widget or state | 375 px | 1440 px |
| --- | --- | --- |
| Anchor market | Long sections stack above full width search controls. | Results and scoring sections fit the centred column with actions in one row. |
| Segment map | A two line title precedes proof and question cards. The copy action fills the card. | The response cards and grouped next actions share a single reading column. |
| Segment message | The draft and proof panels stack above the disclosure and footer. | The long message sits above a plan and a separate buyer check. |
| Segment map without proof | Missing evidence appears first. The controls fit below it. | The shorter evidence panel precedes the grouped actions and footer. |
| Segment message without proof | The warning wraps within the first card and the draft stays below it. | The warning, draft, plan and disclosure remain distinct. |
| Full audit v2 | The opening draft has an oxblood rule. Four sections precede the controls. | The summary, open questions, action and original inputs sit above one control row. |
| Full audit unavailable | Short notice, search field and full width action above the footer. | A single wide control panel follows the notice, leaving paper below the footer. |
| Identify champions | The title wraps to two lines. The stacked cards end in search controls. | The result, evidence and decision sections share a wide reading column. |
| Map alternatives | The comparison cards stack above a full width action. | The table fits across the card. The footer follows the search panel. |

## Content and accessibility

All 50 paired browser comparisons matched. I checked text nodes, visible text, headings in order, labelled regions, section sequence, link and form destinations, fields and accessibility labels. This included initial widget content and expanded states. All 16 public HTML files also matched byte for byte after stripping local style and script version parameters. I found no new user facing copy. Both font families loaded, the tested primary actions reached the expected hover state, and there was no horizontal page overflow.

| Foreground and background | Contrast |
| --- | ---: |
| Ink `#1D1416` on paper `#FBF7F1` | 16.91:1 |
| Ink `#1D1416` on cream `#FFFDF9` | 17.76:1 |
| Ink `#1D1416` on sand `#F3EADF` | 15.16:1 |
| Muted `#5A4B4E` on sand `#F3EADF` | 6.92:1 |
| Muted `#5A4B4E` on pink `#F2C6BF` | 5.33:1 |
| Cream `#FFFDF9` on oxblood `#641220` | 12.53:1 |
| Cream `#FFFDF9` on hover `#4D0D18` | 14.91:1 |
| Oxblood `#641220` on sand `#F3EADF` | 10.70:1 |

The tested body and action pairs clear AA at 4.5:1. Gradient comparisons use the opaque stops and exclude individual decorative dots. The minimum body contrast across the whole set was 5.33:1 on both revisions. The segment caption itself previously used `#301D22` on `#FFF8F2` at 15.07:1. Its four new stop ratios are 5.33:1, 6.58:1, 7.24:1 and 6.55:1. That local drop triggers M2 under the comparison rule. No heading level or order changed.

I grouped other contrast losses under M2. At both widths the 404 secondary action falls from 11.93:1 on paper to 10.70:1 on sand. Muted text on sand in the connection page and result footer falls from 7.71:1 on paper to 6.92:1. The segment widget body minimum falls from 11.69:1 to 6.92:1. Changing white to cream on its primary actions takes them from 12.73:1 to 12.53:1. The consent buttons change from ink on cream at 17.76:1 to cream on oxblood at 12.53:1. These include changes required by the brand palette. Shared public primary buttons improve from 12.12:1 to 12.53:1.

The 50 initial rendered states included 19,998 text nodes, 2,430 targets, 1,288 headings and 980 landmarks, counting both widths. Two extra consent captures show a bordered cream card with two equally prominent oxblood buttons. Two more captures show the optional assistant panel loaded separately on the home page under a dark device preference. Its rendered text, headings and links match after excluding style nodes. Escape closed the panel in both builds at both widths.

## Tool listings and resources

I launched each pair through the compiled stdio entry point, initialized both clients and compared the listing bytes including ordering. There is no distinct Claude client profile switch in this repository. I used the settings documented in `qa/helix-paper-restyle-20261225/mcp.md`.

| Build | Tools | Result bytes on each side | Comparison |
| --- | ---: | ---: | --- |
| Default | 9 | 31,330 | Equal |
| Committed | 9 | 32,507 | Equal |
| Optional wave | 9 | 33,618 | Six field changes. Replacing just those six strings makes the listings identical. |

These are all differences. Each displayed hash stops at eight characters. The paths below therefore describe the changes and are not complete resource addresses.

| Tool | Field under `_meta` | Old | New |
| --- | --- | --- | --- |
| `impact_identify_champions` | `ui.resourceUri` | `ui://helix-wave3-6467ddcf/impact_identify_champions.html` | `ui://helix-wave3-b4a62b46/impact_identify_champions.html` |
| `impact_identify_champions` | `openai/outputTemplate` | `ui://helix-wave3-6467ddcf/impact_identify_champions.html` | `ui://helix-wave3-b4a62b46/impact_identify_champions.html` |
| `impact_map_alternatives` | `ui.resourceUri` | `ui://helix-wave3-6467ddcf/impact_map_alternatives.html` | `ui://helix-wave3-b4a62b46/impact_map_alternatives.html` |
| `impact_map_alternatives` | `openai/outputTemplate` | `ui://helix-wave3-6467ddcf/impact_map_alternatives.html` | `ui://helix-wave3-b4a62b46/impact_map_alternatives.html` |
| `impact_anchor_market` | `ui.resourceUri` | `ui://helix-wave3-6467ddcf/impact_anchor_market.html` | `ui://helix-wave3-b4a62b46/impact_anchor_market.html` |
| `impact_anchor_market` | `openai/outputTemplate` | `ui://helix-wave3-6467ddcf/impact_anchor_market.html` | `ui://helix-wave3-b4a62b46/impact_anchor_market.html` |

The chain address `ui://helix/results/chains/v1.html` stayed fixed in all three builds. Its HTML changed from 148,712 to 152,644 bytes. The audit address `ui://helix/impact-full-audit/v2.html` stayed fixed in both builds that expose it. Its HTML changed from 171,116 to 170,579 bytes. The optional panels serve the same restyled audit document. Each prior listed address returned the current content and metadata with the requested URI echoed. No old address had to be added back to the listing.

### Stdio answer comparison

I sent the same requests to paired local servers for all nine tools. I used the fixture collection logic in `qa/helix-paper-restyle-20261225/replay.mjs` and a separate stdio runner. The corpus comprised 3,286 distinct fixture requests from the repository examples, tables and test cases, plus 83 historical echo inputs applied to the sector field. I added 108 independent probes across all nine tools, including valid variations and malformed values, plus 38 validation and request error cases. I compared ordered text content byte for byte, preserving whitespace and block boundaries, as well as the error flag and protocol errors. I checked the restyled HTML separately through resource reads. I stopped a duplicate capture of generated escape permutations after collecting the fixtures. Both complete test suites ran to completion.

| Build | Requests | Successful text | Tool error text | Protocol rejections | Differences |
| --- | ---: | ---: | ---: | ---: | ---: |
| Default | 3,515 | 2,696 | 803 | 16 | 0 |
| Committed | 3,515 | 2,696 | 803 | 16 | 0 |
| Optional wave | 3,515 | 2,696 | 803 | 16 | 0 |

Across 10,545 pairs, 10,497 returned text and 48 rejected the request without text. All matched. The independent probes produced 55 successes and 53 tool errors per build. The resource checks also compared six historical aliases in each widget enabled build and confirmed 24 malformed address refusals across the three builds. The repository alias, wave composition and refusal tests passed.

## Build, test and scope checks

Both clean installs succeeded. Both `npm audit` and `npm audit --omit=dev` returned zero vulnerabilities on each revision. Neither package manifest nor lockfile changed. No dependency was added.

The sequence `npm ci` then `npm run build` left the same four tracked changes on each revision. These were `src/build-profile.ts`, `dist/build-profile.js`, `dist/build-profile.js.map` and `dist/build-profile.d.ts.map`. The plain build selects a different profile from the one checked into Git. On both revisions `npm run check:current-dist` passed one check, verified all 140 emitted files plus the generated source, and returned the tree to clean status.

The only change under tests is the addition of `tests/helix-paper.test.mjs` with two checks. No existing assertion was changed, removed, loosened or skipped.

| Run | Total | Passed | Failed | Skipped |
| --- | ---: | ---: | ---: | ---: |
| Base full suite | 8,961 | 8,942 | 4 | 15 |
| Head full suite | 8,963 | 8,946 | 2 | 15 |
| Head focused checks with built reference | 90 | 90 | 0 | 0 |

I compared test outcomes by name and multiplicity. No base pass became a failure or skip. The 15 skips were identical, with ten needing private or external project fixtures, three for other tools and two requiring the separate built reference. I supplied that reference for the focused run, including the two comparison suites, historical aliases, wave3 resource composition and refusal checks.

| Failing check in the full runs | Where | Cause |
| --- | --- | --- |
| `scripts/test-in-field.mjs` | Both | The private run20, run21 and run22 fixture pools were unavailable. This remains unverified. |
| `tests/run40s-escape.test.mjs` large input budget | Both | The escape benchmark worker exceeded its 15 second CPU limit during the concurrent suites. |
| `tests/wave4-anchor-audit.test.mjs` segment preset meaning | Base only | The tool call exceeded the 10 second timeout. |
| `tests/wave4-fix5-sector-impact-mcp.test.mjs` exact framework case | Base only | The tool call exceeded the 10 second timeout. |

I reran those three timing checks sequentially with their original assertions. The two tool timeouts cleared on both revisions. Head passed the CPU check, while base measured 261.29 ms against a 250 ms peak limit on the first input. With the other workloads finished, I reran the CPU check alone on each revision. Both passed. The timing code and escape implementation are unchanged. The private fixture suite is the only failure left without a passing rerun.

## Safety and publication scope

I found no added credentials or new client or prospect names in the reviewed changes. The three reviewed commits `d38278dc`, `7d5769ab` and `3185852f` each end with `[skip netlify] [skip ci]`. A remote ref check found only the requested source branch pointing directly to any of those three commits. That snapshot cannot prove past push activity.

The review commit adds only `REVIEW-HELIX-PAPER-RESTYLE-IMPACT-20261225.md` on `claude/helix-paper-restyle-review-impact-mcp-20261225`. No source edits, images, raw requests, test logs or fixture bodies are included. No merge, tag, deployment or pull request was made.
