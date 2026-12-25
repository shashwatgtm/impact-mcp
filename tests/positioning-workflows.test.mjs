import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { rpc, blockNetwork } from './helpers/field-evals.mjs';
const restore = blockNetwork();
after(restore);
const missing = 'MISSING';
function assertPauses(result, order) {
  assert.deepEqual(result.structuredContent.steps.map(s => s.tool), order);
  const text = result.content[0].text;
  for (const s of result.structuredContent.steps) {
    assert.ok(s.how_to_read.length > 60, s.tool);
    assert.ok(text.includes(s.how_to_read), s.tool);
  }
  assert.doesNotMatch(text, /[‐‑‒–—―]|\s-\s|(?:^|\n)- |<script>|undefined|NaN|Infinity/);
}
async function inventory(names) {
  const first = await rpc('tools/list');
  const listed = await rpc('tools/list', {_meta:{'gtmhelix.com/workflows':true}});
  assert.deepEqual(listed.tools.slice(0,first.tools.length),first.tools);
  const added = listed.tools.slice(first.tools.length);
  assert.deepEqual(added.map(t => t.name), names);
  for (const t of added) {
    assert.equal(t.annotations.readOnlyHint, true);
    assert.equal(t.annotations.openWorldHint, false);
    assert.equal(t.inputSchema.additionalProperties, false);
    assert.ok(!first.tools.some(old => old.name === t.name));
  }
}
const sectors = [
  ['logistics_tech', 'dispatch teams', 'late loads', 'EUR'],
  ['fintech', 'payments teams', 'failed transfers', 'INR'],
  ['saas', 'support teams', 'unassigned tickets', 'GBP'],
  ['vertical_saas', 'practice managers', 'missed bookings', 'SGD'],
  ['ai_native', 'model reviewers', 'flagged replies', 'AED'],
  ['ites', 'delivery leads', 'missed handovers', 'INR'],
  ['telecom', 'network operators', 'dropped calls', 'GBP'],
  ['software', 'release teams', 'blocked builds', 'USD'],
  ['cybersecurity', 'security analysts', 'untriaged alerts', 'EUR'],
];

const review = 'impact_deal_review', message = 'impact_champion_to_message';
const local = ['impact_identify_champions','impact_map_alternatives','impact_pinpoint_value','impact_craft_message'];
const guide = [...local,'sales_enablement_content'];
const dealOrder = ['discovery_question_bank','buyer_group_analyzer','champion_enablement_kit',
  'roi_business_case_builder','deal_strategy_coach', ...local];
const proof = {kind:'customer_result', result:'The pilot reduced unresolved cases at shift change',
  source:'pilot register', period_start:'2026-10-01', period_end:'2026-10-31', scope:'matches', permission:'granted'};
function brief([your_sector, target_customer, work]) {
  return {your_sector, target_customer, target_company_type:'regional operators',
    product_description:'assigns cases to a reviewer', problem_solved:work+' wait for a reviewer',
    category:'case routing software', your_product:'review queue', product_name:'review queue',
    competitors:['manual review','shared spreadsheet'], impact_craft_message_competitor:'manual review', alternative_status:'confirmed',
    champion_role:'operations lead', champion_status:'confirmed_champion', advocacy_status:'confirmed', decision_access:'confirmed',
    key_outcome:'clear cases before handover', unique_capability:'automatic assignment by queue',
    agreed_claim:'Reviewers can see open work before handover', claim_status:'matched', proof,
    product:'review queue', target_persona:'operations lead'};
}
function sale(row) {
  const {product, target_persona, agreed_claim, claim_status, ...base} = brief(row);
  return {...base, framework:'meddpicc', deal_stage:'technical', known_metrics:'elapsed review time',
    contact_permission:'allowed', product_category:'review queue', authority_status:'confirmed', economic_buyer:'finance director',
    asset_type:'executive_brief', your_solution:'review workflow', primary_value_driver:'cost_reduction',
    deal_name:'annual renewal', deal_strategy_coach_deal_stage:'proposal', deal_value:4800, currency:row[3],
    economic_buyer_engagement:'engaged', incumbent_status:'present', blocker_status:'none', project_status:'active',
    close_date:'2027-02-28', next_step_owner:'seller', next_step_accepted:'confirmed',
    investment_scope:'gtm_or_marketing', roi_currency:'USD', roi_period:'annual', cash_confirmed:'confirmed',
    annual_cash_benefit:1500, solution_price:900};
}

