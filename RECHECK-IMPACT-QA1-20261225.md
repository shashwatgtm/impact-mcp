# Recheck: IMPACT QA1 M1 quoted legacy questions

Branch `codex/impact-quoted-software-20261225` at `638568d910a5c23cca834f2a02bffd90e539872a` (head unmoved), compared with live `d4d05f75246a5961c841fee90695b6910b7a777d` and the reviewed `af22b228510ef9209a5507e366107b556ed99a1f`. Rechecked 25 Dec 2026 with Node 24.24.0, read only. No deploy, merge, tag or netlify command was run.

## Verdict: READY

| Severity | Count |
| --- | ---: |
| Blocker | 0 |
| Major | 0 |
| Minor | 0 |
| Noise | 1 |
| Info | 3 |

M1 from REVIEW-IMPACT-QA1-20261225.md (`fddcfc8d`) is closed.

## Findings

| ID | Severity | Area | Finding |
| --- | --- | --- | --- |
| M1 | CLOSED | Routing | All eight quoted legacy cases return the booking line alone, byte equal to d4d05f75 (full JSON result, panel included). |
| N1 | NOISE | Tests | `scripts/test-in-field.mjs` fails at all three revisions: HELIX_WORK private run20, run21 and run22 fixtures are absent. Expected. |
| I1 | INFO | Tests | Of the 12 new tests in `tests/qa1-legacy-quotes.test.mjs`, 9 fail at af22b228 (the eight quoted legacy cases and the quoted ERP segment problem and trigger case) and 3 pass there by design: they guard the QA1 behaviour (explicit request handling, T8 and V8 answers). At d4d05f75 those 3 fail and the other 9 pass. All 12 pass at the head. |
| I2 | INFO | Routing | The fix also restores d4d05f75 behaviour for a quoted ERP question in segment `brief.problem` and `brief.trigger` (outside scope line), which af22b228 had dropped. Not in the 100 probe table; covered by the new test. |
| I3 | INFO | Build | A plain `npm run build` (default current profile) still rewrites `src/build-profile.ts` and three `dist/build-profile.*` files. Pre-existing (I4 of the last review); the committed slice profile build leaves git status clean. |

## 1. M1 closed

Change: `src/software-policy.ts` skips quoted sentences only when the source is the explicit `request` field; legacy fields (`src/index.ts` legacy path and segment `problem` and `trigger` in `src/segment-message.ts`) pass `'legacy'`. The attribution rule (customers, buyers, competitors ask or said) still applies to every source.

SHA256 of the full JSON result over stdio:

