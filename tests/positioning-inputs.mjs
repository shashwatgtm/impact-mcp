export const A = {
  company_name: "Helix GTM Consulting",
  product_description: "Free GTM tools built from 24+ years of B2B go to market: 52 tools in six MCP connectors and 37 skills in nine Claude plugins, run in a web browser with no sign in or inside Claude, ChatGPT, Codex, Gemini, Cursor, VS Code and Windsurf, plus 30 operator guides and fractional CMO work",
  target_customer: "founders, CMOs, CROs and Customer Success heads of growth stage B2B and ITeS firms",
  problem_solved: "a lean team has to make the same GTM calls every week: which motion, which customers, what to say, and how to close",
  current_positioning: "Agencies sell hours. We ship GTM tools.",
  key_differentiation: "ships free GTM tools that run inside the AI assistants the team already uses, instead of selling consulting hours",
  competitors: ["agencies that sell hours"], business_model: "services"
};
export const B = {
  product_name: "Helix GTM Consulting", target_customer: A.target_customer,
  key_benefit: "your team works on the two or three GTM problems that matter",
  differentiation: A.key_differentiation,
  customer_need: "make the weekly GTM calls on which motion, which customers, what to say and how to close",
  competitor: "agencies that sell hours", business_model: "services"
};
export const C = {
  positioning_statement: "Agencies sell hours. We ship GTM tools, so your team works on the two or three GTM problems that matter.",
  target_customer: A.target_customer,
  key_benefit: "make the weekly GTM calls on motion, customers, message and closing with free tools",
  product_name: "Helix GTM Consulting", business_model: "services", your_sector: "other",
  channels: ["website", "linkedin", "sales_deck"]
};
export const D = {
  stage: "map", brief: {
    product: "Helix GTM Consulting", product_description: A.product_description,
    problem: A.problem_solved, segments: ["CMOs of growth stage B2B and ITeS firms"],
    category: "GTM tools",
    alternatives: ["agencies that sell hours", "doing the GTM calls by hand in spreadsheets", "doing nothing"],
    desired_outcome: "the team works on the two or three GTM problems that matter",
    capability: "free GTM tools that run inside the AI assistants the team already uses",
    trigger: "a weekly GTM call the team has to make with a lean team",
    measure: "GTM calls the team settles each week with a tool instead of by hand",
    sector: "B2B GTM consulting", proof: {kind: "none"}, agreed_claim: C.positioning_statement
  }
};