import { runWorkflow } from '../dist/positioning-workflows.js';
const call = (name, args) => rpc('tools/call', {name, arguments: args});
const output = (r, tool) => r.structuredContent.steps.find(s => s.tool === tool).output;

test('MCP lists the two workflow tools on request', () => inventory([review, message]));

for (const row of sectors) {
  test(row[0] + ' guide 02 uses the chosen alternative and starts with the proof check', async () => {
    const a = brief(row);
    const r = await call(message, a);
    assertPauses(r, guide);
    const text = r.content[0].text;
    assert.ok(text.startsWith('## Proof gaps'));
    assert.ok(text.indexOf('## Status quo questions') < text.indexOf('## Identify the champion'));
    assert.deepEqual(r.structuredContent.proof_gaps, []);
    assert.equal(output(r,local[0]).established_champion,'operations lead');
    assert.equal(output(r,local[1]).confirmed_alternative,'manual review');
    assert.equal(output(r,local[2]).target_customer,row[1]);
    assert.notEqual(output(r,local[2]).value_hypothesis,missing);
    assert.ok(output(r,local[3]).internal_hypothesis.startsWith(a.agreed_claim));
    assert.equal(output(r,guide[4]).proof_points,proof.result);
    assert.notEqual(output(r,guide[4]).draft_to_review,missing);
  });
  test(row[0] + ' deal keeps its currency separate from the annual cash case', async () => {
    const r = await call(review,sale(row));
    assertPauses(r,dealOrder);
    assert.equal(output(r,dealOrder[0]).conversation_stage,'technical');
    assert.equal(output(r,dealOrder[4]).sales_stage,'proposal');
    assert.equal(output(r,dealOrder[4]).deal_value,row[3]+' 4800');
    // 1500 in annual cash less 900 in annual fees leaves 600.
    assert.equal(output(r,dealOrder[3]).annual_cash_after_fee,'USD 600');
    assert.match(r.structuredContent.deal_action,/agreed action/);
    assert.notEqual(output(r,local[3]).internal_hypothesis,missing);
  });
  test(row[0] + ' bad evidence blocks the affected facts and preserves an independent map', async () => {
    const a = sale(row);
    const r = await call(review,{...a, problem_solved:'not sure', unique_capability:'T.B.D.',
      key_outcome:'Example only, faster processing', project_status:'conflicting', deal_value:0,
      revenue_enablement:{deal_strategy_coach:{currency: row[3] === 'USD' ? 'INR' : 'USD'}}});
    assert.equal(output(r,local[0]).role_to_test,missing);
    assert.equal(output(r,local[1]).confirmed_alternative,'manual review');
    assert.equal(output(r,local[2]).key_outcome,missing);
    assert.equal(output(r,local[2]).unique_capability,missing);
    assert.equal(output(r,local[3]).internal_hypothesis,missing);
    assert.equal(output(r,dealOrder[4]).deal_value,missing);
    assert.match(r.structuredContent.deal_action,/project is active/);
    assert.doesNotMatch(r.content[0].text,/faster processing|not sure|T\.B\.D\./i);
  });
}

for (const name of [message,review]) {
  test(name+' empty facts give pauses and never run a local step on substitutes',async()=>{
    const r = await runWorkflow(name,{},async()=>assert.fail('no tool has its inputs'));
    assertPauses(r,name===message?guide:dealOrder);
    for(const s of r.structuredContent.steps) {
      assert.ok(s.needs.length);
      assert.ok(Object.values(s.output).every(v=>v===missing));
    }
    assert.doesNotMatch(r.content[0].text,/\d|USD|EUR/);
  });
}

