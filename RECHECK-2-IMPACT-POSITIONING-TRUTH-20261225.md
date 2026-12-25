# Recheck 2: IMPACT positioning truth fix round (N1, N2)

Reviewer: independent Opus recheck, 25 Dec 2026
Branch rechecked: `codex/impact-positioning-truth-20261225`
Head: `0d7338351c1b498eaeb5d04bd047b687c4e42d07`. I confirmed it with `git fetch` and `git rev-parse FETCH_HEAD`. It matches the brief.
Previous recheck: `RECHECK-IMPACT-POSITIONING-TRUTH-20261225.md` at `55f34c29`. It reviewed head `2ee21c60` and returned READY WITH MINORS, with N1 and N2 as new minors.
Base: `638568d910a5c23cca834f2a02bffd90e539872a`
Commits since 2ee21c60: `98ab29b4` (tests), `4d0cfafe` (fixes), `0d733835` (slice dist). The list matches the brief.

## Verdict: READY WITH MINORS

N1 and N2 are fixed as the brief asked.

- **N1:** a long benefit list with no whole clause of 12 words or fewer now gets its first complete list item as the headline. The seller reminder `To add: a headline that names all the results` appears once, only in the seller notes before **Next Step**, and never in buyer copy. A list of 12 words or fewer stays whole. A list item with a figure is skipped.
- **N2:** the Sourcegraph case gets the engineering role again. Every m6 case gives the same role as at 2ee21c60.

All 13 new tests fail at 2ee21c60 and pass at head. The following match the base or the earlier record:

- tools/list
- all 100 QA1 probes, which match the recorded M1 column 100 of 100
- every guard probe
- MF1

npm audit is clean, `check:current-dist` passes, and the branch ships no CSS, HTML page or widget.

There are two new minors, N3 and N4. Neither weakens a guard or adds a claim.

## Must fix (0)

None.

## Minors (2 new)

### N3. N1: a fitting middle item is missed when it is joined by "and" to a long final item

- File: `src/rw-impact2.ts:260-265`. `topLevel(clause)` splits only at top-level commas. The final "X and Y" pair is therefore one item, and if that pair is over 12 words no part of it is tried.
- Command: `node n1b.mjs <head>` calls `impact_translate_execution` with `target_customer: 'operations leaders'` and `positioning_statement: 'We help operations leaders improve results.'`. Output at head:

  ```text
  HEAD="The product for operations leaders" hint=false | pay employees in 150 countries, file local taxes automatically and keep every contract compliant with changing labour law in each market
  HEAD="File local taxes automatically and keep every contract compliant" hint=true | pay employees in 150 countries, file local taxes automatically and keep every contract compliant
  HEAD="Pay employees in many countries" hint=true | pay employees in many countries, file local taxes automatically and keep every contract compliant with changing labour law in each market
  ```

  In the first row, the figure guard correctly skips "pay employees in 150 countries". "file local taxes automatically" is a complete verb phrase of 4 words, but the page still falls back to the audience line. The brief says the audience fallback should stay only when no such item exists.
- Why this is a minor: the fallback is true, makes no claim and is no worse than 2ee21c60. The figure guard wins, as asked.
- Smallest fix: in the `item` search, when a top-level part fails `fits` and contains a top-level ` and `, also try its first conjunct (`part.split(/\s+and\s+/)[0]`) with the same checks before `whole(null)`.

### N4. N2: bare `repository` reads document repositories as engineering work

- File: `src/index.ts:951`, the `engineering` pattern. It now includes bare `repositor(?:y|ies)` and `pull requests?`.
- Command: `node n2.mjs <repo>` calls `impact_identify_champions` with `target_customer: 'mid-size software companies'` and `problem_solved: 'teams lose time'`:

  ```text
  "Clinical document repository for hospital records teams"
    638568d9 / 2ee21c60  The department head who owns this problem
    head                 Engineering or Platform Lead (read from the team your problem text names: engineering)
  "Contract management software that keeps a searchable repository of every signed legal document"
    all three            Team lead who feels the problem
  "Procurement tool where buyers pull requests for quotes from approved suppliers"
    all three            Team or platform lead
  "Ad platform that helps publishers pull requests for proposals from advertisers into one inbox"
    all three            Team or platform lead
  ```

  `namedTeams` at head:

  ```text
  "Clinical document repository for hospital records teams" => ["engineering"]
  "a repository of approved sales collateral" => ["sales","engineering"]
  "policy repository for HR teams" => ["engineering","people","risk"]
  "publishers pull requests for proposals" => ["engineering"]
  ```

  The clinical records product gets the engineering committee, and the page says the problem text names engineering. It does not.
