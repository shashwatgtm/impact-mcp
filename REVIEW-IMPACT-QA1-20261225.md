# Review: IMPACT QA1 quoted software routing

Branch `codex/impact-quoted-software-20261225` at `af22b228510ef9209a5507e366107b556ed99a1f`, compared with live `d4d05f75246a5961c841fee90695b6910b7a777d`. Reviewed 25 Dec 2026 with Node 24.24.0, read only. No deploy, merge, tag or netlify command was run.

## Verdict: READY WITH MINORS

| Severity | Count |
| --- | ---: |
| Blocker | 0 |
| Major | 0 |
| Minor | 1 |
| Noise | 1 |
| Info | 5 |

## Findings

| ID | Severity | Area | Finding |
| --- | --- | --- | --- |
| M1 | MINOR | Routing | A direct question wrapped in quotes inside a legacy request field now bypasses the standalone note. Example: `product_description: "\"Which CRM should we buy?\""` returns the full champions answer; at d4d05f75 it returned the booking line alone. Same for all eight tools (see the "quoted legacy" rows). The quote rule in `src/software-policy.ts` applies to every text, not only evidence. T8 and V8 do not need it, since T8 is caught by the attribution rule and field selection and V8 by field selection. Consider limiting the quote rule to the `request` field or to evidence. |
| N1 | NOISE | Tests | `scripts/test-in-field.mjs` fails at both revisions: private run20, run21 and run22 fixtures under HELIX_WORK are absent. Expected. |
| I1 | INFO | Routing | Unquoted software questions in fields outside the legacy list (for example `competitor`, `customer_feedback`, `competitors`, audit `target_customer`, craft `key_benefit`) no longer trigger any note. This is the intended scope change that fixes V8 and is documented in FIX-QA1.md. |
| I2 | INFO | Schema | `request` is accepted by the first eight tools but is not declared in any published schema (tools/list is unchanged, as required). Only callers who know about it can use it. When `request` is a string it takes precedence and the legacy fields are not checked, as documented. |
| I3 | INFO | Output | The V8 answer uses the competitor note literally: "Unlike which CRM should we buy instead?, the product checks invoice exceptions before approval." This is the existing writer behaviour, now reachable. |
| I4 | INFO | Build | A plain `npm run build` (default current profile) modifies `src/build-profile.ts` and three `dist/build-profile.*` files at both revisions. With the committed profile (`HELIX_PROFILE=slice WAVE_PAYLOAD=meta WIDGET_UI_DOMAIN=on npm run build`) git status stays clean. Pre-existing. |
| I5 | INFO | Base | d4d05f75 is not an ancestor of `main` (57f95c5b). The branch sits on the live release line, as the brief states. |

## 1. Scope

`git diff --stat d4d05f75..HEAD`: 20 files. Source: `src/build-profile.ts`, `src/index.ts`, `src/segment-message-registration.ts`, `src/segment-message.ts`, `src/software-policy.ts`. Generated dist for those five (13 files). New `tests/qa1-quoted-software.test.mjs`. New `qa/plugin-qa-20261224/FIX-QA1.md`. Nothing else. Head is 2 commits on d4d05f75 and 0 behind; d4d05f75 is the parent of 49bcda2f.

## 2. The fix

The 9 tests in `tests/qa1-quoted-software.test.mjs` fail 9 of 9 against the d4d05f75 dist and pass 9 of 9 at the head.

| Probe | d4d05f75 first line | Head first line | Software line at head |
| --- | --- | --- | --- |
| T8 `impact_full_audit` | This tool and Helix do not advise on software in that category. Please ask a specialist in that field. | # IMPACT Positioning Audit | none |
| V8 `impact_craft_message` | Which software fits your case is a judgement call. Ask [person]: book 45 minutes at [booking link] | # Positioning and Messaging | none |

Head answer text SHA256: T8 `6c445296e77204009c54a6ead3bc0ead4dcf23a8bb2f34d435b817424692540e` (7,661 characters), V8 `1b0736ed3fff9ea425fa408d5f7e3afd67d895a4456cf4916937cbe4e5e9e85e` (7,225 characters). Both match FIX-QA1.md.

## 3. Answers over stdio

One stdio server per revision (`node dist/index.js`), 100 probes each: tools/list, resources/list, 22 resources/read, 9 fixture calls from `tests/hardening-20261224/examples.mjs`, and 67 software routing calls (T8, V8, explicit CRM, ERP and plain requests per tool, every legacy field with a CRM and an ERP question, quoted legacy, non legacy fields, segment brief fields and a segment extra field). Hashes are SHA256 of the JSON result.

