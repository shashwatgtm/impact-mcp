# IMPACT r2 full scope review (T-267)

Reviewer: Watcher T2 read only release review, 25 Dec 2026 (fired 24 Dec 2026 19:23 UTC).
Branch: `release/impact-mcp-20261224-r2`, head `d4d05f75246a5961c841fee90695b6910b7a777d` (head had not moved).
Tooling: Node v24.24.0, npm 11 via /opt/node24; clean clone in a scratch folder, branches fetched by exact name.

## Verdict: READY WITH MINORS

| Severity | Count |
|---|---|
| BLOCKER | 0 |
| MAJOR | 0 |
| MINOR | 3 |
| INFO | 6 |
| NOISE | 1 |

Reviewable: b6524a2c, 41a76868, 9d8fa514 and 03ebbccc are all ancestors of the head (57f95c5b and 81dffc7b too).

## Findings

| ID | Severity | Area | Finding |
|---|---|---|---|
| M1 | MINOR | Commit messages (11) | The nine hardening commits fa620fe, 9b01c42, 64ec648, 817afd4, d16dbba, aafe090, dafef4a, d734a5e and 41a7686 (branch codex/impact-test-hardening-20261224, merged by 2b3af38) do not carry `[skip netlify] [skip ci]`. Every other new commit does (9d8fa51 and the four picks carry it on a later line). These are already published history and cannot be fixed without a rewrite; the head commit d4d05f75 carries the trailer, so pushing the release branch does not trigger a build. |
| M2 | MINOR | Tests (2) | The T-199 regression tests cover `{{first_name}}`, "Cut scope; drop table stakes features" and "drop table stakes features" only. A probe at the head shows `${amount}`, `Save $5,000 a year`, `{braces}`, `x' OR '1'='1` and `'; DROP TABLE invoices; --` are all accepted by impact_craft_message and impact_build_segment_message, but no test pins the `${...}` or dollar amount cases. |
| M3 | MINOR | Build (4) | `npm ci && npm run build` with no environment builds the `current` profile and leaves 4 files modified (src/build-profile.ts, dist/build-profile.js, .js.map, .d.ts.map). Building with the committed settings (HELIX_PROFILE=slice WAVE_PAYLOAD=meta WIDGET_UI_DOMAIN=on) leaves git status clean, and check:current-dist passes. The header comment "Committed builds must use current" contradicts the committed slice profile. Unchanged since b6524a2c (reviewed READY); recorded so the build instructions name the settings. |
| I1 | INFO | Scope (1) | Two documentation files arrive with picks, not reports or receipts: docs/WIDGET-V2-STAMP-PATCH-20261224.md (7eb0d08, 37632d3; present in live 9d8fa514) and PANEL-ALIAS-HISTORY.md (8d52087; present in 03ebbccc). |
| I2 | INFO | Tests (5) | 81dffc7b ran 9239 tests and the head 8940. The difference is the injection cases sql, statement, template and interpolation removed on purpose by 10582346 (T-199). Every test that passes at 57f95c5b, b6524a2c, 9d8fa514 or 03ebbccc also passes at the head. |
| I3 | INFO | Dependencies (10) | Live 9d8fa514 audits at 8 (1 critical, 4 high, 2 moderate, 1 low); with --omit=dev 3 (1 critical cross-spawn, 1 moderate, 1 low: cross-spawn, hono, semver). The head audits at 0. The production bumps (cross-spawn 7.1.2, hono 4.13.28, semver 7.8.6) were already in b6524a2c. |
| I4 | INFO | Panels (7) | impact_build_segment_message has a panel today (`ui://helix/results/chains/v1.html`) but was never in WIDGETS, never served a wave3 address, and its wave3 address is refused. Consistent with PANEL-ALIAS-HISTORY.md. |
| I5 | INFO | Panels (7) | The three wave2 addresses for impact_identify_champions, impact_map_alternatives and impact_anchor_market (wave profile only) are refused, as PANEL-ALIAS-HISTORY.md records: those tools have no panel today. |
| I6 | INFO | Merges (3) | All recorded conflicts (2b3af38, 27e32b24, ff873b1c and the four picks) are in generated files only: build-profile.ts/.js and source maps. Non generated files auto merged; 2b3af38 equals the replayed auto merge apart from those files, and 81dffc7b regenerated them. |
| N1 | NOISE | Old failures (9) | `scripts/test-in-field.mjs`: fails at every commit tested. Harness only: "In-field suite requires HELIX_WORK pointing to the private work folder with the run20, run21 and run22 fixtures." Private fixtures absent in this environment. |

## 1. Scope