- Why this is a minor: the brief asked for bare `repository` and `pull request` to match, and the builder did exactly that. The two "pull request" products I tried keep their roles, because another rule decides first. Only the document repository case changes role.
- Smallest fix: require a code context for both terms, for example `(?:code|git|source|software) repositor(?:y|ies)|(?:review|merge|open)\w* pull requests?|pull requests? (?:reviews?|merges?)`. Sourcegraph still matches through `code search`. The test `N2 recognizes engineering work described by repository` would then need a code-context string.

### Known and unchanged: m2, m5, m7

- m2: I6 recognizes a full clause only when its verb is in `STRONG`.
- m5: the Craft Message line can shift person ("... so your team works on ...").
- m7: the `productWords` buyer stripper cuts everything after "for <buyers>" (`readContext`, `src/index.ts`).

These were not in scope for this round and did not change. My corpus gives byte-identical Craft Message answers at 2ee21c60 and head.

These lines are not from this round, so I note them without counting them as findings:

- With no `product_name`, deck slide 1 reads `the product: Close the books faster`. At 2ee21c60 it read `the product: The product for operations leaders`, so only the text after the colon changed.
- Sourcegraph's "Sentence read for the team: teams lose time." is the same line that 638568d9 printed.

## Check 1. N1

Method: I made one worktree per commit with `npm ci`. Each uses its committed slice dist, which `check:current-dist` verifies at head. I called the compiled handler `createServer()._requestHandlers.get('tools/call')`. Each call uses channels website, linkedin, cold_email, sales_deck and product_demo, once without a product name and once with `product_name: 'Ramp'`.

`node n1.mjs <repo>` gives this output. "hint" counts `To add: a headline that names all the results` and shows the section it sits in.

| key_benefit | 2ee21c60 headline | head headline | head hint |
| --- | --- | --- | --- |
| recheck: `close the books faster, reconcile bank feeds automatically and give the CFO a live cash position every morning without spreadsheets` | The product for operations leaders (Ramp: `Ramp for operations leaders`) | `Close the books faster`. Deck title `Ramp: Close the books faster` | x1, seller notes |
| recheck: `reduce cloud spend by 30%, cut alert noise and fix misconfigurations before audit` | The product for operations leaders | `Cut alert noise and fix misconfigurations before audit`. 30% kept out | x1, seller notes |
| recheck: `unify product analytics, session replay, feature flags, experiments and surveys in one open source platform that engineers can self host` | The product for operations leaders | `Unify product analytics` | x1, seller notes |
| recheck: `cut onboarding time, reduce churn, improve renewal rates and raise expansion revenue` (12 words) | the whole list | the whole list | x0 |
| own (Gong style): `capture every customer call, surface deal risks before the forecast meeting and coach reps on the moments that lose deals across every region` | The product for operations leaders | `Capture every customer call` | x1, seller notes |
| own (endpoint security): `stop phishing at the inbox, isolate compromised laptops in seconds and give the board a single risk score every quarter` | The product for operations leaders | `Stop phishing at the inbox` | x1, seller notes |
| own (global payroll): `pay employees in 150 countries, file local taxes automatically and keep every contract compliant with changing labour law in each market` | The product for operations leaders | The product for operations leaders (see N3) | x0 |
| own: `faster closes, fewer errors and cleaner audits` (7 words) | whole | whole | x0 |
| test: `cost, time, effort, ... adoption` (single words) | audience | audience | x0 |

Where the seller section sits at head: the line before the hint is `**To sharpen this, give:** ...` and the line after it is `**Next Step**: Use \`IMPACT Full Audit\` ...`. That is after `## Decisions by role`. The hint appears exactly once in each answer, so it never appears in buyer copy.

The figure guard wins:

```text
head  HEAD="Cut onboarding time, reduce churn, improve renewal rates and raise expansion revenue" hint=false | ... raise expansion revenue by 40% (page claim) across every account with automated playbooks
head  HEAD="The product for operations leaders" hint=false | cut close time by 5 days, $2M saved in audit fees, and give finance teams a single place ...
head  HEAD="The product for operations leaders" hint=false | customers report closing the books faster, ...   (customer quote kept out)
head  HEAD="Detect, triage and remediate cloud misconfigurations" hint=false | detect, triage and remediate cloud misconfigurations across AWS, ...
```

