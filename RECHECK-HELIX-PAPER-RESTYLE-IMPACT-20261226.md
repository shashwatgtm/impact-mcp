# IMPACT Helix Paper recheck, 26 December 2026

**NOT READY** · 0 blockers · 1 major · 0 minors open

F1 at `dc74ca29` closes all five findings in review `4dbec266` under the requested comparison with `3185852f`. One additional major remains under the current core palette requirement. The earlier review allowed decorative colours that the current brief excludes.

I checked the remote refs with `git ls-remote` before starting. The source pointed to `dc74ca29` and the report branch was absent. I read the original review with `git show` and used isolated copies of the two revisions.

## Findings

| ID | Grade | Status | Evidence |
| --- | --- | --- | --- |
| B1 | Blocker | Closed | Both site marks on all 16 pages and the mark in every widget header matched the official span and computed styles at both widths. The old segment mark and the cream and Fraunces variants are gone from the shipped UI. |
| B2 | Blocker | Closed | Both widget templates now have the mark, three plain navigation links and one consultation action. All four links were visible in all nine widget states at both widths. The segment header retains its three plain links at 375 px and 1440 px. Existing destinations matched. |
| M1 | Major | Closed | All six wave metadata fields and all resource addresses matched the requested baseline. The three optional tools retain both their UI address and output template. The original change relative to `638568d9` predates this baseline. Historical aliases still resolve. |
| M2 | Major | Closed | At both widths the segment hero caption rose from 5.33∶1 at the darkest stop to 17.76∶1 on cream. The 404 secondary action rose from 10.70∶1 to 12.53∶1. Connection prose and result footer text reached 15.16∶1 on sand. |
| m1 | Minor | Closed | The README now documents the committed profile and the four differences caused by a plain build. The review explicitly allowed documentation. Both committed builds reproduced exactly. |
| M3 | Major | Open | Pages and widgets still use four sky stops and two dot colours. The gradient rendered in all 50 views and rose labels appeared in four. These shared surfaces exceed the requested nine colours at both widths. |

## Palette and type

The gradients in `public/assets/helix.css` lines 155 to 161, `public/assets/helix-look.css` lines 267 to 269 and 705 to 707, `public/assets/chain-tools.css` lines 20 to 23 and `scripts/widget-paper.css` lines 61 to 76 use `#F2C6BF`, `#F8E1DA`, `#F3F0EB` and `#D8E8EE`. Their dots use `rgba(176,52,44,.42)` and `rgba(60,38,34,.22)`. The home chips and FAQ labels use `#F6E1DD` through the rose variable in `helix.css` line 8 and rules including `helix-look.css` line 531. Shadows also use core ink at 8 percent opacity.

These values already appear in the earlier palette inventory and the allowlist in `tests/helix-paper.test.mjs`. That test can pass with M3 open. To close M3, restrict the shared rules and test inventory to the requested palette, then regenerate the widgets and refresh the affected captures. No unauthorized signal red appeared. The site assigns the general signal variable to oxblood and scopes `#C1121F` to the mark. The shipped page and widget type uses Fraunces and Instrument Sans with generic fallbacks.

## Mark and icons

I compared the markup and the desktop and mobile rules in `public/assets/helix-mark.css` with `gtmhelix-main` at `b53242a2`, including the radius in `helix-look.css`. Each live mark is `<span class="hx9-mark" aria-hidden="true">h</span>`. The centred grid has 3 px bottom padding, 9 px radius, `#C1121F` background and `#FFFFFF` text. The face is italic 700 Georgia, "DejaVu Serif", serif. The 40 px desktop square uses 30 px type and line height. At 900 px and below the official rule gives a 34 px square with 26 px type and line height.

| File in `public/` | Source | SHA256 prefix | Byte comparison |
| --- | --- | --- | --- |
| `favicon.svg` | `gtmhelix-tools-hub` master `0aaaf573` | `43403cc6` | Equal |
| `favicon.ico` | `gtmhelix-main` `b53242a2` | `51ca84ab` | Equal |
| `apple-touch-icon.png` | `gtmhelix-main` `b53242a2` | `d1caed5a` | Equal |

The official SVG itself contains a `#FAF8F6` glyph. I treated that artwork as required by the explicit byte comparison. No line ending conversion was applied.

## Browser checks

