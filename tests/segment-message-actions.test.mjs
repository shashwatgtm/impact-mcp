import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { parseHTML } from 'linkedom';
import { CHAIN_RESULTS_HTML } from '../dist/chain-results-html.js';
import handler from '../netlify/functions/mcp.mjs';
import { segmentToolName } from './helpers/segment-handoff-inventory.mjs';

const brief = {
  product: 'Invoice review software',
  product_description: 'Checks invoice exceptions and assigns them to finance teams',
  segments: ['regional manufacturers'],
  problem: 'Finance teams cannot see who owns each invoice exception',
  category: 'invoice review software',
  alternatives: ['manual invoice review', 'the existing spreadsheet'],
  desired_outcome: 'Assign an owner to each exception before the close',
  capability: 'exception tracking with a dated assignment record',
  trigger: 'The finance team could not show who owned each exception at close',
  measure: 'Time from invoice exception to assignment',
  sector: 'software',
  proof: { kind: 'none' },
};

async function rpc(method, params) {
  const response = await handler(new Request('https://unit.invalid/mcp', {
    method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  }));
  const envelope = await response.json();
  assert.ok(envelope.result, JSON.stringify(envelope));
  return envelope.result;
}

const segmentCall = args => rpc('tools/call', { name: segmentToolName, arguments: args });

async function call(args) {
  const result = await segmentCall(args);
  assert.ok(!result.isError, JSON.stringify(result));
  return result;
}

async function publishedSegment() {
  const { tools } = await rpc('tools/list', {});
  return tools.find(tool => tool.name === segmentToolName);
}

function render(result, host) {
  const { window: domWindow, document } = parseHTML(CHAIN_RESULTS_HTML);
  const window = { addEventListener: domWindow.addEventListener };
  const messages = [];
  const parent = { postMessage: m => messages.push(m) };
  window.parent = host === 'openai' ? window : parent;
  if (host === 'openai') {
    window.openai = { toolResponseMetadata: result._meta, sendFollowUpMessage: ({ prompt }) => messages.push(prompt) };
  }
  const source = CHAIN_RESULTS_HTML.match(/<script>([\s\S]*?)<\/script>/)[1];
  document.body.getBoundingClientRect = () => ({ height: 700 });
  vm.runInNewContext(source, { window, document, setTimeout, clearTimeout, console });
  if (host === 'bridge') {
    const receive = data => {
      const event = new domWindow.Event('message');
      Object.assign(event, { source: parent, origin: 'https://host.invalid', data: { jsonrpc: '2.0', ...data } });
      domWindow.dispatchEvent(event);
    };
    receive({ id: 'helix-results-init', result: {} });
    receive({ method: 'ui/notifications/tool-result', params: result });
  }
  const buttons = [...document.querySelectorAll('#result button')];
  const prompts = () => host === 'openai' ? messages : messages.filter(m => m.method === 'ui/message').map(m => m.params.content[0].text);
  return { buttons, prompts };
}

test('map choices carry their option number and result reference on both widget bridges', async () => {
  const map = await call({ stage: 'map', brief });
  assert.deepEqual(map.structuredContent.brief, brief);
  const ref = map.structuredContent.result_ref;
  assert.match(ref, /^[a-f0-9]{64}$/);
  assert.ok(map.content[0].text.includes(ref));
  assert.deepEqual(map._meta.helixResults.chain, map.structuredContent);
  for (const host of ['openai', 'bridge']) {
    const { buttons, prompts } = render(map, host);
    assert.deepEqual(prompts(), []);
    for (const button of buttons) button.click();
    assert.deepEqual(prompts(), [
      'Select champion option 1 for Helix result ' + ref + '.',
      ...map.structuredContent.alternative_choices.map((_, i) => 'Select alternative option ' + (i + 1) + ' for Helix result ' + ref + '.'),
    ]);
  }
});

