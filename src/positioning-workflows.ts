import type { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { dealFields, reviewDeal } from './deal-review.ts';
import { champion, choice, confirmed, copy, display, field, group, label, plain,
  proofReview, proofSchema, readFields, sector, statusField, type Facts } from './workflow-evidence.ts';
import { step, render, type Step } from './workflow-steps.ts';
import type { Invoke } from './segment-message.ts';
import { escapeDeep } from './escape-inputs.ts';

const position = {
  your_sector: sector,
  product_description: field('What the service does.'),
  problem_solved: field('Problem in the buyer’s words.'),
  target_company_type: field('Type of company to investigate.'),
  your_product: field('Product to compare.'),
  category: field('Category for the comparison.'),
  competitors: { type: 'array', items: field('An anonymous alternative.'), maxItems: 20,
    description: 'Include the current approach when the buyer names it.' },
  impact_craft_message_competitor: field('The alternative chosen from that list.'),
  alternative_status: confirmed,
  champion_role: field('Role only. Omit names.'), champion_status: champion,
  advocacy_status: confirmed, decision_access: confirmed,
  target_customer: field('Confirmed buyer segment for the value and message steps.'),
  key_outcome: field('Outcome to test in plain words without figures.'),
  unique_capability: field('Capability to test without claims of superiority.'),
  product_name: field('Seller product label for the message.'),
  agreed_claim: field('Starting claim from the Positioning Workshop without figures.'),
  claim_status: choice('Does the workshop claim match this buyer, outcome and capability?', 'matched', 'different'),
  proof: proofSchema,
};
const sales = {
  product: field('Product for the sales material.'),
  target_persona: field('Sales audience by role.'),
};
const extension = 'gtmhelix.com/workflows';
const reviewName = 'impact_deal_review', messageName = 'impact_champion_to_message';
function define(name: string, title: string, purpose: string, fields: Facts) {
  return { name, title, _meta: { [extension]: true }, description: purpose +
    ' Use only anonymised facts. Label uncertain or conflicting decisions and omit examples. Read each pause before using a draft. No external calls.',
    inputSchema: group('Supply the facts available. Missing facts remain open.', {
      ...fields, field_status: statusField(Object.keys(fields)),
    }),
    annotations: { title, readOnlyHint: true, destructiveHint: false, openWorldHint: false } };
}
export const workflows = [
  define(reviewName, 'Review a deal and its positioning',
    'Check discovery, authority, the internal case, cash and blockers before testing a deal message. Include Revenue Enablement results when available.',
    { ...position, ...dealFields }),
  define(messageName, 'Turn a champion brief into a sales message',
    'Start with the Positioning Workshop claim. Check proof gaps and the status quo before drafting a message and a sales brief.',
    { ...position, ...sales }),
];

const show = (s?: string) => s && display(s);
const supplied = (fields: Facts) => Object.fromEntries(Object.entries(fields).filter(([, v]) => v !== undefined));

// Local tools produce long documents with examples and suggested statements.
// Only project the requested section. Never send generated prose to a later method.
async function run(invoke: Invoke, tool: string, args: Facts, pattern: RegExp) {
  const result = await invoke(tool, supplied(args));
  if (result.isError) return;
  const text = result.content?.find(p => p.type === 'text')?.text;
  if (!text || /# Claim review before drafting|^Use not approved/m.test(text)) return;
  const part = pattern.exec(text)?.[1]?.replaceAll('**', '').trim();
  if (!part || /(?:\b(?:example|illustrative|not supplied|unknown)\b|[“”]|\d|[<>])/i.test(part.replace(/\bB2[BC]\b/gi, ''))) return;
  return plain(part);
}

export async function runWorkflow(name: string, input: unknown, invoke: Invoke) {
  const a = readFields(input);
  const deal = name === reviewName ? reviewDeal(a) : undefined;
  const steps: Step[] = deal ? deal.steps : [];
  const product = copy(a.product_description), target = copy(a.target_customer);
  const problem = deal ? deal.problem : copy(a.problem_solved);
  const role = deal ? deal.role : copy(a.champion_role);
  const status = deal ? deal.status : label(champion, a.champion_status);
  const advocate = label(confirmed, a.advocacy_status), access = label(confirmed, a.decision_access);
  const capability = copy(a.unique_capability), outcome = deal ? deal.outcome : copy(a.key_outcome);
  const category = copy(a.category), compare = copy(a.your_product);
  const productName = copy(a.product_name), claim = copy(a.agreed_claim);
  const sectorArgs = { your_sector: label(sector, a.your_sector) };
  const proof = proofReview(a.proof);
  const questions = [
    'How does the buyer handle this today and who owns that work?',
    'What does the current approach cost the buyer in time or money?',
    'What makes doing nothing acceptable? What would change that decision?',
  ];

  const identify = { product_description: product, problem_solved: problem,
    target_company_type: copy(a.target_company_type), ...sectorArgs };
  const suggested = product && problem && await run(invoke, 'impact_identify_champions', identify,
    /\*\*Most Likely Role\*\*:\s*([^\n]+)/);
  const owner = role && status === 'confirmed_champion' && advocate === 'confirmed' && access === 'confirmed'
    ? role : undefined;
  steps.push(step('impact_identify_champions', 'Identify the champion', {
    product_description: show(product), problem_solved: show(problem), role_to_test: suggested,
    champion_role: show(role), reported_status: status?.replaceAll('_', ' '),
    advocacy: advocate, decision_access: access, established_champion: show(owner),
  }, 'Check what the contact did to advocate for the change and which decision maker they reached.', escapeDeep(identify)));

  const raw = Array.isArray(a.competitors) && a.competitors.length <= 20 ? a.competitors : [];
  const alternatives = raw.map(v => copy(v)).filter((v): v is string => !!v);
  const selected = copy(a.impact_craft_message_competitor);
  const mapping = { your_product: compare, category, competitors: alternatives, your_strengths: capability, ...sectorArgs };
  const question = compare && category && alternatives.length > 0
    ? await run(invoke, 'impact_map_alternatives', mapping, /^\| [^\n]+? \| ([^|\n]+\?) \|$/m) : undefined;
  const alternative = question && selected && alternatives.includes(selected) && a.alternative_status === 'confirmed'
    ? selected : undefined;
  steps.push(step('impact_map_alternatives', 'Map alternatives', {
    your_product: show(compare), category: show(category), alternatives: alternatives.length ? alternatives.map(display).join(', ') : undefined,
    buyer_question: question, confirmed_alternative: show(alternative),
  }, 'Compare the same task under the same conditions. Confirm the buyer’s choice from the list.',
  escapeDeep(mapping), raw.length > alternatives.length ? ['a clear description for each uncertain alternative'] : []));

  const valueArgs = { target_customer: target, key_outcome: outcome, unique_capability: capability,
    product_name: productName, category, customer_metrics: proof.result, ...sectorArgs };
  const value = target && outcome && capability && await run(invoke, 'impact_pinpoint_value', valueArgs,
    /### Version 2 \(Outcome-focused\)\s*\n> ([^\n]+)/);
  steps.push(step('impact_pinpoint_value', 'Test the value', {
    target_customer: show(target), key_outcome: show(outcome), unique_capability: show(capability),
    value_hypothesis: value, evidence: proof.result ? 'Record supplied for review' : undefined,
  }, 'Check the baseline and what else changed during the measurement period.', escapeDeep(valueArgs), proof.needs));

  // A missing workshop claim blocks guide 02 copy. A deal can be reviewed
  // independently of the workshop. Never silently replace an explicit claim.
  const needsClaim = !deal || a.agreed_claim !== undefined || a.claim_status !== undefined;
  const aligned = claim && a.claim_status === 'matched' ? claim : undefined;
  const messageArgs = { product_name: productName, target_customer: target, customer_need: problem,
    product_category: category, key_benefit: outcome, differentiation: capability, competitor: alternative, ...sectorArgs };
  const missing = Object.entries({ champion_map: suggested, established_champion: owner, confirmed_alternative: alternative,
    value_hypothesis: value, problem, product_name: productName, ...(needsClaim ? { matched_workshop_claim: aligned } : {}) })
    .filter(([, v]) => !v).map(([key]) => key.replaceAll('_', ' '));
  const draft = missing.length ? undefined : await run(invoke, 'impact_craft_message', messageArgs,
    /### One-Sentence Version\s*\n> ([^\n]+)/);
  const message = draft && aligned ? display(aligned) + '\n\n' + draft : draft;
  steps.push(step('impact_craft_message', 'Draft the message', {
    ...(needsClaim ? { workshop_claim: show(claim) } : {}), internal_hypothesis: message,
    comparison_to_test: message && alternative && capability
      ? 'Compare ' + display(capability) + ' with ' + display(alternative) + ' on the same task.' : undefined,
  }, 'Keep the draft internal until the buyer recognises the problem and the evidence owner checks its scope.',
  escapeDeep(messageArgs), missing));

  if (!deal) {
    const destination = copy(a.product), persona = copy(a.target_persona);
    const complete = message && destination && persona && proof.result;
    steps.push(step('sales_enablement_content', 'Sales brief for review', {
      product: show(destination), target_persona: show(persona), proof_points: show(proof.result),
      draft_to_review: complete ? message : undefined,
    }, complete ? 'Review the claim, proof and audience together before sharing any fields.'
      : 'Resolve the gaps before preparing sales material. No sales material was sent.',
    {}, message ? [] : ['the internal message']));
  }
  const gaps = [...proof.needs];
  if (needsClaim && !aligned) gaps.push('a matching Positioning Workshop claim');
  const structuredContent = { proof_gaps: gaps, status_quo_questions: questions, steps,
    tool: name, ...(deal ? { deal_action: deal.action } : {}) };
  return { content: [{ type: 'text' as const, text: (deal ? '## Next deal action\n\n' + deal.action + '\n\n' : '') + render(steps, gaps, questions) }], structuredContent };
}

// Hosts can opt into the additive inventory per request or during initialization.
export function attachWorkflows(server: Server) {
  server.registerCapabilities({ experimental: { [extension]: {
    tools: workflows.map(t => t.name), listTools: { _meta: { [extension]: true } },
  } } });
  const handlers = (server as any)._requestHandlers as Map<string, (request: any, extra: any) => Promise<any>>;
  const list = handlers.get('tools/list')!, call = handlers.get('tools/call')!;
  handlers.set('tools/list', async (request, extra) => {
    const result = await list(request, extra);
    const enabled = request.params?._meta?.[extension] === true || server.getClientCapabilities()?.experimental?.[extension] !== undefined;
    return enabled ? { ...result, tools: [...result.tools, ...workflows] } : result;
  });
  handlers.set('tools/call', (request, extra) => workflows.some(t => t.name === request.params.name)
    ? runWorkflow(request.params.name, request.params.arguments, (name, args) =>
      call({ ...request, params: { name, arguments: args } }, extra))
    : call(request, extra));
}
