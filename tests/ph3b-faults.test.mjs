import { test } from 'node:test';
import { expectedHandoffInventory } from './helpers/segment-handoff-inventory.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { check, call, text, rpc, root, base, examples } from './ph3-local.mjs';

if (!base) {
  test('PH3b comparisons', { skip: 'Set PH3_BASE to a built reference checkout to compare PH3b output.' });
} else {
  const defaults = {
    target_customer: 'sales leaders at mid-size B2B software companies',
    category: 'call preparation software',
    product_name: 'the platform',
    unique_capability: 'One-page account brief before each call',
  };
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
  const outcomes = {
    P1: 'Reps walk into each renewal meeting knowing the usage trend and the open support tickets for that account',
    P2: 'Field teams step onto every site visit with the last inspection report and the open defects already loaded',
    P3: 'Sellers walk into every customer call with the account history, open deals and the buyer priorities on one page',
    P5: 'Reps walk into each renewal meeting knowing the usage trend and the open support tickets for that account',
    P6: 'Finance teams close the books in three days instead of ten, with every approval and receipt in one place',
    P7: 'Fewer critical exposures',
  };
  const pageExamples = await examples(base),
    page = pageExamples.find((e) => e.name === 'impact_pinpoint_value').args;
  const cases = {
    P0: p0,
    P4: page,
    ...Object.fromEntries(
      Object.entries(outcomes).map(([id, key_outcome]) => [id, { ...defaults, key_outcome }]),
    ),
  };
  const channel = (out, h) => (out.split('**' + h + '**')[1] || '').match(/\n> "(.*?)"/)?.[1] || 'MISSING';
  const hero = (out) => channel(out, 'Website Hero');
  const withoutHero = (out) => out.replace(hero(out), '<HERO>');
  for (const [id, p, expected] of [
    ['A0', 'P0', 'Sellers walk into every meeting. Built for sales leaders.'],
    ['A1', 'P2', 'Field teams step onto every site visit. Built for sales leaders.'],
    ['A2', 'P3', 'Sellers walk into every customer call with the account history. Built for sales leaders.'],
    ['A3', 'P1', outcomes.P1 + '. Built for sales leaders.'],
    ['A4', 'P7', 'Fewer critical exposures. Built for sales leaders.'],
    ['A5', 'P4', 'Fewer critical exposures. Built for cloud security leads.'],
  ])
    check('3B ' + id, async () => {
      const before = text(await call('impact_pinpoint_value', cases[p], base)),
        out = text(await call('impact_pinpoint_value', cases[p]));
      assert.notEqual(hero(out), 'MISSING');
      assert.equal(hero(out), expected);
      assert.equal(hero(out), hero(before));
      assert.equal(withoutHero(out), withoutHero(before), 'all other lines unchanged');
    });
  const b1 = {
    product_name: 'Call Assistant',
    category: 'voice automation software',
    target_customer: 'heads of customer operations at consumer lenders',
    key_outcome: 'answer borrower calls in seconds and resolve payment reminders on the first call',
    unique_capability: 'connects directly to loan servicing systems with live payment links',
    customer_metrics: 'Avoids an illustrative $172,800 a year at the outsourced call centre',
  };
  const b2 = {
    product_name: 'Close Assistant',
    category: 'close management software',
    target_customer: 'finance controllers at mid-size manufacturers',
    key_outcome: 'cut month-end close from ten days to three',
    unique_capability: 'Nightly matching of bank lines to ledger entries',
  };
  check('3B B1 seven verb-first lines', async () => {
    const before = text(await call('impact_pinpoint_value', b1, base)),
      out = text(await call('impact_pinpoint_value', b1));
    const o = b1.key_outcome,
      c = b1.unique_capability,
      a = b1.target_customer;
    for (const line of [
      `**Call Assistant** is a voice automation software that ${c}. It helps ${a} ${o}.`,
      `We help **${a}** ${o}. Call Assistant ${c}.`,
      `Call Assistant ${c}, so ${a} can ${o}.`,
      `Call Assistant helps you ${o}.`,
      `Call Assistant helps ${a} ${o}.`,
      `Heads of customer operations: what would it change if you could ${o}? Here is how: Call Assistant ${c}.`,
      `Hello, we help ${a} ${o}. Would a demo be useful?`,
    ])
      assert.ok(out.includes(line), line);
    assert.ok(out.includes(`Call Assistant: ${c}.`));
    assert.equal(
      hero(out),
      'Answer borrower calls in seconds and resolve payment reminders on the first call. Built for heads of customer operations.',
    );
    assert.equal(out, before, 'main already uses the correct verb in all seven lines');
  });
  check('3B B2 existing base verb', async () => {
    const out = text(await call('impact_pinpoint_value', b2));
    assert.ok(
      channel(out, 'LinkedIn Post').includes('if you could cut month-end close from ten days to three?'),
    );
    assert.ok(
      channel(out, 'Cold Email').includes(
        'we help finance controllers at mid-size manufacturers cut month-end close from ten days to three.',
      ),
    );
    assert.ok(out.includes('helps you cut month-end close from ten days to three.'));
    assert.doesNotMatch(out, /get cut/);
  });
  check('3B B3 subject and noun regressions', async () => {
    for (const [id, phrase] of [
      ['P0', 'get sellers to walk into'],
      ['P5', 'get reps to walk into'],
      ['P6', 'get finance teams to close'],
      ['P7', 'if you could get fewer critical exposures?'],
    ]) {
      const out = text(await call('impact_pinpoint_value', cases[id])),
        before = text(await call('impact_pinpoint_value', cases[id], base));
      assert.ok(out.includes(phrase));
      assert.equal(withoutHero(out), withoutHero(before));
    }
  });
  check('3B B4 answer noun phrase', async () => {
    const args = { ...b1, key_outcome: 'answer rate up 20%' };
    const out = text(await call('impact_pinpoint_value', args)),
      before = text(await call('impact_pinpoint_value', args, base));
    assert.ok(out.includes('get answer rate up 20%'));
    assert.equal(withoutHero(out), withoutHero(before));
  });
  const brief = {
    product: 'the platform',
    product_description: 'cloud security monitoring platform',
    sector: 'cybersecurity',
    category: 'cloud security monitoring platform',
    segments: ['cloud security leads at mid-size fintech companies'],
    problem: 'lose days chasing low-risk cloud alerts',
    desired_outcome: 'Fewer critical cloud exposures',
    capability: 'Exposure-based ranking of every misconfiguration',
    trigger: 'A critical exposure has no assigned owner',
    measure: 'Time to assign an exposure owner',
    alternatives: ['periodic manual cloud audits', 'Doing nothing'],
    proof: { kind: 'none' },
  };
  check('3B sweep 57 calls', async () => {
    const verbSource = readFileSync(path.join(base, 'src/index.ts'), 'utf8').match(
      /const BASE_VERBS = new Set\(\(([\s\S]*?)\)\.split/,
    )[1];
    const verbs = [...verbSource.matchAll(/'([^']*)'/g)].flatMap((m) => m[1].split(/\s+/)).filter(Boolean);
    const third = [...new Set([...verbs, 'score', 'write', 'match'].flatMap((v) => [v + 's', v + 'es']))];
    const badCapability = new RegExp('\\boffers (?:' + third.join('|') + ')\\b');
    const dangling =
      /\b(into|onto|to|at|on|in|of|about|through|over|under|towards?|across|around|via|with|from|by) (for|Built for)\b/;
    const badSubject =
      /\bget (?!to\b)[a-z]+(?: (?!to\b)[a-z]+){0,2} (walk|step|close|look|get|see|run|find|move|cut|win)\b/;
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
      ...Object.values(cases),
      b1,
      b2,
    ];
    assert.equal(inputs.length, 19);
    const errors = [];
    let count = 0;
    for (const args of inputs)
      for (const target_customer of [
        defaults.target_customer,
        'plant heads at mid-size manufacturers',
        'claims heads at insurers in Southeast Asia',
      ]) {
        count++;
        const out = text(await call('impact_pinpoint_value', { ...args, target_customer }));
        const first = args.key_outcome.split(/\s+/)[0].toLowerCase();
        if (
          (verbs.includes(first) || first === 'answer') &&
          new RegExp('\\bget ' + first + '\\b', 'i').test(out)
        )
          errors.push({ count, issue: 'get base verb' });
        if (!/\. Built for .+\.$/.test(hero(out)))
          errors.push({ count, issue: 'hero audience', hero: hero(out) });
        for (const h of ['Website Hero', 'LinkedIn Post', 'Cold Email'])
          if (dangling.test(channel(out, h)) || badSubject.test(channel(out, h)))
            errors.push({ count, h, line: channel(out, h) });
        if (badCapability.test(out)) errors.push({ count, issue: 'offers third-person verb' });
      }
    assert.equal(count, 57);
    assert.deepEqual(errors, []);
  });
  check('3B other tools byte identical', async () => {
    assert.equal(pageExamples.length, 8);
    for (const e of pageExamples.filter((e) => e.name !== 'impact_pinpoint_value'))
      assert.equal(
        JSON.stringify(await call(e.name, e.args)),
        JSON.stringify(await call(e.name, e.args, base)),
        e.name,
      );
    assert.equal(
      JSON.stringify(await call('impact_build_segment_message', { stage: 'map', brief })),
      JSON.stringify(await call('impact_build_segment_message', { stage: 'map', brief }, base)),
    );
  });
  check('3B tools/list exact bytes', async () => {
    const before = await rpc(base, 'tools/list'),
      after = await rpc(root, 'tools/list');
    assert.equal(after.raw, before.raw);
    assert.equal(after.raw, JSON.stringify({ result: expectedHandoffInventory(), jsonrpc: '2.0', id: 1 }));
    assert.equal(after.result.tools.length, 9);
  });
}
