# Panel round 1 lean review: impact-mcp fix 2

Reviewed head: `e7de5c56b94bd577001ee3ff206032be7cbcec22` on `codex/impact-mcp-fix-2-20261224` (checked out and confirmed).
Base: `57f95c5b014b0858368a8f4c85ba99d28e28e18e`. One commit in range. Node v22.24.0. No code changed by this review.

## Verdict

NOT READY. One major finding: the existing server error log line was removed outside scope, which leaves internal errors invisible in the round meant to diagnose ChatGPT. It is a one line fix. Everything else checks out; three minors remain.

## Findings

1. **Major.** `netlify/functions/mcp.mjs:254`. Codex removed `console.error("mcp error:", error && error.message)` and left the catch empty. The prompt did not ask for this. Removing `error.message` does protect privacy, because a message can repeat caller input. But now a 500 from the transport, createServer or the SDK leaves no trace in the Netlify logs. This round exists to diagnose ChatGPT, so a silent 500 path is a real loss. Recommended replacement, holding no user data:
   ```js
   } catch (error) {
     try {
       const name = typeof error?.name === "string" && /^[A-Za-z]{1,40}$/.test(error.name) ? error.name : "Error";
       console.error("helix-mcp error " + JSON.stringify({ name }));
     } catch {}
     return rpcError(id, -32603, "Internal error while handling the request. Please try again.", 500);
   }
   ```
   This adds a second line only on a failed request. The test "exactly one line per parsed request" needs to allow it, or count `log` lines only.
2. **Minor.** `netlify/functions/mcp.mjs:93`. For resources/read, `uri` is caller text cut to 200 characters. This is within the prompt's rule, and ChatGPT and Claude only send `ui://` addresses taken from tools/list. A client could still put any text there. Suggest logging the uri only when it starts with `ui://helix` (or is a known panel address), and `"other"` otherwise. This is not a blocker: arguments, answers, IPs, user agents and session ids are never logged, and the test proves that with a marker.
3. **Minor.** WIDGET_HTML script, decoded line 1008 (`src/widget-document.ts:2`). `resultPayload` lost its fallback that drew `result.content` text as one generic section. This changes more than the four status texts. It is needed so S3 and S4 appear only in their own cases, and the S3 test catches it if reverted. But for any panel sharing WIDGET_HTML, a host that sends text content with no `_meta` and no `structuredContent` panel fields now shows S4 instead of drawing the text. The text stays in the conversation, and the slice profile serves only the Full Audit, so this is minor. It should be recorded as intended.
4. **Minor.** WIDGET_HTML script, decoded lines 1206 to 1211 and 1235. When `window.openai` exists but has no result yet (`toolOutput: null`), the view shows S2 at load. If ui/initialize then times out, S2 stays, not S1. S1 does show on a timeout when there are no globals (verified). This reads as intended ("unless another host signal"), because the globals are a host signal. Flagged only because the prompt says S1 also on the timeout, so the owner should confirm it.

## 1. Diff scope

Files changed: src/widget-layer.ts (v1 to v2), src/legacy-panel-addresses.ts (v1 appended, nothing removed), src/widget-document.ts (stamp, status texts, view script, script hash), src/build-profile.ts (generated buildHash only), dist (rebuilt), docs/WIDGET-V2-STAMP-PATCH-20261224.md, netlify/functions/mcp.mjs, and tests (new mcp-request-log.test.mjs, new panel-host-sim.test.mjs, wave2-widgets.test.mjs, fixtures/chain-existing-baseline.json, helpers/segment-handoff-inventory.mjs).

- scripts/check-panel-addresses is unchanged. It already reads `LEGACY_PANEL_ADDRESSES` from dist and every address tools/list advertises, so it covers all three addresses with no edit.
- dist: a fresh copy of the head tree, built with `HELIX_PROFILE=slice WIDGET_UI_DOMAIN=on node scripts/build-profile.mjs`, reproduces the committed dist and src/build-profile.ts byte for byte.
- src/build-profile.ts is a generated file (buildHash e79ce931e05f to 6ba0e1c3aaa5). In the slice profile no other tool has a panel, so no other address moves. The base was already committed as slice, despite the file's "must use current" comment. That predates this change.
- Out of scope: the removed error line (finding 1) and the removed content fallback in the view (finding 3).

