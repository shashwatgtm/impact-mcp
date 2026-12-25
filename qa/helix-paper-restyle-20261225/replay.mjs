// Local QA only. Observe the baseline test inputs in isolated Node processes.
// Keep inputs in a temporary directory, never in the published or tracked files.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { appendFileSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const self = fileURLToPath(import.meta.url);
const sha = value => createHash('sha256').update(value).digest('hex');
const load = (dir, path) => import(pathToFileURL(join(dir, path)));

if (process.env.PAPER_FIXTURES) observe(process.env.PAPER_FIXTURES);
else if (import.meta.main) await replay();

function observe(dir) {
  const seen = new Set();
  function record(request) {
    if (request?.method !== 'tools/call') return;
    const key = JSON.stringify(request.params);
    if (!key || seen.has(key)) return;
    seen.add(key);
    appendFileSync(join(dir, process.pid + '.jsonl'), key + '\n', {mode: 0o600});
  }
  // Observe HTTP bodies before the endpoint can reject an argument.
  globalThis.Request = class extends Request {
    constructor(url, init) {
      super(url, init);
      if (typeof init?.body !== 'string') return;
      let body;
      try { body = JSON.parse(init.body); } catch { return; }
      record(body);
    }
  };
  // Also include fixtures that use the server's own request handlers directly.
  const get = Map.prototype.get, wrapped = new WeakMap();
  Map.prototype.get = function (key) {
    const fn = get.call(this, key);
    if (key !== 'tools/call' || typeof fn !== 'function' || !this.has('tools/list')) return fn;
    if (!wrapped.has(fn)) wrapped.set(fn, function (...args) {
      record(args[0]);
      return Reflect.apply(fn, this, args);
    });
    return wrapped.get(fn);
  };
}

function capture(base) {
  const tmp = mkdtempSync(join(base, '.paper-inputs-'));
  const suites = `
    accuracy-20261106 echo-fixes-20261106 fault-rows-20261224 field-evals
    hardening-20261224/renderers hardening-20261224/validation host-review-20261028
    impact-anchor-context impact-anchor-no-segments impact-currency impact-full-audit-d33
    lane-p-binding lane-p-evidence longrun-reader matrix-fixes mcp-limits mcp-protocol-version
    mcp-request-log p1-regions-integration panel-host-sim ph3-faults ph3b-faults
    pricing-usage-20261113 qa1-legacy-quotes qa1-quoted-software qfix-rtm
    release-answer-structure release-field-scenarios release-software-matrix round5-reader
    segment-message segment-message-protocol swpolicy-own-offering-20261113
    wave2-audit-widget wave2-render
  `.trim().split(/\s+/).map(file => 'tests/' + file + '.test.mjs');
  try {
    execFileSync(process.execPath, ['--import', self, '--test', '--test-concurrency=2', ...suites], {
      cwd: base, stdio: 'ignore',
      env: {...process.env, PAPER_FIXTURES: tmp, PH3_BASE: base, HELIX_WORK: ''},
    });
    const calls = new Set();
    for (const f of readdirSync(tmp)) {
      for (const row of readFileSync(join(tmp, f), 'utf8').trim().split('\n')) if (row) calls.add(row);
    }
    return calls;
  } finally {
    rmSync(tmp, {recursive: true, force: true});
  }
}

async function cases(base, tools) {
  const calls = capture(base);
  const fixture = name => JSON.parse(readFileSync(join(base, 'tests/fixtures', name + '.json')));
  const {inputs, segment} = await load(base, 'tests/hardening-20261224/examples.mjs');
  const add = (name, args) => calls.add(JSON.stringify({name, arguments: args}));
  for (const c of fixture('chain-existing-baseline').cases) add(c.name, c.args);
  for (const c of [...fixture('p1-regions-no-region-baseline').rows, ...fixture('round5-reader-cases')]) add(c.tool, c.args);
  for (const c of fixture('echo-pairs-20261106')) { add(c.tool, c.base); add(c.tool, c.changed); }
  for (const [tool, args] of Object.entries(fixture('pricing-lines-20261113'))) add(tool, args);
  for (const [tool, args] of Object.entries(inputs)) add(tool, args);
  for (const [tool, variants] of Object.entries(fixture('wave2-widgets'))) {
    for (const args of Object.values(variants)) add(tool, args);
  }
  for (const [repo, , name, args] of (await load(base, 'tests/fixtures/qfix-rtm-cases.mjs')).default) {
    if (repo === 'impact') add(name, args);
  }
  const booking = fixture('field-eval-booking');
  add(booking.tool, booking.arguments);
  add(segment, {stage:'map', brief:fixture('segment-message-known')});
  const invalid = [];
  for (const {name, inputSchema} of tools) {
    const field = inputSchema.required?.[0] ?? 'sector';
    for (const value of [false, {invalid:true}, 'x'.repeat(4011)]) {
      invalid.push({name, arguments:{...inputs[name], [field]:value}});
    }
    invalid.push({name, arguments:['invalid']});
  }
  invalid.push({name:'impact_absent_tool', arguments:{}}, {name:false, arguments:{}});
  return {fixtures:[...calls].sort().map(row => JSON.parse(row)), invalid};
}

