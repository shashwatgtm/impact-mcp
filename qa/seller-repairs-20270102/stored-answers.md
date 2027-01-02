# Stored answers that the seller repairs changed

The repository keeps whole answers of the tools as fixed references. A reference may change only where one of the repairs explains it.
Every change is listed below, grouped by commit. Lines with a minus are the old text, lines with a plus the new text.

| Repair | What changes in a stored answer |
| --- | --- |
| 1 | The closing section quotes the first complete clause of a long input. It no longer shows stand-in words |
| 4 | The audit gives one positioning sentence. Problem, quote and caution stand below it |
| 9 | A wish is asked or quoted as a need. It is no longer stated as something buyers do |
| 11 | The next step is "Get a demo" |
| 13, 16 | One word no longer picks the people. The team the seller named does |
| 14 | A result stands beside a measure only when they share a word. Otherwise its row says "Result you supplied" |
| 19 | The text about hours, languages and hand over is shown only for support and service teams |

## Group 1: sentences (repairs 1, 2, 3, 4, 6, 9, 11, 18)

82 stored answers checked, 44 equal, 38 changed.

Three other tests read the old form of the audit and now read the new one: `wave2-audit-widget` (number of draft lines), `run20-r3-quality` (where the rivals are named) and `wave3-audit-quoted` (the quotes are checked in the answer of the tool itself).

### p1-regions-no-region-baseline.json: impact_map_alternatives, logistics-tech
### p1-regions-no-region-baseline.json: impact_map_alternatives, fintech
### p1-regions-no-region-baseline.json: impact_map_alternatives, saas
### p1-regions-no-region-baseline.json: impact_map_alternatives, vertical-saas
### p1-regions-no-region-baseline.json: impact_map_alternatives, ai-native
### p1-regions-no-region-baseline.json: impact_map_alternatives, ites
### p1-regions-no-region-baseline.json: impact_map_alternatives, telecom
### p1-regions-no-region-baseline.json: impact_map_alternatives, software
### p1-regions-no-region-baseline.json: impact_map_alternatives, cybersecurity
### chain-existing-baseline.json: impact_map_alternatives

```diff
- CMO: trace "the supplied strength claim" to its source before writing a superiority claim; label unmeasured outcomes as hypotheses.
+ CMO: trace "Named analyst reviews weekend alerts" to its source before writing a superiority claim; label unmeasured outcomes as hypotheses.
```

### p1-regions-no-region-baseline.json: impact_pinpoint_value, fintech
### p1-regions-no-region-baseline.json: impact_pinpoint_value, software
### chain-existing-baseline.json: impact_pinpoint_value

```diff
- > "Hello, we help network operations directors at regional telecom providers reduce outage recovery time. For example: One customer pilot: median recovery time fell from 80 to 50 minutes over 12 incidents in October. No controlled comparison. Would a demo or talk to us be useful?"
+ > "Hello, we help network operations directors at regional telecom providers reduce outage recovery time. For example: One customer pilot: median recovery time fell from 80 to 50 minutes over 12 incidents in October. No controlled comparison. Would a demo be useful?"
```

### p1-regions-no-region-baseline.json: impact_craft_message, logistics-tech

```diff
- > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is a logistics dispatch planning software that delivers prioritized alert queue with named owners. They clear urgent alerts before the next shift. The product links each alert to the affected business service.
- | **Problem** | "Do you clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
- > Unproved value hypothesis: Do you clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
+ > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is a logistics dispatch planning software that delivers prioritized alert queue with named owners. Their need, in your words: clear urgent alerts before the next shift. The product links each alert to the affected business service.
+ | **Problem** | "Do you need to clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
+ > Unproved value hypothesis: Do you need to clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
```

### p1-regions-no-region-baseline.json: impact_craft_message, fintech