## 2. Addresses and metadata

Checked against the base through the Netlify handler, on builds with WIDGET_UI_DOMAIN=on and with it unset:

- tools/list: impact_full_audit `_meta.ui.resourceUri` and `openai/outputTemplate` are both `ui://helix/impact-full-audit/v2.html`. With those two fields set aside, the tool equals the base deep-strict (`ui.visibility` `["model"]`, outputSchema, description and inputSchema included). The other 8 tools and the tool order equal the base.
- resources/read for v2, v1 and `ui://helix-wave3-6b8120611bee/impact_full_audit.html`: in both modes the HTML is byte identical (sha256 c81e7860...7297) and so is `_meta`. That `_meta` equals the base's in the same mode. With on, `ui.domain` and `openai/widgetDomain` are `https://impact.gtmhelix.com`; with it unset, both are absent, as in the base. HTML on versus unset: identical.
- No address removed: both base addresses (v1 and the wave3 alias) still resolve. resources/list now lists v2 in place of v1, and the wave2 test checks that the aliases stay unlisted.
- `scripts/check-panel-addresses http://localhost:8787/mcp` against a local server wrapping the handler: PASS v2, chains v1, wave3 alias, v1. Exit 0.
- The chain-existing-baseline fixture's new sha (0c30a825...) equals the sha of the head tool, and the old one equals the base tool. It only follows the address change.

## 3. View

Stamp `Helix Full Audit view v2 r1 (24 Dec 2026)` is a static `<p>` at the end of the footer, outside the hidden `<details>`, so it shows in every state, even before the script runs.

Status texts: S1 `Full Audit view loaded. The host has not connected.` (initial and on timeout), S2 `Connected to the host. Waiting for the tool result.`, S3 `Result received, but this view version cannot draw it. Read the tool response in the conversation.`, S4 `Result received without panel data. Read the tool response in the conversation.` The input error text is unchanged.

Every change in the view script compared with the base:
1. `resultPayload`: the content text fallback was removed; it returns null (finding 3).
2. New constants `waiting` and `unsupported`, and a `resultReceived` flag.
3. New `hasPanelFields(data)`: true if any of plainText, sections or positioningAudit is an own key.
4. New `showResult(result)`: isError gives the input error text; no panel fields in `_meta` or `structuredContent` gives S4; otherwise `render(resultPayload(result))` inside try/catch, and an exception gives S3.
5. `render(data, status = unsupported)`: the empty state now shows the given status in place of the old fixed "Waiting for a tool result. Run the linked tool in the conversation."
6. tool-input resets `resultReceived` and shows S2 (it was `render(null)`).
7. tool-result goes through `showResult` (it was inline isError handling with no try/catch).
8. The openai globals path became `readGlobals`: a result if `toolOutput != null` or the metadata has panel fields, else S2 if no result yet. At load, it is called if `window.openai` exists; otherwise the view renders S1.
9. On an initialize reply, S2 shows if no result has arrived.
10. On an initialize timeout or failure, the status stays as it is (it used to set "No host result received...").

Other panels: for a generic sections payload and for the real audit answer, the base and head HTML draw byte identical `#sections`, `#full` and title DOM. The section renderers are unchanged.

## 4. CSP

Recomputed from the decoded head HTML: script `sha256-StEs09PwaBWL46vRO4gqp+05js5qfjalxkpK88+Dm1M=` and style `sha256-tDf2XeeTgyN2DOdMC4OIh2EOpczv+1BWBUbJIalZ3uE=` match the single inline script and style exactly. Base and head policies differ only in the script hash; the style is unchanged.

docs/WIDGET-V2-STAMP-PATCH-20261224.md: I applied its diff with `patch` to the decoded base WIDGET_HTML, and the result is byte identical to the decoded head WIDGET_HTML. It states the decode and re-encode steps, and that only the script digest changes. That is enough to port into gtmhelix-tools-hub/shared/widget-template/build.mjs, which should recompute the hash rather than copy it. Its prose claims are true.

