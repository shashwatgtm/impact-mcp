# Recheck: wave3 panel address pattern, impact-mcp (25 Dec 2026)

**Verdict: READY** (0 blockers, 0 majors, 1 minor carried from the base, 5 info)

Read only recheck for Watcher T. No code, test or existing branch was changed. This file is the only addition. This repository is public: no key, token or password appears here.

## Commits checked

- Head: `claude/impact-panel-alias-history-20261224` at 03ebbccc3bf3181e529be6fe343d754675481ab9 (confirmed with `git ls-remote`, not moved).
- Base: d8d8c920c26db10c16eced2ccdfa2286f51bdbd4. Between them: 6bf51c28 (pattern, README, dist) and 03ebbccc (tests).
- Earlier review: da320b96 on `claude/panel-alias-history-review-20261224` (NOT READY, finding 1: 35 computed wave3 addresses not served).
- Node v22.24.0, npm 10.9.9, `npm ci` exit 0. Clean detached worktrees at base and head.

## Summary of checks

1. Scope: `git diff --stat d8d8c920..HEAD` lists 9 files: `src/widget-layer.ts` (pattern, 4 lines), its outputs `dist/widget-layer.js`, `.js.map`, `.d.ts.map`; the build stamp `src/build-profile.ts` and `dist/build-profile.js`; `README.md:270`; `tests/panel-alias-history.test.mjs` (+70); `tests/wave2-widgets.test.mjs` (+6, -1). No other source, no `netlify/`, no `scripts/`, no change to `src/legacy-panel-addresses.ts`. In scope.
2. Pattern: `src/widget-layer.ts:28` builds `^ui://helix-wave3-[0-9a-f]{12}/(<names>)\.html$` from `Object.keys(selected)`, the same registry selection (`src/widget-layer.ts:24`, WIDGETS filtered by profile) that decides which tools get a panel. In the slice profile that is `impact_full_audit` only. The read handler (`:91`) serves a match with the current view, the requested uri and mime `text/html;profile=mcp-app`. JavaScript `$` without the m flag matches only at the end, so a trailing newline is refused.
3. Refusals: every near miss returns -32602 "Unknown result resource" at the head; the all zero hash serves v2 by design (T-244). The new tests cover them. Reverting the pattern fails 37 positive tests; loosening or unanchoring it fails the near miss test (see Mutation results).
4. Unchanged: tools/list and resources/list byte identical at base and head (in memory client, `cmp`); resources/list has 2 entries; every explicit alias and v2 address returns the same text and `_meta`; `netlify/functions/mcp.mjs` (logged address handling) is unchanged. `npm test`: same 13 failing names at both revisions, no new failure.
5. Generated files: `check:current-dist` fails identically at base and head for the carried reason (minor 1). A slice rebuild changes 0 files at both.
6. Safety: no outbound network call, no secret shaped string, no client or prospect names, no dash used as punctuation and no exclamation mark in user facing text (the only `!` in the added lines is a code negation in a test).

## Findings

| # | Severity | File and line | Finding | Evidence |
|---|---|---|---|---|
| 1 | minor (carried from d8d8c920 review finding 2, not from this change) | scripts/check-current-dist.mjs:5, dist/build-profile.* | `npm run check:current-dist` reports "Committed current build differs: dist/build-profile.d.ts.map" because the committed dist is a slice build and the check rebuilds with `HELIX_PROFILE=current`. Only the four build profile files differ (`src/build-profile.ts`, `dist/build-profile.js`, `.js.map`, `.d.ts.map`); the .d.ts.map differs only because the generated source line length changes. Production builds fresh with the slice profile, so live follows source. | Head and base: check exit 1, `git diff --stat` 4 files, 4 insertions, 4 deletions, all build profile files; diff shows `profile: "slice", domainEnabled: true, buildHash: "3002895ebb1c"` vs `profile: "current", domainEnabled: false, buildHash: "d1735a77731d"`. `HELIX_PROFILE=slice WAVE_PAYLOAD=meta WIDGET_UI_DOMAIN=on node scripts/build-profile.mjs` then `git status --porcelain`: 0 files at base and head. |
| 2 | info | src/build-profile.ts:2, dist/build-profile.js:5 | Build stamp changed 3a6a6182285d to 3002895ebb1c, which is exactly the fresh slice hash of the head source (slice rebuild changes 0 files). In the slice profile it reaches no output, as in the earlier review finding 4. | tools/list and resources/list byte identical across the stamp change. |
| 3 | info | src/widget-layer.ts:28 | `impact_build_segment_message` advertises a panel (`ui://helix/results/chains/v1.html`) but is not in WIDGETS and never had a wave3 address, so the pattern correctly excludes it. Its wave3 shaped address is refused at both revisions and is in the test's no panel list. | Probe: `ui://helix-wave3-<hash>/impact_build_segment_message.html` returns -32602. WIDGETS keys: identify_champions, map_alternatives, anchor_market, full_audit. |
| 4 | info | tests/panel-alias-history.test.mjs (near miss test) | With the pattern reverted, the near miss test still passes, as it must (the base refuses everything). Its teeth are shown by mutation instead: a loosened pattern and an unanchored pattern each fail it. | Mutation results below. |
| 5 | info | README.md:270 | The old README minor (said Full Audit advertises v1) is fixed: it now names v2 and documents the pattern and that pattern addresses are never listed. | `sed -n 270p README.md`. |
| 6 | info | src/widget-layer.ts:28 | By design (T-239, T-244) the pattern serves any 12 lowercase hex hash for a panel tool, including hashes never deployed and the all zero hash. Never listed in resources/list (test checks it). | Probe results below. |