async function open(dir) {
  const server = (await load(dir, 'dist/index.js')).createServer();
  const {default: handler} = await load(dir, 'netlify/functions/mcp.mjs');
  const direct = async (method, params) => {
    try {
      const result = await server._requestHandlers.get(method)({method, params:structuredClone(params)}, {});
      return {result};
    } catch ({code, message}) { return {error:{code, message}}; }
  };
  const http = async (method, params) => {
    const req = new Request('https://offline.invalid/mcp', {
      method:'POST', headers:{'content-type':'application/json', accept:'application/json, text/event-stream'},
      body:JSON.stringify({jsonrpc:'2.0', id:1, method, params}),
    });
    const res = await handler(req);
    const raw = Buffer.from(await res.arrayBuffer());
    return {status:res.status, raw, ...JSON.parse(raw)};
  };
  return {server, direct, http};
}

async function replay() {
  assert(process.argv[2], 'Pass the slice baseline directory as the first argument');
  const base = resolve(process.argv[2]), head = fileURLToPath(new URL('../../', import.meta.url));
  const paths = process.argv.slice(3).map(dir => resolve(dir));
  assert([0, 2].includes(paths.length), 'Pass either zero or two additional build directories');
  const report = console.log;
  console.log = () => {}; // Suppress per request usage logs. All handlers run offline.
  globalThis.fetch = () => { throw new Error('Unexpected network access'); };
  const [before, after] = await Promise.all((paths.length ? paths : [base, head]).map(open));
  try {
    const source = await before.direct('tools/list', {});
    const groups = await cases(base, source.result.tools);
    const answer = ({status, result, error}) => {
      const text = result?.content?.filter(c => c.type === 'text').map(c => c.text);
      assert(error || text?.length);
      return Buffer.from(JSON.stringify([status, error, result?.isError, text]));
    };
    for (const method of paths.length ? ['direct'] : ['direct', 'http']) {
      const [a,b] = await Promise.all([before,after].map(side => side[method]('tools/list', {})));
      const bytes = row => row.raw ?? Buffer.from(JSON.stringify(row.result));
      const substitutions = [];
      for (const tool of a.result.tools) {
        const oldUri = tool._meta?.ui?.resourceUri;
        if (!oldUri) continue;
        const newUri = b.result.tools.find(t => t.name === tool.name)._meta.ui.resourceUri;
        if (newUri !== oldUri) {
          for (const uri of [oldUri,newUri]) assert.match(uri, /^ui:\/\/helix-wave3-[a-f0-9]{12}\//);
          substitutions.push([oldUri,newUri]);
        }
        const read = async (side, uri) => (await side[method]('resources/read', {uri})).result.contents[0];
        const old = await read(before, oldUri), next = await read(after, newUri);
        assert.notEqual(sha(old.text), sha(next.text));
        assert.deepEqual(await read(after, oldUri), {...next, uri:oldUri});
      }
      if (!paths.length) assert.equal(substitutions.length, 0);
      const normalized = substitutions.reduce((s,[from,to]) => s.replaceAll(from,to), bytes(a).toString());
      assert(Buffer.from(normalized).equals(bytes(b)));
      report(method, 'tools/list', bytes(a).length, sha(bytes(a)), sha(bytes(b)), substitutions);
      for (const [group, rows] of Object.entries(groups)) {
        let errors = 0, differences = 0;
        for (const params of rows) {
          const left = await before[method]('tools/call', params);
          const right = await after[method]('tools/call', params);
          if (left.error) errors++;
          if (!answer(left).equals(answer(right))) {
            report('Difference in request', sha(JSON.stringify(params)));
            differences++;
          }
        }
        report(method, group, {compared:rows.length, errors, differences});
        assert.equal(differences, 0);
      }
    }
  } finally {
    await before.server.close();
    await after.server.close();
  }
}
