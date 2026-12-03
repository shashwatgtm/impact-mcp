import { test } from 'node:test';
import assert from 'node:assert/strict';
import handler from '../netlify/functions/mcp.mjs';

const call = async (name, args) => {
  const response = await handler(new Request('http://localhost/mcp', {
    method:'POST', headers:{'content-type':'application/json',accept:'application/json, text/event-stream'},
    body:JSON.stringify({jsonrpc:'2.0',id:1,method:'tools/call',params:{name,arguments:args}}),
  }));
  const { result } = await response.json();
  return { result, text: result.content.map(item => item.text).join('\n') };
};

const base = {
  product_description:'Software for approval routing',
  potential_segments:['Wholesale distributors','Retail chains'],
  current_customers:'Wholesale distributors; Retail chains',
  customer_pain:'Wholesale distributors miss approval deadlines. Retail chains report delays.',
  average_deal_size:'USD 18,000 per year',
  company_counts:'Wholesale distributors: 24; Retail chains: 8',
  percent_matching_icp:50, year_one_share_percent:25,
};
const anchor = async args => (await call('impact_anchor_market',{...base,...args})).text;

test('exact USD and attributed evidence support ranking and sized plans', async () => {
  // 24 x $18,000 is $432,000. Half qualifies, giving $216,000 SAM. A quarter gives $54,000 and three customers.
  const text = await anchor({});
  assert.match(text,/Recommended Beachhead: Wholesale distributors/);
  assert.match(text,/\$432,000/);
  assert.match(text,/\$54,000/);
});

test('uncertain evidence and non USD amounts withhold the recommendation', async () => {
  // The apparent 24 x 18,000 is unusable with either a range or a foreign currency.
  for (const args of [{average_deal_size:'EUR 18,000'},{average_deal_size:'USD 18,000 for illustration only'},
    {average_deal_size:'USD 18,000 to USD 20,000'},{customer_pain:'Wholesale distributors need this. Retail chains have yet to report a problem.'}]) {
    const text = await anchor(args);
    assert.match(text,/MISSING:/);
    assert.doesNotMatch(text,/Recommended Beachhead:|### Year 1:|Beachhead Expansion Path/);
  }
  const range = await anchor({company_counts:'Wholesale distributors: 24 to 30; Retail chains: 8'});
  assert.doesNotMatch(range,/\$432,000/);
});

test('equal top scores give the same hold in either order', async () => {
  // Equal company counts make both budget scores 5. Both share two customer and pain terms, making 4 + 5 + 3 + 4 + 3 = 19.
  const args = {company_counts:'Wholesale distributors: 24; Retail chains: 24'};
  const result = await anchor(args);
  assert.match(result,/tie for the top score \(19\/25\)/);
  assert.doesNotMatch(result,/Recommended Beachhead:|### Year 1:|Beachhead Expansion Path/);
  assert.equal(result,await anchor({...args,potential_segments:[...base.potential_segments].reverse()}));
});
