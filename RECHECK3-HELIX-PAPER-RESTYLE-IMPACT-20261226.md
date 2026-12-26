# IMPACT Helix Paper recheck 3

26 December 2026

**READY** · 0 blockers · 0 majors · 0 minors open

The rebase preserved the live positioning behaviour and introduced no new test failures. Both full suites had the same two failures. The private fixture checks remain unverified.

I verified the full remote commit on `codex/helix-paper-restyle-20261225` with `git ls-remote` before testing. The head was `a183a3e0`, the report branch was absent and `git merge-base --is-ancestor` confirmed that `6413166b` is an ancestor. I used fresh isolated checkouts and the same locked dependencies for the live and rebased builds.

## Findings from recheck 2

| ID | Grade | Status | Evidence |
| --- | --- | --- | --- |
| B1 | Blocker | Remains closed | All 82 live marks matched the official markup, face, colours, radius and dimensions. All three icons matched the source bytes. |
| B2 | Blocker | Remains closed | The 18 widget views each had three navigation links and a consultation action. The segment page kept its three plain links at both widths. |
| M1 | Major | Remains closed | Both listings matched the live baseline exactly across all 12 configurations. The four wave identifiers match the live builds and historical aliases resolved. |
| M2 | Major | Remains closed | At both widths the segment caption measured 17.76∶1, the 404 secondary action 12.53∶1 and connection prose and widget footer text 15.16∶1. |
| M3 | Major | Remains closed | The 50 views used approved gradient stops and dots. Home and FAQ labels used sand. No unapproved colour or font appeared. |
| m1 | Minor | Remains closed | The documented committed profile reproduced all 140 emitted files and the generated source. |

## Positioning and rebase integrity

I counted 19 commits from `638568d9` to `6413166b` and eight from there to `a183a3e0`. Each of the 27 commit messages ends with `[skip netlify] [skip ci]`. The eight rebased commits in order are `728417aa`, `ca1e7551`, `b8242c89`, `850aaf72`, `6e1208a8`, `e97f0853`, `4ddc9f77` and `a183a3e0`.

The four positioning modules in `src` and their compiled JavaScript in `dist` matched the live commit byte for byte. These are `index`, `rw-impact2`, `segment-message` and `verticals`. The restyle changed only the generated profile, two HTML modules and widget address handling under `src`. The live positioning tests were unchanged.

I collected the 55 distinct requests exercised by the three positioning suites and replayed them against the original, live and rebased committed servers. The third column counts changes to answer text or error state attributable to the live fix. The last column compares complete serialized responses, including structured results and metadata.

| Tool | Cases | Original to live changes | Live to rebase differences |
| --- | ---: | ---: | ---: |
| Translate execution | 23 | 23 | 0 |
| Identify champions | 16 | 9 | 0 |
| Build segment message | 8 | 6 | 0 |
| Full audit | 3 | 2 | 0 |
| Map alternatives | 3 | 3 | 0 |
| Craft message | 2 | 2 | 0 |
| **Total** | **55** | **45** | **0** |

Separate probes verified the following behaviour on the live and rebased builds.

* A single audience containing a comma and a conjunction stayed intact. A semicolon or line break separating audiences triggered the one segment response.
* The four action headline retained its complete list. An incomplete recipient phrase fell back to the audience headline in both the message and the title slide.
* A product running inside an AI assistant did not inherit an AI vertical from the host. AI document review selected the AI vertical. Engineering signals and ambiguous document terms also retained their live outcomes.
* The channel response retained appropriate support measures for ticket routing. Missing deck comparisons and differentiators produced seller prompts without invented claims.

## Protocol comparison

I used separate compiled stdio servers for the live and rebased revisions. I verified the committed settings, then selected the other settings in isolated processes using the build script’s profile, payload, domain and source hash calculation. I compared raw JSON RPC responses with the same request identifiers, preserving order, metadata, whitespace, structured content and errors. No address substitution or text normalization was used.

For each of the three profiles I tested both payload choices with widget domains both on and off. All 12 configurations returned identical `tools/list` and `resources/list` responses on live and head. Each row groups the two domain settings. Sizes count UTF8 bytes of the result object. The equality check covered the entire response.

| Profile | Payload | Tools | Tool bytes | Resources | Resource bytes | Domain off | Domain on |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| current | meta | 9 | 31,330 | 1 | 501 | Equal | Equal |
| current | full | 9 | 31,330 | 1 | 501 | Equal | Equal |
| slice | meta | 9 | 32,507 | 2 | 680 | Equal | Equal |
| slice | full | 9 | 32,925 | 2 | 680 | Equal | Equal |
| wave | meta | 9 | 33,618 | 5 | 1,299 | Equal | Equal |
| wave | full | 9 | 34,036 | 5 | 1,299 | Equal | Equal |

