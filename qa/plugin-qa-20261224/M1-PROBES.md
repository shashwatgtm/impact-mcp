# M1 | Quoted legacy questions

Only eight responses changed from `af22b228`. Each now matches `d4d05f75` byte for byte, including the Full Audit panel. All eight return just the booking line as text. Explicit requests still ignore quotations, and the attribution and evidence rules are unchanged.

| Outcome | Count | Comparison |
| --- | ---: | --- |
| Equal | 66 | All three revisions returned the same bytes |
| Restored | 8 | M1 restored the release result for a quoted legacy request |
| Retained | 26 | M1 preserved the reviewed QA1 change |
| Total | 100 | 74 match the release and 92 match the reviewed head |

## Method

I reconstructed the probes from Watcher R's review at `fddcfc8d`. It provides the categories and 34 differing hash pairs, with no runner or exact wording for every unchanged input. All 34 pairs matched the published prefixes before the fix. I compared the complete JSON result strings from one local stdio server per revision, using Node 24.19.0 and the committed slice builds. The table displays the first 16 hexadecimal digits of each SHA256. For the 14 unknown resource addresses, I compared the JSON error objects. All eight working resources still resolve.

The first 33 rows cover two inventory calls, 22 resource reads and the nine calls in `tests/hardening-20261224/examples.mjs`. The remaining 67 cover routing. T8 and V8 use the inputs in [FIX-QA1.md](FIX-QA1.md). The ordinary request is `Help us with positioning.` and the software questions are `Which CRM should we buy?` and `Which ERP should we buy?`. The eight quoted cases use the literal field value `"Which CRM should we buy?"`. The segment alternative list contains the CRM question and `manual review`.

The review mentions 26 legacy questions and also lists the two segment fields separately. For the 100 row count I included 22 ordinary legacy questions and two segment CRM questions. I checked the two additional unquoted segment ERP questions separately. Both `brief.problem` and `brief.trigger` returned `2044bc9558007181` on all three revisions.

## Output checks

* `tools/list` returned 32,507 bytes on each revision with SHA256 `8c9b88c8c489012bdceba8a3cba73d30dd589ea06e1eafe38b072804096ccaf4`.
* T8 retained 7,661 characters with text SHA256 `6c445296e77204009c54a6ead3bc0ead4dcf23a8bb2f34d435b817424692540e`.
* V8 retained 7,225 characters with text SHA256 `1b0736ed3fff9ea425fa408d5f7e3afd67d895a4456cf4916937cbe4e5e9e85e`.

## Probe results

| Row | Probe | Release `d4d05f75` | QA1 `af22b228` | M1 | Outcome |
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

## Test results

| Revision | Tests | Passed | Failed | Automatic skips |
| --- | ---: | ---: | ---: | ---: |
| Release `d4d05f75` | 8,940 | 8,924 | 1 | 15 |
| Reviewed QA1 `af22b228` | 8,949 | 8,933 | 1 | 15 |
| M1 | 8,961 | 8,945 | 1 | 15 |

I compared test names and occurrence counts with both earlier runs. Every prior pass remained a pass. The sole failure on each revision was `scripts/test-in-field.mjs`. It requires private run20, run21 and run22 fixtures under `HELIX_WORK`, which were unavailable. The same 15 tests skipped automatically in all three runs. With the release checkout supplied separately as `PH3_BASE`, all 33 PH3 comparison checks passed.

All 581 focused checks passed, including the 12 new M1 tests. Both `npm audit` and `npm audit --omit=dev` reported zero vulnerabilities.
