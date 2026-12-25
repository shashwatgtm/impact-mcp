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
for (const term of ['code search', 'codebase', 'codebases', 'repository', 'repositories', 'pull request', 'pull requests']) {
  test('N2 recognizes engineering work described by ' + term, () => {
    assert.ok(namedTeams(term).includes('engineering'));
  });
}
