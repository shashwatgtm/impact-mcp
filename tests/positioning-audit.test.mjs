import assert from 'node:assert/strict';
import test from 'node:test';
import { answerText, blockNetwork, call } from './helpers/field-evals.mjs';

const product_name = 'Sample Consulting';
const product_description = 'AI native fractional CMO and free GTM tools';
const target_customer = 'founders, CMOs, CROs and Customer Success heads of growth stage B2B and ITeS firms';
const key_benefit = 'your team works on the two or three GTM problems that matter';
const problem = 'which motion, which customers, what to say, and how to close';
const claim = 'Agencies sell hours. We ship GTM tools.';
const capability = 'Ships free GTM tools';
const copy = { product_name, target_customer, key_benefit };
const audit = { company_name: product_name, product_description, target_customer, problem_solved: problem,
  key_differentiation: capability, current_positioning: claim };
const run = async (tool, args) => answerText(await call('impact_' + tool, args));
const translate = extra => run('translate_execution', { ...copy, positioning_statement: claim, ...extra });
const restore = blockNetwork();
test.after(restore);

const map = segment => run('build_segment_message', { stage: 'map', brief: {
  product: product_name, product_description, segments: [segment], problem, category: 'GTM consulting',
  alternatives: ['Agencies'], desired_outcome: key_benefit, capability,
  trigger: 'leadership team disagrees on the buyer', measure: 'ROI on GTM and marketing investments',
  sector: 'GTM consulting', agreed_claim: claim, proof: { kind: 'none' },
} });

test('I1 accepts a shared of modifier and still rejects independent segments', async () => {
  for (const segment of ['CMOs of growth stage B2B and ITeS firms', 'CMOs of growth stage B2B firms']) {
    assert.match(await map(segment), /Workshop starting claim, supplied for review/);
  }
  for (const pair of ['CMOs of banks and CEOs of retailers', 'banks and insurers', 'heads of sales; banks']) {
    assert.match(await map(pair), /One segment per run/);
  }
});

test('I2 the practitioner and the buyer industry do not set the seller sector', async () => {
  for (const description of [product_description, 'GTM consulting, fractional CMO and free GTM tools']) {
    const inputs = {
      full_audit: { ...audit, product_description: description },
      identify_champions: { product_description: description, problem_solved: problem, target_company_type: target_customer },
      map_alternatives: { your_product: product_name, category: description },
      pinpoint_value: { category: description, target_customer, key_outcome: key_benefit, unique_capability: capability },
      anchor_market: { product_description: description, potential_segments: [target_customer] },
      craft_message: { ...copy, product_category: description, differentiation: capability },
      translate_execution: { ...copy, positioning_statement: description },
    };
    for (const [tool, args] of Object.entries(inputs)) {
      assert.match(await run(tool, args), /\*Sector: not clear from your inputs/, tool);
    }
  }
  assert.match(await run('craft_message', { ...copy, differentiation: capability }), /\*Sector: not clear/);
  assert.match(await run('full_audit', { ...audit, your_sector: 'ites' }), /Sector: from your choice: ITeS/);
  assert.match(await run('full_audit', { ...audit, product_description: 'AI native platform for claims' }), /Sector: read from your inputs as AI native/);
});

test('I3 one role in a mixed audience cannot supply a support workflow', async () => {
  for (const roles of ['founders and CMOs', 'founders, CMOs and Customer Success heads']) {
    const text = await translate({ target_customer: roles + ' of growth stage B2B and ITeS firms' });
    assert.doesNotMatch(text, /tickets or renewals|first response time/i);
  }
  assert.match(await translate({ target_customer: 'Customer Success heads', key_benefit: 'resolve support tickets faster' }), /tickets or renewals/i);
});

test('I4 the hero retains every deliverable in the offer', async () => {
  const offer = 'Gives a positioning statement, a message hierarchy and answers to objections';
  const text = await translate({ key_benefit: offer + '.' });
  assert.equal(text.split('**Headline**\n')[1].split('\n')[0], '> "' + offer + '"');
});

test('I5 the slide uses the supplied offer when no separate difference is parsed', async () => {
  const slide = (await translate()).split('### Key Slide: Differentiation')[1].split('## Product Demo')[0];
  assert.doesNotMatch(slide, /what your positioning statement says you offer/);
  assert.match(slide, /We ship GTM tools/);
});

test('I6 a complete benefit fills the result slot without a second subject after get', async () => {
  const craft = await run('craft_message', { ...copy, differentiation: capability });
  for (const text of [craft, await translate()]) {
    assert.doesNotMatch(text, /get your team works/i);
    assert.match(text, /work on the two or three GTM problems that matter/);
  }
  assert.match(craft.split('### Complete Positioning Statement')[1].split('### One-Sentence')[0], /work on the two or three GTM problems that matter/);
});