## 5. Log line

`logRequest` runs once, right after JSON parse succeeds and before the batch, notification and tools/call branches, so every parsed request logs exactly one line. Earlier exits (non-POST, oversize, bad JSON) log nothing. The fields:

- `method`: the value only if it is in a fixed set of protocol names, else `unknown`.
- `uri`: only for resources/read, and cut to 200 characters (finding 2).
- `tool`: only for tools/call when the name is in the declared tool map.
- `app`: from `appOf`, which maps the user agent to a fixed name (`other` or `none` as fallback).
- Never logged: arguments, answers, IP, the full user agent or session id. `JSON.stringify` prevents line injection.
- The whole function is in try/catch, so a logging failure cannot change the response (tested by making console.log throw).
- No other console call is on the hosted path; `src/index.ts` logs only in stdio main.
- I found no path that logs user data, so no blocker.
- The removed `console.error`: see finding 1 (major), with a fixed text replacement that logs `error.name` only.

## 6. Tests

`npm ci`, then `npm test` on Node v22.24.0:
- Head: tests 7705, pass 7679, fail 13, skipped 13.
- Base (same node_modules): tests 7696, pass 7670, fail 13, skipped 13.
- The 13 failures are the same test names at base and head, so they predate this change: scripts/test-in-field.mjs; "listed names, descriptions and complete schemas match the base commit"; C-IMP-03; 9 x "No region byte parity ... impact_anchor_market"; "draft inventory has nine tools ...".
- New: 2 request log tests and the "Full Audit served panel" suite with 7 subtests, all passing.

tests/panel-host-sim.test.mjs reads the HTML from resources/read v2 on a real createServer (dist), and calls impact_full_audit locally with the wave2 fixture arguments to get a real answer. It covers the stamp in every state, S1 before and after an unanswered handshake, S2, S3 in both payloads including a broken section, S4, the input error, the MCP Apps draw, and the ChatGPT globals draw with a timeout. Mutation check: I applied 9 single reverts to dist WIDGET_HTML (stamp, S1 initial text, S2 on init reply, content fallback, try/catch, old timeout text, S2 for empty globals, S4 branch, S2 on tool-input). Each made at least one subtest fail; unmutated, 0 fail.

Existing tests Codex changed. None of them asserted the replaced status texts, so none needed a status text change:
- tests/wave2-widgets.test.mjs: v1 to v2, and the alias loop now covers v1 and the wave3 alias, both unlisted. This follows the address change only.
- tests/fixtures/chain-existing-baseline.json: the impact_full_audit tool sha. Follows the address change only (verified).
- tests/helpers/segment-handoff-inventory.mjs: the expected audit address v1 to v2. Follows the address change only.

## 7. Independent host simulation

My own script, separate from the repo test. It loads the HTML served by the Netlify handler (resources/read v2) with linkedom and runs the inline script in node:vm, and gets a real impact_full_audit answer from a handler tools/call.
- MCP Apps: S1 at load; ui/initialize answered, then `ui/notifications/initialized` is sent and S2 shows; tool-input keeps S2; tool-result draws title "Impact Full Audit" and 4 sections (Draft positioning to test, What needs more detail, Your next action, Proof supplied), with an empty status and the stamp visible.
- window.openai with the answer at load: the same 4 sections; still drawn after the init timeout.
- window.openai `{toolOutput: null}`: S2, then `openai:set_globals` with the answer draws the same 4 sections.
- window.openai with toolOutput only and no toolResponseMetadata: S3 (the base also failed to draw here; it now shows a clear status).
- Handshake never answered: S1 remains after the timeout, with the stamp visible.

## 8. House rules

In every added line (src outside dist, docs, tests, mcp.mjs, the decoded WIDGET_HTML diff and the commit message) there is no en or em dash, no ' - ' used as a dash and no exclamation mark in visible text. The stamp date matches the patch date. I found no invented fact in the doc or the status texts.
