# Recheck: IMPACT positioning truth fix round (MF1, m1, m3, m4, m6)

Reviewer: independent Opus recheck, 25 Dec 2026
Branch rechecked: `codex/impact-positioning-truth-20261225`
Head: `2ee21c605fa50309e69a015b3f38fa756b52751b`. I confirmed it with `git fetch` and `git rev-parse FETCH_HEAD`, and it matches the brief.
First review: `REVIEW-IMPACT-POSITIONING-TRUTH-20261225.md` at `ab21fbe5`, which reviewed head `ffaa9188553d10e4ac616bd24790f320adf2bbe7` and returned FIX FIRST.
Base: `638568d910a5c23cca834f2a02bffd90e539872a`
Commits since ffaa9188: `0df9f1a9`, `00d24d5b`, `be11e38d`, `0b103c94`, `2ee21c60`. The list matches the brief.

## Verdict: READY WITH MINORS

MF1 is fixed. A single segment item that contains a semicolon, a line break, `\r\n`, U+2028 or U+2029 is refused again. The refusal bytes match the refusal at 638568d9 exactly. Items with "and", commas or "/" are still accepted.

m1, m3, m4 and m6 are fixed as the brief asked. Each of the 9 new tests fails at ffaa9188 and passes at head. Base and head match on:

- tools/list
- all 100 QA1 probes
- every guard probe

npm audit is clean and `check:current-dist` passes. The branch ships no CSS, HTML page or widget.

There are two new minors. Both come from the m1 and m6 changes, and neither weakens a guard.

## Must fix (0)

None.

## Minors (2 new)

### N1. m1: when no whole clause of at most 12 words exists, the headline drops the benefit

- File: `src/rw-impact2.ts` lines 238 to 258 (the new `channelBenefit` block in `shortPhraseRaw`), called from `src/index.ts:3192`.
- Command: `node p1.mjs <repo>` calls `impact_translate_execution` with `target_customer: 'operations leaders'`, `positioning_statement: 'We help operations leaders improve results.'` and the `key_benefit` below. Output:

  ```text
  KB "close the books faster, reconcile bank feeds automatically and give the CFO a live cash position every morning without spreadsheets"
    638568d9 / ffaa9188  HEAD="Close the books faster"
    head                 HEAD="The product for operations leaders"
  KB "reduce cloud spend by 30%, cut alert noise and fix misconfigurations before audit"
    638568d9 / ffaa9188  HEAD="Cut alert noise and fix misconfigurations before audit"
    head                 HEAD="The product for operations leaders"
  KB "unify product analytics, session replay, feature flags, experiments and surveys in one open source platform that engineers can self host"
    638568d9             HEAD="Unify product analytics"
    ffaa9188             HEAD="Unify product analytics, ... that engineers can self host" (20 words)
    head                 HEAD="The product for operations leaders"
  Ramp, product_name given, benefit as in the first row
    638568d9 / ffaa9188  "Ramp: Close the books faster"
    head                 "Ramp: Spend platform for CFOs at mid-market companies"
  ```

- Why this is a minor and not a must fix: this is what the brief asked for ("the whole first clause is used, never a cut list"). These benefits have no whole first clause of 12 words or fewer, so the code uses the existing category or audience headline. That headline is true, at most 12 words, and makes no claim. But the page loses the benefit that base and ffaa9188 showed.
- Smallest fix, if the owner wants the benefit kept: when no whole clause fits, use the first list item, but only when it is a complete verb phrase or noun phrase of at least 3 words, and add the `To add:` prompt "To add: a headline that names all the results". That rule would bring back cut lists, so the owner has to decide.

### N2. m6: removing bare `code` from the engineering pattern applies to all tools, not only the help desk lens

- File: `src/index.ts:951`. The `FUNCTIONS` `engineering` regex now matches `source code`, `code (reviews|quality|coverage|changes|repositories)` and `(write|writing|review|debug|ship) code`, but no longer bare `code`.
- Command: `node m6.mjs <repo>` calls `impact_identify_champions` with `problem_solved: 'teams lose time'` and `target_customer: 'mid-size software companies'`. Output:

  ```text
  "Sourcegraph code search across every repository in the company"
    638568d9  **Most Likely Role**: Engineering or Platform Lead (read from the team your problem text names: engineering)
    head      **Most Likely Role**: The department head who owns this problem
  ```

  The same calls for Snyk, CodeRabbit, "AI assistant that suggests code completions", "Low-code workflow builder" and "Help desk software with a VS Code extension" give the same role at base and head.
