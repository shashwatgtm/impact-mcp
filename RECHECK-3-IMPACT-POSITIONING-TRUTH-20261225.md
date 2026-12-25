# Recheck 3: IMPACT positioning truth, last fix round (N3, N4)

Reviewer: independent Opus recheck, 25 Dec 2026
Branch rechecked: `codex/impact-positioning-truth-20261225`
Head: `76db5eff1e059df7a0ac14717aaa17d0e06f1cf2`. I confirmed it with `git fetch` and `git rev-parse FETCH_HEAD`, and `git ls-remote` shows the same value. It matches the brief.
Previous recheck: `RECHECK-2-IMPACT-POSITIONING-TRUTH-20261225.md` at `48e4b5c7`. It reviewed head `0d733835`, returned READY WITH MINORS and raised N3 and N4.
Base: `638568d910a5c23cca834f2a02bffd90e539872a`
Commits since 0d733835: `9ec96d6e` (tests), `0762068b` (fixes) and `76db5eff` (slice dist). The list matches the brief. `git diff --stat 0d733835 76db5eff` lists 10 files with 86 insertions and 16 deletions:

- `src/index.ts`, `src/rw-impact2.ts` and `src/build-profile.ts`
- the matching `dist/` files
- `tests/positioning-recheck.test.mjs`

## Verdict: READY WITH MINORS

N3 and N4 work as the brief asked, on every string it names.

- **N4:** bare "repository" and "pull request" no longer name engineering. Document, records, sales, HR and procurement products lose the engineering role. Sourcegraph, Git hosting and code review keep it.
- **N3:** the payroll row now gets the headline `File local taxes automatically`. The seller hint appears once, in the seller notes.

Every changed answer against 0d733835 comes from N3 or N4. The following are unchanged:

- tools/list
- all 100 QA1 probes, which match the M1 column 100 of 100 at base, 0d733835 and head
- MF1
- the fixtures and empty-input errors
- Craft Message

npm test shows only the private in-field failure. npm audit is clean, and `check:current-dist` passes. The branch ships no CSS, HTML page or widget, and the key grep finds nothing.

There is one new minor, N5. It gives a wrong headline on a real input. N3 can pick a first conjunct that is cut off before its object, when the "and" joins two nouns rather than two actions.

## Must fix (0)

None.

## Minors (1 new)

### N5. N3 can pick an incomplete phrase when "and" joins two indirect objects

- **File:** `src/rw-impact2.ts:276-278`, the `channelHeadlineRaw` loop, with `firstConjunct` at `src/rw-impact2.ts:232`. `firstConjunct` cuts at the first top-level " and ", whether that "and" joins two actions or two nouns. `complete()` accepts the result because `shapeOf("give finance teams")` reads as a verb phrase of 3 words.
- **Command:** `node n3b.mjs <worktree>` calls `impact_translate_execution` with `target_customer: 'operations leaders'`, `positioning_statement: 'We help operations leaders improve results.'` and channels website and sales_deck. Output:

  ```text
  0d733835  HEAD="The product for operations leaders" hint=false | reconcile bank feeds in 40 currencies, give finance teams and operations leaders a single live view of cash across every entity worldwide
  76db5eff  HEAD="Give finance teams" hint=true                    | (same input)
  ```

  At head, `Give finance teams` is the website headline, the `**The message**` line and deck slide 1. It drops what the product gives them. The fallback at 0d733835 was true.
