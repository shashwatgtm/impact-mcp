# Request 20

## Build and resource discovery

The build check now compares the shipped slice profile and 136 compiled files with a fresh production build. Both the ordinary build and the production build passed. The resource handler already returns 0 templates on main. It still returns 0 and preserves 1 registered provider in the control case. The manifest now lists 1 hosted transport instead of 0 alongside local stdio. It passed validation against the registry schema.

The process launcher moves from 7.0.6 to 7.1.2. The HTTP framework moves from 4.13.19 to 4.13.23. Its server adapter stays at 2.1.11. The production audit fell from 1 critical finding to 0. The 5 link fixes already match main. The segment page now connects its author to 1 organisation definition instead of 0. All 4 discovery and metadata checks passed on both profiles.

This branch includes the offline test changes from request 19. They preserve all 8 answer examples, check the 9 tool definitions and keep the private release check separate.

## Verification

The base is main at `b1f02b8`. I used Node 24.19.0 and ran `npm run build` with the production slice profile, metadata payload and widget domain enabled. The build passed.

| Check | Main | This branch |
| :--- | ---: | ---: |
| Tests passed | 7636 | 7653 |
| Tests failed | 13 | 0 |
| Existing skips | 13 | 13 |
| Cancellations | 0 | 0 |
| Listed tools | 9 | 9 |
| Successful calls | 10 | 10 |

I compared the full `npm test` results by test name and occurrence. All 7636 passing cases still pass. The same 13 cases were skipped in both runs. No new skips were added.

The complete `tools/list` results match byte for byte. The digest starts with `f84916e0fc6218c4` in both runs. There were 0 changes to names, descriptions, schemas or metadata.

## Tool calls

I sent identical inputs to the local MCP handler on main and on this branch. I compared each complete response, including metadata. The counts measure returned text. 0 of 10 results changed.

| Tool | Characters before | Characters after | Full result |
| :--- | ---: | ---: | :--- |
| `impact_get_framework` | 12415 | 12415 | Same |
| `impact_identify_champions` | 8246 | 8246 | Same |
| `impact_map_alternatives` | 8588 | 8588 | Same |
| `impact_pinpoint_value` | 9655 | 9655 | Same |
| `impact_anchor_market` | 12360 | 12360 | Same |
| `impact_craft_message` | 6868 | 6868 | Same |
| `impact_translate_execution` | 7758 | 7758 | Same |
| `impact_full_audit` | 8698 | 8698 | Same |
| `impact_build_segment_message map` | 17554 | 17554 | Same |
| `impact_build_segment_message message` | 20555 | 20555 | Same |

## Seen, not touched

The private release inputs were unavailable. They account for 10 existing skips. Another 3 checks apply to tools outside this server. The offline result does not certify the private release suite.