- Why this is a minor: no product or tool name is removed, which is what m6 asked for. The generic role is more careful than the base line, whose "problem text" did not name engineering. But a real engineering tool now loses the engineering role.
- Smallest fix: add `code search|codebases?|repositor(?:y|ies)|pull requests?` to the engineering pattern. Then check that the m6 test (`Visual Studio Code`, `VS Code`, `Acme Code`) still passes.

### Known and unchanged: m2, m5, m7

- m2: I6 recognizes a full clause only when its verb is in `STRONG` ("Acme delivers teams close the books faster.").
- m5: the Craft Message line can shift person ("... so your team works on ...").
- m7: the `productWords` buyer stripper cuts everything after "for <buyers>" (`readContext`, `src/index.ts`).

These stay as briefed. The probes did not change them.

Not from this round: the Translate Execution result line reads "Acme helps operations leaders cut onboarding time, reduce churn and improve renewal rates and raise expansion revenue by 40% (page claim)." It has a doubled "and", and it is byte equal at ffaa9188 and head.

## Check 1. MF1, m1, m3, m4 and m6: the line at ffaa9188 and at head

I made one worktree per commit (`npm ci`, `npm run build`). I restored the committed slice dist and confirmed that the build changes only `build-profile` and nothing else. Then I called the compiled handler, `createServer()._requestHandlers.get('tools/call')`.

### MF1 (`src/segment-message.ts:101-102`)

| `brief.segments` | 638568d9 | ffaa9188 | head |
| --- | --- | --- | --- |
| `['banks; software firms']` | ISERROR | OK, `Segment: banks; software firms` | ISERROR |
| `['banks\nsoftware firms']` | ISERROR | OK, `Segment: banks` (layout broken) | ISERROR |
| `['banks\r\nsoftware firms']` | ISERROR | OK, `Segment: banks` | ISERROR |
| `['banks and insurers']` | ISERROR | OK | OK, `Segment: banks and insurers` |
| `['banks, insurers']` | OK | OK | OK, `Segment: banks, insurers` |
| `['banks/insurers']` | OK | OK | OK, `Segment: banks/insurers` |
| own: `['Heads of RevOps at Series B SaaS companies; CFOs at the same companies']` | ISERROR | OK | ISERROR |
| own: `['fraud teams at banks\u2028and insurers']` | ISERROR | OK, `Segment: fraud teams at banks` | ISERROR |
| a244261a: `['CMOs of growth stage B2B and ITeS firms']` | ISERROR | OK | OK (I1 kept) |

Byte for byte comparison of the refusal (`ref.mjs`):

```text
== 638568d9  "banks; software firms"  isError=true sha256(JSON result)=5142aebfb212caaa sha256(text)=033dcbbb1cb8b35a
== head      "banks; software firms"  isError=true sha256(JSON result)=5142aebfb212caaa sha256(text)=033dcbbb1cb8b35a
(the same hashes for "\n" and "\r\n"; text is 57 bytes: "One segment per run. Choose the segment to work on first.")
```

The refusal at head matches 638568d9 byte for byte, both the text and the whole JSON result, which has no `structuredContent`. The builder's report of the wording is correct. The base also had a second, wider check (`multipleSegments`, which refused "and" without context). Removing it was I1's purpose, so it is not a lost guard.

### m1 (headline, `src/rw-impact2.ts:238-258`)

| key_benefit | ffaa9188 | head |
| --- | --- | --- |
| a244261a C: `make the weekly GTM calls on motion, customers, message and closing with free tools` | `Make the weekly GTM calls on motion, customers, message and closing` | the same (11 words) |
| `cut onboarding time, reduce churn, improve renewal rates and raise expansion revenue across every account ... with automated playbooks` | `Cut onboarding time` (cut list) | `Cut onboarding time, reduce churn, improve renewal rates and raise expansion revenue` (12 words) |
| `faster, cheaper and safer releases for platform teams, for security teams and for finance teams` | 15 words | `Faster, cheaper and safer releases` |
| own: `detect, triage and remediate cloud misconfigurations across AWS, Azure and Google Cloud before auditors find them` | 16 words | `Detect, triage and remediate cloud misconfigurations` |
| own: `one integration for payroll, benefits, time tracking and compliance across 40 countries` | 12 words, with the figure "40" | `One integration for payroll, benefits, time tracking and compliance` |
| own: list with "by 40% (page claim)" | | `Cut onboarding time, ... raise expansion revenue` (the figure is kept out) |