- **Related case, not counted:** `onboard 500 suppliers a month, check bank details and tax IDs automatically ...` gives `Check bank details`. That phrase is true but drops "tax IDs". I list it as known.
- **Why this is a minor:** it adds no claim and no figure, and weakens no guard. The seller hint still asks for a headline that names all the results. The brief's rule for this round counts a wrong headline on a real input as a minor.
- **Smallest fix:** in the loop, skip a first conjunct that is a two-object verb with only its indirect object:

  ```ts
  if (item && item !== part && /^(?:give|offer|send|show|tell|let|help|grant|hand)\s+\S+(?:\s+\S+)?$/i.test(item)) continue;
  ```

  I applied the equivalent line to `dist/rw-impact2.js` in a scratch copy of head.
  - The give-row falls back to the audience line again.
  - These six headlines are unchanged: `File local taxes automatically`, `File local taxes automatically and keep every contract compliant`, `Pay employees in many countries`, `Rightsize idle instances automatically`, `Route every inbound lead to the right rep in seconds` and `Sync (inventory and orders) across stores`.
  - `positioning-recheck`, `positioning-review` and `positioning-truth`: `# tests 36 # pass 36 # fail 0`.

  I tried a stricter fix, accepting the first conjunct only when `shapeOf` reads the second conjunct as `verb`. It is too strict: `shapeOf` reads "alert finance owners ..." and "book meetings ..." as `np`, so two correct headlines would be lost.

## Known items (not findings)

- **m2:** I6 recognizes a full clause only when its verb is in `STRONG`.
- **m5:** the Craft Message line can shift person ("... so your team works on ...").
- **m7:** the `productWords` buyer stripper cuts everything after "for <buyers>" (`readContext`, `src/index.ts`).

  m2, m5 and m7 were not in scope. They did not change: Craft Message answers are byte identical at 0d733835 and head.
- **PH3 I8 and 3B:** with `PH3_BASE` set to 638568d9 or to release d4d05f75, `ph3-faults`, `ph3b-faults` and `ph3b-craft-page` give `# tests 34 # pass 32 # fail 2`. The failures are `PH3 I8` and `PH3 3B other tools byte identical`. Both are Translate Execution deck lines. One example: `| 2 | The Problem | To add: the problem ... face today ...` replaces `What cloud security leads ... deal with today, in the words of this sector: ...`.
  - These are the I5 consequence that the first review (`ab21fbe5`, its Check 3) recorded as declared.
  - The failure output at 0d733835 and head is identical apart from process ids.
  - 638568d9 against d4d05f75 passes 34 of 34.
  - This round adds no PH3 change.
- **N4 returns two engineering cases to base behaviour:**
  - The Sourcegraph Full Audit checklist and measures. 0d733835 had moved them to the engineering terms, because "code search" plus bare "repository" made the 2 hits that the overlay needs. At head there is 1 hit, so the generic lines come back. These are byte equal to 638568d9. The Identify Champions role for Sourcegraph stays engineering.
  - `JFrog Artifactory: universal artifact repository ...` and `Monorepo tooling ... across large repositories` get the generic department head again, as at 638568d9.

  Neither is a wrong role: the generic committee is what base gives.
- **N3 can quote a speed phrase from the user's own text** ("... in seconds"). This adds no figure and no new claim.

## Check 1. N4

`node n4.mjs <worktree>` prints `namedTeams` and the Identify Champions **Most Likely Role**. The inputs are `target_customer: 'mid-size software companies'` and `problem_solved: 'teams lose time'`. "eng" below stands for "Engineering or Platform Lead (read from the team your problem text names: engineering)".

