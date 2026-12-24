# Panel address history: impact-mcp

Search: `git log -p -S "ui://" --all` over every branch and tag (fetched 24 Dec 2026), including deleted files.
Base: 9d8fa514e930736f30aced24c65bb6a351796711. Current v2 panel: `ui://helix/impact-full-audit/v2.html`, used by
`impact_full_audit` in tools/list. `impact_build_segment_message` uses `ui://helix/results/chains/v1.html`, which is its
own current panel and is unchanged.

"Served" means a server version registered the address as a resource or returned it in tool `_meta`.
"Mentioned" means it appears only in tests, docs, logs or as a placeholder.

## Panel addresses

| Address | First commit | Date | Status | Tool(s) | Alias at base | Action |
|---|---|---|---|---|---|---|
| `ui://helix/positioning/v1.html` | 8167757578 | 2026-10-29 | Served (`src/index.ts` registered resource and `impact_full_audit` `_meta.ui.resourceUri`, branch `codex/positioning-ui-20261029`) | impact_full_audit | no | **added** |
| `ui://helix-wave2/${name}.html` (template) | 21f1a25139 | 2026-10-31 | Served (wave profile, `src/widget-layer.ts`) | widget tools in `WIDGETS` | - | see expansions below |
| `ui://helix-wave2/impact_full_audit.html` | ad1e47b | 2026-11-01 | Served (wave2 template, tool added to `WIDGETS`) | impact_full_audit | no | **added** |
| `ui://helix-wave2/{impact_identify_champions, impact_map_alternatives, impact_anchor_market}.html` | 21f1a25139 and later | 2026-10-31 to 2026-11-01 | Served (wave profile only) | those tools | no | not added: these tools have no panel in the current tools/list, so there is no v2 view to serve |
| `ui://helix-wave3-88383ada2f02/impact_full_audit.html` | b6e62a4ac6 | 2026-11-04 | Served (production tools/list frozen in `tests/fixtures/release-production-tools.json`) | impact_full_audit | no | **added** |
| `ui://helix-wave3-6b8120611bee/impact_full_audit.html` | a48ee2009f | 2026-11-06 | Served (production tools/list, `docs/live-tools-list-20261201.json`) | impact_full_audit | yes | unchanged |
| `ui://helix-wave3-36c31f41269e/impact_full_audit.html` | not found | 2026-10-28 (Test plugin copy) | Served per Watcher T; not found by the history search in any branch or tag | impact_full_audit | no | **added anyway** |
| `ui://helix-wave3-${...buildHash}/${name}.html` (template) | c6a9023 | 2026-11-01 | Served (slice/wave profiles; hash computed per build) | widget tools | - | only build hashes recorded in Git are listed |
| `ui://helix/results/chains/v1.html` | 3058241dc9 | 2026-11-11 | Served (current, `src/chain-results.ts`) | impact_build_segment_message | current | unchanged |
| `ui://helix/impact-full-audit/v1.html` | 3056478233 | 2026-12-23 | Served (Full Audit address until v2) | impact_full_audit | yes | unchanged |
| `ui://helix/impact-full-audit/v2.html` | e7de5c56b9 | 2026-12-24 | Served (current) | impact_full_audit | current | unchanged |

## Mentioned only (test placeholders, docs, logs)

| Address | First commit | Where |
|---|---|---|
| `ui://before`, `ui://widget`, `ui://after`, `ui://provider-failure` | a0bd6e0390 | tests/wave3-resource-composition.test.mjs |
| `ui://unknown` | 8167757578 | tests/positioning-ui.test.mjs, tests/wave3-resource-composition.test.mjs |
| `ui://helix-wave2/unknown.html` | 21f1a25139 | tests/wave2-widgets.test.mjs (rejection check) |
| `ui://helix-wave3-` (prefix), `ui://helix-wave3-{buildHash}/{tool}.html` | 3058241dc9, 41a76868b6 | tests, netlify/functions/mcp.mjs comment, tests/hardening-20261224/INVENTORY.md |
| `ui://example/{id}` | b39612adcd | tests/resource-templates.test.mjs |
| `ui://helix/`, `ui://helix/results/v2.html` | 9d8fa514e9 | tests/mcp-request-log.test.mjs (log capping inputs; not an IMPACT panel) |
| `ui://helix` | 85ca21293d | REVIEW-PANEL-ROUND1-IMPACT.md |

## Totals

- Distinct concrete panel addresses (excluding templates and placeholders), including the one added by instruction: 11
  (positioning v1, 4 wave2 expansions, 3 wave3 hashes, chains v1, full audit v1, full audit v2).
- Found by the search: 10. Served: 11 (10 found plus the 28 Oct Test plugin copy). Current: 2 (full audit v2, chains v1).
- Already aliased at base: 2. Newly aliased: 4 (one of them not found by the search).
- Served but not aliased: 3 wave2 addresses for tools without a current panel.

## Limits

- Wave3 addresses for other build hashes were computed at deploy time and never committed, so Git history cannot list them.