66 of 100 are byte equal, including all 9 fixtures, all 26 legacy field questions (standalone notes kept), all 8 plain requests, segment `brief.problem` and `brief.trigger`, and the segment extra `request` field (still rejected). The 34 differences are all software routing cases:

| Case | d4d05f75 | Head | Reason |
| --- | --- | --- | --- |
| T8 | `b776be9b072a9ef6` | `dccaf9d52b833ba1` | QA1 T8 fix: attributed customer question in customer_feedback is evidence; full audit returned |
| V8 | `d27f8bc9c21908af` | `2a1169b2d77b57c0` | QA1 V8 fix: competitor field is not a request field; craft message returned |
| T8 +request CRM | `b776be9b072a9ef6` | `2c022e6f188a79a2` | explicit request field: full answer plus one final note instead of the note alone |
| V8 +request ERP | `2044bc9558007181` | `d6f88e6b3a948764` | explicit request field: full answer plus one final note instead of the note alone |
| request CRM impact_get_framework | `d27f8bc9c21908af` | `c652874fd9b117fe` | explicit request field: full answer plus one final note instead of the note alone |
| request ERP impact_get_framework | `2044bc9558007181` | `39dff7fb75e4fdae` | explicit request field: full answer plus one final note instead of the note alone |
| quoted legacy impact_get_framework.sector | `d27f8bc9c21908af` | `d9ef0a40ded04350` | quoted question in a legacy field is no longer read as a direct request (see M1) |
| request CRM impact_identify_champions | `d27f8bc9c21908af` | `c10c5009715ccbf2` | explicit request field: full answer plus one final note instead of the note alone |
| request ERP impact_identify_champions | `2044bc9558007181` | `05c5c9d188d7bedc` | explicit request field: full answer plus one final note instead of the note alone |
| quoted legacy impact_identify_champions.product_description | `d27f8bc9c21908af` | `35b591ee7fdf181a` | quoted question in a legacy field is no longer read as a direct request (see M1) |
| request CRM impact_map_alternatives | `d27f8bc9c21908af` | `c83c5894d51ecdc3` | explicit request field: full answer plus one final note instead of the note alone |
| request ERP impact_map_alternatives | `2044bc9558007181` | `1d0da38d267add6d` | explicit request field: full answer plus one final note instead of the note alone |
| quoted legacy impact_map_alternatives.your_product | `d27f8bc9c21908af` | `d210bf9d957c5bc3` | quoted question in a legacy field is no longer read as a direct request (see M1) |
| request CRM impact_pinpoint_value | `d27f8bc9c21908af` | `8f3e5400f998c2b7` | explicit request field: full answer plus one final note instead of the note alone |
| request ERP impact_pinpoint_value | `2044bc9558007181` | `f70f6d8d2992c207` | explicit request field: full answer plus one final note instead of the note alone |
| quoted legacy impact_pinpoint_value.category | `d27f8bc9c21908af` | `bc1985a930a1978a` | quoted question in a legacy field is no longer read as a direct request (see M1) |
| request CRM impact_anchor_market | `d27f8bc9c21908af` | `543a02d6563b92fb` | explicit request field: full answer plus one final note instead of the note alone |
| request ERP impact_anchor_market | `2044bc9558007181` | `5fc611056f7b0dca` | explicit request field: full answer plus one final note instead of the note alone |
| quoted legacy impact_anchor_market.product_description | `d27f8bc9c21908af` | `4d43e3f0652220c0` | quoted question in a legacy field is no longer read as a direct request (see M1) |
| request CRM impact_craft_message | `d27f8bc9c21908af` | `9d996fabae7519be` | explicit request field: full answer plus one final note instead of the note alone |
| request ERP impact_craft_message | `2044bc9558007181` | `f6e0377b7776f90f` | explicit request field: full answer plus one final note instead of the note alone |
| quoted legacy impact_craft_message.target_customer | `d27f8bc9c21908af` | `b1afbda5e7bcc6b7` | quoted question in a legacy field is no longer read as a direct request (see M1) |
| request CRM impact_translate_execution | `d27f8bc9c21908af` | `9ce724ac795ea1b4` | explicit request field: full answer plus one final note instead of the note alone |
| request ERP impact_translate_execution | `2044bc9558007181` | `eef98974b938eab1` | explicit request field: full answer plus one final note instead of the note alone |
| quoted legacy impact_translate_execution.positioning_statement | `d27f8bc9c21908af` | `9f368b8231ded30e` | quoted question in a legacy field is no longer read as a direct request (see M1) |
| request CRM impact_full_audit | `953844b976b1a387` | `42024e9d84a91175` | explicit request field: full answer plus one final note instead of the note alone |
| request ERP impact_full_audit | `b776be9b072a9ef6` | `0f51cdf6ab191be5` | explicit request field: full answer plus one final note instead of the note alone |
| quoted legacy impact_full_audit.product_description | `953844b976b1a387` | `1396c30ef6294047` | quoted question in a legacy field is no longer read as a direct request (see M1) |
| nonlegacy audit.target_customer CRM | `953844b976b1a387` | `cb3105b7341120ca` | field outside the legacy request fields no longer enters the classifier |
| nonlegacy audit.customer_feedback ERP | `b776be9b072a9ef6` | `b55c1435c62e6c2b` | field outside the legacy request fields no longer enters the classifier |
| nonlegacy map.competitors CRM | `d27f8bc9c21908af` | `a3f193bc045a52ea` | field outside the legacy request fields no longer enters the classifier |
| nonlegacy craft.key_benefit ERP | `2044bc9558007181` | `72584bb92c638066` | field outside the legacy request fields no longer enters the classifier |
| segment brief.product_description CRM | `d27f8bc9c21908af` | `bd5f71e18983d115` | derived segment inputs are evidence during internal tool calls |
| segment brief.alternatives CRM | `d27f8bc9c21908af` | `6fe623f75384d960` | segment brief checks only problem and trigger |