| product_description | 638568d9 | 0d733835 | 76db5eff |
| --- | --- | --- | --- |
| Sourcegraph code search across every repository in the company | eng | eng | **eng** `["engineering"]` |
| Clinical document repository for hospital records teams | department head `[]` | eng `["engineering"]` | **department head** `[]` |
| a repository of approved sales collateral | Sales Ops `["sales"]` | Sales Ops `["sales","engineering"]` | Sales Ops `["sales"]` |
| policy repository for HR teams | Head of HR `["people","risk"]` | eng `["engineering","people","risk"]` | **Head of HR or People Operations** `["people","risk"]` |
| publishers pull requests for proposals | Team or platform lead `[]` | Team or platform lead `["engineering"]` | Team or platform lead `[]` |
| Code review tool that comments on pull requests | Team or platform lead `["engineering"]` | same | same `["engineering"]` |
| Git repository hosting for software teams | Team or platform lead `[]` | Team or platform lead `["engineering"]` | Team or platform lead `["engineering"]` |
| own, records: Veeva Vault: a regulated content repository for life sciences quality teams | Marketing `["marketing","risk"]` | Marketing `[...,"engineering",...]` | Marketing `["marketing","risk"]` |
| own, records: Electronic records repository that keeps every signed contract searchable for legal teams | department head `[]` | eng | **department head** `[]` |
| own, procurement: Procurement tool where buyers pull requests for quotes from approved suppliers | Team or platform lead `[]` | same `["engineering"]` | same `[]` |
| own, code: Bitbucket: Git repository hosting with built-in CI for teams | Team or platform lead `[]` | same `["engineering"]` | same `["engineering"]` |
| own, code: Graphite helps teams review pull requests faster with stacked diffs | Team or platform lead `[]` | same `["engineering"]` | same `["engineering"]` |
| own, code: Mergify automates merging pull requests once checks pass | Team or platform lead `[]` | same `["engineering"]` | same `["engineering"]` |
| own, code: Dependabot opens pull requests to update vulnerable dependencies | Team or platform lead `["security"]` | same `["engineering","security"]` | same `["engineering","security"]` |
| edge: Reviewpad automates pull request workflows | `["operations"]` | `["engineering","operations"]` | `["operations"]` (role same in all three) |
| edge: JFrog Artifactory: universal artifact repository for binaries and packages | department head | eng | department head (= base, known) |
| edge: GitHub: where teams host repositories and collaborate on pull requests | Team or platform lead `[]` | same `["engineering"]` | same `[]` |
| edge: Monorepo tooling that speeds up builds across large repositories | department head | eng | department head (= base, known) |

Every string in the brief behaves as asked. The two code tools named in the brief give "Team or platform lead" at all three commits, because the software-product rule decides that role first. Their `namedTeams` now includes engineering, which feeds the team view where it is used.

## Check 2. N3

`node n3.mjs <worktree>` uses the same inputs, with channels website, linkedin, cold_email, sales_deck and product_demo. "hint" counts `To add: a headline that names all the results` and shows where it sits: between `## Decisions by role` and `**Next Step**`.

| key_benefit | 0d733835 | 76db5eff |
| --- | --- | --- |
| brief: `pay employees in 150 countries, file local taxes automatically and keep every contract compliant with changing labour law in each market` | `The product for operations leaders`, hint x0 | **`File local taxes automatically`**, hint x1, seller notes |
| recheck 2 row: `pay employees in 150 countries, file local taxes automatically and keep every contract compliant` | `File local taxes automatically and keep every contract compliant`, x1 seller notes | same |
| recheck 2 row: `pay employees in many countries, file local taxes automatically and keep every contract compliant with changing labour law in each market` | `Pay employees in many countries`, x1 seller notes | same |
| own: `cut cloud costs by 40%, rightsize idle instances automatically and alert finance owners before any monthly budget is breached in any region` | audience, x0 | `Rightsize idle instances automatically`, x1 seller notes |
| own: `save 10 hours a week, route every inbound lead to the right rep in seconds and book meetings straight onto their calendars without back and forth email` | audience, x0 | `Route every inbound lead to the right rep in seconds`, x1 seller notes |
| own: `trusted by 2,000 teams, sync (inventory and orders) across stores and give buyers a live view of stock in every warehouse and channel worldwide` | audience, x0 | `Sync (inventory and orders) across stores`, x1 seller notes (the parenthesis stays whole) |

No headline in any probe contains a digit, `%` or `$` (`digit=false` on every row).

The figure guard wins in the first conjunct too:

```text
76db5eff HEAD="The product for operations leaders" hint=false | pay employees in 150 countries, cut payroll errors by 90% and keep every contract compliant ...
```

`node n3b.mjs` covers the edge cases in N5:

```text
0d733835 / 76db5eff  "The product for operations leaders"  | cut costs by 20%, help sales and marketing teams share one view ...   ("help sales", 2 words, rejected)
0d733835 / 76db5eff  "The product for operations leaders"  | grow revenue 3x, give reps and managers the coaching ...            ("give reps", 2 words, rejected)
0d733835 / 76db5eff  "Connect your CRM and ERP" hint=true  | save 5 hours a week, connect your CRM and ERP so every order ...    (unchanged)
76db5eff             "Give finance teams" hint=true        | reconcile bank feeds in 40 currencies, give finance teams and operations leaders ...   (N5)
76db5eff             "Check bank details" hint=true        | onboard 500 suppliers a month, check bank details and tax IDs automatically ...      (known)
```

## Check 3. Every changed answer is explained by N3 or N4

`corpus.mjs` builds 61 answers:

- the 9 `examples.mjs` fixtures
- 9 empty-input calls
- `positioning-inputs` A to D
- 14 Translate Execution benefits over 5 channels
- 3 Craft Message calls
- 19 Identify Champions products
- 3 Full Audits

`cmp.mjs` compares 0d733835 with head:

```text
DIFF te:pay employees in 150 countries, file loc -3 +4   message, Headline, deck slide 1; + To add line     N3
DIFF te:cut cloud costs by 40%, rightsize idle i -3 +4                                                      N3
DIFF te:save 10 hours a week, route every inboun -3 +4                                                      N3
DIFF ic:Clinical document repository for hospita -21 +13  engineering committee -> generic (= 638568d9)     N4
DIFF ic:policy repository for HR teams          -18 +18  engineering -> people committee (= 638568d9)      N4
DIFF ic:Electronic records repository that keeps -21 +13  engineering -> generic (= 638568d9)               N4
DIFF ic:JFrog Artifactory: universal artifact re -21 +13  engineering -> generic (= 638568d9, known)         N4
DIFF fa:Sourcegraph code search across          -6 +6    engineering checklist -> generic (= 638568d9, known) N4
rows 61 same 53 diff 8
```

All 8 changed answers come from N3 or N4. All 9 fixtures, all 9 empty errors, A to D, all 3 Craft Message calls and the other 11 champion products are byte identical.

### The four changed N2 test assertions

In `tests/positioning-recheck.test.mjs`, the N2 loop at 0d733835 asserted `namedTeams(term).includes('engineering')` for 7 bare terms. Four of them were `repository`, `repositories`, `pull request` and `pull requests`. N4 asks for exactly those bare words to stop matching, so each of the four old assertions contradicts N4. Each change is necessary.

The builder replaced them with code-context positives (`Git repository`, `source repositories`, `pull request reviews`, `review pull requests`). The builder also added a negative assertion that the bare term no longer matches. The other three rows (`code search`, `codebase`, `codebases`) are unchanged. No other test file changed (`git diff --name-only 0d733835 76db5eff -- tests` lists only this file).

Engineering cases that should still match:

- Sourcegraph (Identify Champions), Git hosting, code review, Bitbucket, Graphite, Mergify and Dependabot all still match.
- The cases lost compared with 0d733835 are wording outside the code contexts: "artifact repository", "large repositories", "host repositories", "pull request workflows". Each returns to the 638568d9 answer, and none had an engineering role at base. These are under known.

New tests, with the head test file run against each dist:

```text
0d733835 dist: # tests 18  # pass 9  # fail 9   (the 4 changed N2 rows, 2 N3 tests, 3 N4 tests)
76db5eff dist: # tests 18  # pass 18 # fail 0
```

## Check 4. Gates

### MF1 (`mf1.mjs`, `examples.mjs` segment input with `brief.segments` replaced)