```diff
- > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is a fintech payment reconciliation that delivers prioritized alert queue with named owners. They clear urgent alerts before the next shift. The product links each alert to the affected business service.
- | **Problem** | "Do you clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
- > Unproved value hypothesis: Do you clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
+ > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is a fintech payment reconciliation that delivers prioritized alert queue with named owners. Their need, in your words: clear urgent alerts before the next shift. The product links each alert to the affected business service.
+ | **Problem** | "Do you need to clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
+ > Unproved value hypothesis: Do you need to clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
```

### p1-regions-no-region-baseline.json: impact_craft_message, saas

```diff
- > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is a SaaS subscription management platform that delivers prioritized alert queue with named owners. They clear urgent alerts before the next shift. The product links each alert to the affected business service.
- | **Problem** | "Do you clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
- > Unproved value hypothesis: Do you clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
+ > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is a SaaS subscription management platform that delivers prioritized alert queue with named owners. Their need, in your words: clear urgent alerts before the next shift. The product links each alert to the affected business service.
+ | **Problem** | "Do you need to clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
+ > Unproved value hypothesis: Do you need to clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
```

### p1-regions-no-region-baseline.json: impact_craft_message, vertical-saas

```diff
- > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is a vertical SaaS retail execution software that delivers prioritized alert queue with named owners. They clear urgent alerts before the next shift. The product links each alert to the affected business service.
- | **Problem** | "Do you clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
- > Unproved value hypothesis: Do you clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
+ > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is a vertical SaaS retail execution software that delivers prioritized alert queue with named owners. Their need, in your words: clear urgent alerts before the next shift. The product links each alert to the affected business service.
+ | **Problem** | "Do you need to clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
+ > Unproved value hypothesis: Do you need to clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
```

### p1-regions-no-region-baseline.json: impact_craft_message, ai-native

```diff
- > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is a provider of AI native document review agents that delivers prioritized alert queue with named owners. They clear urgent alerts before the next shift. The product links each alert to the affected business service.
- | **Problem** | "Do you clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
- > Unproved value hypothesis: Do you clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
+ > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is a provider of AI native document review agents that delivers prioritized alert queue with named owners. Their need, in your words: clear urgent alerts before the next shift. The product links each alert to the affected business service.
+ | **Problem** | "Do you need to clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
+ > Unproved value hypothesis: Do you need to clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
```

### p1-regions-no-region-baseline.json: impact_craft_message, ites

```diff
- > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is a provider of ITeS business process outsourcing services that delivers prioritized alert queue with named owners. They clear urgent alerts before the next shift. The product links each alert to the affected business service.
- | **Problem** | "Do you clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
- > Unproved value hypothesis: Do you clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
+ > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is a provider of ITeS business process outsourcing services that delivers prioritized alert queue with named owners. Their need, in your words: clear urgent alerts before the next shift. The product links each alert to the affected business service.
+ | **Problem** | "Do you need to clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
+ > Unproved value hypothesis: Do you need to clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
```

### p1-regions-no-region-baseline.json: impact_craft_message, telecom

```diff
- > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is a provider of Telecom network connectivity services that delivers prioritized alert queue with named owners. They clear urgent alerts before the next shift. The product links each alert to the affected business service.
- | **Problem** | "Do you clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
- > Unproved value hypothesis: Do you clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
+ > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is a provider of Telecom network connectivity services that delivers prioritized alert queue with named owners. Their need, in your words: clear urgent alerts before the next shift. The product links each alert to the affected business service.
+ | **Problem** | "Do you need to clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
+ > Unproved value hypothesis: Do you need to clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
```

### p1-regions-no-region-baseline.json: impact_craft_message, software

```diff
- > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is an API testing and monitoring tool for backend developers that delivers prioritized alert queue with named owners. They clear urgent alerts before the next shift. The product links each alert to the affected business service.
- | **Problem** | "Do you clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
- > Unproved value hypothesis: Do you clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
+ > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is an API testing and monitoring tool for backend developers that delivers prioritized alert queue with named owners. Their need, in your words: clear urgent alerts before the next shift. The product links each alert to the affected business service.
+ | **Problem** | "Do you need to clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
+ > Unproved value hypothesis: Do you need to clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
```

