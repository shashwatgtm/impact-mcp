# Full Audit view v2 r1

24 Dec 2026

This patch applies to the decoded value of `WIDGET_HTML` in `src/widget-document.ts` at `57f95c5b014b0858368a8f4c85ba99d28e28e18e`. The source stores the HTML as one JSON string. Decode it before applying the diff, then serialize it with `JSON.stringify`. The shared generator in `gtmhelix-tools-hub/shared/widget-template/build.mjs` is unchanged. Preserve these edits when regenerating the view.

The footer stays visible even before the script runs. A late initialization reply or timeout leaves any result or input error in place. Only the script digest changes in the policy. The style bytes are unchanged.

```diff
--- a/widget.html
+++ b/widget.html
@@ -1 +1 @@
-<!doctype html><html lang="en"><head><meta name="googlebot-news" content="noindex"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-IbvJI+1r7z3rbqLSjC1sqS6DrSDTCmTYsgO7rD7dwJc='; style-src 'sha256-tDf2XeeTgyN2DOdMC4OIh2EOpczv+1BWBUbJIalZ3uE='; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'"><title>Helix GTM Consulting result</title><style>@font-face {
+<!doctype html><html lang="en"><head><meta name="googlebot-news" content="noindex"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-StEs09PwaBWL46vRO4gqp+05js5qfjalxkpK88+Dm1M='; style-src 'sha256-tDf2XeeTgyN2DOdMC4OIh2EOpczv+1BWBUbJIalZ3uE='; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'"><title>Helix GTM Consulting result</title><style>@font-face {
@@ -332 +332 @@
-</style></head><body><header><p>Helix GTM Consulting</p><h1 id="title">Tool result</h1></header><main id="sections"></main><p id="status" role="status">Waiting for a tool result.</p><section id="viewer-controls"><div class="controls"><div><label for="filter">Find a section</label><input id="filter" type="search" maxlength="200" autocomplete="off"></div><button type="button" id="clear-filter">Clear search</button><button type="button" id="full-toggle" aria-expanded="false" aria-controls="full">Show full text</button></div><p id="filter-status" aria-live="polite"></p></section><div id="full" hidden tabindex="0"></div><footer><p>The full text preserves the tool response. Table values are displayed without recalculation.</p><details hidden><summary>Font notices</summary><pre>Copyright 2018 The Fraunces Project Authors (https://github.com/undercasetype/Fraunces)
+</style></head><body><header><p>Helix GTM Consulting</p><h1 id="title">Tool result</h1></header><main id="sections"></main><p id="status" role="status">Full Audit view loaded. The host has not connected.</p><section id="viewer-controls"><div class="controls"><div><label for="filter">Find a section</label><input id="filter" type="search" maxlength="200" autocomplete="off"></div><button type="button" id="clear-filter">Clear search</button><button type="button" id="full-toggle" aria-expanded="false" aria-controls="full">Show full text</button></div><p id="filter-status" aria-live="polite"></p></section><div id="full" hidden tabindex="0"></div><footer><p>The full text preserves the tool response. Table values are displayed without recalculation.</p><details hidden><summary>Font notices</summary><pre>Copyright 2018 The Fraunces Project Authors (https://github.com/undercasetype/Fraunces)
@@ -520 +520 @@
-</pre></details></footer><script>(() => {
+</pre></details><p>Helix Full Audit view v2 r1 (24 Dec 2026)</p></footer><script>(() => {
@@ -1008,3 +1008 @@
-    const text = result.content?.filter(part => part.type === 'text').map(part => part.text).join('\n');
-    // A host may omit component metadata. The original source text still carries every result.
-    return typeof text === 'string' ? {title: full.title ?? 'Tool result', plainText: text, sections: [{heading: 'Tool result', body: text, tables: []}]} : null;
+    return null;
@@ -1033 +1031,24 @@
-  function render(data) {
+  const waiting = "Connected to the host. Waiting for the tool result.";
+  const unsupported = "Result received, but this view version cannot draw it. Read the tool response in the conversation.";
+  let resultReceived = false;
+  function hasPanelFields(data) {
+    return ["plainText", "sections", "positioningAudit"].some(
+      (key) => Object.prototype.hasOwnProperty.call(data ?? {}, key),
+    );
+  }
+  function showResult(result) {
+    resultReceived = true;
+    if (result?.isError) {
+      render(null, "The tool reported an input error. Review its text response and correct the inputs.");
+    } else if (!hasPanelFields(result?._meta) && !hasPanelFields(result?.structuredContent)) {
+      render(null, "Result received without panel data. Read the tool response in the conversation.");
+    } else {
+      try {
+        render(resultPayload(result));
+      } catch {
+        // A different panel format can also fail inside a section renderer.
+        render(null);
+      }
+    }
+  }
+  function render(data, status = unsupported) {
@@ -1040,2 +1061 @@
-      $("status").textContent =
-        "Waiting for a tool result. Run the linked tool in the conversation.";
+      $("status").textContent = status;
@@ -1162,9 +1182,4 @@
-      render(null);
-    }
-    if (message.method === "ui/notifications/tool-result") {
-      if (message.params?.isError) {
-        render(null);
-        $("status").textContent =
-          "The tool reported an input error. Review its text response and correct the inputs.";
-      } else render(resultPayload(message.params));
-    }
+      resultReceived = false;
+      render(null, waiting);
+    }
+    if (message.method === "ui/notifications/tool-result") showResult(message.params);
@@ -1188,8 +1203,10 @@
-  window.addEventListener("openai:set_globals", (event) => {
-    const globals = event.detail?.globals;
-    if (globals && Object.prototype.hasOwnProperty.call(globals, "toolOutput"))
-      render(resultPayload({structuredContent: globals.toolOutput, _meta: globals.toolResponseMetadata}));
-  });
-  if (window.openai?.toolOutput)
-    render(resultPayload({structuredContent: window.openai.toolOutput, _meta: window.openai.toolResponseMetadata}));
-  else render(null);
+  function readGlobals(globals) {
+    if (globals?.toolOutput != null || hasPanelFields(globals?.toolResponseMetadata)) {
+      showResult({structuredContent: globals.toolOutput, _meta: globals.toolResponseMetadata});
+    } else if (!resultReceived && globals) {
+      render(null, waiting);
+    }
+  }
+  window.addEventListener("openai:set_globals", (event) => readGlobals(event.detail?.globals));
+  if (window.openai) readGlobals(window.openai);
+  else render(null, $("status").textContent);
@@ -1204,0 +1222 @@
+        if (!resultReceived) $("status").textContent = waiting;
@@ -1217,3 +1235 @@
-        if (!payload)
-          $("status").textContent =
-            "No host result received. The tool text remains available in the conversation.";
+        // Keep the initial status unless another host signal or result has arrived.
```

## Decisions recorded after the Opus review (24 Dec 2026)

- The content text fallback in `resultPayload` is removed on purpose. Without it, S3 and S4 each appear only in their own case: a host that sends text content with no `_meta` and no `structuredContent` panel fields now shows S4 instead of drawing that text as one generic section. The text stays in the conversation, and the slice profile serves only the Full Audit panel. Port this to the hub template as intended, not as a regression.
- When `window.openai` exists but has no result yet (`toolOutput: null`), the view shows S2 at load and keeps S2 if `ui/initialize` then times out. The ChatGPT globals are a host signal, so "Connected to the host" is true there. S1 stays for the case with no globals and no handshake reply, including after the timeout.
- The request handler's error line is back as a fixed text line (`netlify/lib/error-log.mjs`): the error class, a code only when it looks like a protocol or system code, and the route. Never the message, the stack, the input or the answer.
- The `resources/read` address is logged only when it matches `ui://` followed by letters, digits, dots, slashes, hyphens and underscores, capped at 200 characters; anything else logs `invalid`.
