import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { check, call, text, rpc, root, base, reference, examples } from './ph3-local.mjs';
const craft = {
  product_name: 'the platform',
  target_customer: 'cloud security leads at mid-size fintech companies',
  customer_need: 'lose days chasing low-risk cloud alerts',
  product_category: 'cloud security monitoring platform',
  key_benefit: 'Fewer critical cloud exposures',
  competitor: 'periodic manual cloud audits',
  differentiation: 'Exposure-based ranking of every misconfiguration',
  your_sector: 'cybersecurity',
};
const lowerGeneric = (s) =>
  /^(the|our|this|my)\s+[a-z][a-z\s-]*$/i.test(s) &&
  s
    .split(/\s+/)
    .slice(1)
    .every((w) => w === w.toLowerCase())
    ? s.replace(/^\w+/, (w) => w.toLowerCase())
    : s;
const badCase = /, (The|Our|This|My) [a-z]+\b/;
const sentenceStarts = (s) =>
  (
    s
      .replace(/^>\s*/gm, '')
      .replace(/Unproved value hypothesis: /g, '')
      .match(/(?:^|[.!?]\s+)The platform\b/gm) || []
  ).length;
for (const [id, name, expected] of [
  ['I1', 'the platform', 'the platform'],
  ['I2', 'Access Review', 'Access Review'],
  ['I3', 'The platform', 'the platform'],
  ['I4', 'The Review Queue', 'The Review Queue'],
  ['I5', '', ''],
])
  check(id, async () => {
    const args = { ...craft, product_name: name },
      out = text(await call('impact_craft_message', args));
    const product =
      expected ||
      (out.match(/Unlike periodic manual cloud audits, (.*?) offers exposure-based ranking/) || [])[1];
    assert.ok(product, 'MISSING computed fallback product');
    assert.ok(
      out.includes(
        `Unlike periodic manual cloud audits, ${lowerGeneric(product)} offers exposure-based ranking of every misconfiguration.`,
      ),
    );
    if (id === 'I1') {
      const old = text(await call('impact_craft_message', args, reference));
      assert.doesNotMatch(out, badCase);
      assert.equal(sentenceStarts(out), sentenceStarts(old));
      assert.equal(out, old);
    }
  });
const pageExamples = await examples();
// The ninth tool's chat-only page has no data-example JSON. Its sweep input is
// explicitly synthesized from the same made-up cloud-security example.
const brief = {
  product: 'the platform',
  product_description: craft.product_category,
  sector: 'cybersecurity',
  category: craft.product_category,
  segments: [craft.target_customer],
  problem: craft.customer_need,
  desired_outcome: craft.key_benefit,
  capability: craft.differentiation,
  trigger: 'A critical exposure has no assigned owner',
  measure: 'Time to assign an exposure owner',
  alternatives: [craft.competitor, 'Doing nothing'],
  proof: { kind: 'none' },
};
check('I6', async () => {
  assert.equal(pageExamples.length, 8);
  const errors = [];
  for (const e of pageExamples)
    if (badCase.test(text(await call(e.name, { ...e.args, product_name: 'the platform' }))))
      errors.push(e.name);
  // The second Unlike template is Translate Execution, reached with an explicit competitor in the statement.
  const args = {
    ...pageExamples.find((e) => e.name === 'impact_translate_execution').args,
    product_name: 'the platform',
    positioning_statement:
      'For cloud security leads, the platform is a cloud security monitoring platform. Unlike periodic manual cloud audits, the platform offers exposure-based ranking of every misconfiguration.',
  };
  if (badCase.test(text(await call('impact_translate_execution', args))))
    errors.push('Translate with explicit competitor');
  const { reviewReceipt } = await import(new URL('../dist/segment-message.js', import.meta.url));
  const segment = text(
    await call('impact_build_segment_message', {
      stage: 'message',
      brief,
      review_receipt: reviewReceipt(brief),
      choices: {
        confirmed: true,
        champion: 'Cloud security lead',
        champion_segment: craft.target_customer,
        alternative: craft.competitor,
      },
    }),
  );
  if (badCase.test(segment)) errors.push('Build Segment Message');
  assert.deepEqual(errors, []);
});
check('I7', async () => {
  const fixture = JSON.parse(
    readFileSync(path.join(base, 'tests/fixtures/p1-regions-no-region-baseline.json'), 'utf8'),
  );
  const hash = (r) => createHash('sha256').update(JSON.stringify(r)).digest('hex');
  for (const row of fixture.rows.filter((r) => r.tool === 'impact_full_audit')) {
    const before = await call(row.tool, row.args, reference),
      after = await call(row.tool, row.args);
    assert.equal(hash(after), hash(before), 'whole-result full-audit hash ' + row.vertical);
  }
  const chain = JSON.parse(
    readFileSync(path.join(base, 'tests/fixtures/chain-existing-baseline.json'), 'utf8'),
  );
  for (const row of chain.cases.filter((r) => r.name === 'impact_full_audit'))
    assert.equal(hash(await call(row.name, row.args)), hash(await call(row.name, row.args, reference)));
});
check('I8', async () => {
  for (const e of pageExamples.filter(
    (e) => !['impact_craft_message', 'impact_pinpoint_value'].includes(e.name),
  )) {
    const before = await call(e.name, e.args, reference),
      after = await call(e.name, e.args);
    assert.deepEqual(after, before, e.name);
  }
  assert.deepEqual(
    await call('impact_build_segment_message', { stage: 'map', brief }),
    await call('impact_build_segment_message', { stage: 'map', brief }, reference),
  );
});
const defaults = {
  target_customer: 'sales leaders at mid-size B2B software companies',
  category: 'call preparation software',
  product_name: 'the platform',
  unique_capability: 'One-page account brief before each call',
};
const outcomes = {
  P1: 'Reps walk into each renewal meeting knowing the usage trend and the open support tickets for that account',
  P2: 'Field teams step onto every site visit with the last inspection report and the open defects already loaded',
  P3: 'Sellers walk into every customer call with the account history, open deals and the buyer priorities on one page',
  P6: 'Finance teams close the books in three days instead of ten, with every approval and receipt in one place',
  P7: 'Fewer critical exposures',
};
outcomes.P5 = outcomes.P1;
const p0 = {
  target_customer:
    'sales leaders at Series A to C B2B software companies whose sellers prepare meetings inside an AI assistant',
  key_outcome:
    'sellers walk into every meeting with the deal risks and next step already in their AI assistant',
  unique_capability:
    'scores deal risk from CRM and call history and writes the next step back to the CRM from inside the assistant',
  product_name: 'Sales Assistant',
  category: 'revenue intelligence software',
  business_model: 'saas',
  your_sector: 'saas',
};
const channel = (out, heading) =>
  (out.split('**' + heading + '**')[1] || '').match(/\n> "(.*?)"/)?.[1] || 'MISSING';