`git diff b6524a2c..HEAD`: 56 files. Source changes are only src/chain-inputs.ts, escape-inputs.ts, index.ts (hardening and T-199), legacy-panel-addresses.ts, widget-layer.ts, widget-document.ts (live and alias picks), build-profile.ts (generated); netlify/functions/mcp.mjs and netlify/lib/error-log.mjs (e7de5c56, 9d8fa514); README.md (430630c); package.json and package-lock.json (T-207); tests and fixtures; dist (generated). No src/lookup.ts, no DNS code (b6524a2c has none either). No reports, receipts or archives outside tests.

## 2. Earlier findings

- T-199 majors closed. hasUnsafeMarker and all callers are removed (10582346). Head tests `impact_craft_message accepts {{first_name}}` and `... Cut scope; drop table stakes features` fail at 81dffc7b (2 fail, 1 pass) and pass at the head (3 pass). Probe at the head: braces, `${x}`, dollar amounts and SQL words are accepted by both tools. Real unsafe markers behave exactly as at 81dffc7b: `<script>`, hidden controls (C1 U+0085, bidi U+202E) and assistant instructions are refused by impact_build_segment_message and escaped or quoted by impact_craft_message.
- T-207 closed: linkedom 0.18.15, override domutils ^4.1.2, head audit 0.
- T-194 I1 to I4 traced in 33d7b086, 45bd0641 and b2526a5a. The C-IMP-03 description pins (current_customers and sales_cycle with "Format is text. For example, ...") are byte identical in ae05f453 src/index.ts. Fixture changes since b6524a2c are hash values only (16 sha, 9 sha256, 1 impact_full_audit digest, 1 base); no assertion loosened, no test deleted, no new skip. The only new conditional skip (`Full Audit served panel` when profile is current) comes from live e7de5c56 and does not apply to the committed slice profile.

## 3. Merges and picks

- ff873b1c tree 7391cb29 equals first parent c14ecb3 tree. 27e32b24 tree e6f8fd93 equals first parent 37632d3 tree.
- Picks against originals: 37632d3 = 9d8fa514 and c14ecb3 = 03ebbccc except messages; 8d52087 = 9111472; 7eb0d08, 21b7bcb and 430630c drop only the generated build hash (and widget-layer.js.map) hunks, which 99121c23 and d4d05f75 regenerate. 7eb0d08 records base e7de5c56 in the chain fixture where e7de5c56 recorded 57f95c5b, explained in its message.

## 4. Generated files

```
$ HELIX_PROFILE=slice WAVE_PAYLOAD=meta WIDGET_UI_DOMAIN=on npm run build   # after npm ci
$ git status --porcelain          # (empty)
$ npm run check:current-dist
Verified 140 compiled files and src/build-profile.ts (slice)
ℹ pass 1
ℹ fail 0
```

Committed profile: slice, payload meta, domainEnabled true, the same as b6524a2c (only buildHash differs). See M3 for the plain build.

## 5. Tests (npm test, Node 24)

| Commit | tests | pass | fail | skip | todo |
|---|---|---|---|---|---|
| 57f95c5b | 7696 | 7669 | 14 | 13 | 0 |
| b6524a2c | 7752 | 7724 | 13 | 15 | 0 |
| 9d8fa514 (live) | 7707 | 7680 | 14 | 13 | 0 |
| 03ebbccc (alias candidate) | 7753 | 7726 | 14 | 13 | 0 |
| 81dffc7b (reference) | 9239 | 9211 | 13 | 15 | 0 |
| d4d05f75 (head) | 8940 | 8924 | 1 | 15 | 0 |

The fail count includes the file level entry for scripts/test-in-field.mjs. Failures at the older commits are the pins refreshed by T-194 (C-IMP-03, nine no region parity hashes, the draft inventory and base schema checks) and, at 57f95c5b, 9d8fa514 and 03ebbccc, "the escape pass: every escaped value is inert by itself (unit)", fixed by the hardening. None fails at the head. Head skips: 15 (PH3 and PH3b comparisons need PH3_BASE, pool scenario checks need private pools, three content tools not in this server), the same set as b6524a2c.

## 6. Parity

- `git rev-list 9d8fa514 ^HEAD`: empty. `git rev-list 03ebbccc ^HEAD`: empty.
- Over stdio (dist/index.js) with the repo fixtures (tests/hardening-20261224/examples.mjs) at 9d8fa514, 03ebbccc and the head: initialize (server impact-mcp 2.2.28, capabilities, instructions), tools/list (9 tools), resources/list, resources/templates/list and one tools/call per tool (plus the Build Segment Message message stage) are byte identical across all three. All 10 calls succeed.
- Differences found, all traced as intended:
  - resources/read of 5 addresses served by the head and 03ebbccc but refused by 9d8fa514 (positioning v1, wave2 Full Audit, wave3 88383ada2f02, wave3 36c31f41269e, and any well formed wave3 hash): 21b7bcb and 430630c (picks of d8d8c92 and 6bf51c2).
  - Full Audit panel `_meta` drops `openai/widgetDomain` against both 9d8fa514 and 03ebbccc: a3b39193 (already in b6524a2c).

