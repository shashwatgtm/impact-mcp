# Stored answers that the seller repairs changed

The repository keeps whole answers of the tools as fixed references. A reference may change only where one of the repairs explains it.
Every change is listed below, grouped by commit. Lines with a minus are the old text, lines with a plus the new text.

| Repair | What changes in a stored answer |
| --- | --- |
| 1 | The closing section quotes the first complete clause of a long input. It no longer shows stand-in words |
| 4 | The audit gives one positioning sentence. Problem, quote and caution stand below it |
| 9 | A wish is asked or quoted as a need. It is no longer stated as something buyers do |
| 11 | The next step is "Get a demo" |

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