const channels = (out) => ['Website Hero', 'LinkedIn Post', 'Cold Email'].map((h) => channel(out, h));
for (const id of ['P0', 'P1', 'P2', 'P3', 'P4', 'P5', 'P6', 'P7'])
  check(id, async () => {
    const args =
      id === 'P0'
        ? p0
        : id === 'P4'
          ? pageExamples.find((e) => e.name === 'impact_pinpoint_value').args
          : { ...defaults, key_outcome: outcomes[id] };
    const out = text(await call('impact_pinpoint_value', args)),
      [hero, linkedin, email] = channels(out);
    if (id === 'P0') {
      assert.ok(hero.startsWith('Sellers walk into every meeting'));
      assert.ok(!hero.endsWith('into for sales leaders.'));
      assert.equal(
        email,
        'Hello, we help sales leaders get sellers to walk into every meeting with the deal risks and next step already in their AI assistant. Would a demo be useful?',
      );
      const cap =
        'scores deal risk from CRM and call history and writes the next step back to the CRM from inside the assistant';
      const outcome =
        'get sellers to walk into every meeting with the deal risks and next step already in their AI assistant';
      for (const s of [
        `**Sales Assistant** is a revenue intelligence software that ${cap}. It helps sales leaders ${outcome}.`,
        `Sales Assistant ${cap}.`,
        `Sales Assistant ${cap}, so sales leaders can ${outcome}.`,
        `Sales leaders: what would it change if you could ${outcome}? Here is how: Sales Assistant ${cap}.`,
      ])
        assert.ok(out.includes(s), s);
    }
    if (id === 'P1') assert.equal(hero, outcomes.P1 + '. Built for sales leaders.');
    if (id === 'P2') {
      assert.ok(hero.startsWith('Field teams step onto every site visit'));
      assert.ok(!hero.endsWith('onto for sales leaders.'));
    }
    if (id === 'P3') {
      assert.equal(
        hero,
        'Sellers walk into every customer call with the account history. Built for sales leaders.',
      );
      assert.equal(hero, channel(text(await call('impact_pinpoint_value', args, reference)), 'Website Hero'));
    }
    if (id === 'P4') {
      assert.equal(hero, 'Fewer critical exposures. Built for cloud security leads.');
      assert.deepEqual(
        await call('impact_pinpoint_value', args),
        await call('impact_pinpoint_value', args, reference),
      );
    }
    if (id === 'P5') {
      assert.ok(linkedin.includes('if you could get reps to walk into each renewal meeting'));
      assert.ok(email.includes('companies get reps to walk into each renewal meeting'));
    }
    if (id === 'P6')
      assert.ok(email.includes('get finance teams to close the books in three days instead of ten'));
    if (id === 'P7')
      assert.deepEqual(
        channels(out).slice(1),
        channels(text(await call('impact_pinpoint_value', args, reference))).slice(1),
      );
  });
