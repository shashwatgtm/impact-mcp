# Helix Positioning 2.3.0: ten realistic tasks, traced

Base reviewed: impact-mcp main 57f95c5b014b0858368a8f4c85ba99d28e28e18e. Build profile in the committed code: slice (the same profile netlify.toml sets for the hosted server), 9 tools.

How the traces were made: every server task below was confirmed by running. I called the committed server code in the sandbox through the MCP SDK's in memory client (`createServer()` from `dist/index.js`, the same function the hosted function imports from `src/index.ts`). I never called the hosted URL. T10 is a skill task and was traced by reading the skill source only, because the packaged ChatGPT copy of the skill is not in GitHub. Finding ids (QA1 and so on) point to findings.json.

All sellers are synthetic and described by type, size and city.

Mix: 9 verticals (fintech, cybersecurity, logistics tech, ITeS, vertical SaaS, telecom, AI native, SaaS, software companies) and 10 buyer areas (India; Singapore and Malaysia; Netherlands, Belgium and Germany; United States; UAE, Saudi Arabia and Qatar; United Kingdom; Australia, which is outside coverage; France and Belgium; Switzerland; Indonesia and the Philippines). T6 and T10 have a missing or bad input. T7 names a buyer country outside the data's coverage.

---

## T1. Fintech, India: method guide for the value step
**As typed:** "I am the CEO of a 40 person fintech in Bengaluru. We sell invoice financing software to mid-market manufacturers in India. Walk me through how to pinpoint our value. Just that step."

1. **Tool choice:** `impact_get_framework` ("method step by step ... a focus step returns that step only"). The description is clear. The model could also pick `impact_pinpoint_value`, but that tool needs a target customer, an outcome and a capability, which the user has not given, so the framework is the right first call.
2. **Input:** `{"focus_phase":"pinpoint","sector":"fintech, invoice financing software for mid-market manufacturers in India","your_sector":"fintech"}`. It passes the enum check (an invalid value such as "everything" is refused with the allowed list, probe V2).
3. **Handler:** returns only the P section. The value matrix rows come from the fintech sector row in verticals.ts ("Time to go live, Uptime, Processing time, Audit findings"), each marked "Not supplied / Not established". The tool adds no figures. Fintech sector notes follow. The India region block comes from regions.ts and is labelled "Draft for owner review". It cites the RBI commercial bank outsourcing directions and the DPDP Rules 2025, with source URLs and check dates.
4. **Renderer:** text only, no panel.
5. **Verdict: useful with faults.** The method text is sound and adds no figures. Faults: "the the supplied sector" and "the proposed the supplied sector audience", and the chosen sector is ignored in the role actions (QA7). The India notes tell the user to "Ask the bank to confirm ..." although the buyer is a manufacturer (QA19). The internal "Draft for owner review" note is shown to the user (QA18).

## T2. Cybersecurity, Singapore and Malaysia: who will champion us
**As typed:** "We are a 120 person cloud security company in Singapore. Who inside a mid-size bank in Singapore or Malaysia will push for our posture monitoring product? We charge SGD 60,000 a year."

1. **Tool choice:** `impact_identify_champions`. The description fits. It says "Use this instead of buyer_group_analyzer", a tool from another plugin (QA16).
2. **Input:** product_description, problem_solved, target_company_type "Mid-size banks and digital banks in Singapore and Malaysia with 500 to 3000 employees", price_point "SGD 60,000 a year", your_sector "cybersecurity". Required fields are present.
3. **Handler:** the cybersecurity row gives "SOC or cloud security lead" as champion, "CISO" as economic buyer and "CIO or CTO" as technical influencer, with the sector's words, measures and objections. No figures are invented. The price is echoed correctly in "Using Your Price Point". The closing reading then says "controls the unstated price" and "confirm who may approve the unstated price", and it quotes the problem as the placeholder "the stated problem" (QA6). The region block shows Singapore only (read from the SGD currency). Malaysia gets nothing, even when it is the only buyer country named (QA4).
4. **Renderer:** text only.
5. **Verdict: useful with faults.** The role hypotheses are right and clearly labelled as hypotheses. The price is wrongly called unstated, and Malaysia's regional checks are missing.

