# IMPACT tool and resource checks

Reference commit `638568d910a5c23cca834f2a02bffd90e539872a`. All calls used local handlers. No external endpoint was called.

The committed build and the hosted configuration both select `slice`, with the `meta` payload and widget domains enabled. Plain `npm run build` produces `current`. The optional `wave` build enables three additional panels. Both additional builds used `meta` with widget domains disabled. This repository has no `HELIX_CLIENT_PROFILE` switch or distinct Claude build.

## Tool inventory

All nine tool definitions were compared in their original order. The result column counts the UTF8 bytes in the serialized `tools/list` result. The HTTP column counts the entire JSON RPC response body for request ID 1. Both lengths stayed the same in all builds.

| Profile | Result bytes | HTTP bytes | Byte comparison |
| --- | ---: | ---: | --- |
| slice | 32,507 | 32,541 | Identical, including all metadata |
| current | 31,330 | 31,364 | Identical, including all metadata |
| wave | 33,618 | 33,652 | Only the six URI values below changed |

SHA256 of the complete HTTP response body

* slice on both revisions `fae23a9ff548f71f0ac9e3766f0d56360c8481f0284f6aca81d0e925a5b32db3`
* current on both revisions `cfee1f63604a4c328d7d9c19005a92dda537d6b567b17caba8f4aa94c1b09dc4`
* wave baseline `e0dbb457c3db6ae0e029057d28ee28c35fdb1d8eba43f2952cfe08b2b3621d90`
* wave restyle `291108d1838a0bd9a753043689d95901d067e32d7a3c57815dc7fe8795c19f29`

The optional wave build hashes its settings and TypeScript sources, excluding the generated profile itself. For each row below the same replacement applies to both `_meta.ui.resourceUri` and `_meta["openai/outputTemplate"]`. Replacing just these addresses in the old response produced the exact new bytes. The corresponding entries in `resources/list` changed by the same addresses.

| Tool | Previous value of both fields | New value of both fields |
| --- | --- | --- |
| `impact_identify_champions` | `ui://helix-wave3-6467ddcfacf7/impact_identify_champions.html` | `ui://helix-wave3-b4a62b462ade/impact_identify_champions.html` |
| `impact_map_alternatives` | `ui://helix-wave3-6467ddcfacf7/impact_map_alternatives.html` | `ui://helix-wave3-b4a62b462ade/impact_map_alternatives.html` |
| `impact_anchor_market` | `ui://helix-wave3-6467ddcfacf7/impact_anchor_market.html` | `ui://helix-wave3-b4a62b462ade/impact_anchor_market.html` |

## Resource reads

Every previous listed address returned the restyled HTML, including all three former wave addresses. The tests compared the exact response with the new canonical resource after substituting the requested URI. Each returned one document with the original `text/html;profile=mcp-app` MIME type and unchanged metadata. The compiled server and local HTTP handler agreed.

| Unchanged address | Builds | Bytes before | Bytes after |
| --- | --- | ---: | ---: |
| `ui://helix/impact-full-audit/v2.html` | slice, wave | 171,116 | 170,579 |
| `ui://helix/results/chains/v1.html` | slice, current, wave | 148,712 | 152,644 |

Additional direct checks passed for 43 aliases and 11 refused addresses in slice, and 154 aliases and 35 refused addresses in wave. The checks included all six historical audit addresses, all 35 review hashes, a zero hash and another valid hash for each eligible tool. Invalid hash lengths and case, extra path segments, query strings, trailing newlines and tools without a panel returned error `-32602`. The existing panel history, alias and refusal tests passed on the committed profile.

## Answer text

The replay used 3,286 distinct fixture parameter objects and 38 additional probes per comparison. The corpus covers the callable repository fixtures and the cases from 35 test files named in [the replay script](replay.mjs), including the regional matrix, field scenarios, both segment stages, quoted questions and malformed inputs. It compares each text part in order as UTF8 bytes without trimming or normalizing. It also checks error flags, protocol errors and HTTP status. The counts below include tool error answers in the text column. Rejections without text are counted separately.

I stopped a separate observer that was collecting permutations from the entire test suite once the selected cases were available. For the regional suite, I expanded the repository matrix directly using the same input helper. Its 1,384 distinct requests comprise 72 baseline rows, 1,296 regional phrasings and 16 country checks. All 1,034 unique regional requests observed before that stop matched this set. The replay script runs the full regional suite to collect the same inputs.

| Handler | Requests | Text answers | Tool error answers within text | Rejections without text | Differences |
| --- | ---: | ---: | ---: | ---: | ---: |
| Slice compiled | 3,324 | 3,308 | 750 | 16 | 0 |
| Slice HTTP | 3,324 | 3,323 | 765 | 1 | 0 |
| Current compiled | 3,324 | 3,308 | 750 | 16 | 0 |
| Wave compiled | 3,324 | 3,308 | 750 | 16 | 0 |

Across the four comparisons, 13,247 text answers and 49 rejections without text matched. There were no differences to investigate.

The SDK rejected nine argument values that were not objects and seven tool names that were not strings in each compiled run. The HTTP handler returned one 413 response for the oversized body fixture. These rejections matched the baseline.

Each tool received a boolean value, an object and an oversized string in a text field, plus an array in place of an arguments object. Two more probes used an unknown tool and a nontext tool name. All 38 HTTP probes returned identical error text. Each compiled run gave 29 identical error answers and nine identical SDK rejections.

| Tool | Fixture and probe requests per run | Text answers per compiled run | Text answers over HTTP |
| --- | ---: | ---: | ---: |
| `impact_anchor_market` | 423 | 422 | 423 |
| `impact_build_segment_message` | 392 | 392 | 392 |
| `impact_craft_message` | 387 | 386 | 387 |
| `impact_full_audit` | 376 | 375 | 376 |
| `impact_get_framework` | 258 | 256 | 257 |
| `impact_identify_champions` | 363 | 362 | 363 |
| `impact_map_alternatives` | 364 | 363 | 364 |
| `impact_pinpoint_value` | 440 | 439 | 440 |
| `impact_translate_execution` | 309 | 308 | 309 |
| Unknown or invalid tool names | 12 | 5 | 12 |

## Reproduce

Use Node 24 with locked dependencies installed in both checkouts. Keep both checkouts on the slice build. From the restyle checkout, set `BASE` to the reference checkout, then run the following commands.

```sh
HELIX_PROFILE=slice WAVE_PAYLOAD=meta WIDGET_UI_DOMAIN=on npm run build
node --test tests/panel-alias-history.test.mjs tests/wave2-widgets.test.mjs tests/wave3-resource-composition.test.mjs
node qa/helix-paper-restyle-20261225/replay.mjs "$BASE"
```

For the extra profiles, use separate copies of each checkout. Build each pair with `HELIX_PROFILE=current WAVE_PAYLOAD=meta WIDGET_UI_DOMAIN=off npm run build` or `HELIX_PROFILE=wave WAVE_PAYLOAD=meta WIDGET_UI_DOMAIN=off npm run build`. Pass the compiled pair as the last two arguments to reuse the same slice test inputs.

```sh
node qa/helix-paper-restyle-20261225/replay.mjs "$BASE" "$BASE_CURRENT" "$HEAD_CURRENT"
node qa/helix-paper-restyle-20261225/replay.mjs "$BASE" "$BASE_WAVE" "$HEAD_WAVE"
```
