import { amount, champion, choice, confirmed, copy, date, day, display, fact, field, group,
  label, object, readFields, statusField, type Facts } from './workflow-evidence.ts';
import { step } from './workflow-steps.ts';

const price = { type: 'number', minimum: 0, description: 'Amount in ordinary units, without conversion.' };
const currency = choice('Currency of the deal.', 'INR', 'USD', 'GBP', 'EUR', 'SGD', 'AED');
const discovery = {
  framework: choice('Discovery framework used.', 'meddpicc', 'bant', 'spiced', 'challenger', 'gap_selling', 'all'),
  deal_stage: choice('Stage of the discovery conversation.', 'first_call', 'discovery', 'deep_dive', 'technical', 'executive'),
  known_pain_points: field('Buyer reported problem.'), known_metrics: field('Measure the buyer tracks.'),
  contact_permission: choice('Permission to contact the buyer.', 'allowed', 'declined'),
};
const groupFields = {
  product_category: field('Category for the buying group.'),
  economic_buyer: field('Budget owner role only.'), authority_status: confirmed,
};
const kit = {
  asset_type: choice('Requested internal material.', 'executive_brief', 'internal_business_case', 'objection_responses',
    'presentation_talking_points', 'email_to_stakeholder', 'roi_one_pager', 'competitive_comparison', 'risk_assessment'),
  your_solution: field('Offer under review.'), champion_role: field('Role only.'),
  key_value_points: field('Outcome to check with this buyer.'),
};
const roi = {
  primary_value_driver: choice('What the buyer values.', 'revenue_increase', 'cost_reduction', 'productivity', 'risk_mitigation', 'multiple'),
  investment_scope: choice('Scope of this business case.', 'gtm_or_marketing', 'other'),
  annual_cash_benefit: price, solution_price: price,
  roi_currency: currency, roi_period: choice('Common period for benefit and fee.', 'annual', 'monthly'),
  cash_confirmed: confirmed,
};
const strategy = {
  deal_name: field('An anonymous deal label. Leave out names.'),
  deal_stage: choice('Sales stage of the deal.', 'prospecting', 'discovery', 'demo', 'proposal', 'negotiation', 'closing', 'stuck'),
  project_status: choice('Is the project active?', 'active', 'cancelled'),
  blocker_status: choice('Is a blocker unresolved?', 'none', 'present'),
  economic_buyer_engagement: choice('Has the budget owner engaged?', 'engaged', 'not_engaged'),
  incumbent_status: choice('Is an incumbent in place?', 'present', 'none'),
  champion_status: champion, economic_buyer: groupFields.economic_buyer,
  your_solution: kit.your_solution, deal_value: price, currency, close_date: date,
};

// The widget supplies plainText, with optional display metadata. It has no
// machine assertion about a buyer. Accept host labelled facts beside it.
function prior(fields: Facts) {
  return group('Optional prior answer. Copy only observed facts into the named fields. Exclude suggestions.', {
    plainText: { type: 'string', description: 'Original answer for reference only. Omit names.' },
    tool: field('Original tool identifier.'), title: field('Display title.'), presentation: field('Display note.'),
    sections: { type: 'array', items: { type: 'object' }, description: 'Display sections only.' },
    ...fields, field_status: statusField(Object.keys(fields)),
  });
}
const { deal_stage: salesStage, ...sale } = strategy;
export const dealFields = {
  ...discovery, ...groupFields, ...kit, ...roi, ...sale,
  deal_strategy_coach_deal_stage: salesStage,
  next_step_owner: choice('Role that accepted the next action.', 'seller', 'champion', 'economic_buyer', 'procurement'),
  next_step_accepted: confirmed,
  revenue_enablement: group('Results supplied in chat. No external tools are called.', {
    discovery_question_bank: prior(discovery),
    buyer_group_analyzer: prior(groupFields),
    champion_enablement_kit: prior(kit),
    roi_business_case_builder: prior({ ...roi, your_solution: kit.your_solution }),
    deal_strategy_coach: prior(strategy),
  }),
};

function from(results: Facts, name: string) {
  const entry = readFields(results[name]);
  return entry.tool !== undefined && entry.tool !== name ? {} : entry;
}
const show = (v?: string) => v && display(v.replaceAll('_', ' '));
const reference = (v: Facts) => typeof v.plainText === 'string' && v.plainText.trim()
  ? 'Check the supplied answer against the original record. Its wording cannot establish a fact.' : '';

// Subtract in cents so fractional prices do not introduce binary rounding.
function cashAfterFee(cash: number, fee: number) {
  const cents = (n: number) => {
    const [units, fraction = ''] = String(n).split('.');
    if (fraction.length > 2 || !/^\d+$/.test(units)) return;
    return BigInt(units + fraction.padEnd(2, '0'));
  };
  const benefit = cents(cash), cost = cents(fee);
  if (benefit === undefined || cost === undefined) return;
  const difference = benefit - cost;
  const absolute = difference < 0n ? -difference : difference;
  const decimal = absolute % 100n;
  const suffix = decimal ? '.' + String(decimal).padStart(2, '0') : '';
  return { text: 'USD ' + (difference < 0n ? '−' : '') + String(absolute / 100n) + suffix, covered: difference > 0n };
}

