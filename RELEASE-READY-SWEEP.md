# Site sweep release check

**READY** for the site sweep on 12 December 2026. The release introduced 0 new test failures and left the tool list unchanged. The wider suite still has 13 existing failures.

## Release base and output

I started at `b1f02b8f`. All 59 files checked on the live host matched that commit byte for byte. They include all 4 directly served pages with edits, the text guide, the sitemap and 53 other files. The comparison used HTTP responses with compression removed.

The sweep at `46583c32` shared that base. Commit `1c06d435` applies the 5 HTML edits and 1 text guide edit. Its public tree matches the original sweep exactly. Commit `14de1224` adds a dark stylesheet and its link on the connection page to meet the contrast requirement. All 7 changed public files use LF. No test, dependency, function or redirect rule changed.

Both builds passed with the locked dependencies and Node 24.19.0. I ran `npm run build` with `HELIX_PROFILE=slice`, `WAVE_PAYLOAD=meta` and `WIDGET_UI_DOMAIN=on`. The tracked publish folder is `public/` with 86 files. The release public tree is `25e77e1149cae26f1e63d2f0687f475d04912a88`. All 136 compiled files in `dist/` matched between the two fresh builds.

Both fresh builds generated profile hash `dd01f3595b58` where the synced commit stores `2fd08d2b92d6`. This affects the generated profile source, compiled profile and its source map equally on both builds. The hosted profile uses a fixed widget version. Commit `79a4d326` records those 3 generated files separately. A second release build left 0 differences in the profile, compiled files or published files.

I sent `tools/list` with request ID 1 to the live endpoint and to each local function. All 3 returned HTTP 200, 9 tools and 32,573 bytes. The complete response was identical in all 3 cases.

SHA256 `186b96a1dc0d575b2ff5e2506facede0413d77a74242f1280b129bfbfacf9b3c`

## Page checks

1. All 11 sitemap addresses stayed the same. Each returned 200 directly with 1 matching canonical. All 4 pages served directly by this host kept their correct canonical.
2. Redirecting destinations counted once per served page fell from 45 to 0. All 46 new page and destination pairs returned 200 directly. Text guide redirects fell from 1 to 0. Changed fragments resolved.
3. All 52 distinct source addresses in the redirect rules returned 301 to the expected first destination. This includes the old host. The documentation route still leads to the main site, where the final page returned 200 with its own canonical.
4. Reading answer markup as HTML, exact FAQ matches rose from 6 to 11 of 11. Setup answers stayed at 5 of 5. The local documentation copy improved from 4 to 5 of 5. The 4 setup steps matched in order, up from 0. All 5 local page authors matched the visible byline, up from 0.
5. All 3 FAQ descriptions now state 9 tools, up from 0. The terms and documentation distinguish 8 tools with web forms from 9 through MCP. The local documentation opens with both connection methods.

## Browser checks

The capture record is `release-sweep/screens.csv`. The 44 full size screenshots are in the shared workspace at `/workspace/work/views/impact.zip`.

I compared full page screenshots in light and dark modes at 375 and 1440 pixels. The 20 live views and 20 build views reached 200. The 4 documentation pairs and 2 light connection pairs were identical. The 2 dark connection pairs changed only in the diagrams. The other 12 pairs reflected text changes to the FAQ, privacy and terms pages. At 375 pixels the FAQ became 28 pixels shorter. Privacy grew by 54 pixels and terms grew by 81 pixels. I also checked the 4 views of the edited documentation copy directly.

Across all 44 views there were 0 console errors, 0 missing images and 0 pages wider than the viewport. The browser blocked outbound writes. Dark contrast checks with axe 4.14.1 found 0 violations in 10 live views and 0 in 10 build views. Passed text checks rose from 1,898 to 1,902. Each side had 261 inconclusive checks. The 2 extra dark views of the local documentation copy had 888 passes, 113 inconclusive checks and 0 violations. Inconclusive checks do not count as passes.

The automated contrast test left diagram text unclassified. Measuring 36 SVG labels at each width exposed 12 failed checks out of 72. The lowest contrast was 1.12 to 1. The connection page now uses the dark theme colors for the diagram backgrounds and text. The same 72 checks found 0 failures and a minimum of 5.74 to 1. I also checked 72 text samples at the top of the 4 served pages and 24 in the local documentation. The minimum contrast was 9.58 to 1. Scrolling 87 mobile table cells into view gave a minimum of 13.24 to 1.

## Test results

I ran `npm test` with 1 worker on each build. On both builds, 7,636 of 7,662 tests passed. The same 13 failed and the same 13 were skipped by conditions already in the suite. There were 0 new failures and 0 changed results. I matched the cases by file, location and test name.

The 13 failures on each side comprise 1 missing private field fixture check, 1 saved tool contract check, 1 input description check, 9 checks against saved regional results and 1 inventory and answer comparison. I changed 0 assertions or reference values.

The full release run began before the final dark stylesheet change. No test reads that stylesheet or the connection page. I rebuilt the final files in a separate clean export and reran both test files that read the published site. All 16 checks passed on the base and all 16 passed again on the final output. The compiled files, tool response and page markup checks also passed again.

## Risks

The private field checks require fixtures absent from this workspace. The existing inventory and reference checks also need separate review. These failures remain open for a broader release decision. The verdict covers only the requested sweep against the live base.

## Seen, not touched

The main site serves the public documentation. Its separate patch remains outside this branch. Changing the connector copy alone will leave that destination unchanged.

The synced entry point retains its original line endings under the repository attributes. The branch adds no carriage returns. The repository reported 4 existing dependency alerts, including 1 critical alert. No dependency change was in scope.
