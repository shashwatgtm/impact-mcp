# Security fix report

12 December 2026

All five acceptance checks passed against untouched `main` at `ccb41e078ca3`. The runtime audit found 0 issues after the update. All 9 tools stayed byte identical. There were 0 new failures.

## Runtime versions

```text
Alerts    Package             Before     After
14        cross-spawn         7.0.6      7.1.1
9 to 13   hono                4.13.14    4.13.16
7 and 8   @hono/node-server   2.1.5      2.1.6
```

The audit flagged a high severity issue that still affects 7.1.0, so alert 14 uses 7.1.1. Only the version, download URL and integrity value changed in each of the three lockfile entries. Both clean installs contained the same 142 runtime packages.

## Audit

```text
npm audit             Before    After
Critical                   2        0
High                       0        0
Moderate                   5        3
Low                        0        0
Total                      7        3

Runtime only          Before    After
Critical                   1        0
High                       0        0
Moderate                   2        0
Total                      3        0
```

These are package counts. The full audit counted the package affected by alert 14 and its parent at their highest severity. The runtime audit excluded development dependencies.

## Full test suite

Both runs used `npm ci` and the full `npm test` command with Node 24.19.0 and npm 11.9.0. I matched each test by file, source location and name, then compared its result. All 7 failure messages also matched after removing the checkout path.

```text
Result                Before    After
Tests                   7236     7236
Passed                  7216     7216
Failed                     7        7
Skipped                   13       13
Cancelled                  0        0
```

There were 0 missing tests, 0 added tests and 0 changes in outcome. Both runs exited with code 1. No tests, fixtures or expected values changed.

## Function bundles and tool list

I bundled all three hosted functions with esbuild 0.28.2 targeting Node 22. I compared the package names and versions that contributed bytes to each bundle using the esbuild metadata. All three bundles also matched byte for byte. None of the three updated packages contributed code to these bundles.

```text
Function             Packages before    Packages after
api                               11                11
mcp                               12                12
usage-prune                        3                 3
External packages                  0                 0
```

The bundled server answered `tools/list` with HTTP 200 in both runs. The raw response was 32,250 bytes both times. A direct diff found 0 changed bytes. The source handler and compiled stdio server each matched their own baseline too. All 9 names, 9 descriptions and 9 input schemas matched in order across all three paths.

```text
Bundled tools/list SHA256
Before  1b897dac314323a9d02945c9f17e5ff99ad18a48810102aa57946a65980c6271
After   1b897dac314323a9d02945c9f17e5ff99ad18a48810102aa57946a65980c6271
```

## Build

Fresh `npm run build` runs passed before and after with both the default settings and the hosted release settings. The release build matched all 132 committed output files and the generated profile source on each checkout. All 132 default build files also matched their counterparts on main.

```text
HELIX_PROFILE=slice WAVE_PAYLOAD=meta WIDGET_UI_DOMAIN=on npm run build
```

## Seen, not touched

The full audit still exits with code 1 for 3 moderate findings in the development dependency tree. They affect the following packages.

```text
linkedom
css-select
css-what
```

One existing failure needs private fixtures that were unavailable. The other 6 concern saved tool definitions, descriptions or examples. The suite itself skipped the same 13 cases in both runs.

```text
Failure location                     Line
scripts/test-in-field.mjs                 1
tests/field-evals.test.mjs               59
tests/impact-anchor-context.test.mjs     41
tests/p1-regions-integration.test.mjs    15
tests/release-contract.test.mjs           9 and 16
tests/segment-message-protocol.test.mjs   7
```

The default build uses `current`. The committed release uses `slice`. On both checkouts this explains 3 differences in generated output files and 1 in the generated profile source when comparing the default build to the release. The release settings stayed unchanged.
