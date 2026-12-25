import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer, namedTeams } from '../dist/index.js';

const server = createServer();
test.after(() => server.close());
async function call(name, args) {
  const result = await server._requestHandlers.get('tools/call')({
    method: 'tools/call', params: { name, arguments: args },
  }, {});
  assert.ok(!result.isError, result.content[0].text);
  return result.content[0].text;
}

const books = 'close the books faster, reconcile bank feeds automatically and give the CFO a live cash position every morning without spreadsheets';
const hint = 'To add: a headline that names all the results';
const translate = (key_benefit, options = {}) => call('impact_translate_execution', {
  target_customer: 'operations leaders', positioning_statement: 'We help operations leaders improve results.',
  key_benefit, channels: ['website', 'sales_deck'], ...options,
});
const headline = text => text.match(/\*\*Headline\*\*\n> "(.+)"/)?.[1];
function checkPartial(text, expected) {
  assert.equal(headline(text), expected);
  assert.equal(text.split(hint).length, 2);
  const seller = text.split('## Decisions by role')[1].split('**Next Step**')[0];
  assert.ok(seller.split('\n').includes(hint));
}

test('N1 keeps the first complete action and puts the reminder only in seller notes', async () => {
  checkPartial(await translate(books, { channels: ['website', 'linkedin', 'cold_email', 'sales_deck', 'product_demo'] }),
    'Close the books faster');
  const whole = await translate('cut onboarding time, reduce churn, improve renewal rates and raise expansion revenue');
  assert.equal(headline(whole), 'Cut onboarding time, reduce churn, improve renewal rates and raise expansion revenue');
  assert.ok(!whole.includes(hint));
});
test('N1 skips an unproved percentage and keeps the next whole benefit', async () => {
  checkPartial(await translate('reduce cloud spend by 30%, cut alert noise and fix misconfigurations before audit'),
    'Cut alert noise and fix misconfigurations before audit');
});
test('N1 keeps the first analytics item and rejects isolated words', async () => {
  checkPartial(await translate('unify product analytics, session replay, feature flags, experiments and surveys in one open source platform that engineers can self host'),
    'Unify product analytics');
  const fragments = await translate('cost, time, effort, waste, churn, margin, quality, speed, risk, safety, trust, reach, adoption');
  assert.equal(headline(fragments), 'The product for operations leaders');
  assert.ok(!fragments.includes(hint));
});
test('N1 names Ramp once on the title slide and keeps the benefit over the category', async () => {
  for (const options of [{}, { target_customer: 'CFOs at mid-market companies', positioning_statement: 'Ramp is a spend platform that helps teams close the books.' }]) {
    const text = await translate(books, { product_name: 'Ramp', ...options });
    assert.ok(text.includes('| 1 | Title | Ramp: Close the books faster |'));
    checkPartial(text, 'Close the books faster');
  }
});
test('N1 accepts a complete three word noun phrase', async () => {
  checkPartial(await translate('fewer overdue invoices, clearer credit decisions and full visibility into every balance and every historical transaction in the business'),
    'Fewer overdue invoices');
});

async function role(product_description) {
  const text = await call('impact_identify_champions', {
    product_description, target_customer: 'mid-size software companies', problem_solved: 'teams lose time',
  });
  return text.match(/\*\*Most Likely Role\*\*: (.+)/)?.[1];
}
test('N2 restores the engineering champion for Sourcegraph and preserves control roles', async () => {
  const generic = 'The department head who owns this problem';
  for (const [description, expected] of [
    ['Help desk software with a VS Code extension', 'Head of Customer Success or Support (read from the team your problem text names: customer success or support)'],
    ['Snyk', generic], ['CodeRabbit', generic], ['AI assistant that suggests code completions', 'Business lead who feels the problem'],
    ['Low-code workflow builder', 'Team or platform lead'], ['Visual Studio Code', generic], ['VS Code', generic], ['Acme Code', generic],
  ]) assert.equal(await role(description), expected, description);
  assert.equal(await role('Sourcegraph code search across every repository in the company'),
    'Engineering or Platform Lead (read from the team your problem text names: engineering)');
});
for (const [term, example] of [
  ['code search'], ['codebase'], ['codebases'],
  ['repository', 'Git repository'], ['repositories', 'source repositories'],
  ['pull request', 'pull request reviews'], ['pull requests', 'review pull requests'],
]) {
  test('N2 recognizes engineering work described by ' + term, () => {
    assert.ok(namedTeams(example ?? term).includes('engineering'));
    if (example) assert.ok(!namedTeams(term).includes('engineering'));
  });
}

