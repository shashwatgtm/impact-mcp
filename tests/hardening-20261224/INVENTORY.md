# IMPACT tool inventory

Verified offline at `57f95c5b014b0858368a8f4c85ba99d28e28e18e` and on the hardening branch. The server in `src/index.ts` registers eight tools. `src/segment-message-registration.ts` adds the ninth. The widget registry enables additional presentations for existing tools. There is no separate reserve tool registration.

The checked in build and `netlify.toml` select `slice` with the `meta` payload and the UI domain enabled. The `current` build omits the four registry widgets. The chain panel runs in every profile. The `wave` profile enables all four registry widgets. No live service was queried.

## Shared contracts

All nine tools return one nonempty MCP text block in `content`. Refusals use `isError: true` and have no structured answer. A text only success has no declared `outputSchema`. For the registry widgets, `widgetTextSchema` requires a string named `plainText` equal to the complete text. In `meta` mode the display fields live in `_meta`. In `full` mode they live in `structuredContent`. The display includes the tool, title, sections and presentation. Tables belong to their sections.

All parameters are strings unless specified below. The hosted handler limits each text value to 4,000 characters, including list entries. The ordinary schemas omit a length keyword. The packaged validation now applies that limit too. Blank free text counts as missing on the eight ordinary tools. They accept optional empty lists. Numeric text may be parsed as a number. The chain enforces its own field limits.

* `your_sector` accepts `logistics_tech`, `fintech`, `saas`, `vertical_saas`, `ai_native`, `ites`, `telecom`, `software`, `cybersecurity` or `other`.
* `business_model` accepts `saas`, `services`, `connectivity`, `transactions`, `marketplace`, `hardware_software` or `investment`.
* Wave panel addresses follow `ui://helix-wave3-{buildHash}/{tool}.html` except for Full Audit. Only the build identifier varies.

## impact_anchor_market

The required field is `product_description`.

Optional fields are `potential_segments`, `current_customers`, `customer_pain`, `average_deal_size`, `sales_cycle`, `company_counts`, `percent_matching_icp`, `year_one_share_percent` and `your_sector`.

`potential_segments` is a list of strings. The two percentages are numbers greater than zero and at most 100. The deal size must be one nonnegative amount. Company counts are text.

The hosted result is text only with no panel. Wave adds the Anchor Market panel with the widget text schema.

## impact_build_segment_message

Required fields are `stage` and `brief`.

Optional fields are `review_receipt` and `choices`.

The stage is `map` or `message`. Map excludes choices and the receipt. Message requires both and the unchanged brief. All three objects reject extra properties. Each free text field and list item must contain 1 to 4,000 characters and cannot be blank.

### brief

Required fields are `product`, `product_description`, `segments`, `problem`, `category`, `alternatives`, `desired_outcome`, `capability`, `trigger`, `measure`, `sector` and `proof`.

Optional fields are `weak_points` and `agreed_claim`.

`segments` contains exactly one string. `alternatives` contains 1 to 30 strings. The sector is free text.

### brief.proof

The required field is `kind`.

Optional fields are `result`, `source` and `period`.

The kind is `none`, `illustrative` or `customer_result`. Evidence review checks the result, HTTPS source and measurement period before enabling a sales handoff.

### choices

Required fields are `confirmed`, `champion`, `champion_segment` and `alternative`.

There are no optional fields.

The boolean `confirmed` must be true. Target wording must retain the mapped segment. The alternative must come from the map.

### Segment output and panel

There is no advertised JSON output schema. A successful workshop returns `structuredContent` with `tool`, `stage`, `status`, `result_ref`, `proof_gaps`, `status_quo_questions`, `warnings`, `category_question`, `steps` and `actions`. The software advice route returns text alone.

* Map uses `awaiting_choices` and adds `answer`, `role_questions`, `champion_map`, `alternatives_map`, `champion_choices`, `alternative_choices`, `brief` and `review_receipt`.
* Message uses `first_draft` and adds `proof_status`, `buyer_lines`, `held`, `proof_plan`, `buyer_test_questions` and `message_pack`.

The panel at `ui://helix/results/chains/v1.html` uses `_meta.helixResults` version 2. Its text and chain mirror the answer and structured result. Snapshots cover map, a draft with evidence and a draft without evidence.

## impact_craft_message

Required fields are `target_customer`, `key_benefit` and `differentiation`.

Optional fields are `product_name`, `customer_need`, `product_category`, `competitor`, `business_model` and `your_sector`.

The result is text only. No panel is registered.

## impact_full_audit

Required fields are `product_description`, `target_customer` and `problem_solved`.

Optional fields are `company_name`, `key_differentiation`, `competitors`, `current_positioning`, `customer_feedback`, `business_model` and `your_sector`.

`competitors` is a list of strings.

Slice and wave use `widgetOutputSchema`. The closed object requires `plainText` and `positioningAudit`. The latter is one of two closed objects.

* A `positioning-audit` has `kind`, a string array called `draft` and a `gaps` array of label strings. In full mode each gap contains `label`, `detail` and `action` strings. Full mode also permits `label`, `nextAction`, `proof` and `qualification` on the summary and the shared display fields on the result.
* An `unavailable` summary has `kind` and a string `reason`.

The Full Audit panel uses `ui://helix/impact-full-audit/v1.html`. The legacy address `ui://helix-wave3-6b8120611bee/impact_full_audit.html` reads the same panel. Current returns text only.

## impact_get_framework

There are no required fields.

Optional fields are `focus_phase`, `sector` and `your_sector`.

The phase is `identify`, `map`, `pinpoint`, `anchor`, `craft`, `translate` or `all`. Sector is free text. The result is text only. No panel is registered.

## impact_identify_champions

Required fields are `product_description` and `problem_solved`.

Optional fields are `company_name`, `target_company_type`, `price_point` and `your_sector`.

Price text cannot contain a negative amount. The hosted result is text only with no panel. Wave adds the Identify Champions panel with the widget text schema.

## impact_map_alternatives

Required fields are `your_product` and `category`.

Optional fields are `competitors`, `competitor_weaknesses`, `your_strengths` and `your_sector`.

`competitors` is a list of strings. The hosted result is text only with no panel. Wave adds the Map Alternatives panel with the widget text schema.

## impact_pinpoint_value

Required fields are `target_customer`, `key_outcome` and `unique_capability`.

Optional fields are `product_name`, `category`, `customer_metrics`, `business_model` and `your_sector`.

The result is text only. No panel is registered.

## impact_translate_execution

Required fields are `positioning_statement`, `target_customer` and `key_benefit`.

Optional fields are `channels`, `product_name`, `business_model` and `your_sector`.

`channels` is a list of strings. The result is text only. No panel is registered.
