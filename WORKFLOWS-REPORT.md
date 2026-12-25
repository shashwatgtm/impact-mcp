# IMPACT workflows

Based on `release/impact-mcp-20261224-r2` at `d4d05f75246a5961c841fee90695b6910b7a777d`.

## Review a deal and its positioning

Working name `impact_deal_review`. Candidates are **B2B deal review**, **Deal health and next steps** and **MEDDPICC deal review**. The wording comes from the Deal Strategy Coach page heading, the Discovery Question Bank and guide 05.

The host supplies anonymous deal facts. It can also pass named entries in `revenue_enablement`. The server reviews these in guide 05 order. These are evidence checks inside IMPACT. They do not invoke, reproduce or score the other connectors.

1. `discovery_question_bank` keeps `framework`, conversation `deal_stage`, `known_pain_points`, `known_metrics` and `contact_permission` separate. Buyer pain can supply `problem_solved`.
2. `buyer_group_analyzer` checks `product_category`, `economic_buyer`, `authority_status` and engagement. This guide step belongs to ICP Intelligence. Use a budget role only.
3. `champion_enablement_kit` checks `asset_type`, `your_solution`, `champion_role` and `key_value_points`. A matching proposed outcome can supply `key_outcome`.
4. `roi_business_case_builder` reviews driver, investment scope, period, currency, confirmation, annual cash and annual solution price. It subtracts the fee from confirmed annual cash only for a GTM or marketing investment in US dollars. It does no conversion. Deal amount is separate.
5. `deal_strategy_coach` checks `deal_strategy_coach_deal_stage` against the supplied coach stage. It keeps the deal label private, pairs `deal_value` with `currency`, checks the calendar date and uses project, blocker, champion, contact, authority, engagement and owner evidence to identify the next action. It gives no close probability.
6. Run the four local positioning steps below. A deal can have an internal hypothesis without a workshop. If a workshop claim is supplied, the match check applies. A draft never authorises outreach.

Revenue Enablement schema references are `ff574201752f94131b98567276778d622f64bc57` and default head `4a2ef60f55271fccc3d4c5ed2ad4bc4ea8a10aaa`. The deal tools return text. The ROI widget also exposes `structuredContent.plainText` with optional display metadata. Paste the structured object under its tool name. The host labels observed facts beside it using the named fields. Prose and display tables cannot establish facts. If two sources disagree, the affected field stays missing.

## Turn a champion brief into a sales message

Working name `impact_champion_to_message`. Candidates are **B2B sales message builder**, **Champion messaging** and **Positioning statement builder**. They draw on the Identify Champions and Craft Message page headings and the guide 02 buyer task.

Both the written response and structured response start with proof gaps and status quo questions. Supply `agreed_claim` from the Positioning Workshop and `claim_status`. A matching claim starts the internal draft. The host supplies the language judgements. Server checks keep the selected role, segment, alternative and proof distinct.

1. `impact_identify_champions` takes `product_description`, `problem_solved` and optional `target_company_type`. The proposed role remains a hypothesis. Confirmation also needs `champion_role`, `champion_status`, `advocacy_status` and `decision_access`.
2. `impact_map_alternatives` takes `your_product`, `category`, the `competitors` list and available capability. Only a confirmed `impact_craft_message_competitor` present in the list can enter the message.
3. `impact_pinpoint_value` takes `target_customer`, `key_outcome` and `unique_capability`. Customer metrics require a result, original source, ordered start and end dates, matched scope and permission in `proof`. A value hypothesis can survive a missing result.
4. `impact_craft_message` uses the target, product name, category, problem as need, outcome as benefit, capability as difference and chosen alternative. The draft stays internal.
5. `sales_enablement_content` receives a proposed handoff of `product`, `target_persona` and `proof_points` in the response only. The brief needs a draft and usable proof. The host decides what to share after review. No request leaves the connector.

The tools run in order and retain the relevant reading note and outstanding needs. The workflow selects short passages from the existing methods. Changes to their headings may require updating these selections. The server withholds an unrecognised passage. It cannot verify a source or remove arbitrary identities from unrestricted prose. Supply anonymous input.

## Discovery during the open review

The existing tests compare the entire default `tools/list` response byte for byte. A new entry or even a pagination cursor would break that contract. The workflows are callable by name on the same MCP server. They are advertised on initialization under `capabilities.experimental["gtmhelix.com/workflows"]`. Its `tools` array names them and its `listTools` object is the request parameter to use for discovery.

A host can list existing and new tools together with this request.

```json
{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{"_meta":{"gtmhelix.com/workflows":true}}}
```

A connected client can also declare `experimental: {"gtmhelix.com/workflows": {}}` in its capabilities. A host that only reads the default list will not discover the workflows. The hosted MCP handler registers the new schemas for input checks without changing the original error list. No website or release inventory was changed.

Set `field_status` for disputed fields. For instance, marking an amount as `example` withholds it even when the number is valid. Use `observed` only for a supplied fact. The workflow returns named values or `MISSING`, required follow up in `needs`, an action and `how_to_read` on each step. The server makes no network requests.

## Sources and checks

The guide order and ownership come from `agents/a2a/src/guides/chains.json` and `tool-links.json` at `93e21721e9d13be815a9b571449178568a8ba26a`. The input names follow the guide table in `agents/a2a/README.md`. The plan and priorities come from `agents/a2a/guides/CHAINS.md` and `TOT-PRIORITY.md` at `c4a062408bc6043cdc75c5d1cf2339277b4ffd5d`. No agent code was imported.

Source changes only. Compile with `node_modules/.bin/tsc` after installing the locked dependencies. The checks used disposable copies of the branch files so the tracked release build remains unchanged. Both the local MCP handler and compiled SDK path were exercised offline. Hand worked tests cover Logistics tech, Fintech, SaaS, Vertical SaaS, AI native, ITeS, Telecom, Software and Cybersecurity. They include empty, uncertain, illustrative, placeholder, conflicting, zero and non USD cases. The separate blind evaluation is outside this work.

### Results

* The 55 new tests passed. All 68 focused checks passed when combined with the MCP limits and original HTTP and stdio contract suites. The default tool list remained byte identical. An additional stdio client declaring the extension saw 11 tools and called both workflows by name.
* The unmodified release ran 8,940 tests. It passed 8,921, failed 4 and skipped 15. Three timeouts passed on individual reruns.
* The complete branch run with `node --test --test-concurrency=2` ran 8,995 tests. It passed 8,978, failed 2 and skipped 15. No test was cancelled. The input escaping CPU budget check passed when run alone. Its compiled module is byte identical to the release.
* The remaining failure is `scripts/test-in-field.mjs`. Both builds lack its private run 20, 21 and 22 fixtures. The full suite is not green. No fixture was fabricated or gate disabled.

## Integration and outstanding work

A test merge using `git merge-tree` onto `d4d05f75246a5961c841fee90695b6910b7a777d` found no conflicts. No merge commit was made.

The names are proposals based on published buyer wording. Search data, final naming, the independent blind evaluation, wider discovery and the missing private suite are outstanding. The tracked build, existing tests and other tools are unchanged. Nothing was deployed or published.