### p1-regions-no-region-baseline.json: impact_craft_message, cybersecurity

```diff
- > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is a cybersecurity threat detection software that delivers prioritized alert queue with named owners. They clear urgent alerts before the next shift. The product links each alert to the affected business service.
- | **Problem** | "Do you clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
- > Unproved value hypothesis: Do you clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
+ > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is a cybersecurity threat detection software that delivers prioritized alert queue with named owners. Their need, in your words: clear urgent alerts before the next shift. The product links each alert to the affected business service.
+ | **Problem** | "Do you need to clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
+ > Unproved value hypothesis: Do you need to clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
```

### p1-regions-no-region-baseline.json: impact_translate_execution, fintech
### p1-regions-no-region-baseline.json: impact_translate_execution, software

```diff
- - Primary: "Get a demo or talk to us"
- If useful, the next step is a demo or talk to us.
- | 10 | Next Steps | Get a demo or talk to us |
- > "The next step is a demo or talk to us."
+ - Primary: "Get a demo"
+ If useful, the next step is a demo.
+ | 10 | Next Steps | Get a demo |
+ > "The next step is a demo."
```

### p1-regions-no-region-baseline.json: impact_translate_execution, ai-native

```diff
- - Secondary: "Get a demo or talk to us"
+ - Secondary: "Get a demo"
```

### p1-regions-no-region-baseline.json: impact_full_audit, logistics-tech

```diff
- > **For** accounts payable heads at insurers with 100 to 500 employees
- > **Problem described**: "Exception invoices wait four days for approval"
- > **What your product is** "Logistics dispatch planning software"
- > **That** has this reported customer observation: "One AP head said visibility improved"
- > **Unlike** Internal AP team or Outsourcing incumbent
- > **Difference described**: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
+ > For accounts payable heads at insurers with 100 to 500 employees, your product is logistics dispatch planning software; what sets it apart from Internal AP team or Outsourcing incumbent: named reviewer resolves exceptions with an audit trail.
+ **Before you use it:**
+ - Problem described: "Exception invoices wait four days for approval"
+ - Reported customer observation: "One AP head said visibility improved"
+ - Difference described: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
```

### p1-regions-no-region-baseline.json: impact_full_audit, fintech

```diff
- > **For** accounts payable heads at insurers with 100 to 500 employees
- > **Problem described**: "Exception invoices wait four days for approval"
- > **What your product is** "Fintech payment reconciliation"
- > **That** has this reported customer observation: "One AP head said visibility improved"
- > **Unlike** Internal AP team or Outsourcing incumbent
- > **Difference described**: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
+ > For accounts payable heads at insurers with 100 to 500 employees, your product is fintech payment reconciliation; what sets it apart from Internal AP team or Outsourcing incumbent: named reviewer resolves exceptions with an audit trail.
+ **Before you use it:**
+ - Problem described: "Exception invoices wait four days for approval"
+ - Reported customer observation: "One AP head said visibility improved"
+ - Difference described: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
```

### p1-regions-no-region-baseline.json: impact_full_audit, saas

```diff
- > **For** accounts payable heads at insurers with 100 to 500 employees
- > **Problem described**: "Exception invoices wait four days for approval"
- > **What your product is** "SaaS subscription management platform"
- > **That** has this reported customer observation: "One AP head said visibility improved"
- > **Unlike** Internal AP team or Outsourcing incumbent
- > **Difference described**: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
+ > For accounts payable heads at insurers with 100 to 500 employees, your product is a SaaS subscription management platform; what sets it apart from Internal AP team or Outsourcing incumbent: named reviewer resolves exceptions with an audit trail.
+ **Before you use it:**
+ - Problem described: "Exception invoices wait four days for approval"
+ - Reported customer observation: "One AP head said visibility improved"
+ - Difference described: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
```

### p1-regions-no-region-baseline.json: impact_full_audit, vertical-saas

