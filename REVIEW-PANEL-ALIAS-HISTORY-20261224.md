# Review: panel alias history, impact-mcp (24 Dec 2026)

**Verdict: NOT READY** (0 blockers, 1 major, 2 minors, 4 info)

Read only review for Watcher T. No code, test or existing branch was changed. This file is the only addition. This repository is public: no key, token or password appears here.

## Commits checked

- Head: `claude/impact-panel-alias-history-20261224` at d8d8c920c26db10c16eced2ccdfa2286f51bdbd4 (remote head confirmed with `git ls-remote`).
- Base (live panel commit): 9d8fa514e930736f30aced24c65bb6a351796711, an ancestor of the head. Two commits between them: 9111472 (history and test), d8d8c92 (aliases and dist).
- Node v22.24.0, npm 10.9.9. Clean detached worktrees at base and head, `npm ci` exit 0 in both.

## Summary of checks

1. History: the four new aliases (including the required `ui://helix-wave3-36c31f41269e/impact_full_audit.html`) and the two existing ones all now draw the v2 panel. The 3 wave2 addresses for tools with no panel today stay un-aliased (resources/read returns -32602 for each at the head); `impact_build_segment_message` keeps `ui://helix/results/chains/v1.html` and was never a widget tool. But the `git log -S "ui://"` method cannot see wave3 addresses whose hash was computed at build time, and 35 such addresses for `impact_full_audit` are not aliased (MAJOR, table below). The same analysis proves the 36c31f41269e alias was served: it is the computed slice hash of main commit 04c7607599 (1 Nov).
2. Every alias returns the current v2 view, byte equal text and `_meta`, mime `text/html;profile=mcp-app`, through resources/read. The alias test fails at the base for each of the 4 new aliases and passes at the head.
3. tools/list byte identical at base and head. Live connector: equal JSON (same 9 tools, order, names, descriptions, input schemas and `_meta` panel addresses), but not byte identical because of key order (info, same at base). Every v2 address and its content unchanged (`ui://helix/impact-full-audit/v2.html` and `ui://helix/results/chains/v1.html`). Diff stat lists only the history file, the alias list file and its dist outputs, the test, and `src/build-profile.ts` plus `dist/build-profile.js`.
4. `npm test`: 13 failing at base and 13 at head, the same 13 names; head adds 7 tests, all passing.
5. (a) The build-profile line is only the build stamp (finding 4). (b) `npm run check:current-dist` fails at base and head alike. Production is built fresh from source by Netlify (finding 2); the committed slice dist is byte identical to a fresh slice build at both commits, so the alias change is in the committed dist and in what Netlify will build.
6. Retest requests below.
7. Secrets: no key or token shaped string in the diff or the new files (the only pattern hits are the 40 hex commit ids on PANEL-ALIAS-HISTORY.md:4).

## Findings