For every explicit request the head answer equals the fixture answer followed by a blank line and exactly one note (CRM gives the booking line, ERP the outside scope line). For market sizing the embedded booking line is removed and the selected note appears once at the end. No other difference was found.

## 4. tools/list

Byte equal. d4d05f75 `8c9b88c8c489012bdceba8a3cba73d30dd589ea06e1eafe38b072804096ccaf4`, head `8c9b88c8c489012bdceba8a3cba73d30dd589ea06e1eafe38b072804096ccaf4` (32,507 bytes).

## 5. Aliases and panels

All 22 ui:// strings found in source, dist, tests and PANEL-ALIAS-HISTORY.md read identically at both revisions. The 8 that resolve at d4d05f75 resolve with identical bytes at the head: `ui://helix/positioning/v1.html`, `ui://helix/impact-full-audit/v1.html`, `ui://helix/impact-full-audit/v2.html`, `ui://helix-wave2/impact_full_audit.html`, the three `ui://helix-wave3-*/impact_full_audit.html` aliases and `ui://helix/results/chains/v1.html`. resources/list is byte equal (2 resources, 680 bytes, `08721a89...`). wave3-audit-quoted 1/1, wave3-resource-composition 1/1, panel-alias-history 46/46, wave2-widgets 4/4 and mcp-request-log 4/4 pass at the head.

## 6. Generated files

Node 24.24.0, `npm ci`, then the build with the committed profile: git status clean. `npm run check:current-dist`:

```text
Verified 140 compiled files and src/build-profile.ts (slice)
✔ every compiled file matches the committed build profile and dist
ℹ tests 1  ℹ pass 1  ℹ fail 0
```

## 7. Tests

| Revision | Tests | Pass | Fail | Skipped | Exit |
| --- | ---: | ---: | ---: | ---: | ---: |
| d4d05f75 | 8,940 | 8,924 | 1 | 15 | 1 |
| Head | 8,949 | 8,933 | 1 | 15 | 1 |

No test that passes at d4d05f75 fails at the head; the head adds the 9 QA1 passes. The 15 skips are the same tests on both. No existing test file changed (the only test change is the added suite).

| Failing test | File | Cause | Class |
| --- | --- | --- | --- |
| scripts/test-in-field.mjs | scripts/test-in-field.mjs | HELIX_WORK private run20, run21 and run22 fixtures absent | NOISE |

## 8. Audit

`npm audit` and `npm audit --omit=dev` at the head: 0 info, 0 low, 0 moderate, 0 high, 0 critical.

## 9. Safety and text

No secrets or tokens in the added lines. No client or prospect names; fixtures are synthetic. The change adds no new user facing strings (it appends the existing notes); added lines contain no em or en dashes and no exclamation marks. Both commit messages end with `[skip netlify] [skip ci]`.