```diff
- > **For** accounts payable heads at insurers with 100 to 500 employees
- > **Problem described**: "Exception invoices wait four days for approval"
- > **What your product is** "Vertical SaaS retail execution software"
- > **That** has this reported customer observation: "One AP head said visibility improved"
- > **Unlike** Internal AP team or Outsourcing incumbent
- > **Difference described**: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
+ > For accounts payable heads at insurers with 100 to 500 employees, your product is vertical SaaS retail execution software; what sets it apart from Internal AP team or Outsourcing incumbent: named reviewer resolves exceptions with an audit trail.
+ **Before you use it:**
+ - Problem described: "Exception invoices wait four days for approval"
+ - Reported customer observation: "One AP head said visibility improved"
+ - Difference described: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
```

### p1-regions-no-region-baseline.json: impact_full_audit, ai-native

```diff
- > **For** accounts payable heads at insurers with 100 to 500 employees
- > **Problem described**: "Exception invoices wait four days for approval"
- > **What your product is** "AI native document review agents"
- > **That** has this reported customer observation: "One AP head said visibility improved"
- > **Unlike** Internal AP team or Outsourcing incumbent
- > **Difference described**: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
+ > For accounts payable heads at insurers with 100 to 500 employees, your product is AI native document review agents; what sets it apart from Internal AP team or Outsourcing incumbent: named reviewer resolves exceptions with an audit trail.
+ **Before you use it:**
+ - Problem described: "Exception invoices wait four days for approval"
+ - Reported customer observation: "One AP head said visibility improved"
+ - Difference described: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
```

### p1-regions-no-region-baseline.json: impact_full_audit, ites

```diff
- > **For** accounts payable heads at insurers with 100 to 500 employees
- > **Problem described**: "Exception invoices wait four days for approval"
- > **What your product is** "ITeS business process outsourcing services"
- > **That** has this reported customer observation: "One AP head said visibility improved"
- > **Unlike** Internal AP team or Outsourcing incumbent
- > **Difference described**: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
+ > For accounts payable heads at insurers with 100 to 500 employees, your product is ITeS business process outsourcing services; what sets it apart from Internal AP team or Outsourcing incumbent: named reviewer resolves exceptions with an audit trail.
+ **Before you use it:**
+ - Problem described: "Exception invoices wait four days for approval"
+ - Reported customer observation: "One AP head said visibility improved"
+ - Difference described: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
```

### p1-regions-no-region-baseline.json: impact_full_audit, telecom

```diff
- > **For** accounts payable heads at insurers with 100 to 500 employees
- > **Problem described**: "Exception invoices wait four days for approval"
- > **What your product is** "Telecom network connectivity services"
- > **That** has this reported customer observation: "One AP head said visibility improved"
- > **Unlike** Internal AP team or Outsourcing incumbent
- > **Difference described**: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
+ > For accounts payable heads at insurers with 100 to 500 employees, your product is telecom network connectivity services; what sets it apart from Internal AP team or Outsourcing incumbent: named reviewer resolves exceptions with an audit trail.
+ **Before you use it:**
+ - Problem described: "Exception invoices wait four days for approval"
+ - Reported customer observation: "One AP head said visibility improved"
+ - Difference described: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
```

### p1-regions-no-region-baseline.json: impact_full_audit, software

```diff
- > **For** accounts payable heads at insurers with 100 to 500 employees
- > **Problem described**: "Exception invoices wait four days for approval"
- > **What your product is** "API testing and monitoring tool for backend developers"
- > **That** has this reported customer observation: "One AP head said visibility improved"
- > **Unlike** Internal AP team or Outsourcing incumbent
- > **Difference described**: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
+ > For accounts payable heads at insurers with 100 to 500 employees, your product is an API testing and monitoring tool for backend developers; what sets it apart from Internal AP team or Outsourcing incumbent: named reviewer resolves exceptions with an audit trail.
+ **Before you use it:**
+ - Problem described: "Exception invoices wait four days for approval"
+ - Reported customer observation: "One AP head said visibility improved"
+ - Difference described: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
```