Every head headline is at most 12 words or a whole clause, and none is a cut list. See N1 for the generic fallback.

### m3 (seller hints, `src/index.ts:3408-3433`)

Every `To add:` line in the deck now says where to write the missing part. This is true for input C and for an own Ramp input. The ffaa9188 lines are shown first, then the head lines:

```text
ffaa9188  | 6 | Differentiation | To add: the alternative buyers use today. To add: what sets you apart |
head      | 6 | Differentiation | To add: the alternative buyers use today (write it after 'Alternatives buyers use today:' in the statement). To add: what sets you apart (write it after 'What sets it apart:' in the statement) |
ffaa9188  | 7 | Results | To add: a measured customer result with its source |
head      | 7 | Results | To add: a measured customer result with its source (cite the period and source on the Results slide) |
head (Ramp) To add: the figure your buyer already tracks (days to close the books), from a real customer (cite the source on the Differentiation slide)
```

Input C has 9 `To add:` lines and the Ramp input has 7, each with a hint. When the statement supplies `Alternatives buyers use today:` and `What sets it apart:`, both prompts disappear (test m3).

### m4 (Full Audit heading, `src/index.ts:3707` and `:3821`)

```text
ffaa9188  A       "### Tagline Options\n1. \"Agencies sell hours. We ship GTM tools\"\n\n---"
head      A       "### Tagline option\n1. \"Agencies sell hours. We ship GTM tools\"\n\n---"
head      Datadog "### Tagline Options\n1. \"Built for platform engineering and SRE teams\"\n2. \"One agent collects metrics, traces and logs\"\n\n---"
```

The heading now counts the options that are shown, after the filter.

### m6 (help desk lens, `src/index.ts:1025`, `functionHitsIn`)

The `.replace(/\bVS Code\b/gi, ' ')` special case is removed. Bare `code` no longer reads as an engineering signal (see N2).

```text
segment map, product_description with "VS Code"            head: pdIntact=true VS Code kept=true eng=false
  ... with "Visual Studio Code, JetBrains IDEs"  ffaa9188: eng=true   head: eng=false, pdIntact=true
own: "Linear ... plugs into GitHub, GitLab, Slack and VS Code"   head: pdIntact=true eng=false
identify_champions / full_audit on input A: VS Code present=true at head
```

## Check 2. I1 to I6 still fixed, and every guard kept in all 9 tools

- **I1 to I6:** the 9 first round tests in `tests/positioning-truth.test.mjs` pass at head. In the probes:
  - the I1 composite segment is accepted
  - I4 keeps the C list
  - I5 deck prompts have no invented alternative (a grep for `what your positioning statement says|staying with the current provider|the usual alternative` finds nothing)
  - the I6 tagline for A is `Agencies sell hours` only
- **Guards (`guards.mjs`):** this script uses the `tests/hardening-20261224/examples.mjs` inputs with the metric, proof and feedback fields removed, calls each tool with `{}`, and adds one own real B2B input per tool:
  - Gong for identify champions
  - Snowflake for map alternatives
  - a RevOps forecast input for pinpoint value
  - Rippling for anchor market
  - an endpoint security message for craft message
  - Ramp for translate execution
  - Linear for full audit
  - fintech for get framework
  - a manufacturer segment for build segment message

  **The output at 638568d9, ffaa9188 and head is identical line for line**, except for the Ramp headline (N1).

