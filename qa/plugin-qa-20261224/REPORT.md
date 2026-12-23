DONE: QA of the ChatGPT plugin Helix Positioning 2.3.0 (hosted IMPACT server, repo shashwatgtm/impact-mcp) is complete, with 5 P1, 25 P2 and 10 P3 findings.

**Base commit reviewed:** 57f95c5b014b0858368a8f4c85ba99d28e28e18e (main). The default branch head still equals the pinned base. sync/main-to-live-20261224 is the same commit.

**Tools:** the committed build (slice profile, the profile netlify.toml sets for the hosted server) registers 9 tools. The listing says 9, so they match. The 9 are: IMPACT Framework Guide, Identify Champions, Map Alternatives, Pinpoint Value, Anchor Market, Craft Message, Translate Execution, IMPACT Full Audit, and Build our message for this segment. manifest.json and README.md still say 8 (QA39).

**Ten task verdicts** (useful and correct 1, useful with faults 7, fails 2; T1 to T9 confirmed by running the server code locally, T10 by reading):
- T1 Fintech, India, method guide: useful with faults (duplicated "the the", bank rules for a manufacturer buyer).
- T2 Cybersecurity, Singapore and Malaysia, champions: useful with faults (says the price was not given; Malaysia ignored).
- T3 Logistics tech, Benelux and Germany, alternatives: useful with faults (a shared word is offered as a competitive lead).
- T4 ITeS, United States, value claims: useful with faults (services called a product; no US region checks).
- T5 Vertical SaaS, UAE, Saudi Arabia and Qatar, segment and sizing: useful with faults (correct sizing, but a booking link nobody asked for).
- T6 Telecom, UK, bad input and overclaim: useful and correct.
- T7 AI native, Australia (not covered), channel copy: useful with faults (broken grammar; never says Australia is not covered).
- T8 SaaS, France and Belgium, full audit: fails (a customer quote with a software question wipes out the audit).
- T9 Software company, Switzerland, staged segment message: fails (real segment wording is refused; buyer lines come out empty).
- T10 Telecom, Indonesia and the Philippines, bundled skill: useful with faults (dashes in its template, figures in examples).

**Findings by severity:** P1 5, P2 25, P3 10. One of these is a known item (QA29, the missing auth type in mcp.json). The other 39 are new. Known item (c) was checked and is fixed: the Full Audit panel address ui://helix/impact-full-audit/v1.html and its older address are both served. Known item (b) is about ICP Intelligence and does not apply here.

**Top 10 faults, most harmful first**
1. QA1: if any text the user pastes contains a question about software, such as a customer asking "which ERP systems do you integrate with?", the whole answer is replaced by a refusal or by the booking line. A full audit can disappear this way.
2. QA2: every Anchor Market answer with market sizing ends with "Ask Shashwat: book 45 minutes" and a Calendly link, even though nobody asked about software. OpenAI's plugin rules forbid inserting unrelated content (sections 3.3 and 6.4 at https://developers.openai.com/apps-sdk/app-submission-guidelines), so this risks the listing.
3. QA3: the staged segment message tool cannot finish for any segment written with a size, including its own example "manufacturers with 200 to 500 employees".
4. QA4: when a buyer country appears only in the buyer description, the regional checks are silent. Australia is never called "not covered". Covered countries such as the United States, Spain, Malaysia, Saudi Arabia and Switzerland get no checks or the wrong country's checks.
5. QA5: the bundled positioning skill's output template uses dashes as punctuation, which breaks the owner's text rule. This is the source copy; the packaged copy could not be checked.
6. QA6: answers say "the unstated price" or "the unstated deal value" when the user gave a price containing a comma, such as SGD 60,000. Other lines print placeholders instead of the user's words.
7. QA8: the channel and message drafts often come out ungrammatical ("delivers file a complete record", "Cisco is synthetic review assumption"). One listing review case produces these lines.
8. QA13 and QA14: the segment tool treats "two-way" as a number and blanks out the capability. It also refuses one segment named with two countries.
9. QA9 and QA12: score explanations are wrong or contradict themselves. A job title containing "Revenue" scores as company size, and computed tables are labelled "Example figures".
10. QA10 and QA11: Pinpoint Value adds contact centre advice for revenue operations buyers, calls a services firm's offer a product, and pastes evidence notes into prospect emails.

**Prioritised fix list**
- P1: QA1, QA2, QA3, QA4, QA5.
- P2: QA6, QA8, QA13, QA14, QA15, QA9, QA12, QA10, QA11, QA7, QA20, QA21, QA16, QA17, QA18, QA19, QA22, QA23, QA24, QA25, QA26, QA27, QA28, QA30, QA29 (known).
- P3: QA31, QA32, QA33, QA34, QA35, QA36, QA37, QA38, QA39, QA40.

Open fix branches from tonight: codex/impact-mcp-fix-1-20261224 changes only the widget layer and the build profile. codex/impact-mcp-fault-rows-20261224 changes the market sizing module and the build profile. Neither touches the files behind the P1 findings. QA12 and QA40 may be partly addressed there.

**What could not be checked**
- The converted skill copy inside the ChatGPT package. Only the source skill in gtm-claude-skills (commit a4624e95) was read, so differences between the two are unknown.
- Anything visible only on the live server or in ChatGPT itself: how ChatGPT renders the panels, whether the sandboxed panel lets the Calendly link open, live rate limits, and Netlify logs. The hosted URL was never called.
- The in-field test suite, which needs private fixtures (HELIX_WORK).
- The listing pages: impact.gtmhelix.com/ redirects (301) to gtmhelix.com/tools/impact/, which loads. The privacy page, terms page and support page all load. The privacy page matches the code, apart from the error logging line in QA38.

**Needs the owner's decision**
- Canada: the code says the owner's scope of 4 December 2026 puts Canada outside the six regions, but this QA brief lists "United States and Canada" as an owner region (QA30).
- Whether a booking link may appear inside any tool answer or panel at all (QA2), given OpenAI's rules on unrelated content.