### p1-regions-no-region-baseline.json: impact_full_audit, cybersecurity

```diff
- > **For** accounts payable heads at insurers with 100 to 500 employees
- > **Problem described**: "Exception invoices wait four days for approval"
- > **What your product is** "Cybersecurity threat detection software"
- > **That** has this reported customer observation: "One AP head said visibility improved"
- > **Unlike** Internal AP team or Outsourcing incumbent
- > **Difference described**: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
+ > For accounts payable heads at insurers with 100 to 500 employees, your product is cybersecurity threat detection software; what sets it apart from Internal AP team or Outsourcing incumbent: named reviewer resolves exceptions with an audit trail.
+ **Before you use it:**
+ - Problem described: "Exception invoices wait four days for approval"
+ - Reported customer observation: "One AP head said visibility improved"
+ - Difference described: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
```

### chain-existing-baseline.json: impact_craft_message

```diff
- > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is an alert triage software that delivers prioritized alert queue with named owners. They clear urgent alerts before the next shift. The product links each alert to the affected business service.
- | **Problem** | "Do you clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
- > Unproved value hypothesis: Do you clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
+ > Unproved value hypothesis: For SOC managers at midmarket cybersecurity teams, the product is an alert triage software that delivers prioritized alert queue with named owners. Their need, in your words: clear urgent alerts before the next shift. The product links each alert to the affected business service.
+ | **Problem** | "Do you need to clear urgent alerts before the next shift?" | Attention (unproved hypothesis) |
+ > Unproved value hypothesis: Do you need to clear urgent alerts before the next shift? The difference in one line: The product links each alert to the affected business service.
```

### chain-existing-baseline.json: impact_full_audit

```diff
- > **For** accounts payable heads at insurers with 100 to 500 employees
- > **Problem described**: "Exception invoices wait four days for approval"
- > **What your product is** "Invoice processing service for regional insurers"
- > **That** has this reported customer observation: "One AP head said visibility improved"
- > **Unlike** Internal AP team or Outsourcing incumbent
- > **Difference described**: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
+ > For accounts payable heads at insurers with 100 to 500 employees, your product is an invoice processing service for regional insurers; what sets it apart from Internal AP team or Outsourcing incumbent: named reviewer resolves exceptions with an audit trail.
+ **Before you use it:**
+ - Problem described: "Exception invoices wait four days for approval"
+ - Reported customer observation: "One AP head said visibility improved"
+ - Difference described: "Named reviewer resolves exceptions with an audit trail". Use this claim only if you can support it.
```

### qa1-legacy-quotes.test.mjs: T8

```diff
- > **For** french and Belgian mid-market companies
- > **Problem described**: "Finance teams lose time reclaiming VAT on expenses"
- > **What your product is** "Expense and corporate card SaaS with automatic VAT reclaim"
- > **That** has this reported customer observation: "Customers keep asking: which ERP systems do you integrate with?"
- > **Unlike** Manual VAT reclaim
- > **Difference described**: "Automatic VAT reclaim". Use this claim only if you can support it.
+ > For french and Belgian mid-market companies, your product is expense and corporate card SaaS with automatic VAT reclaim; unlike Manual VAT reclaim, it offers automatic VAT reclaim.
+ **Before you use it:**
+ - Problem described: "Finance teams lose time reclaiming VAT on expenses"
+ - Reported customer observation: "Customers keep asking: which ERP systems do you integrate with?"
+ - Difference described: "Automatic VAT reclaim". Use this claim only if you can support it.
```

### qa1-legacy-quotes.test.mjs: V8

```diff
- For fintech case: The message is a draft for Finance teams about "the stated need". Wording a benefit clearly does not establish that "Resolve invoice exceptions before month end" happens or that the proposed difference is proved. Evidence that could change this conclusion: buyer recognition of the problem, observed outcomes and a fair comparison with the alternative the buyer uses.
+ For fintech case: Wording a benefit clearly does not establish that "Resolve invoice exceptions before month end" happens or that the proposed difference is proved. Evidence that could change this conclusion: buyer recognition of the problem, observed outcomes and a fair comparison with the alternative the buyer uses.
```