```text
impact_get_framework          | empty-> ok (10205) | regionQ: true
impact_identify_champions     | empty-> ERROR: Missing required input for Identify Champions: product description, problem solved. ... | regionQ: true
impact_map_alternatives       | empty-> ERROR: Missing required input for Map Alternatives: your product, category. ... | regionQ: true
impact_pinpoint_value         | empty-> ERROR: Missing required input for Pinpoint Value: target customer, key outcome, unique capability. ... | regionQ: true
impact_anchor_market          | empty-> ERROR: Missing required input for Anchor Market: product description. ... | regionQ: true | figures derived from the supplied $12000 and counts only
impact_craft_message          | empty-> ERROR: Missing required input for Craft Message: target customer, key benefit, differentiation. ... | hyp: 8 | regionQ: true
impact_translate_execution    | empty-> ERROR: Missing required input for Translate Execution: positioning statement, target customer, key benefit. ... | regionQ: true
impact_full_audit             | empty-> ERROR: Missing required input for IMPACT Full Audit: product description, target customer, problem solved. ... | regionQ: true
impact_build_segment_message  | empty-> ERROR: Brief: supply stage. | proof none: true | pause: true | regionQ: true
OWN impact_craft_message      | hyp: 6 (every statement line "Unproved value hypothesis") | regionQ: true | longdash: false
OWN (all 9)                   | regionQ: true | longdash: false | no money or percent figure absent from input and base
```

What this shows:

- **No invented proof.** The segment map still prints `Proof you have: none given for the result yet.`. The deck prompts carry no figure, named customer or alternative.
- **Hypothesis labels are kept.** Craft Message lines still start `Unproved value hypothesis`.
- **The region question is kept.** It appears in every tool.
- **Missing field errors are unchanged.**

## Check 3. Every test expectation changed since ffaa9188

`git diff --stat ffaa9188 2ee21c60 -- tests` touches 6 test files. In the reverse direction, I ran the ffaa9188 test tree against the head code: 8,970 tests, 8,941 pass, 14 fail. Those 14 are exactly the expectations listed below plus `test-in-field`.

| File and test | Change | Reason | Weakened? |
| --- | --- | --- | --- |
| `tests/segment-message.test.mjs` gap 2 | `['banks; software firms']` moves from accepted to refused. `['banks\nsoftware firms']` is refused and `['banks, insurers']` and `['banks/insurers']` are accepted | MF1 | No. It is stronger: 4 refused and 3 accepted inputs, against 2 and 2 before |
| `tests/positioning-truth.test.mjs:70` I5 | `^To add: what sets you apart$` becomes the same line with `(write it after 'What sets it apart:' in the statement)` | m3 | No. It is still an exact, anchored whole line match |
| `tests/positioning-truth.test.mjs:89` I6 audit taglines | split on `### Tagline Options` becomes `### Tagline option` | m4 (A now has 1 option). The test asserts the same content | No. The m4 test asserts the exact block |
| `tests/wave4-f6-impact-mcp.test.mjs` drafts 09 and 10 | split string becomes `/### Tagline (?:option\|Options)\n/` | m4. Draft 09 now prints `### Tagline option`, so the old split would return `''` and pass without checking anything | No. The change keeps the check from passing on nothing |
| `tests/fixtures/p1-regions-no-region-baseline.json`, 9 translate_execution hashes | new SHA256 values | m3 only. I diffed the ffaa9188 and head output for all 9 rows plus the clinic row, and **every differing line contains `To add:`** (a grep for differing lines without `To add` finds nothing) | No |
| `tests/fixtures/chain-existing-baseline.json` clinic translate_execution | new SHA256 | m3 only (as above) | No |
| `tests/positioning-review.test.mjs` (new file, 9 tests) | MF1 ×2, m1 ×4, m3, m4, m6 | The fix tests. **All 9 fail at ffaa9188** (I ran head tests against ffaa9188 dist) **and pass at head** | n/a |

PH3 (`PH3_BASE=<638568d9> node --test tests/ph3-faults.test.mjs tests/ph3b-faults.test.mjs`) gives 33 tests, 31 pass, 2 fail (`PH3 I8`, `PH3 3B other tools byte identical`) at both ffaa9188 and head. I compared the page examples one by one:

- 7 tools are `same` as base, and so is the segment map.
- `impact_translate_execution` differs only inside `## Sales Deck Execution`, at lines 128, 132, 134 and 140 to 146. Those are the I5 and m3 prompts.
- Every later line is identical, shifted up by one line.

