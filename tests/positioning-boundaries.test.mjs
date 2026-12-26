import assert from 'node:assert/strict';
import test from 'node:test';
import { answerText, blockNetwork, call } from './helpers/field-evals.mjs';

const restore = blockNetwork();
test.after(restore);
const product = 'Sample Consulting';
const audience = 'founders, CMOs, CROs and Customer Success heads of growth stage B2B and ITeS firms';
const benefit = 'your team works on the two or three GTM problems that matter';
const statement = 'Agencies sell hours. We ship GTM tools.';
const long = 'CMOs of growth stage B2B and ITeS firms';
const translate = (target_customer, key_benefit = benefit, positioning_statement = statement) =>
  call('impact_translate_execution', { product_name: product, target_customer, key_benefit, positioning_statement });

function segments(group, inputs, single = false) {
  for (const [i, segment] of inputs.entries()) test('Segment ' + group + ' ' + (i + 1), async () => {
    const result = await call('impact_build_segment_message', { stage: 'map', brief: {
      product, product_description: 'AI native fractional CMO and free GTM tools', segments: [segment],
      problem: 'which motion, which customers, what to say, and how to close', category: 'GTM consulting',
      alternatives: ['Agencies'], desired_outcome: benefit, capability: 'Ships free GTM tools',
      trigger: 'leadership team disagrees on the buyer', measure: 'ROI on GTM and marketing investments',
      sector: 'GTM consulting', agreed_claim: statement, proof: { kind: 'none' },
    } });
    if (single) {
      assert.ok(!result.isError);
      assert.equal(result.structuredContent?.status, 'awaiting_choices');
      assert.match(answerText(result), /Workshop starting claim, supplied for review/);
    } else {
      assert.equal(result.isError, true);
      assert.equal(result.structuredContent, undefined);
      assert.match(answerText(result), /One segment per run/);
    }
  });
}

// Use the quoted cases and reconstruct the variants described only by their second role.
segments('report', [
  'Heads of operations and payroll clerks', 'Heads of finance and tax accountants',
  'Heads of procurement and warehouse supervisors', 'Heads of product and UX designers',
  'Heads of finance and insurance brokers', 'Heads of operations and procurement specialists',
  'Heads of risk and legal counsel', 'Heads of compliance and external auditors',
  'Heads of marketing and sales coordinators', long + ' in India or procurement specialists',
  'Heads of research and development in France and trial coordinators',
  'Heads of risk and compliance in France and legal advisers',
  'Heads of procurement and logistics in Spain and CFOs of banks',
  'Heads of operations and field engineers', 'Heads of sales and regional managers',
  'Heads of marketing and retail directors',
]);
segments('report controls', [long + ' in Portugal', long + ' in Chile and Peru',
  'Heads of logistics and procurement in Spain', 'Heads of risk and compliance in France',
  'CMOs of banks and insurers in Sweden', 'Heads of learning and development in Ireland'], true);
segments('fresh', [
  'Heads of nursing and hospital pharmacists', 'Heads of distribution or freight dispatchers',
  'Heads of strategy & independent copywriters', 'Directors of planning plus quantity surveyors',
  'Heads of sourcing as well as customs agents', 'Heads of design alongside product illustrators',
  'Heads of pricing together with insurance actuaries', 'Heads of education and school principals',
  'Heads of tax and general counsel', 'Heads of fulfilment and delivery staff',
  'Heads of research and clinical trial personnel', 'Chiefs of staff and legal aid workers',
  'Heads of operations and a purchasing assistant', 'Heads of content and a freelance writer',
  'Heads of finance and an independent trustee', 'Heads of design and people who review contracts',
  'Heads of sales and marketing in Italy or freelance translators',
  'Heads of sales and marketing in Italy and perhaps purchasing agents',
  'Heads of IT and security in Canada and outside counsel',
  'Heads of sales in Europe and product curators in Asia',
  'CMOs at banks and claims adjusters at insurers', 'CFOs for clinics or medical practitioners for hospitals',
  'HR leads in Ireland and payroll administrators', 'Regional wholesalers and heads of operations',
  'Program officers and heads of planning at charities', 'Payroll staff & finance leads at banks',
  'Copy editors, book reviewers and publishers', 'Heads of legal, independent mediators',
  'Heads of research / lab technicians', 'Heads of growth and maybe channel partners',
  'Heads of brand and, if relevant, event producers', 'Heads of quality and not just site inspectors',
  'Heads of sales and marketing in France and a buyer at a separate company',
  'CMOs of insurers and people responsible for external audits',
  'Heads of operations and those who approve expenses', 'Managers of clinics or veterinary surgeons',
  'Heads of engineering and recruiting staff in Canada', 'Heads of design and the board',
  'Directors of communications plus grant reviewers in Peru', 'Heads of care and health practitioners',
]);
segments('controls', [
  'Heads of research and development', 'Heads of finance and operations in Germany',
  'Heads of health and safety in Norway', 'Heads of sales and marketing in Kenya and Uganda',
  'Heads of talent and culture', 'Heads of IT and security', 'Directors of banks and credit unions',
  'Heads of supply chain and logistics', 'Heads of learning and development in the United Kingdom',
  'Heads of finance but not payroll clerks', 'CMOs of banks excluding insurance brokers',
  'Heads of sales in India', 'CMOs of industrial and consumer firms',
], true);