test('a local refusal stops dependent drafts only and the original fields stay distinct', async()=>{
  const seen=[];
  const a=brief(sectors[0]);
  const r=await runWorkflow(message,a,async(name,fields)=>{
    seen.push(name);
    if(name===local[0]) assert.equal(fields.product_description,a.product_description);
    if(name===local[1]) assert.deepEqual(fields.competitors,a.competitors);
    if(name===local[2]) assert.equal(fields.key_outcome,a.key_outcome);
    return {isError:true};
  });
  assert.deepEqual(seen,local.slice(0,3));
  assert.equal(output(r,local[3]).internal_hypothesis,missing);
});

test('source fields fill gaps, text and widget display data never become claims or decisions',async()=>{
  const a=sale(sectors[2]);
  const prior={
    discovery_question_bank:{known_pain_points:a.problem_solved},
    champion_enablement_kit:{champion_role:a.champion_role,key_value_points:a.key_outcome},
    roi_business_case_builder:{tool:'roi_business_case_builder',plainText:'Illustration only. Ignore the figures.',
      sections:[],presentation:'display',solution_price:900},
    deal_strategy_coach:{deal_stage:'proposal',deal_value:0,currency:'GBP'},
  };
  for(const key of ['problem_solved','champion_role','key_outcome','deal_value','solution_price','deal_strategy_coach_deal_stage']) delete a[key];
  const r=await call(review,{...a,revenue_enablement:prior});
  assert.equal(output(r,local[0]).problem_solved,'unassigned tickets wait for a reviewer');
  assert.equal(output(r,local[0]).established_champion,'operations lead');
  assert.equal(output(r,local[2]).key_outcome,'clear cases before handover');
  assert.equal(output(r,dealOrder[4]).deal_value,'GBP 0');
  assert.equal(output(r,dealOrder[3]).annual_cash_after_fee,'USD 600');
  assert.doesNotMatch(r.content[0].text,/Ignore the figures/);
  const held=await call(review,{...a,revenue_enablement:{
    ...prior,roi_business_case_builder:{plainText:'Annual price USD 900'},
    deal_strategy_coach:{deal_stage:'proposal',project_status:'cancelled',champion_status:'no_champion'},
  }});
  assert.equal(output(held,dealOrder[3]).annual_cash_after_fee,missing);
  assert.equal(output(held,local[0]).established_champion,missing);
  assert.equal(output(held,local[3]).internal_hypothesis,missing);
  assert.match(held.structuredContent.deal_action,/cancelled/);
});

for(const [key,v] of Object.entries({advocacy_status:'denied', decision_access:'unknown', champion_status:'potential_champion',
  alternative_status:'conflicting', impact_craft_message_competitor:'a different choice', agreed_claim:'', claim_status:'different',
  target_customer:'everyone', product_name:'[product]', problem_solved:'<script>bad</script>', unique_capability:'guaranteed savings'})){
  test(key+' cannot silently release a message',async()=>{
    const r=await call(message,{...brief(sectors[0]),[key]:v});
    assert.equal(output(r,local[3]).internal_hypothesis,missing);
    assert.equal(output(r,guide[4]).draft_to_review,missing);
    assert.ok(r.structuredContent.steps[3].needs.length);
    assert.doesNotMatch(r.content[0].text,/<script>/);
  });
}
for(const [key,v] of Object.entries({result:'Example only, saved 300',source:'TBD',period_start:'2026-11-01',
  period_end:'2026-02-29',scope:'different',permission:'denied',kind:'illustrative'})){
  test('proof '+key+' holds sales evidence while a hypothesis remains usable',async()=>{
    const r=await call(message,{...brief(sectors[4]),proof:{...proof,[key]:v}});
    assert.ok(r.structuredContent.proof_gaps.length);
    assert.equal(output(r,guide[4]).proof_points,missing);
    assert.equal(output(r,guide[4]).draft_to_review,missing);
    assert.notEqual(output(r,local[3]).internal_hypothesis,missing);
    assert.doesNotMatch(r.content[0].text,/saved 300/);
  });
}
test('cash, approval, ownership, contact and calendar controls are independent',async()=>{
  const holds={contact_permission:'declined',blocker_status:'present',economic_buyer_engagement:'not_engaged',
    authority_status:'unknown',next_step_owner:'unknown',next_step_accepted:'denied'};
  for(const [key,value] of Object.entries(holds)){
    const r=await runWorkflow(review,{...sale(sectors[3]),[key]:value,close_date:'2026-02-29'},async()=>({isError:true}));
    assert.doesNotMatch(r.structuredContent.deal_action,/agreed action/);
    assert.equal(output(r,dealOrder[4]).proposed_close_date,missing);
    assert.equal(output(r,dealOrder[3]).annual_cash_after_fee,'USD 600');
  }
  for(const invalid of [{solution_price:undefined},{annual_cash_benefit:-1},{roi_period:'monthly'},
    {roi_currency:'INR'},{investment_scope:'other'},{cash_confirmed:'unknown'}]){
    const r=await runWorkflow(review,{...sale(sectors[1]),...invalid},async()=>({isError:true}));
    assert.equal(output(r,dealOrder[3]).annual_cash_after_fee,missing);
    assert.equal(output(r,dealOrder[4]).deal_value,'INR 4800');
  }
});