These are the I5 failures the first review already accepted, and m3 adds no others.

## Check 4. Reruns

| Check | 638568d9 | ffaa9188 | head 2ee21c60 |
| --- | --- | --- | --- |
| tools/list (raw JSON-RPC result over stdio) | 32,507 bytes, `8c9b88c8c489012bdceba8a3cba73d30dd589ea06e1eafe38b072804096ccaf4` | the same | the same |
| 100 QA1 probes (`probes.mjs`, SHA256 of each JSON result, over stdio) | listing SHA256 `4a441e38...08919` | | **byte equal to base, 100 of 100** (listing SHA256 identical) |
| `npm test` | 8,961 tests, 8,945 pass, 1 fail, 15 skipped | 8,970 tests, 8,954 pass, 1 fail, 15 skipped | 8,979 tests, 8,963 pass, 1 fail, 15 skipped |
| `npm audit` | | | found 0 vulnerabilities |
| `npm audit --omit=dev` | | | found 0 vulnerabilities |
| `npm run check:current-dist` (after 2ee21c60) | | | `ok 1 - every compiled file matches the committed build profile and dist`, pass 1, fail 0 |

The only failing test at all three commits is `scripts/test-in-field.mjs`: "In-field suite requires HELIX_WORK pointing to the private work folder with the run20, run21 and run22 fixtures." Head adds exactly the 9 new tests.

About the probe rebuild: there is no committed runner, so I rebuilt the 100 rows from `qa/plugin-qa-20261224/M1-PROBES.md`, FIX-QA1.md (T8, V8) and `examples.mjs`.

- Base and head are equal on all 100 rows.
- Against the recorded M1 column, 72 rows match exactly.
- Rows 1 to 24 differ only because I hashed the SDK client's parsed result, not the raw JSON-RPC result. The raw tools/list hash above does match the recorded `8c9b88c8...`.
- Rows 33, 98 and 99 (segment), and row 94, use wording that the record does not give.

## Check 5. New faults

- **Long benefits.** Every head headline is at most 12 words, a whole clause, or the category or audience line. None is cut mid list. See N1.
- **No seller text in buyer copy.**
  - Every seller hint is inside a `To add:` line: Ramp has 0 hints outside one.
  - Across 5 list benefits and every channel (website, linkedin, email, sales_deck, demo), a grep for `(write it after|describe it on|show the|cite the|use an approved` and for `To add|placeholder|TODO|[insert` finds no line outside the deck.
  - The new `For <aud>, <P> delivers ...` sentence (`src/index.ts:3200`) did not come up in these probes. When it does, it uses only the seller's own list.
- **No product or tool name lost.** `VS Code`, `Visual Studio Code`, `JetBrains IDEs` and `Acme Code` stay intact in the segment map, Identify Champions and Full Audit. No lens strips a name any more. The `VS Code` replace is gone.
- **No long dashes.** U+2013 and U+2014 appear in 0 added lines in `src` and `tests`, measured against both ffaa9188 and 638568d9. No probe output contains a long dash.

## Check 6. Brand gate

`git diff --stat 638568d9 2ee21c605fa50309e69a015b3f38fa756b52751b` lists 26 files:

- 14 `dist/` compiled JS, `.d.ts` and `.map` files
- `src/build-profile.ts`, `index.ts`, `rw-impact2.ts`, `segment-message.ts` and `verticals.ts`
- 7 test and fixture files

A grep for `\.(css|html?|svg|jsx|tsx|vue)$|widget|public/|netlify/` on the changed names finds nothing. **The branch ships no CSS, HTML page or widget, so the Helix Paper review gate does not apply.**

## Check 7. Secrets

- I ran `git grep` at 2ee21c60 for these key patterns: `sk-`, `sk-ant-`, `AKIA`, `ghp_`, `github_pat_`, `xox?-`, `AIza`, `BEGIN ... PRIVATE KEY` and `npm_`. It returns 4 hits. All 4 are false positives in existing region URLs (`...technology-risk-and-information-security`, `...ai-risk-management-framework` in `src/regions.ts` and `dist/regions.js`), and the branch did not change them.
- Added lines matching a key pattern since 638568d9: 0.
- Added `.env`, `.pem`, `.key`, secret or credential files: none.
