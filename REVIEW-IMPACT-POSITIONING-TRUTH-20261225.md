# Review: IMPACT positioning truth fixes (I1 to I6)

Reviewer: independent Opus review, 25 Dec 2026
Branch reviewed: `codex/impact-positioning-truth-20261225`
Head: `ffaa9188553d10e4ac616bd24790f320adf2bbe7` (confirmed with `git fetch` + `git rev-parse FETCH_HEAD`)
Base: `638568d910a5c23cca834f2a02bffd90e539872a`
Commits: a244261, 95caced, 50ca5e1, 35d2ed1, d82cc39, ffaa918 (as briefed)

## Verdict: FIX FIRST

I reproduced all six fixes (I1 to I6) at head from the a244261 inputs. Several things matched at base and head:

- the guards
- the tools/list bytes
- all 100 QA1 probes
- npm audit
- the dist check

All 11 updated expectations come from I1 or I5, and so do the PH3 I8 and 3B failures. One problem has to be fixed first. The I1 change removed more than the brief asked for: Build Segment Message now accepts a segment item that holds two segments separated by a semicolon or a line break. The brief only asked to allow "and". The "one segment per run" guard is weaker at head, and the gap 2 test was rewritten to say that this is correct.

## Must fix (1)

### MF1. A semicolon or line break inside one segment item is no longer refused

- File: `src/segment-message.ts`. 95caced deleted `multipleSegments()` (base lines 72 to 76) and its call (base line 112). Head keeps only the array length check at line 101.
- Test that now enforces the weaker rule: `tests/segment-message.test.mjs` line 33 to 35 (`gap 2: array length decides whether a segment is accepted`). It asserts that `['banks; software firms']` is accepted.
- Command: `node call.mjs <repo> <out>`. This is a probe script in my scratchpad that calls `impact_build_segment_message` with input D from `tests/positioning-inputs.mjs`, changing only `brief.segments`.
- Output:

  ```text
  base  segments ['banks; software firms']   -> ISERROR  One segment per run. Choose the segment to work on first.
  head  segments ['banks; software firms']   -> full map, "Segment: banks; software firms"
  base  segments ['banks\nsoftware firms']   -> ISERROR  One segment per run. Choose the segment to work on first.
  head  segments ['banks\nsoftware firms']   -> full map, "Segment: banks" then "software firms" on the next line (the line break breaks the layout)
  head  segments ['banks','insurers']        -> ISERROR  One segment per run. (array check still works)
  ```

- Why it matters: the brief said every existing guard must stay. I1 only needed to accept "and", commas and "/". Its test inputs are `CMOs of growth stage B2B and ITeS firms`, `CMOs, CROs and founders` and `CMOs/CROs`. No I1 input contains a semicolon or a line break.
- Smallest fix: in `src/segment-message.ts`, right after the length check at line 101, add:

  ```ts
  if (Array.isArray(segments) && typeof segments[0] === 'string' && /[;\n]/.test(segments[0])) return { content: [{ type: 'text', text: 'One segment per run. Choose the segment to work on first.' }], isError: true };
  ```

  In `tests/segment-message.test.mjs` gap 2, move `['banks; software firms']` back into the refused loop and add `['banks\nsoftware firms']` there too. Then rebuild dist with the slice profile and rerun `npm run check:current-dist`. All six I1 to I6 tests still pass with this change, because none of their inputs contains `;` or a line break.

## Minors (7)