export function reviewDeal(a: Facts) {
  const results = object(a.revenue_enablement);
  const d = from(results, 'discovery_question_bank'), b = from(results, 'buyer_group_analyzer');
  const k = from(results, 'champion_enablement_kit'), r = from(results, 'roi_business_case_builder');
  const s = from(results, 'deal_strategy_coach');
  const problem = copy(a.problem_solved, a.known_pain_points, d.known_pain_points);
  const permission = label(discovery.contact_permission, a.contact_permission, d.contact_permission);
  const authority = label(confirmed, a.authority_status, b.authority_status);
  const buyer = copy(a.economic_buyer, b.economic_buyer, s.economic_buyer);
  const role = copy(a.champion_role, k.champion_role);
  const status = label(champion, a.champion_status, s.champion_status);
  const outcome = copy(a.key_outcome, a.key_value_points, k.key_value_points);
  const offer = copy(a.your_solution, k.your_solution, r.your_solution, s.your_solution);
  const scope = label(roi.investment_scope, a.investment_scope, r.investment_scope);
  const period = label(roi.roi_period, a.roi_period, r.roi_period);
  const unit = label(currency, a.roi_currency, r.roi_currency);
  const cash = amount(a.annual_cash_benefit, r.annual_cash_benefit);
  const fee = amount(a.solution_price, r.solution_price);
  const verified = label(confirmed, a.cash_confirmed, r.cash_confirmed);
  // The upstream cash test is annual and denominated in USD. Never use deal value as price.
  const net = scope === 'gtm_or_marketing' && period === 'annual' && unit === 'USD'
    && verified === 'confirmed' && cash !== undefined && fee !== undefined ? cashAfterFee(cash, fee) : undefined;
  const stage = label(salesStage, a.deal_strategy_coach_deal_stage, s.deal_stage);
  const project = label(strategy.project_status, a.project_status, s.project_status);
  const blocker = label(strategy.blocker_status, a.blocker_status, s.blocker_status);
  const engagement = label(strategy.economic_buyer_engagement, a.economic_buyer_engagement, s.economic_buyer_engagement);
  const money = label(currency, a.currency, s.currency), value = amount(a.deal_value, s.deal_value);
  const owner = label(dealFields.next_step_owner, a.next_step_owner);
  const accepted = label(confirmed, a.next_step_accepted);
  const championReady = !!role && status === 'confirmed_champion' && a.advocacy_status === 'confirmed' && a.decision_access === 'confirmed';
  const pause = project === 'cancelled' || s.project_status === 'cancelled' || a.project_status === 'cancelled'
    ? 'Stop. The project was reported cancelled. Confirm its status before reopening it.'
    : permission !== 'allowed' ? 'Hold outreach until the buyer permits contact.'
    : project !== 'active' ? 'Check that the project is active.'
    : blocker !== 'none' ? 'Check the blocker with the buyer before advancing.'
    : !buyer || authority !== 'confirmed' || engagement !== 'engaged' ? 'Verify budget authority and access with the buyer.'
    : !championReady ? 'Confirm who advocated for the change and reached the decision maker.'
    : !stage || !owner || accepted !== 'confirmed' ? 'Confirm the sales stage and who accepted the next step.'
    : undefined;

  const action = pause ?? 'Review the agreed action with the owner. Keep the close date provisional.';
  const steps = [
    step('discovery_question_bank', 'Discovery', {
      framework: show(label(discovery.framework, a.framework, d.framework)),
      conversation_stage: show(label(discovery.deal_stage, a.deal_stage, d.deal_stage)),
      reported_problem: show(problem), measure: show(fact(a.known_metrics, d.known_metrics)), contact_permission: show(permission),
    }, 'What happened the last time the problem occurred? ' + reference(d)),
    step('buyer_group_analyzer', 'Buying group', {
      product_category: show(copy(a.product_category, b.product_category)),
      budget_role: show(buyer), authority: show(authority), engagement: show(engagement),
    }, 'Check who can approve the purchase and who can stop it. ' + reference(b)),
    step('champion_enablement_kit', 'Internal case', {
      asset_type: show(label(kit.asset_type, a.asset_type, k.asset_type)), offer: show(offer),
      champion_role: show(role), proposed_outcome: show(outcome),
    }, 'Ask what the approver would need to see to accept the proposed outcome. ' + reference(k)),
    step('roi_business_case_builder', 'Financial case', {
      value_driver: show(label(roi.primary_value_driver, a.primary_value_driver, r.primary_value_driver)),
      investment_scope: show(scope), period: show(period), currency: unit, cash_confirmation: show(verified),
      annual_cash_benefit: unit && period === 'annual' && cash !== undefined ? unit + ' ' + cash : undefined,
      annual_price: unit && period === 'annual' && fee !== undefined ? unit + ' ' + fee : undefined,
      annual_cash_after_fee: net?.text,
    }, (unit && unit !== 'USD' ? 'The cash test accepts US dollars only. No currency conversion was made.'
        : !net ? 'Confirm the GTM or marketing scope, currency, annual cash benefit and annual price in cents or whole units.'
        : !net.covered ? 'Hold the investment. Cash does not exceed the fee.' : 'Check implementation cost before using this surplus.') + ' ' + reference(r)),
    step('deal_strategy_coach', 'Deal decision', {
      deal_label: fact(a.deal_name, s.deal_name) ? 'Supplied' : undefined,
      sales_stage: show(stage), project: show(project), blocker: show(blocker),
      incumbent: show(label(strategy.incumbent_status, a.incumbent_status, s.incumbent_status)),
      champion_status: show(status), deal_value: money && value !== undefined ? money + ' ' + value : undefined,
      currency: money, proposed_close_date: day(a.close_date, s.close_date),
      next_step_owner: show(owner), acceptance: show(accepted),
    }, action + ' ' + reference(s)),
  ];
  return { steps, problem, role, status, outcome, action };
}