```text
                          0d733835                    76db5eff
"banks; software firms"    ISERROR 033dcbbb1cb8b35a    ISERROR 033dcbbb1cb8b35a  One segment per run. Choose the segment to work on first.
"banks\nsoftware firms"    ISERROR 033dcbbb1cb8b35a    ISERROR 033dcbbb1cb8b35a
"banks\r\nsoftware firms"  ISERROR 033dcbbb1cb8b35a    ISERROR 033dcbbb1cb8b35a
"banks\u2028insurers"      ISERROR 033dcbbb1cb8b35a    ISERROR 033dcbbb1cb8b35a
"banks and insurers"       OK 9a3dce1aedf336ec         OK 9a3dce1aedf336ec
"banks, insurers"          OK 59a6c159b1cd9669         OK 59a6c159b1cd9669
"banks/insurers"           OK 882149c306e879aa         OK 882149c306e879aa
```

These hashes cover the joined content text, so they differ from recheck 2's hashes. Each row is equal between the two commits.

MF1, N1, N2 and every earlier regression test pass in the full `npm test` (below). The files are `positioning-truth`, `positioning-review` and `positioning-recheck`, together with the hardening, QA1 and M1 suites.

### tools/list and the 100 QA1 probes (`qa1.mjs`: raw JSON-RPC over stdio, one server per commit, SHA256 of `JSON.stringify(result ?? error)`)

```text
638568d9 tools/list 32507 bytes 8c9b88c8c489012bdceba8a3cba73d30dd589ea06e1eafe38b072804096ccaf4
76db5eff tools/list 32507 bytes 8c9b88c8c489012bdceba8a3cba73d30dd589ea06e1eafe38b072804096ccaf4
qa1-638568d9.txt / qa1-0d733835.txt / qa1-76db5eff.txt  file sha 95f60c9e1fc254d1 (identical)
compared with the M1 column of qa/plugin-qa-20261224/M1-PROBES.md: 638568d9 match 100, 0d733835 match 100, 76db5eff match 100
```

### PH3

As described under known items:

- with `PH3_BASE` set to 638568d9 or d4d05f75, head gives 34 tests, 32 pass and 2 fail (I8 and 3B)
- 0d733835 gives the same failures, with output identical apart from process ids
- 638568d9 against d4d05f75 passes 34 of 34
- the first review recorded these two failures as the declared I5 consequence

### npm test

| | tests | pass | fail | skipped |
| --- | --- | --- | --- | --- |
| 0d733835 | 8,992 | 8,976 | 1 | 15 |
| 76db5eff | 8,997 | 8,981 | 1 | 15 |

The only failing test is the same at both commits: `not ok 1 - scripts/test-in-field.mjs`. Its message reads: "In-field suite requires HELIX_WORK pointing to the private work folder with the run20, run21 and run22 fixtures. Missing fixtures fail this release gate." The 5 extra tests are the new N3 and N4 tests: 18 in the file now against 13 before.

### Audit and dist

```text
npm audit                   found 0 vulnerabilities
npm audit --omit=dev        found 0 vulnerabilities
npm run check:current-dist  ok 1 - every compiled file matches the committed build profile and dist  # pass 1 # fail 0
```

### Brand gate and keys

- `git diff --name-only 638568d9 76db5eff | grep -Ei '\.(css|html?)$|widget|public/'` prints `no css/html/widget`.
- `git grep` at 76db5eff for key patterns finds `0` matches. The patterns are `sk-ant-`, `sk-`, `AKIA`, `ghp_`, `github_pat_`, `xox?-`, `AIza`, `sk_live_`, `nfp_` and PEM private key headers, each with a minimum body length.
- No added line in `src` or `tests` contains U+2013 or U+2014 (count 0).

## Method

- I made one git worktree per commit (638568d9, 0d733835, 76db5eff and d4d05f75 for PH3), each with `npm ci`.
- Each worktree uses its committed slice dist. `check:current-dist` verifies that dist at head.
- I called the compiled handler `createServer()._requestHandlers.get('tools/call')`. QA1 and tools/list use a stdio server instead.
- The scripts are in the reviewer's scratchpad and are not committed: `n3.mjs`, `n3b.mjs`, `n4.mjs`, `corpus.mjs`, `cmp.mjs`, `mf1.mjs` and `qa1.mjs`.