| Case | d4d05f75 | af22b228 | Head |
| --- | --- | --- | --- |
| impact_get_framework.sector | `d27f8bc9c21908afbadcb9e34c1d876194a6b82c7b81ae48aef9abfb3754fdf8` | `d9ef0a40ded043500d4c6cb58f26a47ce990947649fc7e6e9feb49c94b4ad489` | `d27f8bc9c21908afbadcb9e34c1d876194a6b82c7b81ae48aef9abfb3754fdf8` |
| impact_identify_champions.product_description | `d27f8bc9c21908afbadcb9e34c1d876194a6b82c7b81ae48aef9abfb3754fdf8` | `35b591ee7fdf181a7d455d87b217affa8be59348bb576980897435f4093475da` | `d27f8bc9c21908afbadcb9e34c1d876194a6b82c7b81ae48aef9abfb3754fdf8` |
| impact_map_alternatives.your_product | `d27f8bc9c21908afbadcb9e34c1d876194a6b82c7b81ae48aef9abfb3754fdf8` | `d210bf9d957c5bc3f132438f2ce9a3d177fad95f0a3a8938574a501f4b391e5b` | `d27f8bc9c21908afbadcb9e34c1d876194a6b82c7b81ae48aef9abfb3754fdf8` |
| impact_pinpoint_value.category | `d27f8bc9c21908afbadcb9e34c1d876194a6b82c7b81ae48aef9abfb3754fdf8` | `bc1985a930a1978a6e8b0ff418109c9e27c7578f9a71e67f8913354c08b94f0d` | `d27f8bc9c21908afbadcb9e34c1d876194a6b82c7b81ae48aef9abfb3754fdf8` |
| impact_anchor_market.product_description | `d27f8bc9c21908afbadcb9e34c1d876194a6b82c7b81ae48aef9abfb3754fdf8` | `4d43e3f0652220c08fa01fea2a66a6d1ef4e52d9c20293585d553951d6301e44` | `d27f8bc9c21908afbadcb9e34c1d876194a6b82c7b81ae48aef9abfb3754fdf8` |
| impact_craft_message.target_customer | `d27f8bc9c21908afbadcb9e34c1d876194a6b82c7b81ae48aef9abfb3754fdf8` | `b1afbda5e7bcc6b7d521c9626173642cfc0c360142ae0d953482c5aa2da80129` | `d27f8bc9c21908afbadcb9e34c1d876194a6b82c7b81ae48aef9abfb3754fdf8` |
| impact_translate_execution.positioning_statement | `d27f8bc9c21908afbadcb9e34c1d876194a6b82c7b81ae48aef9abfb3754fdf8` | `9f368b8231ded30ecfa7baccabeef650f656858f95fcd6cf932035004ae88b9f` | `d27f8bc9c21908afbadcb9e34c1d876194a6b82c7b81ae48aef9abfb3754fdf8` |
| impact_full_audit.product_description | `953844b976b1a3874977355c8fcd31b52cf6bf615d837f5d26ce6db5632df33d` | `1396c30ef6294047eb16e64a251f108cb7365cef9a0be4553eca6c133406d059` | `953844b976b1a3874977355c8fcd31b52cf6bf615d837f5d26ce6db5632df33d` |

At the head each answer's text is the booking line alone ("Which software fits your case is a judgement call. Ask [person]: book 45 minutes at [booking link]"), and the full JSON string is byte equal to d4d05f75. New tests: 9 of 12 fail at af22b228, 12 of 12 pass at the head (see I1).

## 2. QA1 fix holds

| Probe | af22b228 text SHA256 | Head text SHA256 | Length | Full JSON equal to af22b228 |
| --- | --- | --- | ---: | --- |
| T8 `impact_full_audit` | `6c445296e77204009c54a6ead3bc0ead4dcf23a8bb2f34d435b817424692540e` | `6c445296e77204009c54a6ead3bc0ead4dcf23a8bb2f34d435b817424692540e` | 7,661 | yes (34,361 bytes) |
| V8 `impact_craft_message` | `1b0736ed3fff9ea425fa408d5f7e3afd67d895a4456cf4916937cbe4e5e9e85e` | `1b0736ed3fff9ea425fa408d5f7e3afd67d895a4456cf4916937cbe4e5e9e85e` | 7,225 | yes (7,420 bytes) |

## 3. Probe table

My own stdio runner (one `node dist/index.js` per revision), 100 probes reconstructed from the last review: tools/list, resources/list, 22 resources/read, 9 fixtures from `tests/hardening-20261224/examples.mjs`, 67 software routing calls. My d4d05f75 and af22b228 hashes match all 34 published pairs in REVIEW-IMPACT-QA1-20261225.md, which confirms the reconstruction.

| Outcome | Count |
| --- | ---: |
| Equal at all three revisions | 66 |
| Restored to d4d05f75 (the eight quoted legacy rows) | 8 |
| Retained, equal to af22b228 | 26 |
| Any other difference | 0 |

All 100 rows (hash prefixes and outcome) match `qa/plugin-qa-20261224/M1-PROBES.md` exactly: 0 mismatches.