1. **I4 only covers short lists.** A list of four verb phrases is still cut at the first item at head, the same as at base. With `key_benefit` "cut onboarding time, reduce churn, improve renewal rates and raise expansion revenue across every account in the portfolio with automated playbooks", the headline is `"Cut onboarding time"`. When a list is kept, the headline has no length cap: "faster, cheaper and safer releases for platform teams, for security teams and for finance teams" now becomes a 15 word headline (base gave "The product for operations leaders"). Neither is a guard failure.
2. **I6 only recognizes a full clause when its verb is in the `STRONG` list.** 95caced added `works` to `STRONG` (`src/rw-impact2.ts:30`). "teams close the books faster" still produces "Acme delivers teams close the books faster.", and "Can we cut churn?" produces "Acme delivers can we cut churn?.". Both outputs are the same at base, so they are not regressions. They are open versions of the I6 fault.
3. **The I5 deck change removes some helpful seller context.** In the PH3 cybersecurity example, the Problem slide used to list this sector's words ("attack surface, exposure, misconfiguration"). The clinic and no-region rows had used the key benefit as differentiation. Both are now plain "To add:" prompts. This is the more honest output, but the seller loses a hint. The deck can now carry up to seven "To add:" rows.
4. **Full Audit "Tagline Options" can now list one option.** Input A gave 2 options at base and gives 1 at head, because the bare verb "Ships free GTM tools" is correctly dropped. A heading in the plural over one item reads oddly.
5. **The new Craft Message line can shift person.** It reads "Helix GTM Consulting is built for founders, CMOs, ..., so your team works on ...". The seller's benefit is copied word for word, so "your team" follows a third person audience. This is acceptable, but owners may want "their team".
6. **The help desk lens fix uses a hard coded product name.** `src/index.ts` (`overlayFn`) strips `VS Code` from the text to stop "Code" from reading as an engineering buyer. It works for this input, but it is a special case for one name. A later list that includes "Visual Studio" or "JetBrains" would not be covered.
7. **The `productWords` buyer stripper cuts everything after "for <buyers>".** In `readContext` in `src/index.ts`, the pattern ends in `.*$`. "Software for retailers that detects fraud with machine learning models" therefore reads as just "software". Base reads it the same way, so nothing has regressed, but the regex can drop product words that come after the buyer. I found no regression in the probes in check 5.

## Check 1. I1 to I6 reproduced at base and head

I built both worktrees (`npm ci`, `npm run build`), restored the committed slice dist, then called the compiled handler (`createServer()._requestHandlers.get('tools/call')`) with the a244261 inputs A, B, C and D.

| Fault | Base line | Head line |
| --- | --- | --- |
| I1 `segments:["CMOs of growth stage B2B and ITeS firms"]` | `ISERROR One segment per run. Choose the segment to work on first.` | Full map. `Segment: CMOs of growth stage B2B and ITeS firms`, `Proof you have: none given for the result yet.`, `## Pause for your choices` |
| I1 `["CMOs, CROs and founders"]` | `ISERROR One segment per run.` | `Segment: CMOs, CROs and founders` |
| I2 full_audit A | `*Sector: read from your inputs as AI native. Business model: services ...`, 5 hits on the AI or support pattern | `*Sector: not clear from your inputs (name the industry in plain words ...`, 0 hits |
| I2 craft_message B | `read from your inputs as AI native`, 7 hits | `not clear from your inputs`, 0 hits |
| I2 two sector readings, segment `CMOs of growth stage B2B software firms` | `*Sector: not clear ...` and `*Sector: read from your inputs as AI native.` | Both `*Sector: not clear ...` |
| I3 translate_execution C | Line 29 `... first response time, time to resolution, renewal, customer satisfaction, escalation.` and line 46 `Which tickets or renewals slip ...` | No support measures. A real "ticket routing software for support teams" input still includes first response time, time to resolution and escalation |
| I4 headline | `> "Make the weekly GTM calls on motion"` | `> "Make the weekly GTM calls on motion, customers, message and closing"`, and Title row `Helix GTM Consulting: Make the weekly GTM calls on motion, customers, message and closing` |
| I5 deck | `Helix GTM Consulting against staying with the current provider and its contract: ...`, `Unlike the usual alternative:`, `They: staying with the current provider ... (the usual alternative in this sector)`, `Helix GTM Consulting: what your positioning statement says you offer` | `To add: the alternative buyers use today`, `To add: what sets you apart`, `Results \| To add: a measured customer result with its source` |
| I6 get slot | `... helps founders, ... firms get your team works on the two or three GTM problems that matter.` | `... is built for founders, ... firms, so your team works on the two or three GTM problems that matter.` "fewer delays" still gives `get fewer delays` |
| I6 tagline | `1. "Agencies sell hours. We ship GTM tools"` and `2. "Ships free GTM tools"` | `1. "Agencies sell hours. We ship GTM tools"` only |

Base `npm test`: 8,961 tests, 8,945 pass, 1 fail. Head `npm test`: 8,970 tests, 8,954 pass, 1 fail. The 9 new tests account for the difference. The only failure on both is `scripts/test-in-field.mjs`: "In-field suite requires HELIX_WORK pointing to the private work folder".

## Check 2. Guards at head in all 9 tools

Script `guards.mjs` uses the inputs in `tests/hardening-20261224/examples.mjs`. It removes the metric, proof and feedback fields, and also calls each tool with `{}`. **Base and head output were identical line for line.**

