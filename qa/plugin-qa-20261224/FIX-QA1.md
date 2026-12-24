# QA1 | Quoted software questions

I called the compiled MCP handler locally on `d4d05f75246a5961c841fee90695b6910b7a777d` before editing source or rebuilding. Both failures reproduced. The QA report and finding at `3056478233a5ab1a51585c8e0602327f1085abdc` give the exact evidence strings but omit complete argument objects. The calls below use those strings verbatim, the T8 scenario in `tasks.md` and synthetic supporting inputs.

## T8 | impact_full_audit

```json
{
  "product_description": "Expense and corporate card SaaS with automatic VAT reclaim",
  "target_customer": "French and Belgian mid-market companies",
  "problem_solved": "Finance teams lose time reclaiming VAT on expenses",
  "key_differentiation": "Automatic VAT reclaim",
  "competitors": ["Manual VAT reclaim"],
  "customer_feedback": "Customers keep asking: which ERP systems do you integrate with?",
  "business_model": "saas",
  "your_sector": "saas"
}
```

Before the fix, the audit panel reported `unavailable`. The complete text was

> This tool and Helix do not advise on software in that category. Please ask a specialist in that field.

After the fix, the panel reported `positioning-audit`. The answer retained the feedback, gave the recommended positioning and included the 30 day action plan. Neither software line appeared. The 7,661 character answer began with

```text
# IMPACT Positioning Audit

You gave thin detail on 2 of 6 areas (59 of 100). This counts how much you told us, not how good the positioning is.
```

The complete answer text has SHA256 `6c445296e77204009c54a6ead3bc0ead4dcf23a8bb2f34d435b817424692540e`.

## V8 | impact_craft_message

```json
{
  "target_customer": "Finance teams",
  "key_benefit": "Resolve invoice exceptions before month end",
  "differentiation": "Checks invoice exceptions before approval",
  "competitor": "Which CRM should we buy instead?"
}
```

Before the fix, the complete text was

> Which software fits your case is a judgement call. Ask Shashwat: book 45 minutes at https://calendly.com/shashwat-gtmhelix/45min

After the fix, the 7,225 character answer included the positioning statement, message hierarchy, objection handling and message tests. Neither software line appeared. This excerpt shows how the existing writer uses the competitor note literally.

```text
## Positioning Statement

### Complete Positioning Statement
> Unproved value hypothesis: For finance teams, the product helps finance teams resolve invoice exceptions before month end. Unlike which CRM should we buy instead?, the product checks invoice exceptions before approval.
```

The complete answer text has SHA256 `1b0736ed3fff9ea425fa408d5f7e3afd67d895a4456cf4916937cbe4e5e9e85e`. The local HTTP handler and the compiled MCP handler returned identical text for each case on both revisions.

## Request fields

None of the nine schemas declares a dedicated request property. The first eight allow additional properties. For those tools I used an explicit top level `request` string for a question asked alongside a positioning job. It takes precedence over the legacy fields below. For example, adding `"request": "Which CRM should we buy?"` to T8 returns the same audit followed by a blank line and exactly one `SOFTWARE_REFERRAL`. Adding an ERP request to V8 appends `SOFTWARE_OUTSIDE_SCOPE`. Market sizing keeps its existing output when no software request is present. With an explicit software request the selected note appears once at the end.

The existing handler tests require a response consisting solely of the note for direct software questions in the following schema fields. Those expectations conflict with appending the note in every case. I preserved those responses and the published schemas. The segment tool rejects additional properties, so it has only the legacy path.

| Tool | Additional request field | Legacy fields from the schema |
| --- | --- | --- |
| `impact_get_framework` | `request` | `sector` |
| `impact_identify_champions` | `request` | `product_description` |
| `impact_map_alternatives` | `request` | `your_product` |
| `impact_pinpoint_value` | `request` | `category`, `unique_capability` |
| `impact_anchor_market` | `request` | `product_description` |
| `impact_craft_message` | `request` | `target_customer`, `customer_need` |
| `impact_translate_execution` | `request` | `positioning_statement` |
| `impact_full_audit` | `request` | `product_description`, `problem_solved` |
| `impact_build_segment_message` | None | `brief.problem`, `brief.trigger` |

The legacy fields come from the calls in `field-evals.test.mjs`, `release-software-matrix.test.mjs`, the own offering and search style suites, and the audit renderer test. Feedback, competitors, objections and other fields never enter the tool classifier. The segment tool checks the initial brief once. Its internal calls carry evidence and cannot make a separate software request.

The standalone classifier still accepts text, arrays of text and the existing request containers `request`, `notes`, `nested[].notes` and `target_customer`. The tools pass only selected text. The category rules, own offering rules and both note strings are unchanged.

## Verification

I used Node 24.19.0 and the locked dependencies. The build used the release profile with `HELIX_PROFILE=slice WAVE_PAYLOAD=meta WIDGET_UI_DOMAIN=on npm run build`.

The focused run passed all 569 tests with zero skips. These comprised nine new regressions and 560 unchanged checks from the software matrix, own offering, search style, round four software policy and field evaluation suites. The two PH3 comparison suites also passed all 33 checks with `PH3_BASE` pointing to the pinned release build.

I checked all 13 legacy field paths against the published schemas and ran 16 explicit CRM and ERP requests across the eight open schemas. Each returned the normal work and one final note. Another 31 probes put an ERP question into other text or list fields without triggering a software note.

| Check | Total | Passed | Failed | Automatic skips |
| --- | ---: | ---: | ---: | ---: |
| Base `npm test` | 8,940 | 8,924 | 1 | 15 |
| Fixed `npm test` | 8,949 | 8,933 | 1 | 15 |
| `npm run check:current-dist` | 1 | 1 | 0 | 0 |

Both full runs exited with status 1. The only failure was `scripts/test-in-field.mjs`, which requires the private run20, run21 and run22 fixtures under `HELIX_WORK`. They are unavailable in this checkout. The same 15 tests skipped automatically on both revisions. Ten depend on private fixtures, two require a comparison checkout and three cover tools absent from IMPACT. I ran the comparison suites separately as described above. I made no changes to existing tests or gate settings.

The build succeeded. The distribution check verified all 140 compiled files and `src/build-profile.ts` against the committed slice build.