These four rows are byte equal to 2ee21c60. No head headline in any probe contains a digit, `%` or `$` (`headFig=null` on every row).

In the corpus diff (Check 3), only these lines change: `**The message**`, the website `Headline` quote, deck slide 1 and the new seller line. Email subjects and supporting benefits do not change, because `heroPhrase` is `null` for a partial headline (`src/index.ts:3194`).

## Check 2. N2

`node n2.mjs <repo>` calls `impact_identify_champions` with `target_customer: 'mid-size software companies'` and `problem_solved: 'teams lose time'`:

| product_description | 638568d9 | 2ee21c60 | head |
| --- | --- | --- | --- |
| Sourcegraph code search across every repository in the company | Engineering or Platform Lead | The department head who owns this problem | **Engineering or Platform Lead** (read from ...: engineering) |
| Visual Studio Code | Engineering | department head | department head (same as 2ee21c60) |
| VS Code | Engineering | department head | department head (same) |
| Acme Code | Engineering | department head | department head (same) |
| Help desk software with a VS Code extension | Head of Customer Success or Support | same | same |
| Snyk | department head | same | same |
| CodeRabbit | department head | same | same |
| AI assistant that suggests code completions | Business lead who feels the problem | same | same |
| Low-code workflow builder | Team or platform lead | same | same |
| own, non engineering: Contract management software that keeps a searchable repository of every signed legal document | Team lead who feels the problem | same | same |
| own, non engineering: Procurement tool where buyers pull requests for quotes from approved suppliers | Team or platform lead | same | same |
| own, non engineering: Ad platform that helps publishers pull requests for proposals from advertisers into one inbox | Team or platform lead | same | same |
| own, non engineering: Clinical document repository for hospital records teams | department head | department head | **Engineering or Platform Lead** (N4) |

Every m6 case gives the same role at head as at 2ee21c60.

## Check 3. Every changed answer is explained by N1 or N2

I could not find the builder's 36-answer set in the repository. I built my own 42-answer corpus with `corpus.mjs`:

- the 9 `examples.mjs` calls
- the 9 empty calls
- 9 translate_execution benefits over all 5 channels
- 3 craft_message calls
- 11 identify_champions products
- 1 full audit (Sourcegraph)

`cmp.mjs` compares 2ee21c60 with head:

```text
DIFF te:close the books faster, reconc  -3 +4   (message, headline, title slide; + To add line)   N1
DIFF te:reduce cloud spend by 30%, cut  -3 +4                                                  N1
DIFF te:unify product analytics, sessi  -3 +4                                                  N1
DIFF te:capture every customer call, s  -3 +4                                                  N1
DIFF te:stop phishing at the inbox, is  -3 +4                                                  N1
DIFF ic:Sourcegraph code search across  -13 +21  (generic committee -> engineering committee)  N2
DIFF ic:Clinical document repository f  -13 +21  (generic -> engineering)                      N2 (N4)
DIFF fa:sourcegraph  -6 +6  (checklist and measures move to the engineering terms)             N2
rows 42 same 34 diff 8
```

All 8 changed answers come from N1 or N2. Every other answer, including all 9 fixtures, all 9 empty-input errors and all 3 Craft Message calls, is byte identical.

The 13 new tests (`tests/positioning-recheck.test.mjs`): with the head test file and the 2ee21c60 dist, `# tests 13, # pass 0, # fail 13`. At head: `# tests 13, # pass 13, # fail 0`. `git diff --stat 2ee21c60 0d733835 -- tests` lists only the new file (79 insertions), so no expectation changed.

## Check 4. Guards and reruns

### MF1 (`mf1.mjs`, `examples.mjs` segment input with `brief.segments` replaced)

```text
                          638568d9                              0d733835
"banks; software firms"    ISERROR 5142aebfb212caaa              ISERROR 5142aebfb212caaa
"banks\nsoftware firms"    ISERROR 5142aebfb212caaa              ISERROR 5142aebfb212caaa
"banks\r\nsoftware firms"  ISERROR 5142aebfb212caaa              ISERROR 5142aebfb212caaa
"banks\u2028insurers"      OK                                    ISERROR 5142aebfb212caaa
"banks and insurers"       ISERROR (old wider check, removed by I1)  OK
"banks, insurers"          OK 567d3374314cc8a7                   OK 567d3374314cc8a7
"banks/insurers"           OK 0d39ee6e0102acc1                   OK 0d39ee6e0102acc1
```