test('I6 a tagline cannot just echo the differentiator', async () => {
  for (const difference of [capability, 'Local review tools.']) {
    const full = await run('full_audit', { ...audit, key_differentiation: difference });
    const craft = await run('craft_message', { ...copy, differentiation: difference });
    for (const section of [full.split('### Tagline Options')[1].split('---')[0],
      craft.split('### Level 1: Tagline')[1].split('### Level 2')[0]]) {
      assert.match(section, /"[^"]+"/);
      assert.ok(!section.toLowerCase().includes('"' + difference.toLowerCase().replace(/\.$/, '') + '"'));
    }
  }
});

test('Major 1 keeps shared locations and rejects a second role without its own qualifier', async () => {
  for (const place of ['', ' in India', ' in Singapore']) {
    assert.match(await map('CMOs of growth stage B2B and ITeS firms' + place), /Workshop starting claim, supplied for review/);
  }
  for (const pair of ['Heads of sales and finance directors', 'CMOs of banks and retail CEOs',
    'CMOs of banks and CEOs of retailers', 'Heads of operations and finance managers in India']) {
    assert.match(await map(pair), /One segment per run/);
  }
});

test('Major 2 keeps support questions and measures only for a support audience or workflow', async () => {
  const audience = roles => roles + ' of growth stage B2B and ITeS firms';
  for (const role of ['founders', 'analysts', 'cofounders']) {
    for (const roles of [role + ' and Customer Success heads', 'Customer Success heads and ' + role]) {
      const text = await translate({ target_customer: audience(roles) });
      assert.doesNotMatch(text, /tickets or renewals|first response time/i);
    }
  }
  for (const input of [{ target_customer: audience('Customer Success heads') },
    { target_customer: audience('founders and Customer Success heads'), key_benefit: 'resolve support tickets faster' }]) {
    const text = await translate(input);
    assert.match(text, /tickets or renewals/i);
    assert.match(text, /first response time/i);
  }
});

test('Major 3 checks the supplied offer before using it on the differentiation slide', async () => {
  const slide = async positioning_statement => {
    const text = await translate({ positioning_statement, key_benefit: 'Choose a buyer' });
    return text.split('### Key Slide: Differentiation')[1].split('## Product Demo')[0];
  };
  for (const statement of ['We ship tools \u2014 we train teams.', 'We ship seamless innovative tools.',
    'We ship tools for client FixtureOnly.', 'We ship tools for FixtureOnly.',
    'We ship the only tools.', 'Agency hours.']) {
    const section = await slide(statement);
    assert.ok(section.includes(product_name + ': Choose a buyer\n'));
    assert.ok(!section.includes(statement));
  }
  const held = await translate({ positioning_statement: 'We ship unverified tools.', key_benefit: 'Choose a buyer' });
  assert.match(held, /Claim review before drafting/);
  assert.doesNotMatch(held, /Key Slide: Differentiation/);
  const selected = await slide('We ship tools. We serve a client.');
  assert.ok(selected.includes(product_name + ': We ship tools.\n'));
  assert.doesNotMatch(selected, /We serve a client/);
  assert.ok((await slide(claim)).includes(product_name + ': We ship GTM tools.\n'));
  assert.ok((await slide('What sets it apart: weekly reviews.')).includes(product_name + ': weekly reviews.\n'));
});

test('Major 4 asks a complete question and keeps the action in the first email body', async () => {
  const email = async extra => (await translate(extra)).split('### Email 1:')[1].split('### Email 2:')[0];
  const first = await email({});
  assert.equal(first.match(/\*\*Subject\*\*: (.+)/)[1], 'How would you work on the two or three GTM problems that matter?');
  assert.match(first.split('Hello,')[1], /work on the two or three GTM problems that matter\./);
  assert.match(await email({ key_benefit: 'Choose a buyer' }), /\*\*Subject\*\*: How would you choose a buyer\?\n/);
  assert.match(await email({ key_benefit: 'Fewer delays' }), /\*\*Subject\*\*: A question about fewer delays\n/);
});