```text
impact_get_framework      | empty-> ok (10205 chars) | hypothesis: 2  | region Q: true | figures not in input: []
impact_identify_champions | empty-> ERROR: Missing required input for Identify Champions: product description, problem solved. | hypothesis: 4 | region Q: true | []
impact_map_alternatives   | empty-> ERROR: Missing required input for Map Alternatives: your product, category.               | hypothesis: 2 | region Q: true | []
impact_pinpoint_value     | empty-> ERROR: Missing required input for Pinpoint Value: target customer, key outcome, unique capability. | region Q: true | []
impact_anchor_market      | empty-> ERROR: Missing required input for Anchor Market: product description. | hypothesis: 1 | region Q: true | figures derived from the supplied deal size and counts only
impact_craft_message      | empty-> ERROR: Missing required input for Craft Message: target customer, key benefit, differentiation. | hypothesis: 13 | region Q: true | []
impact_translate_execution| empty-> ERROR: Missing required input for Translate Execution: positioning statement, target customer, key benefit. | region Q: true | []
impact_full_audit         | empty-> ERROR: Missing required input for IMPACT Full Audit: product description, target customer, problem solved. | region Q: true | []
segment                   | proof none: true | hypothesis: 8 | region Q: true | pause: true
segment missing           -> true  Brief, brief: supply product description. Brief, brief: supply segments. ...
```

The Helix inputs keep the same guards at head. Craft Message B has every Positioning Statement line starting `> Unproved value hypothesis:`. Translate Execution C still prints `Region context: Which region applies: ...`. The segment map still prints `Proof you have: none given for the result yet.` and `Status: Role hypothesis; champion unconfirmed.`. None of the new deck prompts contains a figure, a named customer or an invented alternative.

## Check 3. The 11 updated expectations and the PH3 failures

I ran the **base test tree against the head code** (`cp -r base/tests xh/tests; node --test`): 8,961 tests, 8,934 pass, 12 fail. Exactly the declared set failed:

- `scripts/test-in-field.mjs` (private HELIX_WORK, fails at base too)
- 9 × `No region byte parity and three runs: impact_translate_execution <logistics-tech|fintech|saas|vertical-saas|ai-native|ites|telecom|software|cybersecurity>`
- `draft inventory has nine tools; existing eight definitions and example answers equal the base byte for byte` (chain-existing-baseline, clinic translate_execution row)
- `gap 2: multiple segments are refused, including a composite segment`

So no test outside the declared 11 that passed at base fails at head.

**The 9 no-region rows and the 1 draft inventory row come from I5 alone.** I diffed base and head output for all 10 inputs. Every hunk falls inside `## Sales Deck Execution` to `## Channel Priority`, for example in fintech hunks `116c116 119,122c119,122 128c128,129 130,133c131` inside deck lines 109 to 164. The changes are slides 2, 3, 5, 6, 7 and 8, the "Unlike" block and the "Result" line. Each moves from template text ("What practice managers ... deal with today", "The product: the result a customer measured, before and after", "They: spreadsheets and manual processes (the usual alternative in this sector)", "the product: what your positioning statement says you offer") to `To add:` prompts. No region question, hypothesis label or other section changed. These updates are necessary and weaken no guard. They remove invented alternatives.

**Gap 2 is only partly a result of I1.** Accepting `banks and insurers` is required by I1. Accepting `banks; software firms` is not. See MF1.

**PH3** (`PH3_BASE=../base node --test tests/ph3-faults.test.mjs tests/ph3b-faults.test.mjs`): 33 tests, 31 pass, 2 fail (`PH3 I8`, `PH3 3B other tools byte identical`). I recomputed the I8 and 3B comparison for every page example. Seven tools and the segment map are `same`. Only `impact_translate_execution` differs, and only in deck lines 128, 132, 134, 140 to 142 and 145. For example, `| 2 | The Problem | What cloud security leads ... deal with today, in the words of this sector: ...` becomes `| 2 | The Problem | To add: the problem cloud security leads at mid-size fintech companies face today |`. These are the I5 consequence the builder declared, not a regression. All 3B Pinpoint Value hero checks pass, so the d82cc39 restriction kept Pinpoint Value unchanged. Minor 3 covers the context that was lost.

## Check 4. Commits beyond the brief