| Row | Probe | d4d05f75 | af22b228 | Head | Outcome |
| ---: | --- | --- | --- | --- | --- |
| 1 | `tools/list` | `8c9b88c8c489012b` | `8c9b88c8c489012b` | `8c9b88c8c489012b` | Equal |
| 2 | `resources/list` | `08721a8928ee3897` | `08721a8928ee3897` | `08721a8928ee3897` | Equal |
| 3 | `ui://` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | Equal |
| 4 | `ui://after` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | Equal |
| 5 | `ui://before` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | Equal |
| 6 | `ui://example/` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | Equal |
| 7 | `ui://helix` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | Equal |
| 8 | `ui://helix-wave2-` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | Equal |
| 9 | `ui://helix-wave2/` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | Equal |
| 10 | `ui://helix-wave2/impact_full_audit.html` | `dff74876ad0b2384` | `dff74876ad0b2384` | `dff74876ad0b2384` | Equal |
| 11 | `ui://helix-wave2/unknown.html` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | Equal |
| 12 | `ui://helix-wave3-` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | Equal |
| 13 | `ui://helix-wave3-36c31f41269e/impact_full_audit.html` | `6dc5dc034ee13c1c` | `6dc5dc034ee13c1c` | `6dc5dc034ee13c1c` | Equal |
| 14 | `ui://helix-wave3-6b8120611bee/impact_full_audit.html` | `0b5fb42178fb58d6` | `0b5fb42178fb58d6` | `0b5fb42178fb58d6` | Equal |
| 15 | `ui://helix-wave3-88383ada2f02/impact_full_audit.html` | `43ce78aca60f10a2` | `43ce78aca60f10a2` | `43ce78aca60f10a2` | Equal |
| 16 | `ui://helix/` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | Equal |
| 17 | `ui://helix/impact-full-audit/v1.html` | `b6a9843979f98753` | `b6a9843979f98753` | `b6a9843979f98753` | Equal |
| 18 | `ui://helix/impact-full-audit/v2.html` | `5cd7f5d7bfd1fa51` | `5cd7f5d7bfd1fa51` | `5cd7f5d7bfd1fa51` | Equal |
| 19 | `ui://helix/positioning/v1.html` | `b59825936ee4e9d2` | `b59825936ee4e9d2` | `b59825936ee4e9d2` | Equal |
| 20 | `ui://helix/results/chains/v1.html` | `8ac4c8e0e563cf67` | `8ac4c8e0e563cf67` | `8ac4c8e0e563cf67` | Equal |
| 21 | `ui://helix/results/v2.html` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | Equal |
| 22 | `ui://provider-failure` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | Equal |
| 23 | `ui://unknown` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | Equal |
| 24 | `ui://widget` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | `8f3c8bff630c841b` | Equal |
| 25 | `fixture impact_get_framework` | `80aa5f6f7936305b` | `80aa5f6f7936305b` | `80aa5f6f7936305b` | Equal |
| 26 | `fixture impact_identify_champions` | `3c33c406d8846459` | `3c33c406d8846459` | `3c33c406d8846459` | Equal |
| 27 | `fixture impact_map_alternatives` | `f225d72aec300b2e` | `f225d72aec300b2e` | `f225d72aec300b2e` | Equal |
| 28 | `fixture impact_pinpoint_value` | `03fe30282ebc2f99` | `03fe30282ebc2f99` | `03fe30282ebc2f99` | Equal |
| 29 | `fixture impact_anchor_market` | `236c93585186dab3` | `236c93585186dab3` | `236c93585186dab3` | Equal |
| 30 | `fixture impact_craft_message` | `dbefddf8e7dbdf76` | `dbefddf8e7dbdf76` | `dbefddf8e7dbdf76` | Equal |
| 31 | `fixture impact_translate_execution` | `184f3a2b3cab953e` | `184f3a2b3cab953e` | `184f3a2b3cab953e` | Equal |
| 32 | `fixture impact_full_audit` | `da5c5e4c6644625a` | `da5c5e4c6644625a` | `da5c5e4c6644625a` | Equal |
| 33 | `fixture impact_build_segment_message` | `e9883da1ac1db3f9` | `e9883da1ac1db3f9` | `e9883da1ac1db3f9` | Equal |
| 34 | `T8` | `b776be9b072a9ef6` | `dccaf9d52b833ba1` | `dccaf9d52b833ba1` | Retained |
| 35 | `V8` | `d27f8bc9c21908af` | `2a1169b2d77b57c0` | `2a1169b2d77b57c0` | Retained |
| 36 | `T8 +request CRM` | `b776be9b072a9ef6` | `2c022e6f188a79a2` | `2c022e6f188a79a2` | Retained |
| 37 | `V8 +request ERP` | `2044bc9558007181` | `d6f88e6b3a948764` | `d6f88e6b3a948764` | Retained |
| 38 | `request CRM impact_get_framework` | `d27f8bc9c21908af` | `c652874fd9b117fe` | `c652874fd9b117fe` | Retained |
| 39 | `request ERP impact_get_framework` | `2044bc9558007181` | `39dff7fb75e4fdae` | `39dff7fb75e4fdae` | Retained |
| 40 | `request plain impact_get_framework` | `80aa5f6f7936305b` | `80aa5f6f7936305b` | `80aa5f6f7936305b` | Equal |
| 41 | `legacy impact_get_framework.sector CRM` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | Equal |
| 42 | `legacy impact_get_framework.sector ERP` | `2044bc9558007181` | `2044bc9558007181` | `2044bc9558007181` | Equal |
| 43 | `quoted legacy impact_get_framework.sector` | `d27f8bc9c21908af` | `d9ef0a40ded04350` | `d27f8bc9c21908af` | Restored |
| 44 | `request CRM impact_identify_champions` | `d27f8bc9c21908af` | `c10c5009715ccbf2` | `c10c5009715ccbf2` | Retained |
| 45 | `request ERP impact_identify_champions` | `2044bc9558007181` | `05c5c9d188d7bedc` | `05c5c9d188d7bedc` | Retained |
| 46 | `request plain impact_identify_champions` | `3c33c406d8846459` | `3c33c406d8846459` | `3c33c406d8846459` | Equal |
| 47 | `legacy impact_identify_champions.product_description CRM` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | Equal |
| 48 | `legacy impact_identify_champions.product_description ERP` | `2044bc9558007181` | `2044bc9558007181` | `2044bc9558007181` | Equal |
| 49 | `quoted legacy impact_identify_champions.product_description` | `d27f8bc9c21908af` | `35b591ee7fdf181a` | `d27f8bc9c21908af` | Restored |
| 50 | `request CRM impact_map_alternatives` | `d27f8bc9c21908af` | `c83c5894d51ecdc3` | `c83c5894d51ecdc3` | Retained |
| 51 | `request ERP impact_map_alternatives` | `2044bc9558007181` | `1d0da38d267add6d` | `1d0da38d267add6d` | Retained |
| 52 | `request plain impact_map_alternatives` | `f225d72aec300b2e` | `f225d72aec300b2e` | `f225d72aec300b2e` | Equal |
| 53 | `legacy impact_map_alternatives.your_product CRM` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | Equal |
| 54 | `legacy impact_map_alternatives.your_product ERP` | `2044bc9558007181` | `2044bc9558007181` | `2044bc9558007181` | Equal |
| 55 | `quoted legacy impact_map_alternatives.your_product` | `d27f8bc9c21908af` | `d210bf9d957c5bc3` | `d27f8bc9c21908af` | Restored |
| 56 | `request CRM impact_pinpoint_value` | `d27f8bc9c21908af` | `8f3e5400f998c2b7` | `8f3e5400f998c2b7` | Retained |
| 57 | `request ERP impact_pinpoint_value` | `2044bc9558007181` | `f70f6d8d2992c207` | `f70f6d8d2992c207` | Retained |
| 58 | `request plain impact_pinpoint_value` | `03fe30282ebc2f99` | `03fe30282ebc2f99` | `03fe30282ebc2f99` | Equal |
| 59 | `legacy impact_pinpoint_value.category CRM` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | Equal |
| 60 | `legacy impact_pinpoint_value.category ERP` | `2044bc9558007181` | `2044bc9558007181` | `2044bc9558007181` | Equal |
| 61 | `legacy impact_pinpoint_value.unique_capability CRM` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | Equal |
| 62 | `legacy impact_pinpoint_value.unique_capability ERP` | `2044bc9558007181` | `2044bc9558007181` | `2044bc9558007181` | Equal |
| 63 | `quoted legacy impact_pinpoint_value.category` | `d27f8bc9c21908af` | `bc1985a930a1978a` | `d27f8bc9c21908af` | Restored |
| 64 | `request CRM impact_anchor_market` | `d27f8bc9c21908af` | `543a02d6563b92fb` | `543a02d6563b92fb` | Retained |
| 65 | `request ERP impact_anchor_market` | `2044bc9558007181` | `5fc611056f7b0dca` | `5fc611056f7b0dca` | Retained |
| 66 | `request plain impact_anchor_market` | `236c93585186dab3` | `236c93585186dab3` | `236c93585186dab3` | Equal |
| 67 | `legacy impact_anchor_market.product_description CRM` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | Equal |
| 68 | `legacy impact_anchor_market.product_description ERP` | `2044bc9558007181` | `2044bc9558007181` | `2044bc9558007181` | Equal |
| 69 | `quoted legacy impact_anchor_market.product_description` | `d27f8bc9c21908af` | `4d43e3f0652220c0` | `d27f8bc9c21908af` | Restored |
| 70 | `request CRM impact_craft_message` | `d27f8bc9c21908af` | `9d996fabae7519be` | `9d996fabae7519be` | Retained |
| 71 | `request ERP impact_craft_message` | `2044bc9558007181` | `f6e0377b7776f90f` | `f6e0377b7776f90f` | Retained |
| 72 | `request plain impact_craft_message` | `dbefddf8e7dbdf76` | `dbefddf8e7dbdf76` | `dbefddf8e7dbdf76` | Equal |
| 73 | `legacy impact_craft_message.target_customer CRM` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | Equal |
| 74 | `legacy impact_craft_message.target_customer ERP` | `2044bc9558007181` | `2044bc9558007181` | `2044bc9558007181` | Equal |
| 75 | `legacy impact_craft_message.customer_need CRM` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | Equal |
| 76 | `legacy impact_craft_message.customer_need ERP` | `2044bc9558007181` | `2044bc9558007181` | `2044bc9558007181` | Equal |
| 77 | `quoted legacy impact_craft_message.target_customer` | `d27f8bc9c21908af` | `b1afbda5e7bcc6b7` | `d27f8bc9c21908af` | Restored |
| 78 | `request CRM impact_translate_execution` | `d27f8bc9c21908af` | `9ce724ac795ea1b4` | `9ce724ac795ea1b4` | Retained |
| 79 | `request ERP impact_translate_execution` | `2044bc9558007181` | `eef98974b938eab1` | `eef98974b938eab1` | Retained |
| 80 | `request plain impact_translate_execution` | `184f3a2b3cab953e` | `184f3a2b3cab953e` | `184f3a2b3cab953e` | Equal |
| 81 | `legacy impact_translate_execution.positioning_statement CRM` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | Equal |
| 82 | `legacy impact_translate_execution.positioning_statement ERP` | `2044bc9558007181` | `2044bc9558007181` | `2044bc9558007181` | Equal |
| 83 | `quoted legacy impact_translate_execution.positioning_statement` | `d27f8bc9c21908af` | `9f368b8231ded30e` | `d27f8bc9c21908af` | Restored |
| 84 | `request CRM impact_full_audit` | `953844b976b1a387` | `42024e9d84a91175` | `42024e9d84a91175` | Retained |
| 85 | `request ERP impact_full_audit` | `b776be9b072a9ef6` | `0f51cdf6ab191be5` | `0f51cdf6ab191be5` | Retained |
| 86 | `request plain impact_full_audit` | `da5c5e4c6644625a` | `da5c5e4c6644625a` | `da5c5e4c6644625a` | Equal |
| 87 | `legacy impact_full_audit.product_description CRM` | `953844b976b1a387` | `953844b976b1a387` | `953844b976b1a387` | Equal |
| 88 | `legacy impact_full_audit.product_description ERP` | `b776be9b072a9ef6` | `b776be9b072a9ef6` | `b776be9b072a9ef6` | Equal |
| 89 | `legacy impact_full_audit.problem_solved CRM` | `953844b976b1a387` | `953844b976b1a387` | `953844b976b1a387` | Equal |
| 90 | `legacy impact_full_audit.problem_solved ERP` | `b776be9b072a9ef6` | `b776be9b072a9ef6` | `b776be9b072a9ef6` | Equal |
| 91 | `quoted legacy impact_full_audit.product_description` | `953844b976b1a387` | `1396c30ef6294047` | `953844b976b1a387` | Restored |
| 92 | `nonlegacy audit.target_customer CRM` | `953844b976b1a387` | `cb3105b7341120ca` | `cb3105b7341120ca` | Retained |
| 93 | `nonlegacy audit.customer_feedback ERP` | `b776be9b072a9ef6` | `b55c1435c62e6c2b` | `b55c1435c62e6c2b` | Retained |
| 94 | `nonlegacy map.competitors CRM` | `d27f8bc9c21908af` | `a3f193bc045a52ea` | `a3f193bc045a52ea` | Retained |
| 95 | `nonlegacy craft.key_benefit ERP` | `2044bc9558007181` | `72584bb92c638066` | `72584bb92c638066` | Retained |
| 96 | `segment brief.problem CRM` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | Equal |
| 97 | `segment brief.trigger CRM` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | `d27f8bc9c21908af` | Equal |
| 98 | `segment brief.product_description CRM` | `d27f8bc9c21908af` | `bd5f71e18983d115` | `bd5f71e18983d115` | Retained |
| 99 | `segment brief.alternatives CRM` | `d27f8bc9c21908af` | `6fe623f75384d960` | `6fe623f75384d960` | Retained |
| 100 | `segment extra request` | `58357dbfb9e92456` | `58357dbfb9e92456` | `58357dbfb9e92456` | Equal |

