# Request 14

## Message and value copy

The synced code already handles the article in the middle of a sentence. The remaining fix accepts a complete opening clause of 3 through 24 words. When no safe cut exists the value tool asks for a shorter outcome and omits the audience line.

With a long outcome beginning with 2 words before the comma, the headline went from 1 fragment to 0. The new answer requests a complete outcome. All 24 comparison and wording checks ran with main as the reference.

This branch includes the offline test changes from request 19. They preserve all 8 answer examples, check the 9 tool definitions and keep the private release check separate.

## Verification

The base is main at `b1f02b8`. I used Node 24.19.0 and ran `npm run build` with the production slice profile, metadata payload and widget domain enabled. The build passed.

| Check | Main | This branch |
| :--- | ---: | ---: |
| Tests passed | 7636 | 7673 |
| Tests failed | 13 | 0 |
| Existing skips | 13 | 13 |
| Cancellations | 0 | 0 |
| Listed tools | 9 | 9 |
| Successful calls | 10 | 10 |

I compared the full `npm test` results by test name and occurrence. All 7636 passing cases still pass. The same 13 cases were skipped in both runs. No new skips were added.

The complete `tools/list` results match byte for byte. The digest starts with `f84916e0fc6218c4` in both runs. There were 0 changes to names, descriptions, schemas or metadata.

## Tool calls

I sent identical inputs to the local MCP handler on main and on this branch. I compared each complete response, including metadata. The counts measure returned text. 1 of 10 results changed.

| Tool | Characters before | Characters after | Full result |
| :--- | ---: | ---: | :--- |
| `impact_get_framework` | 12415 | 12415 | Same |
| `impact_identify_champions` | 8246 | 8246 | Same |
| `impact_map_alternatives` | 8588 | 8588 | Same |
| `impact_pinpoint_value` | 7497 | 7548 | Changed |
| `impact_anchor_market` | 12360 | 12360 | Same |
| `impact_craft_message` | 6868 | 6868 | Same |
| `impact_translate_execution` | 7758 | 7758 | Same |
| `impact_full_audit` | 8698 | 8698 | Same |
| `impact_build_segment_message map` | 17554 | 17554 | Same |
| `impact_build_segment_message message` | 20555 | 20555 | Same |

## Seen, not touched

The private release inputs were unavailable. They account for 10 existing skips. Another 3 checks apply to tools outside this server. The offline result does not certify the private release suite.