I sampled distinct requests from the prior review fixture corpus in a reproducible shuffled order. Each configuration reached 36 successful calls for each of the nine tools, counting errors separately. The same sample was used for each configuration. All 3,888 successful pairs and 1,932 error pairs matched byte for byte. I also replayed the 55 positioning cases in the default, committed and wave configurations. All 165 pairs matched, with two expected segment rejections per profile. Across these two runs I compared 5,985 paired calls independently of the rebase thread’s totals.

All listed resources were readable. Six historical aliases returned the expected document in each of the eight configurations that expose the audit widget.

Each listing contained nine tools. The four wave address prefixes matched the independently calculated live values `1dc55238`, `c4fdd52d`, `3354fb84` and `9c248485`. Resource metadata matched after separating the HTML text. The widget documents differ from live only in header markup, style, chart colours, embedded fonts and associated content security policy. Their generated JavaScript modules are byte equal to the prior approved restyle at `afa39b5b`.

## Desktop and mobile checks

Chromium ran locally with reduced motion. I checked the DOM fingerprints, destinations, labels, controls, headings, expanded states, hover, loaded fonts and overflow. Each cell links to the matching committed capture and gives the minimum text contrast in the initial rendered view. Ratios use opaque gradient stops and exclude individual decorative dots.

| Surface | 375 × 812 | 1440 × 960 |
| --- | --- | --- |
| `/404.html` | [Pass](qa/helix-paper-restyle-20261225/m3/404-375.png) · 9.72∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/404-1440.png) · 9.72∶1 |
| `/tools/build-segment-message/` | [Pass](qa/helix-paper-restyle-20261225/m3/build-segment-message-375.png) · 8.10∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/build-segment-message-1440.png) · 8.10∶1 |
| `/connect/` | [Pass](qa/helix-paper-restyle-20261225/m3/connect-375.png) · 6.28∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/connect-1440.png) · 6.28∶1 |
| `/docs/` | [Pass](qa/helix-paper-restyle-20261225/m3/docs-375.png) · 6.28∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/docs-1440.png) · 6.28∶1 |
| `/faq/` | [Pass](qa/helix-paper-restyle-20261225/m3/faq-375.png) · 6.28∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/faq-1440.png) · 6.28∶1 |
| `/` | [Pass](qa/helix-paper-restyle-20261225/m3/home-375.png) · 6.28∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/home-1440.png) · 6.28∶1 |
| `/tools/impact-anchor-market/` | [Pass](qa/helix-paper-restyle-20261225/m3/impact-anchor-market-375.png) · 6.28∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/impact-anchor-market-1440.png) · 6.28∶1 |
| `/tools/impact-craft-message/` | [Pass](qa/helix-paper-restyle-20261225/m3/impact-craft-message-375.png) · 6.28∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/impact-craft-message-1440.png) · 6.28∶1 |
| `/tools/impact-full-audit/` | [Pass](qa/helix-paper-restyle-20261225/m3/impact-full-audit-375.png) · 6.28∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/impact-full-audit-1440.png) · 6.28∶1 |
| `/tools/impact-get-framework/` | [Pass](qa/helix-paper-restyle-20261225/m3/impact-get-framework-375.png) · 6.28∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/impact-get-framework-1440.png) · 6.28∶1 |
| `/tools/impact-identify-champions/` | [Pass](qa/helix-paper-restyle-20261225/m3/impact-identify-champions-375.png) · 6.28∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/impact-identify-champions-1440.png) · 6.28∶1 |
| `/tools/impact-map-alternatives/` | [Pass](qa/helix-paper-restyle-20261225/m3/impact-map-alternatives-375.png) · 6.28∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/impact-map-alternatives-1440.png) · 6.28∶1 |
| `/tools/impact-pinpoint-value/` | [Pass](qa/helix-paper-restyle-20261225/m3/impact-pinpoint-value-375.png) · 6.28∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/impact-pinpoint-value-1440.png) · 6.28∶1 |
| `/tools/impact-translate-execution/` | [Pass](qa/helix-paper-restyle-20261225/m3/impact-translate-execution-375.png) · 6.28∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/impact-translate-execution-1440.png) · 6.28∶1 |
| `/privacy/` | [Pass](qa/helix-paper-restyle-20261225/m3/privacy-375.png) · 6.28∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/privacy-1440.png) · 6.28∶1 |
| `/terms/` | [Pass](qa/helix-paper-restyle-20261225/m3/terms-375.png) · 6.28∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/terms-1440.png) · 6.28∶1 |
| Widget anchor market | [Pass](qa/helix-paper-restyle-20261225/m3/widget-impact-anchor-market-375.png) · 12.53∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/widget-impact-anchor-market-1440.png) · 12.53∶1 |
| Widget segment map | [Pass](qa/helix-paper-restyle-20261225/m3/widget-impact-build-segment-message-375.png) · 10.70∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/widget-impact-build-segment-message-1440.png) · 10.70∶1 |
| Widget segment message | [Pass](qa/helix-paper-restyle-20261225/m3/widget-impact-build-segment-message-message-375.png) · 10.70∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/widget-impact-build-segment-message-message-1440.png) · 10.70∶1 |
| Widget segment message without proof | [Pass](qa/helix-paper-restyle-20261225/m3/widget-impact-build-segment-message-unproved-375.png) · 10.70∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/widget-impact-build-segment-message-unproved-1440.png) · 10.70∶1 |
| Widget segment map without proof | [Pass](qa/helix-paper-restyle-20261225/m3/widget-impact-build-segment-message-unproved-map-375.png) · 10.70∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/widget-impact-build-segment-message-unproved-map-1440.png) · 10.70∶1 |
| Widget full audit | [Pass](qa/helix-paper-restyle-20261225/m3/widget-impact-full-audit-375.png) · 12.53∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/widget-impact-full-audit-1440.png) · 12.53∶1 |
| Widget full audit unavailable | [Pass](qa/helix-paper-restyle-20261225/m3/widget-impact-full-audit-unavailable-375.png) · 12.53∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/widget-impact-full-audit-unavailable-1440.png) · 12.53∶1 |
| Widget identify champions | [Pass](qa/helix-paper-restyle-20261225/m3/widget-impact-identify-champions-375.png) · 12.53∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/widget-impact-identify-champions-1440.png) · 12.53∶1 |
| Widget map alternatives | [Pass](qa/helix-paper-restyle-20261225/m3/widget-impact-map-alternatives-375.png) · 12.53∶1 | [Pass](qa/helix-paper-restyle-20261225/m3/widget-impact-map-alternatives-1440.png) · 12.53∶1 |