## Group 2: segment message (repairs 7, 8, 10, 15)

82 stored answers checked against the build of group 1, 82 equal, 0 changed.

## Group 3: people and measures (repairs 12, 13, 14, 16, 17, 19, 20)

82 stored answers checked against the build of group 2, 71 equal, 11 changed.

### p1-regions-no-region-baseline.json: impact_identify_champions, ai-native

```diff
- *This sector's committee is general, so the roles come from the team your problem text names (finance). If the problem sits with another team, say so in problem solved and run it again.*
- **Most Likely Role**: Finance Controller or Head of Billing Operations (read from the team your problem text names: finance)
- Sentence read for the team: Dispatch supervisors spend four hours each day reconciling routes after missed deliveries.
- - Personal motivation: a visible win on billing errors found after invoicing, manual reconciliation effort, days to close the books
- 1. "Who is responsible for this problem today?"
- **Most Likely Role**: CFO
- - Primary concern: billing errors found after invoicing and manual reconciliation effort, and the cost of leaving the problem unsolved
- 1. "Which of these would this move for you: billing errors found after invoicing, manual reconciliation effort, days to close the books?"
- **Most Likely Role**: The finance systems owner (ERP and billing) and IT
- - Evaluation criteria: fit with the systems they run today and the effort to implement
- - Potential blocker: a finance-systems change in the middle of a close, and the audit trail
- ### Team view: finance
- - **Words buyers in this team use:** month-end close, reconciliation, invoicing, revenue recognition, audit trail, ERP posting, case review, accuracy on your own data, human in the loop, guardrails, explainability, data privacy, pilot, cost per case, inference cost.
- - **What this team measures:** days to close the books, billing errors found after invoicing, manual reconciliation effort, audit findings.
- - **A proof point that lands:** Close time, billing errors or reconciliation effort before and after for one team, signed off by the finance lead.
- - **Discovery questions in this team's language:**
-   1. How many days does the close take today, and which step takes longest?
-   2. Where are invoices, payments and the ledger matched by hand today, and by whom?
-   3. Which billing errors were found only after an invoice went out?
- - Contact Finance Controller or Head of Billing Operations with a problem-focused message
- - Contact the finance systems owner (ERP and billing) and IT with a solution-focused message
- 1. **Internal Business Case**: ROI data to share with CFO
- 2. **Technical Validation**: Proof points for the finance systems owner (ERP and billing) and IT
+ **Most Likely Role**: Business lead who feels the problem
+ - Personal motivation: a visible win on what this sector measures: cost per case or per decision, accuracy on the buyer's own data, how often a person has to step in, time to a working pilot
+ 1. "Who is responsible for cost per case or per decision today, and who answers for it when it slips?"
+ **Most Likely Role**: Owner of the process the AI changes
+ - Primary concern: the same measures, and the cost of leaving the problem unsolved. How deals usually run here: A pilot on the buyer's own data with the success measures agreed first, then a production rollout with a person reviewing the cases the AI is unsure about.
+ 1. "Which of these would this move for you: cost per case or per decision, accuracy on the buyer's own data, how often a person has to step in?"
+ **Most Likely Role**: the people who check fit and security
+ - Evaluation criteria: technical fit and effort to implement
+ - Potential blocker: the objections this sector often raises: "AI gets answers wrong"; "Where does our data go?"; "It will not fit our existing systems"; "We cannot explain its decisions"; "Is the vendor stable enough?"
+ ### Commercial and Control Reviewers
+ Security, risk and compliance review where data goes and how decisions are explained. They rarely champion a purchase, but each can stop one: ask the champion when they join.
+ ### Daily Users
+ Team that works with the AI output use it every day. Ask them what a good week looks like today; their answer is your first proof point.
+ ### Sector view: AI native
+ - **Words this sector's buyers use:** case review, accuracy on your own data, human in the loop, guardrails, explainability, data privacy, pilot, cost per case, inference cost.
+ - **A proof point that lands:** A pilot on the buyer's own data, scored against the way the work is judged today, with how often a person had to step in.
+ - **Discovery questions in this sector's language:**
+   1. Which cases or decisions would you trust the AI to handle first, and which never?
+   2. How do you judge that a result is right today: who reviews it, and against what?
+   3. Where does the data the AI needs live, and what may leave your environment?
+   4. What must a person approve, or be able to explain, before the AI acts?
+   5. What does a case or a decision cost you today, and how long does it take?
+ - Contact business lead who feels the problem with a problem-focused message
+ - Contact the reviewers listed above with a solution-focused message
+ 1. **Internal Business Case**: ROI data to share with owner of the process the AI changes
+ 2. **Technical Validation**: Proof points for the reviewers above
```

