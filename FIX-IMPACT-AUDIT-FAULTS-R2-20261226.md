# IMPACT audit fixes, round 2

The four closure tests fail at `da9fa8ed` and pass at `99b4d2b6`. The seven existing I1 through I6 tests pass at both revisions.

| Finding | Before at `da9fa8ed` | After at `99b4d2b6` |
| --- | --- | --- |
| 1. Segment | Adding “in India” caused a refusal. Two independent roles could pass as one. | The shared location reaches the workshop claim. Both independent role pairs are refused. |
| 2. Audience | Founders and Customer Success heads received 2 ticket or renewal questions and 8 first response references. | Both counts are 0 in either order. A support audience or explicit support workflow keeps both. |
| 3. Slide | The fallback copied unchecked wording and category labels. | A checked offer such as “We ship GTM tools.” survives. Unsafe or missing offers use the safe summary. |
| 4. Email | The first subject began “A question about your team works” and lost the ending. | “How would you work on the two or three GTM problems that matter?” The body keeps the full action. |

## Closure tests

`tests/positioning-audit.test.mjs` adds four tests. The first shares the original I1 brief and checks two locations, no location and four role pairs. The second checks founders, analysts and cofounders in both orders, a single support audience and a supplied workflow. The third checks punctuation, generic wording, synthetic name markers, unsupported claims, missing differences, a checked offer and an explicitly parsed difference. The fourth checks the complete first subject and body with verb and noun controls.

`src/segment-message.ts` handles shared locations and independent roles. `src/index.ts` recognises the additional buyer roles, checks an offer before using it on the slide and converts the full team action into a question. The slide check is conservative. Offers outside its recognised wording use the summary.

## Comparison of 124 requests

The permitted `REVIEW-IMPACT-AUDIT-FAULTS-20261226.md` at `5d5782bc` describes the comparison but omits the complete request set. I used all 72 exact fixture inputs and reconstructed 13 audit requests and 39 additional probes from that review and `tests/positioning-audit.test.mjs`, including its sample product. The original 52 argument sets remain unverified. Comparing `57f95c5b` with `da9fa8ed` reproduced the review's counts of 13, 32 and 18 changed responses in those groups.

Between `da9fa8ed` and `99b4d2b6`, 93 complete results matched and 31 changed. Comparison included structured results and metadata.

| Group | Identical | Changed | Explanation of all changes |
| --- | ---: | ---: | --- |
| 13 reconstructed audit calls | 9 | 4 | Only the first subject changed for Translate with and without the extra claim, the mixed audience and the audience without support. The audit score stayed at 55 out of 100. All three extra claim pairs remained equal. |
| 8 segment probes | 4 | 4 | India and Singapore moved from refusal to a map with structured choices and metadata. The finance director and retail CEO pairs moved from a map to refusal. |
| 10 audience probes | 2 | 8 | Founders and analysts in both orders switched to shared workflow questions, vocabulary, measures and proof prompts. These four also gained the corrected subject. Only the subject changed for cofounders, directors, owners and the single support role with the same benefit. Both explicit workflow controls matched. |
| 4 sector probes | 4 | 0 | Explicit and inferred choices matched. |
| 5 benefit probes | 3 | 2 | Only the first subject changed for two additional team actions. Both lists and the noun phrase matched. |
| 6 slide probes | 2 | 4 | Only the difference line changed for punctuation, generic wording, a synthetic name and an unparsed fragment. A checked offer and a parsed difference matched. |
| 6 warehouse controls | 6 | 0 | Framework, Champions, Alternatives, Value, Market and Craft matched. |
| 72 regional fixtures | 63 | 9 | Each Translate request supplied a category without a difference. The benefit replaced the category on the differentiation line alone. |

I verified the original digests and each single line substitution before updating only the nine affected digests in `tests/fixtures/p1-regions-no-region-baseline.json`. The exact comparisons in `tests/p1-regions-integration.test.mjs` remain intact. No assertion was weakened, removed or skipped.

Both HTTP and compiled stdio returned byte identical `tools/list` responses across revisions, with 9 tools and 32,541 bytes each excluding the stdio line terminator. Rebuilding the committed configuration reproduced all 140 files in `dist` and `src/build-profile.ts` byte for byte.

The 124 complete HTTP results also matched their compiled stdio counterparts at each revision. Both replays ran with outbound network calls blocked.

## Suite results

Node 24 ran the package suite with four workers in separate copies of the committed files.

| Revision | Total | Passed | Failed | Skipped |
| --- | ---: | ---: | ---: | ---: |
| `57f95c5b` | 7,696 | 7,670 | 13 | 13 |
| `da9fa8ed` | 7,703 | 7,677 | 13 | 13 |
| `99b4d2b6` | 7,707 | 7,681 | 13 | 13 |

Matching names and outcomes showed no lost passes, no new failures and no new skips. No tests were cancelled or pending. The four new tests account for all additional passes since `da9fa8ed`.

All 14 known issues remain outside this change. The same 13 failures reproduced at all three revisions. Nine are Anchor Market comparisons in `tests/p1-regions-integration.test.mjs`. Two compare older inventories in `tests/field-evals.test.mjs` and `tests/segment-message-protocol.test.mjs`. One checks a field description in `tests/impact-anchor-context.test.mjs`. The private fixture gate in `scripts/test-in-field.mjs` accounts for the last one. The review's fourteenth failure was the 250 millisecond check in `tests/run40s-escape.test.mjs`. It passed in all three runs here. Its assertion and implementation are unchanged.