The computed colours, mark geometry, navigation and loaded families matched recheck 2 at `9566c3d4` across all 50 views. The minimum contrast was 6.28∶1. All 54 current images matched fresh captures byte for byte, including two consent views and two assistant views. The optional assistant also matched on home, connect and full audit at both widths with a dark device preference. Its role control and Escape key worked.

All hero gradients used `#EADFD6`, `#F3EADF`, `#FBF7F1` and `#FFFDF9`. The dots used `#641220` at 42 percent and `#1D1416` at 22 percent. The home and FAQ labels measured 12.73∶1 on sand. The eight percent shadows use ink. I treated opacity as a property of the permitted colour. The browser’s default grey text colour on empty horizontal rules did not paint content. Their visible lines used `#EADFD6`. Only the official mark and icon artwork used signal red. Outside the mark, the shipped fonts were Fraunces and Instrument Sans.

## Mark and icons

Each live mark was `<span class="hx9-mark" aria-hidden="true">h</span>`. I compared the rules to `gtmhelix-main` at `b53242a2`, including the 9 px radius from `helix-look.css`. The centred grid used 3 px bottom padding, signal red `#C1121F` and white `#FFFFFF` italic 700 Georgia, "DejaVu Serif", serif. Desktop measured 40 px square with 30 px type and mobile 34 px square with 26 px type. Line height matched type size.

| Asset | Source | SHA256 prefix | Result |
| --- | --- | --- | --- |
| `favicon.svg` | `gtmhelix-tools-hub` master `0aaaf573` | `43403cc6` | Byte equal |
| `favicon.ico` | `gtmhelix-main` `b53242a2` | `51ca84ab` | Byte equal |
| `apple-touch-icon.png` | `gtmhelix-main` `b53242a2` | `d1caed5a` | Byte equal |

## Tests and build

| Full suite | Total | Passed | Failed | Skipped |
| --- | ---: | ---: | ---: | ---: |
| Live `6413166b` | 8,998 | 8,981 | 2 | 15 |
| Rebased `a183a3e0` | 9,014 | 8,997 | 2 | 15 |

Both runs used `npm test` with two concurrent test files and exited with status 1. I compared test names, results and duplicate counts. Every baseline outcome was preserved and all 16 additional checks passed. The 37 tests in the three positioning suites passed on both revisions.

* `scripts/test-in-field.mjs` failed on both revisions because the private run20, run21 and run22 fixture pools were unavailable.
* The large input benchmark in `tests/run40s-escape.test.mjs` exceeded the worker CPU budget on both revisions. The benchmark, timing helper and compiled escape code were byte identical. With the original assertions the isolated benchmark passed twice per revision. Live peaks were 55.98 and 84.97 ms. Rebased peaks were 75.79 and 102.33 ms. All were below 250 ms.

Two of the 15 shared skips needed a built comparison reference. I supplied `6413166b` and reran both suites on the rebased head. All 33 checks passed. These reruns are separate from the full suite totals.

Both clean installations used Node 24.19.0. Regenerating both HTML modules left the tracked source unchanged. The plain build selected `current` and changed the four documented profile files. Running `npm run check:current-dist` rebuilt the committed `slice` profile with metadata payload and widget domains on. The emitted file inventory and all 140 files plus the generated profile matched Git exactly. Both `npm audit` and `npm audit --omit=dev` reported zero vulnerabilities on the rebased head.

Only this report is included in the commit. No code change, deployment, merge, tag or pull request was made.
