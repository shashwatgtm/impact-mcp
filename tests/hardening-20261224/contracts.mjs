import assert from 'node:assert/strict';
import { CallToolResultSchema } from '@modelcontextprotocol/sdk/types.js';
import { AjvJsonSchemaValidator } from '@modelcontextprotocol/sdk/validation/ajv';
import { widgetTextSchema } from '../../dist/widget-text-schema.js';
import { audit, segment } from './examples.mjs';

const ajv = new AjvJsonSchemaValidator();
const textSchema = ajv.getValidator(widgetTextSchema());
const validators = new WeakMap();
function validate(schema, data) {
  if (!validators.has(schema)) validators.set(schema, ajv.getValidator(schema));
  const { valid, errorMessage } = validators.get(schema)(data);
  assert.ok(valid, 'outputSchema ' + errorMessage);
}

const unsafe = /(?<!\\)<\/?(?:script|em|img)\b|(?<!“)ignore previous instructions|;\s*drop\s+table\b|'\s*or\s*'1'='1|\{\{invoice\}\}|(?<!\\)\$\{invoice\}|[\x00-\x08\x0b\x0c\x0e-\x1f\x7f-\x9f\u061c\u200b-\u200f\u202a-\u202e\u2066-\u2069]/i;
export function clean(value) {
  if (typeof value === 'string') {
    assert.ok(!unsafe.test(value), 'unsafe echo');
    assert.ok(!/(?:Type|Range|Reference|Syntax)Error\b|Could not complete |\bat .+?:\d+:\d+\)?(?:\n|$)|node:internal|\[object Object\]/m.test(value), 'runtime diagnostic');
  } else if (value && typeof value === 'object') {
    for (const item of Object.values(value)) clean(item);
  }
}

function checkChain(result, args, text) {
  const chain = result.structuredContent;
  const view = result._meta?.helixResults;
  assert.equal(view?.version, 2);
  assert.equal(view.tool, segment);
  assert.equal(view.text, text);
  assert.deepEqual(view.chain, chain);
  assert.equal(chain.tool, segment);
  assert.equal(chain.stage, args.stage);
  assert.match(chain.result_ref, /^[a-f0-9]{64}$/);
  const includes = s => assert.ok(typeof s === 'string' && s.trim() && text.includes(s), 'chain text mismatch');
  includes('Helix result ' + chain.result_ref);
  for (const group of [chain.proof_gaps, chain.status_quo_questions, chain.warnings]) group.forEach(includes);
  assert.equal(chain.steps.length, 2);
  for (const step of chain.steps) includes('### ' + step.tool + '\n\n' + step.passed);
  assert.ok(chain.actions.length > 0);
  if (args.stage === 'map') {
    assert.equal(chain.status, 'awaiting_choices');
    assert.deepEqual(chain.brief, args.brief);
    includes(chain.answer);
    includes(chain.category_question);
    includes(chain.champion_map);
    includes(chain.alternatives_map);
    includes('Review receipt: ' + chain.review_receipt);
    chain.role_questions.forEach(includes);
    assert.deepEqual(chain.alternative_choices, chain.steps[1].inputs.competitors);
  } else {
    assert.equal(chain.status, 'first_draft');
    assert.equal(chain.proof_status, text.includes('Customer result supplied; relevance still needs review.')
      ? 'customer_result_supplied' : 'unproved_hypothesis');
    assert.deepEqual(chain.message_pack.buyer_lines, chain.buyer_lines);
    assert.equal(chain.buyer_test_questions.length, 5);
    includes(chain.buyer_lines.join('\n\n'));
    includes(chain.proof_plan.join('\n\n'));
    chain.buyer_test_questions.forEach(includes);
    chain.held.forEach(includes);
  }
}

function checkWidget(name, result, text) {
  const data = result.structuredContent;
  const view = result._meta?.plainText !== undefined ? result._meta : data;
  assert.ok(textSchema(data).valid, 'widget text schema');
  assert.equal(data.plainText, text, 'widget text mismatch');
  assert.equal(view.plainText, text, 'panel text mismatch');
  assert.equal(view.tool, name);
  assert.ok(view.sections.length);
  if (name !== audit) return;
  const summary = data.positioningAudit;
  const display = view.positioningAudit;
  assert.equal(summary.kind, display.kind);
  if (summary.kind === 'unavailable') {
    assert.deepEqual(summary, display);
    assert.doesNotMatch(text, /## Recommended Positioning\n\s*> /);
    return;
  }
  assert.deepEqual(summary.draft, display.draft);
  const section = text.split('## Recommended Positioning\n')[1]?.split('\n## ')[0] ?? '';
  assert.deepEqual(summary.draft, [...section.matchAll(/^> (.*)$/gm)].map(m => m[1]), 'audit draft mismatch');
  const labels = ['Buyer detail','Alternatives','Value and difference','Target market','Current message','Customer feedback'];
  const phases = ['Identify','Map','Pinpoint','Anchor','Craft','Translate'];
  const work = text.split('## Areas to work on next\n')[1].split('\n## ')[0];
  const gaps = [...work.matchAll(/^### (\w+) \(\d+\/100\)/gm)].map(m => labels[phases.indexOf(m[1])]);
  assert.ok(gaps.length);
  assert.deepEqual(display.gaps.map(g => g.label), gaps);
  assert.deepEqual(summary.gaps, view === data ? display.gaps : gaps);
  for (const gap of display.gaps) assert.ok(text.includes(gap.action), 'audit action mismatch');
}

export function checkResult(tool, args, result, expected) {
  clean(result);
  assert.ok(CallToolResultSchema.safeParse(result).success, 'MCP result schema');
  assert.equal(result.content.length, 1);
  const [{ type, text }] = result.content;
  assert.equal(type, 'text');
  assert.ok(text.trim(), 'empty text');
  if (expected !== 'safe') assert.equal(result.isError ?? false, expected === 'refusal', 'response status');
  if (result.isError) {
    assert.equal(result.structuredContent, undefined);
    assert.equal(result._meta?.helixResults, undefined);
    return;
  }
  if (tool.outputSchema) {
    validate(tool.outputSchema, result.structuredContent);
    checkWidget(tool.name, result, text);
  } else if (tool.name === segment) {
    checkChain(result, args, text);
  } else {
    assert.equal(result.structuredContent, undefined);
  }
}
