# IMPACT audit fixes, round 3

The starting branch matched `48b9ed18`. The recheck was `RECHECK-IMPACT-AUDIT-FAULTS-R2-20261226.md` at `1d5f5dc9`. Dependency changes are in `375f32d6`. The implementation and tests are in `cd26978a`.

| Finding | Before at `48b9ed18` | After at `cd26978a` |
| --- | --- | --- |
| 1. Segment boundaries | A place hid a later buyer. Engineers and representatives could enter the same map as a separate role. | All 16 independent pairs are refused. All 11 single audiences still map. |
| 2. Mixed audience | Accountants or consultants with Customer Success heads received 2 ticket or renewal questions and 8 first response references in either order. | Both counts are 0. Support audiences keep 2 and 8. Explicit support workflows keep 2 and 7. |
| 3. Differentiation slide | The replacement benefit copied punctuation dashes, generic wording and synthetic client references. An unsupported claim about every bank also passed. | The slide checks the selected difference and replacement benefit. A safe benefit replaces the unsupported claim. If neither passes, the existing product and audience summary appears. |
| 4. Dependency audit | 8 findings, including 1 critical, 4 high, 2 moderate and 1 low. | 0 findings after a clean install. |

## Closure tests and controls

`tests/positioning-audit.test.mjs` adds three tests. The original 11 tests remained intact and passed on both revisions. All three additions failed on the starting code and passed on the new code. No assertions or stored expectations changed.

| Test | Inputs | Changed | Identical | What the comparison showed |
| --- | ---: | ---: | ---: | --- |
| Segment | 27 | 16 | 11 | The four reported pairs and 12 new pairs moved from structured maps to refusal. Shared locations, including two countries, kept the workshop claim. |
| Audience | 37 | 26 | 11 | The four reported combinations and 26 additional mixed inputs all gave zero support counts. In 26 answers, 12 lines each switched to shared workflow vocabulary, questions, measures and proof prompts. The remaining four mixed inputs and seven controls matched. |
| Slide | 25 | 19 | 6 | The four reported cases and 16 additional probes exercised the fallback. Fifteen benefits moved to the neutral summary. Four statements moved to the checked benefit. One statement already did so. The five clean controls matched. Every change affected only the differentiation line. |

`src/segment-message.ts` checks each coordinated phrase separately so a place cannot hide the next buyer. `src/index.ts` checks support evidence across the buyer list before the shared firm description. An explicit support workflow still qualifies. The slide checks both the full benefit and its selected wording. Its conservative name check may send an unfamiliar capitalised term to the neutral summary.

## Regression comparison

I used the 13 original calls in `REVIEW-POSITIONING-E2E-B2-20261226.md` at `5d5782bc`, the 39 probes specified by the recheck and all 72 inputs in `tests/fixtures/p1-regions-no-region-baseline.json`. The 39 follow the recheck's reconstruction. As a crosscheck, replaying `da9fa8ed` against `48b9ed18` reproduced the recheck's 32 changes and every group count.

All 124 requests matched between `48b9ed18` and `cd26978a`, including structured results, metadata and the three refusals. No differences remained to explain. This covers 13 audit calls, 8 segment probes, 10 audience probes, 4 sector probes, 5 benefits, 6 slides, 6 warehouse controls and 72 regional fixtures. Both claim pairs remained equal. The Full Audit score stayed at 55 out of 100.

All 124 regression requests and all 89 closure inputs agreed between local HTTP and compiled stdio on each revision with outbound calls blocked. Both transports returned byte identical `tools/list` responses across revisions with 9 tools and 32,541 bytes each excluding the stdio line terminator. A clean build reproduced the 140 files in `dist` and `src/build-profile.ts` byte for byte.

## Dependency audit

`package.json` moves the development dependency `linkedom` one patch forward. Its parser range still selects a vulnerable dependency, so a scoped override selects `htmlparser2` 11. The other changes are in `package-lock.json`. All three runtime updates stay within existing ranges. The runtime Node requirement is unchanged. The updated development tools require Node 20.19 or later. All 20 tests using the DOM library passed on Node 24.19.0.

| Package | Before | After | Scope |
| --- | --- | --- | --- |
| `cross-spawn` | 7.0.6 | 7.1.2 | Runtime |
| `hono` | 4.13.19 | 4.13.28 | Runtime |
| `semver` | 7.8.5 | 7.8.6 | Runtime |
| `linkedom` | 0.18.12 | 0.18.13 | Development |
| `htmlparser2` | 10.1.0 | 11.0.0 | Development |
| `css-select` | 5.2.2 | 7.0.0 | Development |
| `css-what` | 6.2.2 | 8.1.0 | Development |
| `boolbase` | 1.0.0 | 2.0.0 | Development |
| `dom-serializer` | 2.0.0 | 3.2.0 | Development |
| `domelementtype` | 2.3.0 | 3.0.0 | Development |
| `domhandler` | 5.0.3 | 6.0.1 | Development |
| `domutils` | 3.2.2 | 4.1.2 | Development |
| `entities` | 4.5.0 | 9.0.0 | Development |
| `entities` under `htmlparser2` | 7.0.1 | 8.1.0 | Development |
| `nth-check` | 2.1.1 | 3.0.1 | Development |

## Suite results

The package suite ran with four workers on Node 24.19.0. The historical comparison uses the earlier local run at `57f95c5b`.

| Revision | Total | Passed | Failed | Skipped |
| --- | ---: | ---: | ---: | ---: |
| `57f95c5b` | 7,696 | 7,670 | 13 | 13 |
| `48b9ed18` | 7,707 | 7,681 | 13 | 13 |
| `cd26978a` | 7,710 | 7,684 | 13 | 13 |

Comparing test names and outcomes showed three additional passes since round 2, no lost passes, no new failures and no new skips. No tests were cancelled or pending.

All 14 known failures remain out of scope. The same 13 reproduced in both round 3 runs. Nine are Anchor Market expectations in `tests/p1-regions-integration.test.mjs`, two are older inventories in `tests/field-evals.test.mjs` and `tests/segment-message-protocol.test.mjs`, one is a description in `tests/impact-anchor-context.test.mjs` and one is the missing private fixture gate in `scripts/test-in-field.mjs`. The variable 250 millisecond check in `tests/run40s-escape.test.mjs` passed in both runs. Its code and assertion are unchanged.