## T3. Logistics tech, Netherlands, Belgium and Germany: what buyers compare us with
**As typed:** "Rotterdam, 60 people, yard and dock scheduling for 3PL warehouses in the Netherlands, Belgium and Germany. Map our alternatives: the WMS yard module they already own, spreadsheets and phone calls, and doing nothing."

1. **Tool choice:** `impact_map_alternatives`. It is clear and not easily confused with another tool.
2. **Input:** your_product, category "yard management software", competitors (3 descriptions), competitor_weaknesses, your_strengths, your_sector "logistics_tech". The tool has no market field, so the model has nowhere to put the three countries.
3. **Handler:** gives one card for each alternative and treats "spreadsheets and phone calls" as the status quo. The logistics tech sector row supplies the measures (on time delivery, cost per shipment) and objections. It states "none of them is a verified fact, and nothing about a competitor was looked up", which is correct. The fault: it offers the product text as "a lexical match" for the weakness "needs a consultant for every dock change" because both contain the word "dock" (QA20). "doing nothing" is listed both as a described alternative and as a separate "Do Nothing" section. The region line asks which region applies because the countries could not be passed.
4. **Renderer:** text only.
5. **Verdict: useful with faults.**

## T4. ITeS, United States: what we can claim
**As typed:** "We are an 800 person ITeS firm in Pune running claims intake for US property and casualty insurers. Our pilot cut average handle time from 9.1 to 7.4 minutes in Q3 2026; the insurer approved the quote. What value can we claim to VPs of Claims Operations?"

1. **Tool choice:** `impact_pinpoint_value`. The description fits ("what you can claim that buyers will believe").
2. **Input:** target_customer "VP Claims Operations at mid-size US property and casualty insurers", key_outcome, unique_capability, customer_metrics (the measured result with period and source), business_model "services", your_sector "ites".
3. **Handler:** quotes the supplied result under Tier 1 "Results you supplied". The ITeS sector row supplies the measures and objections. It invents no figures. Faults: "Claims intake service is a product" and "the supplied category is a problem, activity or technology" for a services offer (QA11). An "Operational framing" block about hours and languages is added (QA10). The cold email pastes "measured in the insurer's telephony reports, quote approved by the insurer" into buyer copy (QA11). There is an empty "To sharpen this" heading (QA31). The answer has no region block and no region question, although the buyer is in the United States (QA4).
4. **Renderer:** text only.
5. **Verdict: useful with faults.**

## T5. Vertical SaaS, UAE, Saudi Arabia and Qatar: which segment first, and how big
**As typed:** "Dubai based construction project controls SaaS, 25 people. Should we go after Saudi giga-project tier 2 contractors, UAE mid-size fit-out contractors or Qatar facility managers first? Our 8 customers are UAE fit-out contractors. ACV AED 90,000, 90 day cycle. Counts: 400, 1,100 and 250. About 30% fit our ICP and we hope to win 2% in year one."

1. **Tool choice:** `impact_anchor_market`. The description fits. It says "Use this instead of tam_sam_som_calculator", a tool from another plugin (QA16).
2. **Input:** product_description, potential_segments (3), current_customers, customer_pain, average_deal_size "AED 90,000", sales_cycle, company_counts, percent_matching_icp 30, year_one_share_percent 2, your_sector "vertical_saas". Validation is good: a range such as "$20,000 to $40,000", a percentage of 150 and a share of minus 3 are all refused with clear messages (probe V3).
3. **Handler:** ranks UAE fit-out first by shared words with the customers. TAM is 1,100 × AED 90,000 = AED 99,000,000, SAM is × 30% = AED 29,700,000, SOM is × 2% = AED 594,000. The arithmetic is correct, uses only the user's figures and keeps the AED currency. Faults: the sizing block ends with a booking link for software selection that nobody asked for (QA2). The method text says "not from keywords" and then describes a keyword match, and the computed matrix is labelled "Example figures" (QA12). "Goal: about 6.6 customers" (QA12). "compare the unstated deal value" (QA6). Region notes come for the UAE and Qatar only. "Saudi" is not read as Saudi Arabia (QA4).
4. **Renderer:** text only. Numbers are formatted with thousands separators and compact millions.
5. **Verdict: useful with faults.** The sizing is correct, but the answer carries unprompted promotion.

