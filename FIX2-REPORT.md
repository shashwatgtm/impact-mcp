# IMPACT fix round 2

12 December 2026

All 10 requests and the separate dependency update passed the offline suite and build. The base was main at `b1f02b8`. It had 7636 passes, 13 failures and 13 skips. I compared each test name and occurrence. All 7636 passing tests still pass on every branch. The 13 existing skips stayed the same.

## Results

The first column links to each report. The last column counts changed responses among 10 successful calls on main and 10 successful calls on each branch. Each report lists the counts for every tool.

| Request | Commit | Result | Passed | Failed | Build | Tool definitions changed | Calls changed |
| :--- | :--- | :--- | ---: | ---: | :--- | ---: | ---: |
| [5](https://github.com/shashwatgtm/impact-mcp/blob/codex/fix2-impact-5-20261212/FIX2-REPORT.md) | `42090ba5` | Blank feedback now gets 1 proof example instead of 0 | 7656 | 0 | Pass | 0 | 1 |
| [6](https://github.com/shashwatgtm/impact-mcp/blob/codex/fix2-impact-6-20261212/FIX2-REPORT.md) | `ef7d336a` | 14 escape inputs keep the 250 millisecond CPU limit | 7650 | 0 | Pass | 0 | 0 |
| [14](https://github.com/shashwatgtm/impact-mcp/blob/codex/fix2-impact-14-20261212/FIX2-REPORT.md) | `bb2da7eb` | A 2 word fragment now prompts for a complete outcome | 7673 | 0 | Pass | 0 | 1 |
| [15](https://github.com/shashwatgtm/impact-mcp/blob/codex/fix2-impact-15-20261212/FIX2-REPORT.md) | `daf96b37` | Includes request 14 and 14 more checks for verbs and examples | 7687 | 0 | Pass | 0 | 1 |
| [16](https://github.com/shashwatgtm/impact-mcp/blob/codex/fix2-impact-16-20261212/FIX2-REPORT.md) | `ce926ce6` | Public files matching final addresses rose from 3 to 18 | 7652 | 0 | Pass | 0 | 0 |
| [19](https://github.com/shashwatgtm/impact-mcp/blob/codex/fix2-impact-19-20261212/FIX2-REPORT.md) | `cbf97944` | All 8 examples remain and all 9 definitions are checked | 7649 | 0 | Pass | 0 | 0 |
| [20](https://github.com/shashwatgtm/impact-mcp/blob/codex/fix2-impact-20-20261212/FIX2-REPORT.md) | `b39612ad` | The build check covers 136 compiled files and 1 profile | 7653 | 0 | Pass | 0 | 0 |
| [21](https://github.com/shashwatgtm/impact-mcp/blob/codex/fix2-impact-21-20261212/FIX2-REPORT.md) | `94c8382f` | The guide now lists 9 tools instead of 8 | 7650 | 0 | Pass | 0 | 0 |
| [22](https://github.com/shashwatgtm/impact-mcp/blob/codex/fix2-impact-22-20261212/FIX2-REPORT.md) | `5a79ea18` | The seller handoff on main keeps all 7 approved text changes | 7650 | 0 | Pass | 0 | 0 |
| [23](https://github.com/shashwatgtm/impact-mcp/blob/codex/fix2-impact-23-20261212/FIX2-REPORT.md) | `8b028c51` | The reader recognises 7 more countries with no borrowed sources | 7661 | 0 | Pass | 0 | 8 |
| [Dependencies](https://github.com/shashwatgtm/impact-mcp/blob/codex/fix2-impact-deps-20261212/FIX2-REPORT.md) | `f63d6d9c` | `cross-spawn` moved from 7.0.6 to 7.1.2 | 7649 | 0 | Pass | 0 | 0 |

## What changed for users

In request 5 the audit still says there is no customer evidence. It now shows an example of suitable proof. In requests 14 and 15 an incomplete headline now asks for a complete outcome. Request 15 includes request 14.

In request 23 all 8 regional tools recognised Thailand and reported the gap in local sources. The answers before the region section stayed identical. Both segment calls were unchanged.

## How I checked

Each branch starts directly at the same main commit. Each includes the offline checks from request 19 so it can be tested independently. Request 20 keeps the newer dependency versions required by the earlier report. The dependency branch changes only 1 lock entry. The production audit fell from 1 critical finding to 0 on both branches.

I used Node 24.19.0, `npm test` and `npm run build` with the production slice settings. The summary branch itself passed 7649 tests with 0 failures and 13 existing skips. It also passed the build and returned 10 unchanged responses.

The full `tools/list` response matched main and the live inventory on all branches. The 9 tools kept their names, descriptions, schemas and metadata. The listing digest starts with `f84916e0fc6218c4`. I used the local MCP handler for all 9 tools, calling both stages of the segment workshop, and compared complete responses. There were 0 unexpected differences.

## Seen, not touched

The private release fixtures were unavailable. That gate still requires them. Of the 13 existing skips, 10 require private fixtures and 3 concern tools outside this server. The public results do not certify private release checks.

GitHub reported 4 alerts on the unchanged default branch during pushes. The audit counts above cover production packages in each tested lock file.

The published registries still show the previous homepage. I made no registry publication, default branch change, pull request, merge, deployment or live site change. Requests 7, 13, 17 and 18 were marked for closure and left alone.
