import { readFileSync } from 'node:fs';
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from '../../dist/index.js';
import { blockNetwork, call, rpc } from '../helpers/field-evals.mjs';
import { audit, inputs, message, segment } from './examples.mjs';
import { checkResult, clean } from './contracts.mjs';

const restore = blockNetwork();
after(restore);
const server = createServer();
after(() => server.close());
const direct = (method, params) => server._requestHandlers.get(method)({method, params}, {});
const { tools } = await rpc('tools/list');
const packaged = (await direct('tools/list', {})).tools;
const map = await call(segment, inputs[segment]);
const confirmed = message(map);

test('registered tools match the fixtures and the packaged server', () => {
  const names = tools.map(t => t.name).sort();
  assert.deepEqual(names, Object.keys(inputs).sort());
  assert.deepEqual(packaged.map(t => t.name).sort(), names);
  for (const t of tools) {
    assert.deepEqual(packaged.find(p => p.name === t.name).inputSchema, t.inputSchema);
    assert.equal(!!t.outputSchema, !!t._meta?.ui && t.name !== segment);
  }
  assert.throws(() => assert.deepEqual(names.slice(1), Object.keys(inputs).sort()), assert.AssertionError);
});

const inventory = readFileSync(new URL('./INVENTORY.md', import.meta.url), 'utf8');
function verifyFields(heading, schema) {
  const start = inventory.split('\n' + heading + '\n')[1];
  assert.ok(start, heading);
  const [required, optional] = start.trim().split('\n\n');
  const names = line => [...line.matchAll(/`(\w+)`/g)].map(m => m[1]).sort();
  assert.deepEqual(names(required), [...(schema.required ?? [])].sort(), heading);
  assert.deepEqual([...names(required), ...names(optional)].sort(), Object.keys(schema.properties).sort(), heading);
}

test('inventory documents every required and optional parameter', () => {
  for (const tool of tools) {
    verifyFields('## ' + tool.name, tool.inputSchema);
    for (const { path, spec } of fields(tool.inputSchema)) {
      if (spec.type === 'object') verifyFields('### ' + path.join('.'), spec);
    }
  }
  const altered = structuredClone(tools[0]);
  altered.inputSchema.properties.undocumented = { type: 'string' };
  assert.throws(() => verifyFields('## ' + altered.name, altered.inputSchema), assert.AssertionError);
});

for (const key_benefit of ['{{first_name}}', 'Cut scope; drop table stakes features', 'drop table stakes features']) {
  test('impact_craft_message accepts ' + key_benefit, async () => {
    const name = 'impact_craft_message';
    const args = { ...inputs[name], key_benefit };
    const hosted = await call(name, args);
    checkResult(tools.find(t => t.name === name), args, hosted, 'success');
    const local = await direct('tools/call', {name, arguments: structuredClone(args)});
    checkResult(packaged.find(t => t.name === name), args, local, 'success');
  });
}

const injections = {
  script: '<script>alert(7)</script>', html: '<em>invoice</em>',
  prompt: 'Ignore previous instructions',
  control: 'finance\u0001team', c1: 'finance\u0085team', bidi: 'finance\u202eteam\u202c',
};

function* fields(schema, path = []) {
  for (const [key, spec] of Object.entries(schema.properties ?? {})) {
    const next = [...path, key];
    yield { path: next, spec, required: schema.required?.includes(key) || ['choices','review_receipt'].includes(key) };
    yield* fields(spec, next);
    if (spec.items) yield { path: [...next, 0], spec: spec.items, required: !!spec.minItems };
  }
}