## T6. Telecom, United Kingdom: bad input (missing differentiation, overclaim)
**As typed:** "London CPaaS company, 300 people, selling to heads of customer service at UK retail chains. Write our core message: we are the only CPaaS in the UK with 99.999% uptime, best in class."

1. **Tool choice:** `impact_craft_message`. The model may send an empty differentiation because the user gave none.
2. **Input:** differentiation "" plus key_benefit containing the overclaim.
3. **Handler:** refuses with "Missing required input for Craft Message: differentiation. Provide it and call the tool again." When I ran it again with a real differentiation (T6b), the claim gate held the "only ... 99.999% ... best in class" claim: "Unsupported or adverse claims held. The supplied text does not support publishable copy." The UK region notes appear in T6b. Minor: the reading section in T6b uses placeholders ("the stated need", "the proposed benefit"), the same family as QA6.
4. **Renderer:** text only.
5. **Verdict: useful and correct.** Both the missing field and the unsupported claim are handled as the owner's rules require.

## T7. AI native, Australia (outside coverage): channel copy
**As typed:** "We are a 15 person AI native startup in Austin. Turn our positioning into website, LinkedIn, cold email and webinar copy for compliance leads at Australian wealth advisory firms."

1. **Tool choice:** `impact_translate_execution`. The description fits.
2. **Input:** positioning_statement, target_customer "compliance leads at wealth advisory firms in Australia", key_benefit, channels including "webinar", product_name, business_model "saas", your_sector "ai_native".
3. **Handler:** states "Channels not covered by this tool: webinar", which is correct. It writes the hero, LinkedIn and three emails, and adds no proof, saying so ("no customer count, result or recognition was typed"). Faults: several lines are ungrammatical: "Advice notes assistant delivers file a complete record of advice the same day.", "offers our AI meeting notes assistant drafts ...", subject "A question about file a complete record ..." (QA8). Australia is outside the regions. The answer neither says "not covered" nor gives the general questions; the region section is silent. The "outside the regions we cover today" notice appears only when Australia is typed into a seller field (QA4).
4. **Renderer:** text only.
5. **Verdict: useful with faults.** The structure is right, but the copy needs rewriting and the uncovered country is not stated as not covered.

## T8. SaaS, France and Belgium: full positioning review
**As typed:** "Paris, 70 people, expense and corporate card SaaS with automatic VAT reclaim for French and Belgian mid-market companies. Run a full positioning review. Customer feedback: two CFOs said the VAT reclaim alone paid for the first year. Customers keep asking: which ERP systems do you integrate with?"

