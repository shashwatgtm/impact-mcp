// The texts of twelve sellers, with every company, product, customer and rival name replaced. Each tool gets the same inputs as in the check of 2 January 2027.
import { readFileSync } from 'node:fs';
import handler from '../../netlify/functions/mcp.mjs';

export const sellers = JSON.parse(readFileSync(new URL('../fixtures/seller-texts.json', import.meta.url)));
export const all = Object.keys(sellers);
export const pick = (...numbers) => numbers.map((n) => `Seller ${String(n).padStart(2, '0')}`);

const rpc = async (method, params) => {
  const response = await handler(new Request('https://local.invalid/mcp', {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  }));
  return (await response.json()).result;
};
const given = (args) => Object.fromEntries(Object.entries(args).filter(([, value]) => value !== undefined));

const inputs = (s) => ({
  framework: ['impact_get_framework', { focus_phase: 'all', sector: s.sector_words }],
  champions: ['impact_identify_champions', { company_name: s.name, product_description: s.description, problem_solved: s.problem, target_company_type: s.companies }],
  alternatives: ['impact_map_alternatives', { your_product: s.description, category: s.category, competitors: s.alternatives, competitor_weaknesses: s.weaknesses, your_strengths: s.strengths }],
  value: ['impact_pinpoint_value', { product_name: s.name, category: s.category, target_customer: s.buyers, key_outcome: s.outcome, unique_capability: s.capability, customer_metrics: s.results }],
  market: ['impact_anchor_market', { product_description: s.description, potential_segments: s.segments, current_customers: s.customers, customer_pain: s.problem }],
  message: ['impact_craft_message', { product_name: s.name, target_customer: s.buyers, customer_need: s.need, product_category: s.category, key_benefit: s.benefit, competitor: s.alternatives[0], differentiation: s.capability }],
  execution: ['impact_translate_execution', { positioning_statement: s.positioning, target_customer: s.buyers, key_benefit: s.benefit, channels: ['website', 'cold_email', 'product_demo'], product_name: s.name }],
  audit: ['impact_full_audit', { company_name: s.name, product_description: s.description, target_customer: s.buyers, problem_solved: s.problem, key_differentiation: s.capability, competitors: s.alternatives, current_positioning: s.current_message, customer_feedback: s.feedback }],
});

/** One tool answer for one seller; `change` replaces single inputs. */
export async function answer(id, tool, change = {}) {
  const [name, args] = inputs(sellers[id])[tool];
  const result = await rpc('tools/call', { name, arguments: given({ ...args, your_sector: sellers[id].sector, ...change }) });
  return result.content.map((part) => part.text).join('\n');
}

/** Both steps of the segment message, with the seller's own choices. */
export async function segment(id, change = {}) {
  const s = { ...sellers[id], ...change };
  const brief = given({
    product: s.name, product_description: s.description, segments: s.segment, problem: s.problem, category: s.category, alternatives: s.alternatives, weak_points: s.weaknesses,
    desired_outcome: s.outcome, capability: s.capability, trigger: s.trigger, measure: s.measure, sector: s.sector_words, agreed_claim: s.positioning, proof: s.proof,
  });
  const name = 'impact_build_segment_message';
  const map = await rpc('tools/call', { name, arguments: { stage: 'map', brief } });
  const message = await rpc('tools/call', { name, arguments: {
    stage: 'message', brief, review_receipt: map.structuredContent.review_receipt,
    choices: { confirmed: true, champion: s.champion, champion_segment: s.segment[0], alternative: s.alternatives[0] },
  } });
  const text = (result) => result.content.map((part) => part.text).join('\n');
  return { map: text(map), message: text(message), refused: !!message.isError, data: message.structuredContent };
}