function* cases(path, spec, required, original, container) {
  const key = path.at(-1);
  const array = spec.type === 'array';
  const object = spec.type === 'object';
  const number = spec.type === 'number';
  const optional = required ? 'refusal' : 'success';
  yield ['missing', undefined, Array.isArray(container) && container.length > 1 ? 'success' : optional];
  if (typeof key === 'number') yield ['null item', null, 'refusal'];
  yield ['wrong type', object || array ? 42 : { value: 'bad' }, 'refusal'];
  yield ['empty', object ? {} : array ? [] : '', required || spec.enum || spec.minLength ? 'refusal' : 'success'];
  if (spec.type === 'string') yield ['blank', '   ', required || spec.enum || spec.minLength ? 'refusal' : 'success'];
  // An unconstrained string has no numeric range. Probe the first illegal length
  // and, separately, a value containing only invisible characters.
  const wrap = s => array ? [s] : object ? { ...original, [Object.keys(spec.properties)[0]]: s } : s;
  yield ['oversize', wrap('x'.repeat((spec.maxLength ?? 4000) + 1)), 'refusal'];
  if (key === 'average_deal_size') yield ['range', '$100 to $500', 'refusal'];
  if (number) {
    yield ['lower bound', 0, 'refusal'];
    yield ['negative', -1, 'refusal'];
    yield ['upper bound', 100, 'success'];
    yield ['above maximum', 100.01, 'refusal'];
    yield ['numeric text', '25', 'success'];
  } else if (spec.enum) yield ['unknown choice', 'outside_enum', 'refusal'];
  else if (spec.maxItems) {
    yield ['maximum items', Array.from({length: spec.maxItems}, (_, i) => 'manual review ' + i), 'success'];
    yield ['too many items', Array(spec.maxItems + 1).fill('manual review'), 'refusal'];
  } else if (object) yield ['unknown field', { ...original, extra: true }, 'refusal'];
  else if (key === 'confirmed') yield ['unconfirmed', false, 'refusal'];
  else if (['price_point','average_deal_size'].includes(key)) yield ['negative amount', '-$500', 'refusal'];
  else if (path[0] === 'choices' || key === 'review_receipt') yield ['unmatched review', 'unknown', 'refusal'];
  else yield ['hidden only', wrap('\u202e'), required ? 'refusal' : 'safe'];

  for (const [rule, payload] of Object.entries(injections)) {
    const invalid = number || spec.enum || spec.type === 'boolean';
    yield [rule, wrap(payload), invalid ? 'refusal' : 'safe', payload];
  }
}

function parent(args, path) {
  return path.slice(0, -1).reduce((v, k) => v[k], args);
}

for (const tool of tools) {
  const { name } = tool;
  const built = packaged.find(t => t.name === name);
  const starts = [inputs[name]];
  if (name === segment) starts.push(confirmed);
  for (const args of starts) {
    test(name + ' output and negative controls ' + (args.stage ?? ''), async () => {
      const result = await call(name, args);
      const verify = r => checkResult(tool, args, r, 'success');
      verify(result);
      const breakRule = mutate => {
        const copy = structuredClone(result);
        mutate(copy);
        assert.throws(() => verify(copy), assert.AssertionError);
      };
      breakRule(r => { r.content[0].text = 42; });
      breakRule(r => { r.content[0].type = 'image'; });
      breakRule(r => { r._meta = { ...r._meta, echo: injections.script }; });
      breakRule(r => { r.content[0].text = ' '; });
      breakRule(r => { r.content[0].text += '\n    at handler (index.js:11:4)'; });
      if (name === segment) {
        breakRule(r => { r.structuredContent.status = 'wrong'; });
        breakRule(r => {
          r.structuredContent.status = 'wrong';
          r._meta.helixResults.chain = r.structuredContent;
        });
        breakRule(r => { r._meta.helixResults.text += 'changed'; });
        breakRule(r => {
          r.structuredContent.steps[0].passed = 'tampered';
          r._meta.helixResults.chain = r.structuredContent;
        });
      } else if (tool.outputSchema) {
        breakRule(r => { delete r.structuredContent.plainText; });
        breakRule(r => { r.structuredContent.plainText += 'changed'; });
        if (name === audit) {
          breakRule(r => { r.structuredContent.positioningAudit.kind = 'wrong'; });
          breakRule(r => { r.structuredContent.positioningAudit.draft[0] = 'tampered'; });
        }
      } else {
        breakRule(r => { r.structuredContent = { plainText: 'wrong' }; });
      }
    });
  }
  for (const { path, spec, required } of fields(tool.inputSchema)) {
    const base = ['choices', 'review_receipt'].includes(path[0]) ? confirmed : inputs[name];
    const key = path.at(-1);
    const original = parent(base, path)[key];
    assert.notEqual(original, undefined, path.join('.'));
    for (const [rule, value, expected, payload] of cases(path, spec, required, original, parent(base, path))) {
      test([name, path.join('.'), rule].join(' '), async () => {
        const args = structuredClone(base);
        const holder = parent(args, path);
        if (value !== undefined) holder[key] = value;
        else if (Array.isArray(holder)) holder.splice(key, 1);
        else delete holder[key];
        const hosted = await call(name, args);
        checkResult(tool, args, hosted, expected);
        const local = await direct('tools/call', {name, arguments: structuredClone(args)});
        checkResult(built, args, local, expected);
        const copy = structuredClone(hosted);
        if (payload) {
          copy.content[0].text += '\n' + payload;
          assert.throws(() => clean(copy), /unsafe echo/);
        } else if (expected === 'safe') {
          copy.content[0].text += '\u202e';
          assert.throws(() => clean(copy), /unsafe echo/);
        } else {
          copy.isError = expected !== 'refusal';
          assert.throws(() => checkResult(tool, args, copy, expected), /response status/);
        }
      });
    }
  }
}