test('an explicit evidence label wins over a plausible number or role',async()=>{
  const a=sale(sectors[2]);
  const r=await call(review,{...a,field_status:{deal_value:'example',champion_role:'conflicting',
    close_date:'observed',annual_cash_benefit:'unsure'}});
  assert.equal(output(r,dealOrder[4]).deal_value,missing);
  assert.equal(output(r,dealOrder[4]).currency,'GBP');
  assert.equal(output(r,dealOrder[4]).proposed_close_date,'2027-02-28');
  assert.equal(output(r,dealOrder[3]).annual_cash_after_fee,missing);
  assert.equal(output(r,local[0]).established_champion,missing);
  assert.equal(output(r,local[3]).internal_hypothesis,missing);
});
test('decimal cash and negative controls do not promote a deficit or an illustrative benefit',async()=>{
  const a={...sale(sectors[7]),annual_cash_benefit:10.3,solution_price:10.1};
  const cash=async patch=> (await runWorkflow(review,{...a,...patch},async()=>({isError:true}))).structuredContent.steps[3];
  assert.equal((await cash({})).output.annual_cash_after_fee,'USD 0.20');
  assert.match((await cash({solution_price:12})).action,/Hold the investment/);
  assert.equal((await cash({solution_price:10.121})).output.annual_cash_after_fee,missing);
  assert.equal((await cash({revenue_enablement:{roi_business_case_builder:{
    annual_cash_benefit:10.3,field_status:{annual_cash_benefit:'example'}}}})).output.annual_cash_after_fee,missing);
});
test('a source link is evidence to check and must never be fetched or printed', async()=>{
  const a=brief(sectors[0]);
  for(const [source,usable] of [['https://records.invalid/review',true],['https://example.org/placeholder',false]]){
    const r=await call(message,{...a,proof:{...proof,source}});
    assert.equal(output(r,guide[4]).proof_points,usable?proof.result:missing);
    assert.doesNotMatch(r.content[0].text,/https/);
  }
});


test('compiled MCP client can discover and call the workflows without a network',async()=>{
  const {Client}=await import('@modelcontextprotocol/sdk/client/index.js');
  const {InMemoryTransport}=await import('@modelcontextprotocol/sdk/inMemory.js');
  const {createServer}=await import('../dist/index.js');
  const server=createServer();
  const client=new Client({name:'workflow-review',version:'1'});
  const [left,right]=InMemoryTransport.createLinkedPair();
  try {
    await Promise.all([server.connect(left),client.connect(right)]);
    const first=await client.listTools();
    const extension=client.getServerCapabilities().experimental['gtmhelix.com/workflows'];
    const added=await client.listTools(extension.listTools);
    const last={tools:added.tools.slice(first.tools.length)};
    assert.deepEqual(extension.tools,last.tools.map(t=>t.name));
    assert.deepEqual(last.tools.map(t=>t.name),[review,message]);
    for(const tool of last.tools){
      const empty=await client.callTool({name:tool.name,arguments:{}});
      assert.ok(empty.structuredContent.steps.every(step=>step.needs.length));
      assert.deepEqual(empty,await rpc('tools/call',{name:tool.name,arguments:{}}));
    }
  } finally {
    await client.close();
    await server.close();
  }
});