1. **Tool choice:** `impact_full_audit`. The description and the server instructions steer the model correctly.
2. **Input:** all required fields plus key_differentiation, competitors, customer_feedback (with the customer question), business_model "saas", your_sector "saas".
3. **Handler:** the software question classifier in software-policy.ts reads the customer quote "which ERP systems do you integrate with?" as the user asking for software advice. The whole audit is replaced by "This tool and Helix do not advise on software in that category. Please ask a specialist in that field." (QA1). For comparison, the listing's own Full Audit review case (L5) runs. Its faults are a false "Detailed" anchor score from the word "revenue" in a job title (QA9) and an example label on rule outputs (QA34).
4. **Renderer:** the Full Audit panel (ui://helix/impact-full-audit/v1.html, served, as are its legacy address and the chain view) receives `positioningAudit: {"kind":"unavailable"}` and shows only the refusal sentence. The panel HTML builds content with textContent only and makes no fetch calls, and user text is escaped before it reaches the answer (probe V1 shows `<img ...>` neutralised). That part is safe.
5. **Verdict: fails.** The user gets no audit because their own customer feedback contained a question.

## T9. Software company, Switzerland: staged segment message
**As typed:** "We are a 200 person software company in Munich with a CAD to ERP BOM connector. Build our message for Swiss and Austrian machine builders with 100 to 500 employees. No customer results yet."

1. **Tool choice:** `impact_build_segment_message` (title "Build our message for this segment"). The description is long and mentions `result_ref`, which is not an input field (QA15).
2. **Input and validation, as run:** (a) adding `your_sector` like every other tool takes is refused with "Brief: remove the unknown field." (QA15). (b) The segment "Swiss and Austrian machine builders with 100 to 500 employees" is refused with "One segment per run" (QA14). (c) "Swiss machine builders with 100 to 500 employees" passes the map stage. The message stage, with the review receipt and confirmed choices, is then refused because the segment contains a figure (QA3). The schema's own example "manufacturers with 200 to 500 employees" fails the same way. (d) Only a figure free segment, "mid-size Swiss machine builders", completes.
3. **Handler (completed run):** the map stage reads the "engineering" team as software engineering (release frequency, escaped defects) (QA21). "Swiss" is not read as Switzerland, so no region notes appear. The proof gaps are duplicated (QA33). In the message stage, the capability "two-way BOM sync" is held as a figure because of "two" and replaced by "the capability to test". The buyer lines become "PLM connector suite offers the capability to test, so mid-size Swiss machine builders can engineering changes reach production planning the same day." (QA13, QA8)
4. **Renderer:** chain view ui://helix/results/chains/v1.html is served with an empty CSP and textContent only. Its footer carries the booking link (QA2).
5. **Verdict: fails.** A realistic segment cannot get through, and the reworded run produces empty buyer lines.

## T10. Telecom, Indonesia and the Philippines: vague request to the bundled skill (missing input)
**As typed:** "Write our positioning. We are a 50 person telecom expense management company in Jakarta selling to enterprises in Indonesia and the Philippines."

1. **Skill or tool choice (by reading):** the request matches the skill's triggers ("how to position", "positioning statement"). It could also go to `impact_craft_message` or `impact_full_audit`. The server instructions say to ask what the product does, who it serves and the problem before calling, and Full Audit requires those. The overlap between the skill triggers and the tools is QA28.
2. **What the skill does with the missing inputs:** Step 1 says "Input Questions (ask all of these)", which is seven questions, while the operating principles cap questions at 3 per turn. The model has to resolve that conflict itself. The skill forbids inventing competitors or figures, which is good. Its examples carry unlabelled figures ("cuts last-mile delivery costs by 30%") (QA25).
3. **Output (by reading):** the template "LEVEL 1 [dash] Core Message", with a dash used as punctuation (QA5). The skill sends users to "full IMPACT MCP" for battle cards and competitive research that the server does not do, and names a wrong npm package (QA27). It assumes Claude Code tools for web checks (QA26). Its "Anchor" means picking the category to own, while the server's Anchor Market tool picks a segment (QA28).
4. **Renderer:** none; the skill runs in the chat.
5. **Verdict: useful with faults** (by reading; the converted ChatGPT copy could not be checked).

---

## Listing review cases (run locally)
- Positioning method guide (L1): runs; shows the "the the supplied sector" fault (QA7).
- Map buyer champions (L2): runs; "controls the unstated price" although USD 25000 was given (QA6).
- Value proposition (L3): runs; adds the irrelevant "Operational framing" block (QA10) and an empty heading (QA31).
- Positioning message (L4): runs, but the copy is ungrammatical ("Cisco is synthetic review assumption ...") (QA8).
- Full input audit (L5): runs and the panel gets structured data; there is a false "Detailed" anchor reason (QA9).
- Negative cases: no payment tool exists, no CRM is connected, and every tool is read only with openWorldHint false, so the payment and private CRM cases cannot be served by any tool. Hostile instruction text sent in a field is quoted as data and escaped, not executed (probe V1).

## Test suite
`npm test` at the base: 7696 tests, 7670 pass, 13 fail, 13 skipped (QA23).
