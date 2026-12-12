# IMPACT release review

12 December 2026  ·  Main `b1f02b8`  ·  Release code `40545439`

**NOT READY**

All 7,635 tests that passed on main passed again. There were 0 new failures. The private release check still cannot run its 10 cases because the 7 required files from runs 20, 21 and 22 are unavailable. The check returned exit code 1 on both revisions.

All 9 tools answered on both servers. 2 answers matched and 7 changed as intended. No definition changed. All 7 requested site routes were present on both sides.

## Scope

Branch `codex/release-wave2-impact-mcp-20261212`

11 of 11 items included. 0 held. The release branch already contained all 11 tips at `a2c43ca` and descended from the specified main. I verified the overlapping changes, preserved that history and rebuilt the source with LF endings.

The [summary](https://github.com/shashwatgtm/impact-mcp/blob/d000e867c34b504551b79b7a4b77aa32ee2e201c/FIX2-REPORT.md) lists the original work. Each item below links to its individual FIX2 report.

| Item | Included work |
| --- | --- |
| [5](https://github.com/shashwatgtm/impact-mcp/blob/42090ba5fc3ebc8a76f64ec473767e6ff7178360/FIX2-REPORT.md) | Give a proof example even when feedback is blank. |
| [6](https://github.com/shashwatgtm/impact-mcp/blob/ef7d336adae1338df9c5385e3fb1dae1db340ec1/FIX2-REPORT.md) | Keep the 250 ms CPU limit and detect stalls. |
| [14](https://github.com/shashwatgtm/impact-mcp/blob/bb2da7eb08b4e345401e5d81215fbb019173f3e6/FIX2-REPORT.md) | Reject a fragment in a value headline. |
| [15](https://github.com/shashwatgtm/impact-mcp/blob/daf96b374b7a8af39aefbd47a32ba997942e1166/FIX2-REPORT.md) | Keep complete outcomes and verify verbs and page examples. This includes 14. |
| [16](https://github.com/shashwatgtm/impact-mcp/blob/ce926ce67a034ea6256d8e596f1e46a99a15edd6/FIX2-REPORT.md) | Align public files with the canonical pages. |
| [19](https://github.com/shashwatgtm/impact-mcp/blob/cbf979446786056b881db64c1140e909d39aff64/FIX2-REPORT.md) | Check the current definitions and examples. Keep the private check separate. |
| [20](https://github.com/shashwatgtm/impact-mcp/blob/b39612adcd4d34f233beb77fbdbdcfe43f9fe1f1/FIX2-REPORT.md) | Verify the hosted build, discovery and dependency versions. |
| [21](https://github.com/shashwatgtm/impact-mcp/blob/94c8382f192962f7ef1d87d391ed3c9a73308557/FIX2-REPORT.md) | List all 9 tools and point to the canonical pages. |
| [22](https://github.com/shashwatgtm/impact-mcp/blob/5a79ea180b707f8f80c59bfc970115753cadd994/FIX2-REPORT.md) | Check seller confirmation and the handoff between stages. |
| [23](https://github.com/shashwatgtm/impact-mcp/blob/8b028c51744157b5bcf36d428d890bc81f3fec75/FIX2-REPORT.md) | Recognise 7 additional markets without borrowing evidence. |
| [deps](https://github.com/shashwatgtm/impact-mcp/blob/f63d6d9cec7a130642b8b98b017cdd324598eeca/FIX2-REPORT.md) | Update the process launcher from 7.0.6 to 7.1.2. Item 20 carries the same lock entry. |

## Build and deployment files

Both revisions passed `npm ci` and `npm run build` on Node 24.19.0. The settings in `netlify.toml` select the `slice` profile, `meta` payload and widget domain `on`. The release build identifier is `fb9dd189d0b8`.

| Directory | Tracked files | Git tree |
| --- | --- | --- |
| `dist` | 136 | `8c91f4e183887b90309972907a97650ab59466e9` |
| `public` | 85 | `c1abdd2404ba915317f9a3018f2c4407306c9232` |
| `netlify/functions` | 3 | `a6030cefc2d8c6ee15780de220699f67f70599b1` |

A clean build with an empty output directory reproduced all 136 compiled files byte for byte. All tracked text uses LF. The publish directory is `public`. The function entries are `api.mjs`, `mcp.mjs`, `usage-prune.mjs`.

All 3 local function archives passed integrity checks. The packaging tool `@netlify/zip-it-and-ship-it` 16.8.0 automatically uses Node File Trace for version 2 functions even with `esbuild` configured. I ran the packaged MCP handler locally. Its complete results matched the branch handler. The compiled standard input server returned the same tool text. Nothing was deployed.

## Test comparison

Main ran `npm test` with automatic discovery. The release ran `npm test` for all 112 test files and ran `node scripts/test-in-field.mjs` separately. The totals below count the private check once on each side.

| Measure | Main | Release |
| --- | --- | --- |
| All cases including the private check | 7,662 | 7,730 |
| Cases run by `npm test` | 7,662 | 7,729 |
| Failures in `npm test` | 14 | 0 |
| Passed | 7,635 | 7,716 |
| Failed offline | 13 | 0 |
| Failed private check | 1 | 1 |
| Skipped | 13 | 13 |
| Pending | 0 | 0 |
| Cancelled | 0 | 0 |

Offline failures fell from 13 to 0. All 68 added tests passed. I compared test names and duplicate occurrences. No previous pass was lost. Skips and pending cases were unchanged.

An additional unfiltered run confirmed that the private script was the only failure. All 38 additional message and value comparisons passed using the independently built main as their reference.

### Every failure on main

The numbers identify cases in run order. A range pairs each case with the corresponding case in the other column. The private script remains a separate failure.

| Main | Release | Check | Release result |
| --- | --- | --- | --- |
| 1 | Separate check | Private evaluation files | Blocked |
| 9 | 10 | Complete tool inventory | Pass |
| 80 | 81 | Market input descriptions | Pass |
| 253 to 261 | 257 to 265 | Market sizing without a region across 9 sectors | Pass |
| 6892 | 6957 | Escaping and CPU budget | Pass |
| 6969 | 7036 | Segment inventory and example answers | Pass |

## Live and local MCP

I compared `https://impact.gtmhelix.com/mcp` and the local HTTP server with `Accept: application/json, text/event-stream`. Both sides negotiated `2025-11-25` and returned version 2.2.28. The rebuilt main also matched live on initialization, listing and every call.

**Tool changes.** Both lists contain 9 entries in the same order. There are 0 additions, 0 removals, 0 renames, 0 description changes, 0 schema changes and 0 metadata changes. There are no changed definitions to attribute to a FIX2 report.

The SHA256 values cover the exact response body with request ID 1 for `initialize` and 2 for `tools/list`. The result hashes cover just the compact JSON result in received order, encoded as UTF8.

| SHA256 | Live | Build |
| --- | --- | --- |
| `initialize` raw | `d4c4f8942b711faae037263301578b91e894f0d83df995407affc96325a9dc3c` | `d4c4f8942b711faae037263301578b91e894f0d83df995407affc96325a9dc3c` |
| `initialize` result | `0656d5e56714a8b7e7650e1d85691a7fff51b10641dfcbd848a23a002e5be382` | `0656d5e56714a8b7e7650e1d85691a7fff51b10641dfcbd848a23a002e5be382` |
| `tools/list` raw | `a5898503d00e95b33dcedabc3feb8edd0328540819afa86643554cac35554392` | `a5898503d00e95b33dcedabc3feb8edd0328540819afa86643554cac35554392` |
| `tools/list` result | `f84916e0fc6218c43ac10da837b3df59521809178b1753bee03b4058121763ee` | `f84916e0fc6218c43ac10da837b3df59521809178b1753bee03b4058121763ee` |

### One real call per tool

Each pair used the identical request body. I joined the returned text blocks with LF, masked timestamps and compared the complete text. No timestamp required masking. Counts below are UTF8 bytes. Every changed result also matched the complete response from the individual FIX2 implementation named below.

The inputs covered reconciliation sold in Thailand, a long outcome beginning with “Faster reviews,” blank audit feedback and a segment map awaiting seller choices. No customer identities were used.

| Tool | Live | Build | Text comparison |
| --- | --- | --- | --- |
| `impact_get_framework` | 13696 | 13701 | Intended by 23. Recognises Thailand. |
| `impact_identify_champions` | 8977 | 8982 | Intended by 23. Recognises Thailand. |
| `impact_map_alternatives` | 8043 | 8048 | Intended by 23. Recognises Thailand. |
| `impact_pinpoint_value` | 10683 | 10723 | Intended by 14 and 15. Requests a complete outcome. |
| `impact_anchor_market` | 13221 | 13226 | Intended by 23. Recognises Thailand. |
| `impact_craft_message` | 7521 | 7521 | Identical |
| `impact_translate_execution` | 5492 | 5497 | Intended by 23. Recognises Thailand. |
| `impact_full_audit` | 7580 | 7767 | Intended by 5. Gives a proof example. |
| `impact_build_segment_message` | 18128 | 18128 | Identical |

Item 23 replaces the draft notice and general advice in 5 replies with the correct Southeast Asia heading and an explicit gap in local evidence. No rule from another country was added. Items 14 and 15 replace a 2 word fragment with a request for a complete outcome of at most 24 words. Item 5 adds 1 example without claiming that the seller supplied evidence. The 7 changed replies matched the original implementations of 23, 15 and 5 respectively.

## Site checks

All 7 routes returned HTTP 200 with the expected content on both sides. Live docs followed 1 redirect to the canonical address. The local check read the published files directly.

| Route | Live bytes | Local file bytes |
| --- | --- | --- |
| `/connect/` | 44353 | 44353 |
| `/faq/` | 31788 | 31788 |
| `/docs/` | 46996 | 46996 |
| `/privacy/` | 21466 | 21466 |
| `/terms/` | 20516 | 20516 |
| `/sitemap.xml` | 1254 | 1254 |
| `/llms.txt` | 11990 | 11990 |

All 7 published files matched the final live responses byte for byte.

## Risks

The private check requires `HELIX_WORK` to point to all 7 evaluation files. It verified 0 of 10 private cases. The public suite cannot establish those results.

## Seen, not touched

The inherited release history includes 11 merge commits, 6 without the skip marker. No history was rewritten. Four existing lines in `src/index.ts` retain trailing spaces after conversion to LF. The remote reported 4 dependency alerts on main. The dependency changes here are limited to items 20 and deps.

No change was made to main or any live site. No pull request, merge or deployment was made during this run.