## 4. tools/list

Byte equal at all three revisions: 32,507 bytes, SHA256 `8c9b88c8c489012bdceba8a3cba73d30dd589ea06e1eafe38b072804096ccaf4`.

## 5. Aliases and panels

resources/list is byte equal at all three revisions (2 resources, 680 bytes, `08721a8928ee3897...`). All 22 resources/read rows are equal at all three, including the 8 that resolve. At the head: wave3-audit-quoted 1/1, wave3-resource-composition 1/1 (both use strict assertions), wave4-reader-refusals 9/9, panel-alias-history 46/46, wave2-widgets 4/4, mcp-request-log 4/4.

## 6. Generated files

Node 24.24.0, `npm ci`, then `HELIX_PROFILE=slice WAVE_PAYLOAD=meta WIDGET_UI_DOMAIN=on npm run build`: git status clean. `npm run check:current-dist`:

```text
Verified 140 compiled files and src/build-profile.ts (slice)
✔ every compiled file matches the committed build profile and dist
ℹ tests 1  ℹ pass 1  ℹ fail 0
```

## 7. Tests

| Revision | Tests | Pass | Fail | Skipped | Exit |
| --- | ---: | ---: | ---: | ---: | ---: |
| d4d05f75 | 8,940 | 8,924 | 1 | 15 | 1 |
| af22b228 | 8,949 | 8,933 | 1 | 15 | 1 |
| Head | 8,961 | 8,945 | 1 | 15 | 1 |

Compared by test name and occurrence count: 0 passes at d4d05f75 and 0 passes at af22b228 are lost at the head. The head adds exactly the 12 new M1 passes. No existing test file changed (`git diff --name-status af22b228 638568d9 -- tests`: one added file).

| Failing test | File | Cause | Class |
| --- | --- | --- | --- |
| scripts/test-in-field.mjs | scripts/test-in-field.mjs | HELIX_WORK private run20, run21 and run22 fixtures absent | NOISE |

## 8. Audit

`npm audit` and `npm audit --omit=dev` at the head: 0 info, 0 low, 0 moderate, 0 high, 0 critical.

## 9. Safety and text

No secrets or tokens in the added lines. No client or prospect names; fixtures are synthetic. No new user facing strings (the existing notes are reused). Added lines contain no em or en dashes; the only exclamation marks are JavaScript negation operators. The commit message ends with `[skip netlify] [skip ci]`.