I used local Chromium with reduced motion at 375 × 812 and 1440 × 960 CSS pixels. The review fixture loader and DOM inspector covered 16 public pages and nine widget states per width. These included the segment map and message with and without proof, the audit and its unavailable state, and the three optional panels.

All 50 paired comparisons matched the baseline fingerprints after checking and accounting for the requested header, footer and navigation changes. The comparison covered initial and expanded content, visible text, headings, landmarks, labels, controls, and link and form destinations. All 82 marks matched. Both fonts loaded. No horizontal page overflow or contrast failure was detected. The lowest measured text contrast was 5.33∶1 across opaque stops. The calculation excludes decorative dots. Result and consent actions retain cream on oxblood at 12.53∶1. Primary hover measured 14.91∶1. The result status uses ink on paper at 16.91∶1.

With a dark device preference, the optional assistant matched on home, connect and full audit at both sizes. Its role control worked and Escape closed it in all six comparisons.

All 58 committed PNGs in `qa/helix-paper-restyle-20261225/` exist. The four F1 screenshots for the segment page and audit widget match new F1 captures byte for byte. The other 54 are labelled historical and match `3185852f` byte for byte, including consent and assistant views. None of those 54 depicts the exact F1 rendering. Twenty differ in dimensions and 34 have different pixels at the same dimensions. I assessed each image against its documented revision.

## Protocol and answers

I compared raw stdio responses from paired builds, including ordering, metadata, structured content and errors. No listing normalization was needed. All profiles listed nine tools. Listing sizes below count bytes in the result object.

| Profile | `tools/list` | `resources/list` | Resources | Answer pairs | Differences |
| --- | ---: | ---: | ---: | ---: | ---: |
| Default | 31,330 | 501 | 1 | 3,515 | 0 |
| Committed | 32,507 | 680 | 2 | 3,515 | 0 |
| Wave | 33,618 | 1,299 | 5 | 3,515 | 0 |

Each run used the review collection method for 3,286 distinct fixtures, 38 validation and request cases, 83 historical sector inputs and 108 independent probes across nine tools. The independent probes used fresh variations because the review did not publish their exact inputs. Each profile returned 2,673 successes, 826 tool errors and 16 protocol rejections. All 10,545 pairs matched. I also checked both listings and 47 calls per profile through the local HTTP handler. All 141 HTTP answer pairs matched.

The listing comparison also covered both payload options with widget domains on and off. The four identifiers pinned in `src/widget-layer.ts` match the independently calculated wave identifiers for `3185852f`. Six historical aliases resolved in each enabled profile and all 24 invalid resource reads were refused. Only the HTML text changed in the registered resource responses. The scripts were identical. The document changes were confined to header markup, styles and the corresponding policy digest.

## Build and tests

Both clean installs used the unchanged lockfile. Full and production npm audits each found zero vulnerabilities on both revisions. Regenerating the two widget sources reproduced the committed bytes. The unqualified build selects `current` and changes `src/build-profile.ts` and three generated profile files. The documented build uses `slice`, the metadata payload and widget domains enabled. On both revisions `npm run check:current-dist` verified all 140 emitted files and the generated source against Git.

Both full runs used Node 24.19.0 with two concurrent test files. These counts precede the isolated reruns.

| Revision | Total | Passed | Failed | Skipped |
| --- | ---: | ---: | ---: | ---: |
| `3185852f` | 8,963 | 8,947 | 1 | 15 |
| `dc74ca29` | 8,969 | 8,952 | 2 | 15 |

Both suites exited with status 1. The same 15 checks skipped and the same private field suite failed. The run20, run21 and run22 fixture pools were unavailable, so `scripts/test-in-field.mjs` remains unverified. All six new tests passed. Comparing test names and counts found one additional failure in the F1 full run.

The CPU benchmark in `tests/run40s-escape.test.mjs` recorded 383.70 ms against a 250 ms limit. The original review also observed timing failures on `3185852f`. The benchmark, timing helper and compiled escape implementation are byte identical across the two revisions. Without changing the assertion, three isolated F1 runs passed with peaks of 84.00, 81.20 and 63.99 ms. Two isolated baseline runs passed at 72.18 and 43.98 ms. I classified this as an intermittent timing failure. No new failure persisted on rerun.

All 136 focused checks passed with a built baseline, including the two reference comparisons, snapshots, host simulation, historical addresses, resource composition and refusal checks.

The report commit contains only this file. No application changes, deployment, merge, tag or pull request are part of this recheck.