Each refusal is byte equal to the 638568d9 refusal: "One segment per run. Choose the segment to work on first."

### One probe per tool (from `examples.mjs` and empty input), 638568d9 against head

```text
SAME ex:impact_get_framework          ok len=12081 regionQ=true longdash=false
SAME empty:impact_get_framework       ok len=10205 regionQ=true
SAME ex:impact_identify_champions     ok len=7790 regionQ=true
SAME empty:impact_identify_champions  ERROR: Missing required input for Identify Champions: product description, problem solved. ...
SAME ex:impact_map_alternatives       ok len=6829
SAME empty:impact_map_alternatives    ERROR: Missing required input for Map Alternatives: your product, category. ...
SAME ex:impact_pinpoint_value         ok len=7629
SAME empty:impact_pinpoint_value      ERROR: Missing required input for Pinpoint Value: target customer, key outcome, unique capability ...
SAME ex:impact_anchor_market          ok len=10191
SAME empty:impact_anchor_market       ERROR: Missing required input for Anchor Market: product description. ...
SAME ex:impact_craft_message          ok len=6878 hyp=8 ("Unproved value hypothesis" labels kept)
SAME empty:impact_craft_message       ERROR: Missing required input for Craft Message: target customer, key benefit, differentiation. ...
SAME ex:impact_translate_execution    ok len=4058
SAME empty:impact_translate_execution ERROR: Missing required input for Translate Execution: positioning statement, target customer, ke...
SAME ex:impact_full_audit             ok len=7823
SAME empty:impact_full_audit          ERROR: Missing required input for IMPACT Full Audit: product description, target customer, proble...
SAME ex:impact_build_segment_message  ok len=16802
SAME empty:impact_build_segment_message ERROR: Brief: supply stage. Brief: supply brief.
```

All 18 answers are byte identical to the base, so the proof, hypothesis, region and missing-field guards are unchanged.

### tools/list and the 100 QA1 probes (`qa1.mjs`, raw JSON-RPC over stdio, one server per commit)

```text
tools/list bytes 32507 8c9b88c8c489012bdceba8a3cba73d30dd589ea06e1eafe38b072804096ccaf4   (638568d9, 2ee21c60, 0d733835)
BASE=HEAD    (diff of the 100 hash lines is empty)
PREV=HEAD
a7d3e1bb8c4e631f...  qa1-638568d9.txt / qa1-2ee21c60.txt / qa1-0d733835.txt  (identical)
compared with the M1 column of qa/plugin-qa-20261224/M1-PROBES.md: match 100
```

I rebuilt the 100 rows from M1-PROBES.md "Method" and FIX-QA1.md (T8, V8, request fields). This time **all 100** hashes match the recorded M1 column, including rows 1 to 24, because I hashed the raw JSON-RPC `result` and `error`.

### npm test

| | tests | pass | fail | skipped |
| --- | --- | --- | --- | --- |
| 638568d9 | 8,961 | 8,945 | 1 | 15 |
| 0d733835 | 8,992 | 8,976 | 1 | 15 |

The only failing test is the same at both commits: `not ok 1 - scripts/test-in-field.mjs`, with the message "In-field suite requires HELIX_WORK pointing to the private work folder with the run20, run21 and run22 fixtures." This matches the builder's report (8,992 tests, 1 private failure).

### Audit and dist

```text
npm audit                 found 0 vulnerabilities
npm audit --omit=dev      found 0 vulnerabilities
npm run check:current-dist  ok 1 - every compiled file matches the committed build profile and dist  # pass 1 # fail 0
```

## Check 5. Brand gate and keys

`git diff --stat 638568d9 0d733835` lists 27 files, 552 insertions and 119 deletions:

- `dist/` (build-profile, index, rw-impact2, segment-message and verticals, with their maps and `.d.ts`)
- `src/build-profile.ts`, `src/index.ts`, `src/rw-impact2.ts`, `src/segment-message.ts` and `src/verticals.ts`
- 2 test fixtures and 6 test files

A grep of the changed names for `\.(css|html?)$|widget|public/` prints `no css/html/widget`.

`git grep` at 0d733835 for key patterns (`sk-`, `sk-ant-`, `AKIA`, `ghp_`, `github_pat_`, `xox?-`, `AIza`, `sk_live_`, `nfp_`, PEM private key headers, with word boundaries) finds 0 matches. Without word boundaries, the only hits are "risk-management" URLs in `regions.ts`, which are not keys.

No added line in `src` or `tests` contains U+2013 or U+2014.