### p1-regions-no-region-baseline.json: impact_pinpoint_value, logistics-tech
### p1-regions-no-region-baseline.json: impact_pinpoint_value, saas
### p1-regions-no-region-baseline.json: impact_pinpoint_value, vertical-saas
### p1-regions-no-region-baseline.json: impact_pinpoint_value, ites
### p1-regions-no-region-baseline.json: impact_pinpoint_value, software
### p1-regions-no-region-baseline.json: impact_pinpoint_value, cybersecurity

```diff
- ## Operational framing
- This buyer judges the value in daily work: coverage, staffing, quality and how fast the team can act.
- ### What operations weighs
- - **Coverage:** the hours, languages and volumes the team must cover, and who covers them today.
- - **Staffing:** how many people the work needs at peak, and what the team does when volume moves.
- - **Quality:** how the work is checked, and what happens to a case the service cannot finish.
- - **Handoff:** when a person takes over, with what context, and how fast.
- - **The metric operations signs off:** coverage and handling quality over a named period, measured on the buyer's own work.
- ### Operational proof to ask for
- 1. A week of the buyer's own workload by hour and language.
- 2. A pilot on a slice of that workload, scored on completion and on cases passed to a person.
- 3. The escalation route and its response time.
+ | Result you supplied | One customer pilot: median recovery time fell from 80 to 50 minutes over 12 incidents in October. No controlled comparison | your inputs |
```

### p1-regions-no-region-baseline.json: impact_pinpoint_value, fintech

```diff
- | incident count | One customer pilot: median recovery time fell from 80 to 50 minutes over 12 incidents in October. No controlled comparison; Reduce outage recovery time | your inputs |
- | customer onboarding time | One customer pilot: median recovery time fell from 80 to 50 minutes over 12 incidents in October. No controlled comparison | your inputs |
- Other measures that buyers in fintech watch, where your inputs give no figure yet: cost per transaction or per customer served, time to go live, processing time, audit findings. Add the ones your best customers can show before and after.
- ## Operational framing
- This buyer judges the value in daily work: coverage, staffing, quality and how fast the team can act.
- ### What operations weighs
- - **Coverage:** the hours, languages and volumes the team must cover, and who covers them today.
- - **Staffing:** how many people the work needs at peak, and what the team does when volume moves.
- - **Quality:** how the work is checked, and what happens to a case the service cannot finish.
- - **Handoff:** when a person takes over, with what context, and how fast.
- - **The metric operations signs off:** coverage and handling quality over a named period, measured on the buyer's own work.
- ### Operational proof to ask for
- 1. A week of the buyer's own workload by hour and language.
- 2. A pilot on a slice of that workload, scored on completion and on cases passed to a person.
- 3. The escalation route and its response time.
+ | incident count | One customer pilot: median recovery time fell from 80 to 50 minutes over 12 incidents in October. No controlled comparison | your inputs |
+ Other measures that buyers in fintech watch, where your inputs give no figure yet: cost per transaction or per customer served, time to go live, uptime, processing time, audit findings. Add the ones your best customers can show before and after.
```