check('Pinpoint sweep', async () => {
  const dangling =
    /\b(into|onto|to|at|on|in|of|about|through|over|under|towards?|across|around|via|with|from|by) (for|Built for)\b/;
  const get =
    /\bget (?!to\b)[a-z]+(?: (?!to\b)[a-z]+){0,2} (walk|step|close|look|get|see|run|find|move|cut|win)\b/;
  assert.ok(!get.test('get reps to walk'));
  const verbSource = readFileSync(path.join(root, 'src/index.ts'), 'utf8').match(
    /const BASE_VERBS = new Set\(\(([\s\S]*?)\)\.split/,
  )[1];
  const verbs = [...verbSource.matchAll(/'([^']*)'/g)].flatMap((m) => m[1].split(/\s+/)).filter(Boolean);
  // score/write/match are explicit Part C examples beyond the older BASE_VERBS list.
  const third = [...new Set([...verbs, 'score', 'write', 'match'].flatMap((v) => [v + 's', v + 'es']))];
  const badCapability = new RegExp('\\b(?:with|offers) (?:' + third.join('|') + ')\\b');
  const inputs = [
    ...pageExamples.map((e) => ({
      ...defaults,
      ...e.args,
      key_outcome:
        e.args.key_outcome || e.args.key_benefit || e.args.problem_solved || defaults.unique_capability,
      unique_capability:
        e.args.unique_capability ||
        e.args.differentiation ||
        e.args.key_differentiation ||
        defaults.unique_capability,
    })),
    { ...defaults, key_outcome: brief.desired_outcome, unique_capability: brief.capability },
    ...['P1', 'P2', 'P3', 'P5', 'P6'].map((id) => ({ ...defaults, key_outcome: outcomes[id] })),
  ];
  const errors = [];
  for (const [i, args] of inputs.entries())
    for (const target_customer of [
      defaults.target_customer,
      'plant heads at mid-size manufacturers',
      'claims heads at insurers in Southeast Asia',
    ]) {
      const lines = channels(text(await call('impact_pinpoint_value', { ...args, target_customer })));
      for (const line of lines)
        if (dangling.test(line) || get.test(line) || badCapability.test(line))
          errors.push({ i, target_customer, line });
    }
  assert.deepEqual(errors, []);
});
check('tools/list bytes', async () =>
  assert.equal((await rpc(root, 'tools/list')).raw, (await rpc(reference, 'tools/list')).raw),
);
check('generic article sweep', async () => {
  const errors = [];
  for (const product_name of ['our product', 'Our product', 'THIS platform', 'My product']) {
    const out = text(await call('impact_craft_message', { ...craft, product_name }));
    if (
      !out.includes(
        `Unlike periodic manual cloud audits, ${lowerGeneric(product_name)} offers exposure-based ranking of every misconfiguration.`,
      ) ||
      badCase.test(out)
    )
      errors.push(product_name);
  }
  assert.deepEqual(errors, []);
});
check('Pinpoint helper edges', async () => {
  for (const verb of ['scores', 'writes', 'ranks', 'connects', 'flags', 'matches']) {
    const out = text(
      await call('impact_pinpoint_value', {
        ...defaults,
        product_name: 'Close Assistant',
        key_outcome: outcomes.P1,
        unique_capability: verb + ' account risks before the next call',
      }),
    );
    assert.ok(out.includes('software that ' + verb + ' account risks'));
    assert.doesNotMatch(out, new RegExp('\\b(?:with|offers) ' + verb + '\\b'));
  }
  const long =
    'Reps walk into every renewal meeting knowing the account usage trends and support tickets and the renewal history and the product requirements and the budget discussions from previous calls';
  const out = text(await call('impact_pinpoint_value', { ...defaults, key_outcome: long }));
  assert.equal(
    channel(out, 'Website Hero'),
    'Reps walk into every renewal meeting knowing the account usage trends and support tickets and the renewal history and the product requirements. Built for sales leaders.',
  );
});
check('Pinpoint no safe long boundary', async () => {
  const key_outcome =
    'a customer description that goes on and on '.repeat(60) + 'ZZOUTZZ ' + 'and a long tail '.repeat(40);
  const out = text(await call('impact_pinpoint_value', { ...defaults, key_outcome }));
  assert.match(channel(out, 'Website Hero'), /^MISSING: no safe clause break within 24 words\./);
  assert.equal(out.split('ZZOUTZZ').length - 1, 1, 'the full long outcome appears only in its input row');
  assert.doesNotMatch(channel(out, 'Website Hero'), /Built for/);
});

for (const lead of ['Faster', 'Faster reviews']) {
  check('Pinpoint rejects a short cut after ' + lead, async () => {
    const tail =
      'then every regional purchasing team sees complete monthly variance reports covering every commercial transaction recorded across all major company operations during each calendar quarter';
    const key_outcome = lead + ', ' + tail;
    const out = text(await call('impact_pinpoint_value', { ...defaults, key_outcome }));
    assert.equal(
      channel(out, 'Website Hero'),
      'MISSING: no safe clause break within 24 words. Add a complete outcome of 24 words or fewer.',
    );
  });
}

check('Pinpoint accepts a complete clause of exactly 24 words', async () => {
  const lead =
    'Every operations team can see the entire monthly purchasing history including all requested quantities recorded during the last four quarters alongside approved budget totals';
  assert.equal(lead.split(/\s+/).length, 24);
  const key_outcome = lead + ', then every purchasing team sees a complete report';
  const out = text(await call('impact_pinpoint_value', { ...defaults, key_outcome }));
  assert.equal(channel(out, 'Website Hero'), lead + '. Built for sales leaders.');
});
