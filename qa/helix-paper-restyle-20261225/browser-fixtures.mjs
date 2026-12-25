// Read the registered HTML and use the same fixtures as the renderer tests.
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const load = file => import(pathToFileURL(resolve(file)));
const { createServer } = await load("dist/index.js");
const { BUILD_PROFILE } = await load("dist/build-profile.js");
const { inputs, message, audit, segment } = await load("tests/hardening-20261224/examples.mjs");
const output = {};
// This process is isolated. Select the extra widget registrations as in renderers.test.mjs.
for (const profile of ["slice", "wave"]) {
  BUILD_PROFILE.profile = profile;
  const server = createServer();
  const invoke = (method, params = {}) =>
    server._requestHandlers.get(method)({ method, params }, {});
  try {
    for (const tool of (await invoke("tools/list")).tools) {
      const uri = tool._meta?.ui?.resourceUri;
      const name = tool.name;
      if (!uri || output[name]) continue;
      const [resource] = (await invoke("resources/read", { uri })).contents;
      assert.equal(resource.uri, uri);
      async function add(suffix, args) {
        const result = await invoke("tools/call", { name, arguments: args });
        assert(!result.isError);
        output[name + suffix] = {
          html: resource.text,
          globals: { toolOutput: result.structuredContent, toolResponseMetadata: result._meta },
        };
        return result;
      }
      const first = await add("", inputs[name]);
      if (name === segment) {
        await add(".message", message(first));
        const brief = { ...inputs[name].brief, proof: { kind: "none" } };
        await add(".unproved", message(await add(".unproved-map", { stage: "map", brief })));
      }
      if (name === audit) {
        await add(".unavailable", { ...inputs[name], product_description: "Which CRM should we buy?" });
      }
    }
  } finally {
    await server.close();
  }
}
process.stdout.write(JSON.stringify(output));