### p1-regions-no-region-baseline.json: impact_pinpoint_value, ai-native

```diff
- ## Operational framing
- This buyer judges the value in daily work: coverage, staffing, quality and how fast the team can act.
- ### What operations weighs
- - **Coverage:** the hours, languages and volumes the team must cover, and who covers them today.
- - **Staffing:** how many people the work needs at peak, and what the team does when volume moves.
- - **Quality:** how the work is checked, and what happens to a case the service cannot finish.
- - **Handoff:** when a person takes over, with what context, and how fast.
- - **The metric operations signs off:** coverage and handling quality over a named period, measured on the buyer's own work.
- ### Operational proof to ask for
- 1. A week of the buyer's own workload by hour and language.
- 2. A pilot on a slice of that workload, scored on completion and on cases passed to a person.
- 3. The escalation route and its response time.
```

### p1-regions-no-region-baseline.json: impact_pinpoint_value, telecom

```diff
- | incidents per month | One customer pilot: median recovery time fell from 80 to 50 minutes over 12 incidents in October. No controlled comparison; Reduce outage recovery time | your inputs |
- Other measures that buyers in telecom, operators and enterprise connectivity watch, where your inputs give no figure yet: mean time to repair, latency, sites live per wave, cost per site, service credits paid. Add the ones your best customers can show before and after.
- ## Operational framing
- This buyer judges the value in daily work: coverage, staffing, quality and how fast the team can act.
- ### What operations weighs
- - **Coverage:** the hours, languages and volumes the team must cover, and who covers them today.
- - **Staffing:** how many people the work needs at peak, and what the team does when volume moves.
- - **Quality:** how the work is checked, and what happens to a case the service cannot finish.
- - **Handoff:** when a person takes over, with what context, and how fast.
- - **The metric operations signs off:** coverage and handling quality over a named period, measured on the buyer's own work.
- ### Operational proof to ask for
- 1. A week of the buyer's own workload by hour and language.
- 2. A pilot on a slice of that workload, scored on completion and on cases passed to a person.
- 3. The escalation route and its response time.
+ | incidents per month | One customer pilot: median recovery time fell from 80 to 50 minutes over 12 incidents in October. No controlled comparison | your inputs |
+ Other measures that buyers in telecom, operators and enterprise connectivity watch, where your inputs give no figure yet: uptime per site, mean time to repair, latency, sites live per wave, cost per site. Add the ones your best customers can show before and after.
```

### chain-existing-baseline.json: impact_pinpoint_value

```diff
- | incidents per month | One customer pilot: median recovery time fell from 80 to 50 minutes over 12 incidents in October. No controlled comparison; Reduce outage recovery time | your inputs |
- Other measures that buyers in telecom watch, where your inputs give no figure yet: mean time to repair, latency, service credits paid, cost per unit of service, time to go live. Add the ones your best customers can show before and after.
- ## Operational framing
- This buyer judges the value in daily work: coverage, staffing, quality and how fast the team can act.
- ### What operations weighs
- - **Coverage:** the hours, languages and volumes the team must cover, and who covers them today.
- - **Staffing:** how many people the work needs at peak, and what the team does when volume moves.
- - **Quality:** how the work is checked, and what happens to a case the service cannot finish.
- - **Handoff:** when a person takes over, with what context, and how fast.
- - **The metric operations signs off:** coverage and handling quality over a named period, measured on the buyer's own work.
- ### Operational proof to ask for
- 1. A week of the buyer's own workload by hour and language.
- 2. A pilot on a slice of that workload, scored on completion and on cases passed to a person.
- 3. The escalation route and its response time.
+ | incidents per month | One customer pilot: median recovery time fell from 80 to 50 minutes over 12 incidents in October. No controlled comparison | your inputs |
+ Other measures that buyers in telecom watch, where your inputs give no figure yet: uptime, mean time to repair, latency, service credits paid, cost per unit of service. Add the ones your best customers can show before and after.
```