test('handoff approval displays the destination and every shared field before sending a fixed choice', async () => {
  const evidence = {
    kind: 'customer_result',
    result: 'The pilot reduced the time to assign an invoice exception owner',
    source: 'https://example.invalid/approved-evidence',
    period: 'The pilot month',
  };
  for (const proof of [brief.proof, evidence]) {
    const submitted = { ...brief, proof };
    const map = await call({ stage: 'map', brief: submitted });
    const result = await call({ stage: 'message', brief: submitted, review_receipt: map.structuredContent.review_receipt,
      choices: { confirmed: true, champion: 'Finance lead', champion_segment: 'finance leads at ' + brief.segments[0], alternative: brief.alternatives[0] } });
    const { actions, result_ref: ref } = result.structuredContent;
    const sales = proof === evidence;
    assert.deepEqual(actions.map(action => action.kind), sales ? ['sales', 'discovery'] : ['discovery']);
    assert.notEqual(ref, map.structuredContent.result_ref);
    assert.ok(result.content[0].text.includes(ref));
    assert.deepEqual(result._meta.helixResults.chain, result.structuredContent);

    for (const host of ['openai', 'bridge']) {
      const { buttons, prompts } = render(result, host);
      assert.equal(buttons.length, actions.length);
      assert.deepEqual(prompts(), []);
      for (const [index, action] of actions.entries()) {
        const button = buttons[index];
        const panel = button.closest('details');
        assert.ok(panel.textContent.includes(action.destination.split(' / ')[0]));
        assert.deepEqual([...panel.querySelectorAll('pre')].map(field => field.textContent),
          Object.values(action.fields).map(value => Array.isArray(value) ? value.join('\n') : String(value)));
        panel.open = true;
        button.click();
      }
      const expected = [];
      if (sales) expected.push('Approve the fields shown for drafting the sales kit in CRAFT Content');
      expected.push('Approve the fields shown for drafting discovery questions in Revenue Enablement');
      assert.deepEqual(prompts(), expected.map(choice => `${choice} for Helix result ${ref}.`));
    }
  }
});

test('the seller confirms the three map choices and the message uses the same brief and receipt', async () => {
  // Case: the finance lead is the seller's champion hypothesis. With the map receipt and all three choices confirmed,
  // the given target goes to the value step and the existing spreadsheet goes to the message step.
  const definition = await publishedSegment();
  const { stage, choices: choicesSchema } = definition.inputSchema.properties;
  assert.match(stage.description, /seller confirms the champion, target customer wording and alternative in chat/);
  assert.match(choicesSchema.description, /confirmed by the seller/);
  assert.match(choicesSchema.properties.champion.description, /seller chose.*hypothesis/i);
  assert.match(choicesSchema.properties.champion_segment.description, /seller confirmed/);
  assert.match(definition.description, /matching result_ref/);

  const map = await call({ stage: 'map', brief });
  const choices = {
    confirmed: true,
    champion: 'Finance lead',
    champion_segment: 'finance leads at regional manufacturers',
    alternative: 'the existing spreadsheet',
  };
  const message = await call({ stage: 'message', brief, review_receipt: map.structuredContent.review_receipt, choices });
  assert.equal(message.structuredContent.steps[0].inputs.target_customer, choices.champion_segment);
  assert.equal(message.structuredContent.steps[1].inputs.competitor, choices.alternative);
});

test('the seller can choose doing nothing while the buyer remains the source of the desired outcome', async () => {
  // Variant: the provided list has two alternatives and no status quo entry named Doing nothing.
  // The map adds Doing nothing. The seller can confirm it. The buyer's desired outcome remains in the value input.
  const { brief: briefSchema, choices: choicesSchema } = (await publishedSegment()).inputSchema.properties;
  assert.match(choicesSchema.properties.alternative.description, /seller chose from the map/);
  assert.match(briefSchema.properties.desired_outcome.description, /outcome the buyer wants/);

  const map = await call({ stage: 'map', brief });
  assert.ok(map.structuredContent.alternative_choices.includes('Doing nothing'));
  const choices = {
    confirmed: true,
    champion: 'Finance operations manager',
    champion_segment: 'finance teams at regional manufacturers',
    alternative: 'Doing nothing',
  };
  const message = await call({ stage: 'message', brief, review_receipt: map.structuredContent.review_receipt, choices });
  assert.equal(message.structuredContent.steps[0].inputs.key_outcome, brief.desired_outcome);
  assert.equal(message.structuredContent.message_pack.alternative, 'Doing nothing');
});

test('a suggested champion and matching receipt leave the handoff paused without seller confirmation', async () => {
  // Edge: the brief and receipt both match and the three choices are valid. False confirmation means the seller
  // still needs to decide. The response asks for that confirmation and offers no downstream handoff.
  const { choices: choicesSchema } = (await publishedSegment()).inputSchema.properties;
  assert.match(choicesSchema.properties.confirmed.description, /only after the seller confirms all three choices in chat/i);
  const map = await call({ stage: 'map', brief });
  const choices = {
    confirmed: false,
    champion: 'Finance lead',
    champion_segment: 'finance leads at regional manufacturers',
    alternative: 'manual invoice review',
  };
  const result = await segmentCall({ stage: 'message', brief, review_receipt: map.structuredContent.review_receipt, choices });
  assert.equal(result.isError, true);
  assert.match(result.content[0].text, /Pause for your choices/);
  assert.equal(result.structuredContent, undefined);
});
