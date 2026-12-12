import { pathToFileURL, fileURLToPath } from 'node:url';
import path from 'node:path';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WebStandardStreamableHTTPServerTransport as Transport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';

export const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
export const base = process.env.PH3_BASE ? path.resolve(process.env.PH3_BASE) : root;
// Compare the compiled server with the independent source entry by default.
// PH3_BASE points to a separate build for a comparison against main.
export const reference = base === root ? Symbol('source') : base;
const modules = new Map();
async function modulesFor(r) {
  if (!modules.has(r)) {
    const fromSource = typeof r === 'symbol';
    const directory = fromSource ? root : r;
    const entry = fromSource ? 'src/index.ts' : 'dist/index.js';
    const { createServer } = await import(pathToFileURL(path.join(directory, entry)));
    const { default: handler } = await import(
      pathToFileURL(path.join(directory, 'netlify/functions/mcp.mjs'))
    );
    modules.set(r, { createServer, handler });
  }
  return modules.get(r);
}
export async function rpc(r, method, params = {}, hosted = false) {
  const m = await modulesFor(r),
    body = { jsonrpc: '2.0', id: 1, method, params };
  const req = new Request('http://localhost/mcp', {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
    body: JSON.stringify(body),
  });
  let server, response;
  try {
    if (hosted) response = await m.handler(req);
    else {
      server = m.createServer();
      const transport = new Transport({ sessionIdGenerator: undefined, enableJsonResponse: true });
      await server.connect(transport);
      response = await transport.handleRequest(req, { parsedBody: body });
    }
    const raw = await response.text(),
      json = JSON.parse(raw);
    assert.ok(!json.error, raw);
    return { raw, result: json.result };
  } finally {
    if (server) await server.close();
  }
}
export const text = (r) =>
  r.content
    .filter((c) => c.type === 'text')
    .map((c) => c.text)
    .join('\n');
export const check = (id, fn) => test('PH3 ' + id, fn);
export async function call(name, args, r = root) {
  const direct = await rpc(r, 'tools/call', { name, arguments: args });
  const hosted = await rpc(r, 'tools/call', { name, arguments: args }, true);
  assert.equal(text(direct.result), text(hosted.result), 'built direct and /mcp text parity');
  assert.ok(!direct.result.isError, text(direct.result));
  return direct.result;
}
export async function examples(r = root) {
  const tools = (await rpc(r, 'tools/list')).result.tools;
  const rowSpecs = JSON.parse(
    readFileSync(path.join(r, 'netlify/functions/api.mjs'), 'utf8').match(/^const ROWS = (.*);$/m)?.[1] ||
      '{}',
  );
  return readdirSync(path.join(r, 'public/tools')).flatMap((folder) => {
    const p = path.join(r, 'public/tools', folder, 'index.html');
    if (!existsSync(p)) return [];
    const m = readFileSync(p, 'utf8').match(/<script[^>]*data-example[^>]*>([\s\S]*?)<\/script>/);
    if (!m) return [];
    const args = JSON.parse(m[1]);
    const name = folder.replaceAll('-', '_'),
      props = tools.find((t) => t.name === name)?.inputSchema.properties || {};
    // Mirror schema-directed decoding of the page's form boxes, including numeric text.
    for (const [k, v] of Object.entries(args))
      if (typeof v === 'string') {
        if (!v.trim()) {
          delete args[k];
          continue;
        }
        const p = props[k];
        if (p?.type === 'number' || p?.type === 'integer') args[k] = Number(v.replaceAll(',', '').trim());
        else if (p?.type === 'array') {
          const spec = rowSpecs[k];
          args[k] = v.trim().startsWith('[')
            ? JSON.parse(v)
            : v
                .split(/\r?\n/)
                .filter((s) => s.trim())
                .map((line) => {
                  if (!spec) return line.trim();
                  const parts = line.split(spec.sep).map((s) => s.trim()),
                    obj = {};
                  assert.ok(parts.length >= spec.min && (!spec.max || parts.length <= spec.max), spec.need);
                  for (const [i, [field, type]] of spec.cols.entries())
                    if (parts[i])
                      obj[field] =
                        type === 'n'
                          ? Number(parts[i])
                          : type === 'l'
                            ? parts[i]
                                .split(spec.item)
                                .map((s) => s.trim())
                                .filter(Boolean)
                            : type === 'e'
                              ? parts[i].toLowerCase().replace(/\s+/g, '_')
                              : parts[i];
                  if (spec.rest && parts.slice(spec.cols.length).some(Boolean))
                    obj[spec.rest] = parts.slice(spec.cols.length).filter(Boolean);
                  return obj;
                });
        } else if (p?.type === 'object') args[k] = JSON.parse(v);
        else if (p?.type === 'boolean') args[k] = ['true', 'on', 'yes', '1'].includes(v.trim().toLowerCase());
      }
    return [{ name, args }];
  });
}