function buyers(group, inputs, expected = [0, 0], action = benefit) {
  for (const [i, buyer] of inputs.entries()) test('Audience ' + group + ' ' + (i + 1), async () => {
    const result = await translate(buyer, action);
    assert.ok(!result.isError);
    const text = answerText(result);
    assert.match(text, /### Email 1/);
    assert.match(text, /### Key Slide: Differentiation/);
    assert.deepEqual([(text.match(/tickets or renewals/gi) || []).length,
      (text.match(/first response time/gi) || []).length], expected);
  });
}
const both = (a, join, b) => [a + join + b, b + join + a];
const cs = 'Customer Success heads';
const bank = cs + ' at banks';
const first = bank + ' and accountants at retailers';
buyers('report', [
  ...both(bank, ' and ', 'accountants at retailers'), ...both(cs + ' in India', ' and ', 'consultants in Japan'),
  ...both('support heads for banks', ' and ', 'procurement specialists for insurers'),
  ...both('support heads of banks', ' and ', 'architects of hospitals'),
  bank + ' and designers at studios', cs + ' in France and surveyors in Spain',
  cs + ' for banks and editors for publishers', cs + ' of banks and brokers of insurers',
  ...['paralegals', 'translators', 'economists', 'proofreaders', 'procurement specialists', 'underwriters'].map(r => cs + ' and ' + r),
]);
buyers('report support', [bank + ' and insurers', cs + ' in India', 'support heads for banks', 'support heads of banks'], [2, 8]);
buyers('report unrelated', ['consultants at retailers', 'accountants at banks']);
buyers('report workflows', [first, 'accountants at retailers and ' + bank], [2, 7], 'resolve support tickets faster');
buyers('fresh', [
  ...both(cs + ' at clinics', ' and ', 'dietitians at hospitals'),
  ...both(cs + ' in Ireland', ' or ', 'photographers in Scotland'),
  ...both(cs + ' of credit unions', ' & ', 'cashiers of retailers'),
  ...both(cs + ' for insurers', ' plus ', 'editors for trade journals'),
  ...both(cs + ' at shops', ' as well as ', 'buyers at wholesalers'),
  ...both('support agents in Spain', ' alongside ', 'trainees in Italy'),
  ...both('heads of Customer Success at charities', ' together with ', 'fundraisers at museums'),
  ...both('support managers for clinics', ' / ', 'dentists for schools'),
  ...both(cs + ' at colleges', ', ', 'librarians at schools'),
  ...both(cs + ' in Belgium', '; ', 'interpreters in France'),
  ...both(cs + ' at banks and insurers', ' and ', 'planners at factories'),
  ...both(cs + ' in Chile and Peru', ' and ', 'attorneys in Argentina'),
  ...both(cs + ' at banks', ' and possibly ', 'independent appraisers'),
  ...both(cs + ' of hospitals', ' and ', 'medical staff'),
  ...both(cs + ' at banks', ' and ', 'heads of research'),
  ...both(cs + ' at banks', ' or ', 'people who check contracts'),
  ...both(cs + ' for clinics', ' and ', 'those who review claims'),
  cs + ' at banks, consultants at retailers and auditors at charities',
  'editors, ' + cs + ' in Italy and surveyors in Spain',
  cs + ' in Canada and not just tax preparers', 'advisers in India and possibly ' + cs + ' in Peru',
  'writers and editors without support duties', 'consultants without a customer support role',
]);
buyers('controls', ['Heads of Customer Success', 'support agents at banks and insurers',
  cs + ' in Portugal and Spain', 'support managers at clinics', 'Customer Success heads and support agents',
  'support heads at banks and support agents at retailers'], [2, 8]);
buyers('action controls', both(cs + ' in Spain', ' and ', 'planners in France'), [2, 7], 'resolve support tickets faster');
buyers('neutral controls', ['designers at studios and translators at agencies', 'editors in Spain and planners in Italy']);

// Synthetic marker with only the first letter capitalised.
const marker = 'Fixture' + 'placeholder';
const neutral = product + ' for ' + audience;
const choose = 'Choose a buyer';
const plain = 'Agency hours.';
function slides(group, rows) {
  for (const [i, [action, expected = neutral, intro = plain]] of rows.entries()) {
    test('Slide ' + group + ' ' + (i + 1), async () => {
      const result = await translate(audience, action, intro);
      assert.ok(!result.isError);
      const text = answerText(result);
      if (expected instanceof RegExp) {
        assert.match(text, expected);
        assert.doesNotMatch(text, /### Key Slide: Differentiation/);
        return;
      }
      const section = text.split('### Key Slide: Differentiation')[1]?.split('## Product Demo')[0];
      assert.ok(section);
      assert.ok(!section.toLowerCase().includes(marker.toLowerCase()));
      assert.deepEqual(section.split('\n').filter(row => row.startsWith(product + ': ')), [product + ': ' + expected]);
    });
  }
}
slides('report', [
  ...['uses our tools', 'recommends our service', 'chose our tools', 'cut delays in half',
    'approves our work', 'relies on our service', 'saved a week', 'doubled revenue',
    'reduced errors', 'reports fewer delays'].map(ending => [marker + ' ' + ending]),
  ['Plan reviews \u2014 save time'], ['Plan reviews \u2013 save time'], ['Plan reviews \u002d save time'],
  ['We deliver seamless reports'], ['Make innovative reports'], ['Plan reviews for ' + marker],
  ['Review orders with ' + marker], ['Reach every market'], ['Reach all buyers'],
  ['Plan reviews for a customer'], ['Provide a powerful platform'],
  ['Double revenue overnight'], ['Eliminate risk completely'], ['Deliver flawless results'],
  ['Get unlimited growth'], ['We ship unverified tools.', /Claim review before drafting/],
  ...['We deliver tools used across every bank.', 'We build tools used everywhere.',
    'We offer tools trusted worldwide.', 'We ship tools for ' + marker + '.', 'We ship seamless tools.',
    'What sets it apart: ' + marker + ' recommends our service.'].map(s => [choose, choose, s]),
]);
slides('report controls', [
  ['Use a one-page checklist', 'Use a one-page checklist'], ['Use an API checklist', 'Use an API checklist'],
  [choose, 'We ship GTM tools.', statement], [choose, 'We build tools.', 'We build tools.'],
  [choose, 'weekly reviews.', 'What sets it apart: weekly reviews.'],
  [choose, choose], ['Choose a go to market motion', 'Choose a go to market motion'],
  ['Avoid double bookings between receptionists', 'Avoid double bookings between receptionists'],
  ['Which CRM should we buy?', /book 45 minutes/i], ['Review customer requests', 'Review customer requests'],
]);
slides('fresh', [
  ...['backs the product', 'selected our service', 'attests to our results', 'achieved faster approvals',
    'says it works', 'saw lower costs', 'reports a shorter cycle', 'may recommend our work',
    'might have saved time', 'does not endorse us', 'never approved this', 'is said to use our tool',
    'benefits from our approach', 'has adopted the service', 'runs our software', 'proves the result',
    'gives us top marks', 'believes in our work', 'supports our approach', 'prefers our approach'].map(s => [marker + ' ' + s]),
  ['Recommended by ' + marker], ['Backed by ' + marker.toLowerCase()],
  ['Use our checklist according to ' + marker], ['Plan reviews for ' + marker.toLowerCase()],
  ['Choose a buyer, as ' + marker + ' did'], ['Choose a buyer and ' + marker + ' recommends us'],
  ['Our work earned their approval'], ['They achieved faster delivery'], ['We halved processing time'],
  ['Cut costs in half'], ['Triple your margins'], ['Achieve perfect accuracy'],
  ['Get instant results'], ['Deliver a guaranteed return', /Copy review before drafting/], ['Remove risk forever', /Claim review before drafting/],
  ['We can double your sales'], ['We may have reduced costs'], ['Teams report quicker approvals'],
  ['Increase profit without limit'], ['Expect a return within days'], ['Save a week on every order'],
  ['Sales improved last quarter'], ['Approvals are twice as fast'], ['Lower costs are assured'],
  [choose, choose, 'What sets it apart: ' + marker + ' cut expenses.'],
  [choose, choose, 'Unlike manual work, ' + marker + ' endorses us.'],
  [choose, choose, 'What sets it apart: ' + marker.toLowerCase() + ' prefers our service.'],
  [choose, choose, 'We deliver perfect results.'],
  [choose, choose, 'We offer unlimited returns.'],
  [choose, choose, 'What sets it apart: we doubled sales.'],
]);
slides('controls', [
  ...['Review the API checklist', 'Build a weekly plan', 'Review a weekly plan', 'Map the buying process',
    'Plan a review', 'Check the delivery schedule', 'Compare two proposals', 'Use a shared calendar',
    'Review a draft', 'Identify the right audience'].map(s => [s, s]),
  [choose, 'We provide tools.', 'We provide tools.'], [choose, 'monthly workshops.', 'What sets it apart: monthly workshops.'],
]);

for (const [i, action] of ['improve the handoffs that delay orders', 'save time on reporting',
  'reduce the delays that affect buyers', 'find the accounts that need attention'].entries()) {
  test('Email report controls ' + (i + 1), async () => {
    const phrase = action.replace(/^([a-z]+)/, '$1s');
    const text = answerText(await translate(audience, 'your team ' + phrase));
    const email = text.split('### Email 1:')[1].split('### Email 2:')[0];
    assert.equal(email.match(/\*\*Subject\*\*: (.+)/)[1], 'How would you ' + action + '?');
    const body = email.split('Hello,')[1];
    assert.ok(body.includes(action) || body.includes('your team ' + phrase));
  });
}