- **35d2ed1**, tagline: this commit restores the seller's own `current_positioning` as a tagline when its first word is also an adjective (`NOUNISH`), for example "Clear ...". It only applies when the phrase equals the whole cleaned seller line, so it never adds a clipped predicate. **Safe.** The I6 bare verb test passes.
- **d82cc39**, headlines and deck label: this commit limits the I4 list keeping to the Translate Execution hero (`shortPhrase(B, 9, kit, 3, true)`, `src/index.ts:3193`). The other caller, `shortPhrase(B, 9, kit, 2)` at line 2873, and Pinpoint Value keep base behaviour. It also drops a repeated "for <one word audience>" from list items, and restores the `<Product>:` label before the differentiation text in deck slide 6. **Safe.** The PH3 3B checks pass and the 100 probes are equal. Minor 1 covers the uncapped headline length.
- **ffaa918**: this commit only changes the wording of the missing alternative prompt to `To add: the alternative buyers use today (They: what does that option offer the buyer?)` and uses the capitalised product name. It is seller facing and has no figure or claim. **Safe.**
- 95caced also adds two changes that the I2 and I3 fixes need: an `inside|within|on ... AI assistants` host phrase stripper in `src/verticals.ts`, and a `productWords` buyer stripper plus a `VS Code` stripper in `src/index.ts`. Both are in scope. See minors 6 and 7.

## Check 5. New faults the fixes could cause

Script `faults.mjs`, run on base and head. These are all the lines that differ:

```text
< AI? "read from your inputs as vertical SaaS" <= LLM-based contract review platform for law firms
> AI? "read from your inputs as AI native"    <= LLM-based contract review platform for law firms
< HEAD "The product for operations leaders"   <= faster, cheaper and safer releases for platform teams, for security teams and for finance teams
> HEAD "Faster, cheaper and safer releases for platform teams, for security teams and for finance teams"
< CRAFT ... "Acme is built for finance teams: your reps spend more time selling and less time on admin."
> CRAFT ... "Acme is built for finance teams, so your reps spend more time selling and less time on admin."
```

- **Inputs that really are AI native still read as AI native at head:** "AI agent that resolves customer support tickets end to end", "Generative AI copilot for sales reps", "Agentic AI platform that runs inside AI assistants for finance teams" and the a244261 "AI document review software for insurers". At base that last input read `not clear`, so head is better. The LLM contract review input also improved. Other sectors did not change: banks and lenders read as fintech, endpoint security as cybersecurity, fleet tracking as logistics tech.
- **A real support desk product keeps its help desk measures:** "Help desk software that routes support tickets ..." with buyers "Heads of support, CX leaders and founders", "Help desk software for customer support teams", and "Ticket routing software" with buyers "Customer Success heads and support managers" all print the support measures (`SUP true`).
- **Long benefits:** the headlines make sense, but see minor 1 for cutting and length. A figure in the first list item is still kept out of the headline ("Reduce cloud spend by 30%, ..." gives "Cut alert noise and fix misconfigurations before audit"), the same as base.
- **No placeholder or seller instruction leaks into buyer copy:** the only new seller text is the `To add:` prefixed deck prompts. A grep of head output for `what your positioning statement says|usual alternative|staying with the current provider|placeholder|TODO` finds nothing.
- **No long dashes:** added `src` lines with U+2014 or U+2013: 0. Long dashes in all base and head probe outputs: 0 and 0.

## Check 6. Reruns

| Check | Base 638568d | Head ffaa918 |
| --- | --- | --- |
| tools/list (JSON result) | 32,507 bytes, SHA256 `8c9b88c8c489012bdceba8a3cba73d30dd589ea06e1eafe38b072804096ccaf4` | 32,507 bytes, SHA256 `8c9b88c8c489012bdceba8a3cba73d30dd589ea06e1eafe38b072804096ccaf4` |
| 100 QA1 probes (`probes.mjs`, SHA256 of `JSON.stringify(result)`) | 99 of 100 match the M1 column in `qa/plugin-qa-20261224/M1-PROBES.md` | **100 of 100 equal to base** |
| `npm audit` | found 0 vulnerabilities | found 0 vulnerabilities |
| `npm audit --omit=dev` | found 0 vulnerabilities | found 0 vulnerabilities |
| `npm run check:current-dist` | pass 1, fail 0 | pass 1, fail 0 |
| `npm test` | 8,961 / 8,945 pass / 1 fail (HELIX_WORK) | 8,970 / 8,954 pass / 1 fail (HELIX_WORK) |

There is no committed runner for the probes, so I rebuilt all 100 from the M1-PROBES table, FIX-QA1.md and `tests/hardening-20261224/examples.mjs`. Base reproduces 99 of the 100 recorded M1 hashes. Row 94 (`nonlegacy map.competitors CRM`) gives `c9cd929d4d885718` at base against the recorded `a3f193bc045a52ea`, because the record does not give the exact list wording. Head equals base on row 94 as well.