test('R3 Major 1 checks each buyer even after a shared location', async () => {
  const long = 'CMOs of growth stage B2B and ITeS firms';
  const pairs = [
    long + ' in India and CEOs of banks',
    'Heads of sales and marketing in India and heads of finance in Japan',
    'Heads of sales and software engineers',
    'Heads of finance and sales representatives',
    'Directors of banks and insurers in Japan or VPs of retail',
    'Heads of growth and marketing in Spain and support managers',
    'CMOs of banks and insurers in France and operations leads',
    'Heads of sales and marketing in Brazil or software engineers',
    'Heads of sales and marketing in Brazil and regional representatives',
    'Heads of research and development in South Africa and owners of clinics',
    'Directors of banks and lenders in Canada and the United States and analysts',
    'Heads of operations and service engineers in Mexico',
    'Directors of finance or field representatives in Germany',
    'Heads of sales and marketing in Japan and founders in Singapore',
    'Heads of sales and marketing in India or chief risk officers',
    'Heads of growth and marketing in the United States and directors of logistics',
  ];
  const singles = [long, 'CMOs of growth stage B2B firms', 'Heads of sales and marketing',
    'Directors of banks and insurers', 'CMOs of banks or insurers',
    ...['India', 'Singapore', 'Japan', 'South Africa', 'the United States', 'India and Japan'].map(place => long + ' in ' + place)];
  for (const single of singles) assert.match(await map(single), /Workshop starting claim, supplied for review/);
  const admitted = [];
  for (const pair of pairs) if (!/One segment per run/.test(await map(pair))) admitted.push(pair);
  assert.deepEqual(admitted, []);
});

test('R3 Major 2 infers a support workflow from the whole audience or supplied work', async () => {
  const counts = async (roles, benefit = key_benefit) => {
    const text = await translate({ target_customer: roles + ' of growth stage B2B and ITeS firms', key_benefit: benefit });
    assert.match(text, /### Email 1/);
    return [(text.match(/tickets or renewals/gi) || []).length, (text.match(/first response time/gi) || []).length];
  };
  for (const single of ['Customer Success heads', 'Heads of Customer Success', 'Customer Success heads and support managers']) {
    assert.deepEqual(await counts(single), [2, 8]);
  }
  assert.deepEqual(await counts('founders and Customer Success heads', 'resolve support tickets faster'), [2, 7]);
  assert.deepEqual(await counts('accountants and Customer Success heads', 'resolve support tickets faster'), [2, 7]);
  for (const roles of ['accountants', 'founders, CROs and Customer Success heads']) assert.deepEqual(await counts(roles), [0, 0]);
  const mixed = ['accountants', 'consultants', 'auditors', 'brokers', 'architects', 'editors',
    'planners', 'designers', 'researchers', 'surveyors', 'librarians', 'coaches'].flatMap(role =>
    [role + ' and Customer Success heads', 'Customer Success heads and ' + role]);
  mixed.push('accountants or Customer Success heads', 'consultants & Customer Success heads',
    'Customer Success heads, consultants', 'accountants and heads of Customer Success',
    'heads of design and Customer Success heads', 'directors of research and Customer Success heads');
  const leaks = [];
  for (const roles of mixed) if ((await counts(roles)).some(Boolean)) leaks.push(roles);
  assert.deepEqual(leaks, []);
});

test('R3 Major 3 checks both slide candidates and uses neutral copy when neither is safe', async () => {
  const line = async (benefit, statement = 'Agency hours.') => {
    const text = await translate({ positioning_statement: statement, key_benefit: benefit });
    const section = text.split('### Key Slide: Differentiation')[1].split('## Product Demo')[0];
    return section.split('\n').find(row => row.startsWith(product_name + ': '))?.slice(product_name.length + 2);
  };
  const neutral = product_name + ' for ' + target_customer;
  assert.equal(await line('Choose a buyer'), 'Choose a buyer');
  assert.equal(await line('Choose a buyer', claim), 'We ship GTM tools.');
  assert.equal(await line('Choose a buyer', 'What sets it apart: weekly reviews.'), 'weekly reviews.');
  assert.equal(await line('Avoid double bookings between receptionists'), 'Avoid double bookings between receptionists');
  assert.equal(await line('Choose a go to market motion'), 'Choose a go to market motion');
  const unsafe = ['Choose a buyer \u2014 skip delays', 'Choose a buyer for client FixtureOnly', 'We ship seamless tools.',
    'Choose a buyer \u2013 avoid delays', 'Select a market \u002d reduce rework', 'Choose a buyer for customer FixtureOnly',
    'Plan a campaign for FixtureOnly', 'Choose a buyer for our clients', 'We ship innovative reports',
    'We deliver powerful tools.', 'We provide robust services.', 'We offer a revolutionary solution.',
    'Reach every buyer', 'Serve all markets', 'Grow faster for named partners'];
  const leaks = [];
  for (const [index, benefit] of unsafe.entries()) if (await line(benefit) !== neutral) leaks.push(index);
  for (const statement of ['We deliver tools used across every bank.', 'We ship tools used by all retailers.',
    'We provide tools trusted worldwide.', 'We build tools used everywhere.', 'We ship tools used across major banks.']) {
    if (await line('Choose a buyer', statement) !== 'Choose a buyer') leaks.push(statement);
  }
  assert.deepEqual(leaks, []);
});