## resources/read results (in memory server, dist as committed)

Earlier review's own requests, at the head (base gives the same result for all eight):

| Address | Head |
|---|---|
| `ui://helix/positioning/v1.html` | served, mime `text/html;profile=mcp-app`, uri echoed, equal to v2 |
| `ui://helix-wave2/impact_full_audit.html` | served, equal to v2 |
| `ui://helix-wave3-88383ada2f02/impact_full_audit.html` | served, equal to v2 |
| `ui://helix-wave3-36c31f41269e/impact_full_audit.html` | served, equal to v2 |
| `ui://helix-wave3-6b8120611bee/impact_full_audit.html` | served, equal to v2 |
| `ui://helix/impact-full-audit/v1.html` | served, equal to v2 |
| `ui://helix/impact-full-audit/v2.html` | served (text sha256 prefix c81e786009c88248 at both revisions) |
| `ui://helix/results/chains/v1.html` | served, its own chains view (sha256 prefix 5fe89bcb23e384d7 at both) |

Random hashes, three per panel tool (only `impact_full_audit` has a panel in this profile):

| Address | Base | Head |
|---|---|---|
| `ui://helix-wave3-3b97c85f254e/impact_full_audit.html` | n/a | served, equal to v2 |
| `ui://helix-wave3-23ad4fbffff2/impact_full_audit.html` | n/a | served, equal to v2 |
| `ui://helix-wave3-244112b42b1d/impact_full_audit.html` | n/a | served, equal to v2 |
| three other random hashes at the base (29b31d98f86b, 5772522d58a8, b377eae8e7ef) | -32602 | n/a |

All 35 review candidates (`ui://helix-wave3-<hash>/impact_full_audit.html`): base 0 of 35 served, head 35 of 35 served, each equal to v2 with the right mime.

Refusals at the head (hash f522f9a22db0), each -32602 "Unknown result resource", same as base:

| Case | Address |
|---|---|
| 11 hex | `ui://helix-wave3-f522f9a22db/impact_full_audit.html` |
| 13 hex | `ui://helix-wave3-f522f9a22db0a/impact_full_audit.html` |
| uppercase | `ui://helix-wave3-A522F9A22DB0/...`, `ui://helix-wave3-6B8120611BEE/impact_full_audit.html` |
| no panel | `.../impact_identify_champions.html`, `.../impact_build_segment_message.html`, `.../not_a_tool.html` |
| wave2 prefix with hash | `ui://helix-wave2-f522f9a22db0/impact_full_audit.html` |
| traversal | `.../../impact_full_audit.html`, `.../../../helix/impact-full-audit/v2.html`, `.../%2e%2e/impact_full_audit.html` |
| extra segment | `.../extra/impact_full_audit.html`, `.../impact_full_audit.html/extra` |
| query, fragment, newline | `...html?v=1`, `...html#x`, `...html` plus newline |
| other | `xui://` prefix, no `.html` |

All zero: `ui://helix-wave3-000000000000/impact_full_audit.html` is -32602 at the base and served, equal to v2, at the head (by design, T-244; asserted in `tests/wave2-widgets.test.mjs:43 to 47`).

## Mutation results (scratch worktree, slice rebuild, `node --test` on the two changed test files)

| Mutation | Result |
|---|---|
| Pattern reverted (`src/widget-layer.ts` from d8d8c920) | 50 tests, 37 fail: all 35 review candidates, "a random valid 12 hex hash serves each panel tool its current view", "metadata and resources over local MCP" (all zero hash). Near miss test passes, as expected. |
| Loosened: `ui://helix-wave[0-9]-[0-9a-fA-F]{11,13}/(?:[^?]*/)?(tools)\.html$`, no start anchor | 2 fail: near miss test, "metadata and resources over local MCP" (near misses there) |
| End anchor removed | 1 fail: near miss test |

## Tests

`npm test`: base tests 7714, pass 7688, fail 13, skipped 13; head tests 7753, pass 7727, fail 13, skipped 13. The failing names are identical (`diff` empty): C-IMP-03 input descriptions; 9 "No region byte parity and three runs: impact_anchor_market" sectors; draft inventory has nine tools; listed names, descriptions and complete schemas match the base commit; file `scripts/test-in-field.mjs`. The head adds 39 tests, all passing.

## Logged address handling

`netlify/functions/mcp.mjs` is unchanged. `LOGGABLE_URI` (`:91`) accepts every pattern address (for example the all zero and the review candidate addresses) and logs malformed ones as "invalid", so the Netlify log search from the earlier review still works.

## Retest after deploy

One POST per address. Expect `mimeType` `text/html;profile=mcp-app` and `uri` equal to the request for the first four; -32602 for the last two.

```
for u in ui://helix-wave3-f3bc2ea9507c/impact_full_audit.html ui://helix-wave3-e79ce931e05f/impact_full_audit.html ui://helix-wave3-000000000000/impact_full_audit.html ui://helix/impact-full-audit/v2.html ui://helix-wave3-F3BC2EA9507C/impact_full_audit.html ui://helix-wave3-f3bc2ea9507/impact_full_audit.html; do
  curl -sS -X POST https://impact.gtmhelix.com/mcp \
    -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' \
    -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"resources/read\",\"params\":{\"uri\":\"$u\"}}" \
    | head -c 200; echo
done
```
