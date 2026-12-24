# Panel round 1 recheck: impact-mcp fix 2

Reviewed head: `9d8fa514e930736f30aced24c65bb6a351796711` on `codex/impact-mcp-fix-2-20261224` (checked out and confirmed).
Range: `e7de5c56b94bd577001ee3ff206032be7cbcec22..HEAD`, one commit. Node v22.24.0. No code changed by this recheck.
Earlier review: T-201, `REVIEW-PANEL-ROUND1-IMPACT.md` on `claude/panel-round1-impact-review-20261224`.

## Verdict

READY WITH MINORS. The major and m2 from T-201 are closed. The new error line and address rule hold no user data, and a test fails when either fix is reverted. Two minor test gaps remain; neither changes behaviour.

## Findings

1. **Minor.** `tests/mcp-request-log.test.mjs:53`. No test proves that a logging failure leaves the 500 response unchanged. With the try/catch removed from `netlify/lib/error-log.mjs:5` and `console.error` made to throw, the handler throws instead of answering, yet all 4 tests in the file still pass. The code at head is correct: with `console.error` throwing, the handler still returns 500 (checked with a scratch script). Suggest one case that makes `console.error` throw and asserts status 500.
2. **Minor.** `tests/mcp-request-log.test.mjs:78`. The 200 character cap in `loggableUri` (`netlify/functions/mcp.mjs:93`) is not tested. Removing `.slice(0, 200)` leaves all tests passing, because the only long address in the tests is not `ui://` and now logs `invalid`. Suggest one valid `ui://` address over 200 characters, expected cut to 200.

## 1. Diff scope

Files changed: `docs/WIDGET-V2-STAMP-PATCH-20261224.md` (7 lines appended), `netlify/functions/mcp.mjs` (+11, -3), `netlify/lib/error-log.mjs` (new, 13 lines), `tests/mcp-request-log.test.mjs` (+42, -1). All four are in the allowed set.

- `mcp.mjs`: the `logError` import, the `LOGGABLE_URI` pattern with `loggableUri`, its use in `logRequest`, and `catch (error) { logError(error, "mcp"); ... }`. Nothing else.
- The doc change is one appended section, "Decisions recorded after the Opus review (24 Dec 2026)". No earlier line changed.
- No src or dist file changed. No other file changed. No scope finding.

## 2. Earlier findings (T-201)

- **Major (removed error line): closed.** `netlify/functions/mcp.mjs:261-263` now calls `logError(error, "mcp")` before the same 500 answer. `logError` writes one fixed line with the class, a checked code and the route, and never the message (section 3). A 500 from the handler now leaves a trace in the logs.
- **m2 (free text in the logged uri): closed.** `logRequest` now logs the address only through `loggableUri` (section 4). Free text, newlines, other schemes and non strings log `invalid`.
- **m3 (content fallback removed): reason true and acceptable.** The doc says a host sending text content with no `_meta` and no `structuredContent` panel fields now shows S4. In `src/widget-document.ts`, `showResult` gives S4 when neither `result._meta` nor `result.structuredContent` has `plainText`, `sections` or `positioningAudit`, and `resultPayload` no longer reads `content`. That is exactly the stated behaviour. The text stays in the conversation, the slice profile serves only the Full Audit panel, and T-201 confirmed the S3 test fails if the fallback is restored. Recording it as intended for the hub port is acceptable.
- **m4 (S2 kept after a timeout with empty ChatGPT globals): reason true and acceptable.** `readGlobals(globals)` shows S2 when `window.openai` exists with no result; the initialize failure and timeout path no longer touches the status; with no `window.openai` the view keeps S1. So S2 stays after a timeout only when the globals exist, and S1 stays when there are no globals and no handshake reply. The globals do mean a host is present, so "Connected to the host" is true there. Acceptable.

## 3. Error line

`netlify/lib/error-log.mjs`:
- `class`: `error.name` only if it is a string of 1 to 40 ASCII letters, else `Error`.
- `code`: only if `Number.isInteger(code)` or a string matching `^[A-Z0-9_]{1,40}$`, else left out (`JSON.stringify` drops undefined).
- `route`: the fixed `"mcp"` passed by the handler.
- Output: `console.error("helix-mcp error " + JSON.stringify({ class, code, route }))`. One call, one line; `JSON.stringify` escapes any newline.
- Never logged: the message, stack, input, answer, IP address, user agent or session id. The function does not receive the request at all.
- The whole body is in try/catch, so a getter that throws or a broken console cannot escape. The handler's only `logError` call is in the outer catch, which wraps everything after the method check, and nothing else on the hosted path calls `console.error`. So an exception gives exactly one error line (plus the normal request `log` line if parsing already succeeded).
- Checked directly: with `console.error` replaced by a function that throws and a request body stream that errors, the handler returns status 500.
- The new test sends a body stream that errors with a marker in the message and user agent, and calls `logError` with a marker in the message, the code, the name, and a lower case code with a space. It asserts the exact 4 lines and that the marker appears nowhere.
- No path logs user data. No blocker.

## 4. Address rule

`LOGGABLE_URI = /^ui:\/\/[A-Za-z0-9._\/-]+$/` with no `m` flag, so `$` matches only at the end of the string and a newline anywhere fails. `loggableUri` returns `value.slice(0, 200)` for a matching string, else `invalid`. It runs only for `resources/read`.

- `ui://helix-wave3-6b8120611bee/impact_full_audit.html` matches and logs as sent (tested; the read also still resolves).
- Free text with a space, a newline, `https://`, empty string, the number 42 and a missing `uri` each log `invalid` (tested, 6 cases).
- The existing test's expectation changed from `'x'.repeat(200)` to `'invalid'`. Its input `'x'.repeat(200) + marker` has no `ui://` prefix, so under the new rule it must log `invalid`. The change only follows the rule; the input is unchanged.
- The cap is in the code but untested (finding 2).

## 5. Tests

`npm ci`, then `npm test` on Node v22.24.0: tests 7707, pass 7681, fail 13, skipped 13 (T-201 head: 7705 tests; the 2 new tests account for the difference).

The 13 failures are the same names T-201 found failing at base `57f95c5b`: scripts/test-in-field.mjs; "listed names, descriptions and complete schemas match the base commit"; C-IMP-03; 9 x "No region byte parity and three runs: impact_anchor_market"; "draft inventory has nine tools ...". No failure beyond those.

With `WIDGET_UI_DOMAIN=on`, `resources/read` for `ui://helix/impact-full-audit/v2.html` through the Netlify handler returns `text/html;profile=mcp-app` with sha256 `c81e786009c88248c2e520f36c89f7c37571177704358b148a07285fd9d87297`. Its `_meta` (including `ui.domain` and `openai/widgetDomain` `https://impact.gtmhelix.com`) is byte identical to the same read at `e7de5c56`.

Mutation checks in a scratch worktree, running `tests/mcp-request-log.test.mjs`:
- Error line removed from the catch: "an internal error logs one fixed line ..." fails.
- Address rule reverted to the old `typeof uri === "string" ? uri.slice(0, 200)`: "log exactly one safe line per parsed request" and "a resources/read address is logged only in address form" fail.
- Name check removed from `logError`: the error line test fails.
- `.slice(0, 200)` removed: nothing fails (finding 2).
- try/catch removed from `logError`: nothing fails (finding 1).

## 6. House rules

Every added line in the diff and the commit message: no en or em dash, no ' - ' used as a dash, and no exclamation mark in visible text (the only `!` are JavaScript negations in two test asserts). The doc's new section matches the code as checked in sections 2 to 4. I found no invented fact.