test('N3 tries the first action of a long final pair after skipping a figure', async () => {
  checkPartial(await translate('pay employees in 150 countries, file local taxes automatically and keep every contract compliant'),
    'File local taxes automatically and keep every contract compliant');
  checkPartial(await translate('pay employees in many countries, file local taxes automatically and keep every contract compliant with changing labour law in each market'),
    'Pay employees in many countries');
  checkPartial(await translate('pay employees in 150 countries, file local taxes automatically and keep every contract compliant with changing labour law in each market'),
    'File local taxes automatically');
});
test('N3 ignores and inside parentheses when checking the first action', async () => {
  checkPartial(await translate('pay employees in 150 countries, file local taxes (state and federal) automatically and keep every contract compliant with changing labour law in each market'),
    'File local taxes (state and federal) automatically');
});

test('N4 distinguishes clinical records from Git hosting and code review', async () => {
  for (const description of ['Code review tool that comments on pull requests', 'Git repository hosting for software teams']) {
    assert.ok(namedTeams(description).includes('engineering'), description);
  }
  const clinical = 'Clinical document repository for hospital records teams';
  assert.ok(!namedTeams(clinical).includes('engineering'));
  assert.equal(await role(clinical), 'The department head who owns this problem');
});
test('N4 preserves sales and HR teams without inferring engineering from documents', () => {
  assert.deepEqual(namedTeams('a repository of approved sales collateral'), ['sales']);
  assert.deepEqual(namedTeams('policy repository for HR teams'), ['people', 'risk']);
});
test('N4 distinguishes procurement from opening or merging pull requests', () => {
  for (const description of ['open a pull request', 'merge pull requests']) {
    assert.ok(namedTeams(description).includes('engineering'), description);
  }
  assert.ok(!namedTeams('publishers pull requests for proposals').includes('engineering'));
});

test('N5 skips a cut recipient phrase and preserves complete action headlines', async () => {
  for (const [benefit, expected] of [
    ['pay employees in 150 countries, file local taxes automatically and keep every contract compliant with changing labour law in each market',
      'File local taxes automatically'],
    ['pay employees in 150 countries, file local taxes automatically and keep every contract compliant',
      'File local taxes automatically and keep every contract compliant'],
    ['pay employees in many countries, file local taxes automatically and keep every contract compliant with changing labour law in each market',
      'Pay employees in many countries'],
    ['cut cloud costs by 40%, rightsize idle instances automatically and alert finance owners before any monthly budget is breached in any region',
      'Rightsize idle instances automatically'],
    ['save 10 hours a week, route every inbound lead to the right rep in seconds and book meetings straight onto their calendars without back and forth email',
      'Route every inbound lead to the right rep in seconds'],
    ['trusted by 2,000 teams, sync (inventory and orders) across stores and give buyers a live view of stock in every warehouse and channel worldwide',
      'Sync (inventory and orders) across stores'],
  ]) checkPartial(await translate(benefit), expected);

  const text = await translate('reconcile bank feeds in 40 currencies, give finance teams and operations leaders a single live view of cash across every entity worldwide');
  const fallback = 'The product for operations leaders';
  assert.equal(headline(text), fallback);
  assert.ok(text.includes('- **The message**: ' + fallback + '\n'));
  assert.ok(text.includes('| 1 | Title | the product: ' + fallback + ' |'));
  assert.ok(!text.includes(hint));
});
