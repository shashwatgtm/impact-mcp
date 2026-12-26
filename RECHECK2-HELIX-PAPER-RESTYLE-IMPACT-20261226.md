# IMPACT Helix Paper recheck 2

26 December 2026

**READY** · 0 blockers · 0 majors · 0 minors open

M3 is closed. The two full suite failures were both documented at the permitted baseline. The revised palette allows the four former sky stops. The current build uses four other approved tokens for the gradient, replaces both dot colours and removes the unapproved rose from the labels. I applied the current 13 token rule to all 16 pages and both widget documents.

I used `git ls-remote` to match the complete requested commit on `codex/helix-paper-restyle-20261225` before testing. The head was `afa39b5b` and the report branch was absent. I read the first recheck at `42999b10` and compared the two subsequent changes against `dc74ca29`. The regression baseline remains `3185852f`.

## Findings

| ID | Grade | Status | Evidence |
| --- | --- | --- | --- |
| M3 | Major | Closed | All 50 views used the same four approved gradient stops and two approved dot colours. Home and FAQ labels used sand at both widths. |
| B1 | Blocker | Remains closed | All 82 live marks matched the official span and styles. No cream or Fraunces substitute appeared. |
| B2 | Blocker | Remains closed | All 18 widget views showed three plain navigation links and a consultation action. The segment page kept its navigation at both widths. Existing destinations matched. |
| M1 | Major | Remains closed | Both listings matched in all six configurations, including all six optional tool metadata fields. Historical addresses still resolved. |
| M2 | Major | Remains closed | Both widths measured 17.76∶1 for the segment hero caption, 12.53∶1 for 404 recovery actions and 15.16∶1 for connection prose and widget footer text. |
| m1 | Minor | Remains closed | The README documents the plain and committed profiles. The committed build reproduced all 140 emitted files and the generated profile. |

## M3 evidence by surface

I used local Chromium with reduced motion and the repository fixture loader, DOM inspector and M3 checks. Every pass below includes a computed style check of the hero and both pseudo elements. The links point to the committed screenshots that matched fresh captures byte for byte. Each ratio is the minimum measured text contrast for that view, using opaque gradient stops and excluding decorative dots.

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

The gradient runs at 165 degrees through `#EADFD6`, `#F3EADF`, `#FBF7F1` and `#FFFDF9`. The dots use oxblood `#641220` at 42 percent opacity and ink `#1D1416` at 22 percent. The shadows use ink at 8 percent. I treated opacity as a property of the approved colour. The relevant rules are in `public/assets/helix.css` lines 155 to 161, `public/assets/helix-look.css` lines 267 to 269 and 705 to 707, `public/assets/chain-tools.css` lines 20 to 23 and `scripts/widget-paper.css` lines 61 to 76.

In `helix.css` line 8 the rose variable now resolves to sand. On home and FAQ, `#4D0D18` on `#F3EADF` measured 12.73∶1. The minimum across all views rose from 5.33∶1 to 6.28∶1. In 22 views Chromium reported a default grey text colour on empty horizontal rules. All had zero text, no text decoration and a visible border of `#EADFD6`. No grey paint was applied there.

The shipped styles, scripts and generated views used only approved colours outside the official mark. Signal red appeared only in the mark and icon artwork. Outside the mark the font families were Fraunces and Instrument Sans. Both loaded at each width. All DOM fingerprints matched after accounting for the original F1 additions. I checked headings, text, labels, destinations, controls, expanded content, primary hover and horizontal overflow.

All 54 current screenshots matched. These include the two consent views and the two assistant views with the same link hovered. The assistant also passed six separate comparisons on home, connect and full audit with a dark device preference. Role selection worked and Escape closed the panel.

## Official mark and icons

I compared `public/assets/helix-mark.css`, the site and the embedded widget rules against `gtmhelix-main` at `b53242a2`. The exact markup was `<span class="hx9-mark" aria-hidden="true">h</span>`. The mark uses a centred grid, 9 px radius, 3 px bottom padding, `#C1121F` background and white `#FFFFFF` text in italic 700 Georgia, "DejaVu Serif", serif. The desktop box measured 40 px with 30 px type. The mobile box measured 34 px with 26 px type. Line height equalled font size.

| Asset | Source | SHA256 prefix | Result |
| --- | --- | --- | --- |
| `favicon.svg` | `gtmhelix-tools-hub` master `0aaaf573` | `43403cc6` | Byte equal |
| `favicon.ico` | `gtmhelix-main` `b53242a2` | `51ca84ab` | Byte equal |
| `apple-touch-icon.png` | `gtmhelix-main` `b53242a2` | `d1caed5a` | Byte equal |

The official SVG retains its own `#FAF8F6` glyph. Its bytes were compared without normalization.

## Regression checks

All 16 HTML files matched F1 after removing stylesheet version parameters. The two widget documents matched F1 outside the style block and its policy digest. Their scripts were identical. No handler or widget listing code changed in this round.

I replayed the same 3,515 requests from the first recheck against paired stdio builds of `3185852f` and `afa39b5b`. All 10,545 response pairs matched byte for byte, including structured content, tool errors and protocol rejections. Each profile returned 2,673 successes, 826 tool errors and 16 protocol rejections. All nine tools were covered. Both listings matched without substitutions.

| Build | `tools/list` bytes | `resources/list` bytes | Resources | Answer differences |
| --- | ---: | ---: | ---: | ---: |
| Default | 31,330 | 501 | 1 | 0 |
| Committed | 32,507 | 680 | 2 | 0 |
| Wave | 33,618 | 1,299 | 5 | 0 |

I separately compared both listings across all three revisions. This included both wave payloads with widget domains on and off. Local HTTP comparisons against `dc74ca29` matched both listings and all 141 paired calls. Only HTML text changed on resource reads. Six prior aliases resolved in both enabled profiles and all 24 malformed reads were refused.

### Test results

| Full suite | Total | Passed | Failed | Skipped |
| --- | ---: | ---: | ---: | ---: |
| Saved baseline `3185852f` | 8,963 | 8,947 | 1 | 15 |
| Fresh run `afa39b5b` | 8,977 | 8,960 | 2 | 15 |

The full run used Node 24.19.0 with three concurrent test files and exited with status 1. Comparing names and counts with the first recheck baseline log found the same 15 skips, 14 new passes and one passing timing check that failed this time. The original review at `4dbec266` documents both failures on `3185852f`.

* `scripts/test-in-field.mjs` requires unavailable private run20, run21 and run22 fixtures. This coverage remains unverified.
* `tests/run40s-escape.test.mjs` exceeded the worker CPU budget under load. The test, timing helper and compiled escape code are byte identical to the baseline. With the original assertions, the standalone test passed twice on each revision. The head peaks were 107.35 and 71.98 ms against a 250 ms limit. Baseline peaks were 123.24 and 133.18 ms.

I applied the requested allowance for documented baseline failures. No new failure persisted. All 144 focused checks passed with the built reference, including renderer snapshots, aliases, resource composition and refusals.

Both full and production npm audits reported zero vulnerabilities. Regenerating both widget sources produced identical bytes. The plain build selects `current` and changes the four documented profile files. I ran `npm run check:current-dist` after the default and wave builds. Both returned the exact committed `slice` output with metadata payload and widget domains enabled.

Only this report is included in the commit. No deployment, merge, tag or pull request was made.
