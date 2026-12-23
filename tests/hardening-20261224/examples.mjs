// Synthetic inputs. Every optional field has a valid starting value.
export const segment = 'impact_build_segment_message';
export const audit = 'impact_full_audit';
export const choices = {
  confirmed: true, champion: 'finance director',
  champion_segment: 'regional manufacturers', alternative: 'manual review',
};
const brief = {
  product: 'Invoice queue', product_description: 'Routes invoice exceptions to a named owner',
  segments: [choices.champion_segment], problem: 'Unassigned invoices delay the close',
  category: 'invoice review', alternatives: [choices.alternative, 'shared spreadsheet'],
  weak_points: 'Manual handoffs lose the assignment date',
  desired_outcome: 'resolve exceptions before close', capability: 'dated assignment history',
  trigger: 'An audit is due next quarter', measure: 'hours until assignment',
  sector: 'software', agreed_claim: 'Finance teams need an owner for every invoice',
  proof: {
    kind: 'customer_result', result: 'The pilot reduced assignment time from six hours to two hours.',
    source: 'https://evidence.invalid/pilot', period: 'October 2026',
  },
};
const product = { product_name: brief.product, target_customer: brief.segments[0], business_model: 'saas' };
const description = { product_description: brief.product_description, problem_solved: brief.problem };
const positioning = 'Finance teams assign invoice exceptions before close.';
export const inputs = {
  impact_get_framework: { focus_phase: 'all', sector: 'software' },
  impact_identify_champions: {
    ...description, company_name: brief.product, target_company_type: brief.segments[0], price_point: '$12000',
  },
  impact_map_alternatives: {
    your_product: brief.product_description, category: brief.category, competitors: brief.alternatives,
    competitor_weaknesses: brief.weak_points, your_strengths: brief.capability,
  },
  impact_pinpoint_value: {
    ...product, category: brief.category, key_outcome: brief.desired_outcome,
    unique_capability: brief.capability, customer_metrics: brief.measure,
  },
  impact_anchor_market: {
    product_description: brief.product_description, potential_segments: brief.segments,
    current_customers: 'finance teams', customer_pain: brief.problem, average_deal_size: '$12000',
    sales_cycle: 'six weeks', company_counts: 'regional manufacturers: 2000',
    percent_matching_icp: 30, year_one_share_percent: 5,
  },
  impact_craft_message: {
    ...product, customer_need: brief.problem, product_category: brief.category,
    key_benefit: brief.desired_outcome, competitor: choices.alternative, differentiation: brief.capability,
  },
  impact_translate_execution: {
    ...product, positioning_statement: positioning, key_benefit: brief.desired_outcome, channels: ['email'],
  },
  [audit]: {
    ...description, company_name: brief.product, target_customer: product.target_customer,
    key_differentiation: brief.capability, competitors: brief.alternatives, current_positioning: positioning,
    customer_feedback: 'Reviewers can see who owns each exception', business_model: product.business_model,
  },
};
for (const args of Object.values(inputs)) args.your_sector = 'software';
inputs[segment] = { stage: 'map', brief };

export function message(map) {
  const { brief, review_receipt } = map.structuredContent;
  return { stage: 'message', brief, review_receipt, choices };
}