## 7. Panels

Addresses from `git log -p -S "ui://"`: served addresses are `ui://helix/impact-full-audit/v2.html` (current), `ui://helix/impact-full-audit/v1.html`, `ui://helix/positioning/v1.html`, `ui://helix-wave2/impact_full_audit.html`, `ui://helix-wave3-6b8120611bee/impact_full_audit.html`, `ui://helix-wave3-88383ada2f02/impact_full_audit.html`, `ui://helix-wave3-36c31f41269e/impact_full_audit.html` (Test plugin copy, not in history), the wave2 template for three tools with no panel today, and `ui://helix/results/chains/v1.html` (current, Build Segment Message). Others are test placeholders.

At the head every Full Audit address above, the all zero hash and a random well formed wave3 hash return the v2 panel (same text hash c81e786009c8, same `_meta`, uri echoed). Chains v1 serves its own current panel.

resources/list size: 2 at 9d8fa514 and 2 at the head (`ui://helix/impact-full-audit/v2.html`, `ui://helix/results/chains/v1.html`); no alias or wave3 address is listed.

| Refused case (normal -32602 "Unknown result resource") | Head | Test covers it |
|---|---|---|
| 11 hex hash | refused | yes |
| 13 hex hash | refused | yes |
| uppercase hex | refused | yes (also mixed case) |
| tool with no panel (impact_get_framework, impact_identify_champions, impact_build_segment_message) | refused | yes |
| wave2 prefix with a hash | refused | yes |
| path traversal (`../`, `../../helix/...v2.html`, `%2e%2e`) | refused | yes |
| extra segment (before the tool or after `.html`) | refused | yes |
| query string | refused | yes (also trailing newline) |

`git diff 03ebbccc..HEAD` on the panel files (src/widget-*.ts, src/legacy-panel-addresses.ts) is only the a3b39193 hunk in src/widget-layer.ts. Full Audit metadata at the head equals 03ebbccc apart from `openai/widgetDomain`: ui.domain `https://impact.gtmhelix.com`, ui.csp and openai/widgetCSP empty, prefersBorder true in both.

## 8. Logging and outbound

- Request log (netlify/functions/mcp.mjs, e7de5c56 and 9d8fa514): `helix-mcp {method, uri, tool, app}`. method only from a fixed list of protocol names, otherwise "unknown"; uri only for resources/read and only if it matches `^ui://[A-Za-z0-9._/-]+$`, capped at 200 characters, otherwise "invalid"; tool only if it is a declared tool name; app one of a few fixed words from the User-Agent. No bodies, arguments, keys or personal data.
- Error log (netlify/lib/error-log.mjs): `helix-mcp error {class, code, route}`; class letters only, code numeric or upper case token, never the message or stack.
- `git grep -n 'fetch(' -- src ':!src/vendor'`: no matches. `git grep -n 'lookup(' -- src`: no matches.
- Outbound network paths: Netlify Blobs from netlify/lib/usage-count.mjs (usage count) and netlify/edge-functions ai-bot counter and reader; `fetch` in scripts/check-panel-addresses (manual dev script, unchanged since 57f95c5b). The stdio server makes no network calls.

## 9. Old failures at the head

| Test | File | Cause | Class |
|---|---|---|---|
| scripts/test-in-field.mjs (file level) | scripts/test-in-field.mjs | HELIX_WORK private fixtures (run20, run21, run22) absent | NOISE (harness only; fails identically at all six commits) |

## 10. Dependency gate

| Commit | npm audit | npm audit --omit=dev |
|---|---|---|
| 9d8fa514 | 8 (critical 1, high 4, moderate 2, low 1) | 3 (critical 1, moderate 1, low 1) |
| head | 0 at every severity | 0 at every severity |

Lockfile changes since b6524a2c, all dev only: linkedom 0.18.12 to 0.18.15 and its tree (css-select 7.0.0, css-what 8.1.0, dom-serializer 3.2.0, domutils 4.1.2 by override, entities 9.0.0, nth-check 3.0.1, boolbase 2.0.0, cssomnom 0.1.12 replacing cssom, nested domhandler 6.0.1 and domelementtype 3.0.0). No unexplained bump.

## 11. Safety and text

- No secrets, no client or prospect names in the diff.
- New user facing text (Full Audit panel statuses from e7de5c56, input errors "is longer than 4,000 characters. Shorten it", "must be text", "must be a list", README panel paragraph): no dashes as punctuation, no exclamation marks.
- Region or country names added to answers by new commits: none.
- Trailers: see M1.