| # | Severity | File and line | Finding | Evidence (command and result) |
|---|---|---|---|---|
| 1 | MAJOR | src/legacy-panel-addresses.ts:2 to 11; PANEL-ALIAS-HISTORY.md:49 (Limits) and :21 | Served address set is incomplete. From 1 Nov to 6 Nov, `src/widget-layer.ts` on main built the Full Audit address as `ui://helix-wave3-${BUILD_PROFILE.buildHash}/impact_full_audit.html`, and Netlify builds every deploy fresh with the slice profile (production served 88383ada2f02 on 4 Nov). `scripts/build-profile.mjs` computes the hash as sha256 of [profile, payload, domainEnabled, every src/*.ts except build-profile.ts], so each main commit's production address is reproducible. All three wave3 aliases (36c31f41269e from 04c7607599, 88383ada2f02 from 768b310835, 6b8120611bee from f0703a02b3) are exactly such computed hashes, which proves hosts cached this class. 35 other candidate addresses (table below) are neither aliased nor listed. The Limits note ("never committed, so Git history cannot list them") is wrong, and row 21 ("not found") can now cite 04c7607599. Which of the 35 were actually deployed needs the Netlify deploy list for 1 to 6 Nov or the `helix-mcp` resources/read log; aliasing all 35 is harmless (an alias never served is at most a minor). | `node hashes.mjs` (formula of scripts/build-profile.mjs, run over `git log origin/main -- src`): 38 main commits in the unpinned window, 38 distinct slice hashes, 3 aliased, 35 missing. Formula check: on 34 main commits with a committed slice dist the computed hash equals the committed stamp on 29; the other 5 carry another commit's stamp (dist not rebuilt). Live baseline: `curl resources/read` on the 4 new aliases returns -32602 today. |
| 2 | minor (old, carry to IMPACT r2) | dist/ (whole), scripts/check-current-dist.mjs:5 | `npm run check:current-dist` fails at base 9d8fa514 and at the head alike, because the committed dist is a slice build (`profile: "slice"`) and the check rebuilds with `HELIX_PROFILE=current`. Production does not ship the committed dist: `netlify.toml` runs `npm run build` with `HELIX_PROFILE=slice`, `WAVE_PAYLOAD=meta`, `WIDGET_UI_DOMAIN=on`, and `netlify/functions/mcp.mjs` imports the freshly built `../../dist`. No deploy script uploads dist (`.github/workflows` hold only field-evals and release-tools-verification). Live therefore follows source. The committed slice dist equals a fresh slice build byte for byte at base and head, so the alias change is in it too. | `npm run check:current-dist`: exit 1 at both, "Committed current build differs: dist/build-profile.d.ts.map". `HELIX_PROFILE=slice WAVE_PAYLOAD=meta WIDGET_UI_DOMAIN=on node scripts/build-profile.mjs` then `git status --porcelain`: 0 changed files at base and head. Live initialize returns `instructions`, which only non current profiles send (`src/index.ts:4021`). |
| 3 | minor (old) | README.md:270 | README says Full Audit advertises `ui://helix/impact-full-audit/v1.html`; tools/list advertises v2. Unchanged by this branch. | `sed -n 270p README.md`; tools/list `_meta.ui.resourceUri` = `ui://helix/impact-full-audit/v2.html`. |
| 4 | info | src/build-profile.ts:2, dist/build-profile.js:5 | The one line change in each file is only the build stamp, 6ba0e1c3aaa5 to 3a6a6182285d; profile, payload and domainEnabled are unchanged (slice, meta, true). The new stamp is exactly the fresh slice hash of the head source. Every use of `buildHash` in src is `src/widget-layer.ts:21`, the address for widget tools other than `impact_full_audit`; in the slice profile `attachWidgets` selects only `impact_full_audit` (`src/widget-layer.ts:24`), whose address is the fixed v2 string (`:19 to 20`). So the stamp reaches no output and changes no profile behaviour. Other `BUILD_PROFILE` reads (`src/index.ts:4021, 4024, 4079`, `src/conversation-guidance.ts:13`, `src/widget-layer.ts:24, 38, 69, 101, 107`) use profile, payload and domainEnabled only. | `git diff 9d8fa514 d8d8c920 -- src/build-profile.ts dist/build-profile.js`; `grep -rn -e buildHash -e BUILD_PROFILE src`; tools/list and every resources/read byte identical at base and head. |
| 5 | info | tests (suite) | Old failures confirmed: 13 at base, 13 at head, identical names. | `npm test`: base tests 7707 pass 7681 fail 13 skipped 13; head tests 7714 pass 7688 fail 13 skipped 13; `comm` of failing names: empty both ways. |
| 6 | info | live https://impact.gtmhelix.com/mcp | tools/list from live equals local as JSON, but key order differs in `impact_build_segment_message.inputSchema` and `impact_full_audit.outputSchema`, so not byte identical. Same at base, so not from this change. | initialize returned serverInfo impact-mcp 2.2.28; names+descriptions+inputSchema+`_meta` key sorted equal true, raw equal false. |
| 7 | info | PANEL-ALIAS-HISTORY.md | Every address the `-S` and `-G` searches find is listed correctly. | `git log -p -S "ui://" --all` (20 commits) and `-G` (25 commits): same concrete address set as the file. |

## Missing candidate addresses (finding 1)

Main commit, date, address served if that commit was deployed (slice profile):

| Commit | Date | Address |
|---|---|---|
| c6a9023d07 | 2026-11-01 | `ui://helix-wave3-f3bc2ea9507c/impact_full_audit.html` |
| 434fd431a8 | 2026-11-01 | `ui://helix-wave3-9f6a9279146e/impact_full_audit.html` |
| c95925512a | 2026-11-01 | `ui://helix-wave3-4e87300a8020/impact_full_audit.html` |
| a0bd6e0390 | 2026-11-01 | `ui://helix-wave3-5bf6866e5e0e/impact_full_audit.html` |
| da135185a9 | 2026-11-01 | `ui://helix-wave3-4abec868141c/impact_full_audit.html` |
| 36cfaf8222 | 2026-11-01 | `ui://helix-wave3-4317b7f1c9ac/impact_full_audit.html` |
| 5e84d27a8f | 2026-11-01 | `ui://helix-wave3-97f6bceee518/impact_full_audit.html` |
| c08987995b | 2026-11-01 | `ui://helix-wave3-68d18aa7ccc1/impact_full_audit.html` |
| 26a6276181 | 2026-11-01 | `ui://helix-wave3-f166d12d8c05/impact_full_audit.html` |
| 19fa9697df | 2026-11-01 | `ui://helix-wave3-f6670d48869c/impact_full_audit.html` |
| 02908471d7 | 2026-11-01 | `ui://helix-wave3-34cf493f5fdb/impact_full_audit.html` |
| 3337d24068 | 2026-11-01 | `ui://helix-wave3-689fec1b078a/impact_full_audit.html` |
| 198b8c374e | 2026-11-01 | `ui://helix-wave3-3e47ac2ed07e/impact_full_audit.html` |
| 51c73631f8 | 2026-11-02 | `ui://helix-wave3-a1ad7b57e811/impact_full_audit.html` |
| ec9b619867 | 2026-11-02 | `ui://helix-wave3-07b8f8a6b5b2/impact_full_audit.html` |
| 691abd8160 | 2026-11-02 | `ui://helix-wave3-948e61c21063/impact_full_audit.html` |
| 19c746d27f | 2026-11-02 | `ui://helix-wave3-c1cbb67b2ebc/impact_full_audit.html` |
| 59c60ef470 | 2026-11-02 | `ui://helix-wave3-f977232c64e3/impact_full_audit.html` |
| 78be084e8b | 2026-11-02 | `ui://helix-wave3-16fbca4383a0/impact_full_audit.html` |
| f807a2286b | 2026-11-02 | `ui://helix-wave3-0a772f691b29/impact_full_audit.html` |
| b6452f9e26 | 2026-11-02 | `ui://helix-wave3-9bd9bd93aacb/impact_full_audit.html` |
| 90a45cedd9 | 2026-11-03 | `ui://helix-wave3-a5c6b2e273e8/impact_full_audit.html` |
| 0f9ab3087c | 2026-11-03 | `ui://helix-wave3-e41378d5e225/impact_full_audit.html` |
| 6d242df61c | 2026-11-03 | `ui://helix-wave3-aae311ce556f/impact_full_audit.html` |
| ae183052a8 | 2026-11-03 | `ui://helix-wave3-6ee51003e70b/impact_full_audit.html` |
| 1650120d01 | 2026-11-03 | `ui://helix-wave3-bd2812e07307/impact_full_audit.html` |
| ebf77b30f2 | 2026-11-03 | `ui://helix-wave3-0be743bf452a/impact_full_audit.html` |
| a568cbfecf | 2026-11-03 | `ui://helix-wave3-03c8d930c730/impact_full_audit.html` |
| cbd033029c | 2026-11-03 | `ui://helix-wave3-a5d12947969c/impact_full_audit.html` |
| fd11f8bc34 | 2026-11-03 | `ui://helix-wave3-87478461a36e/impact_full_audit.html` |
| fe04632583 | 2026-11-03 | `ui://helix-wave3-f78bee253e93/impact_full_audit.html` |
| 103970fc1d | 2026-11-03 | `ui://helix-wave3-cf598a288448/impact_full_audit.html` |
| 516776eff3 | 2026-11-05 | `ui://helix-wave3-5a7edf9c1c9d/impact_full_audit.html` |
| 93c56da8f4 | 2026-11-06 | `ui://helix-wave3-0894973c98e4/impact_full_audit.html` |
| 57f95c5b01 | 2026-12-23 | `ui://helix-wave3-e79ce931e05f/impact_full_audit.html` |

Already aliased members of the same class: 36c31f41269e (04c7607599, 2026-11-01); 88383ada2f02 (768b310835, 2026-11-01); 6b8120611bee (f0703a02b3, 2026-11-02); 

## Retest after deploy

The server is stateless; one POST per address. Expect `result.contents[0].mimeType` `text/html;profile=mcp-app` and `uri` equal to the alias. Before deploy the 4 new ones return error -32602.

```
for u in ui://helix/positioning/v1.html ui://helix-wave2/impact_full_audit.html ui://helix-wave3-88383ada2f02/impact_full_audit.html ui://helix-wave3-36c31f41269e/impact_full_audit.html ui://helix-wave3-6b8120611bee/impact_full_audit.html ui://helix/impact-full-audit/v1.html ui://helix/impact-full-audit/v2.html; do
  curl -sS -X POST https://impact.gtmhelix.com/mcp \
    -H 'content-type: application/json' -H 'accept: application/json, text/event-stream' \
    -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"resources/read\",\"params\":{\"uri\":\"$u\"}}" \
    | head -c 200; echo
done
```

Server log line per request (Netlify function log, `netlify/functions/mcp.mjs:104`):

```
helix-mcp {"method":"resources/read","uri":"ui://helix/positioning/v1.html","app":"none"}
```

To settle finding 1, search the function log for `"method":"resources/read","uri":"ui://helix-wave3-` and alias every hash that appears, or alias all 35 candidates.
