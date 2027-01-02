"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reviewReceipt = exports.segmentMessageDefinition = exports.SEGMENT_MESSAGE_TOOL = void 0;
exports.containsFigure = containsFigure;
exports.runSegmentMessage = runSegmentMessage;
const first_words_ts_1 = require("./first-words.js");
const node_crypto_1 = require("node:crypto");
const chain_inputs_ts_1 = require("./chain-inputs.js");
const software_policy_ts_1 = require("./software-policy.js");
const text_signals_ts_1 = require("./text-signals.js");
const verticals_ts_1 = require("./verticals.js");
const region_reader_ts_1 = require("./region-reader.js");
exports.SEGMENT_MESSAGE_TOOL = 'impact_build_segment_message';
const briefSchema = {
    type: 'object', additionalProperties: false, description: "The segment brief carried unchanged between calls. Format is a JSON object. For example, {\"product\":\"invoice review service\",\"product_description\":\"checks invoice exceptions before approval\",\"segments\":[\"manufacturers with 200 to 500 employees\"],\"problem\":\"invoice exceptions delay month-end close\",\"category\":\"manufacturing\",\"alternatives\":[\"the current manual review process\"],\"desired_outcome\":\"resolve invoice exceptions before month-end\",\"capability\":\"checks invoice exceptions before approval\",\"trigger\":\"an audit review due next quarter\",\"measure\":\"days from invoice receipt to approval\",\"sector\":\"manufacturing\",\"proof\":{\"kind\":\"none\"}}.",
    properties: {
        product: (0, chain_inputs_ts_1.textField)("The product name. Format is text. For example, \"invoice review service\"."), product_description: (0, chain_inputs_ts_1.textField)("What the product does, from your own brief. Format is text. For example, \"checks invoice exceptions before approval\"."),
        segments: { type: 'array', minItems: 1, maxItems: 1, items: (0, chain_inputs_ts_1.textField)("The segment to work on. Keep its wording unchanged. Format is text. For example, \"manufacturers with 200 to 500 employees\"."), description: "Format is a JSON array. For example, [\"manufacturers with 200 to 500 employees\"]." },
        problem: (0, chain_inputs_ts_1.textField)("The problem in the champion's words. Format is text. For example, \"invoice exceptions delay month-end close\"."), category: (0, chain_inputs_ts_1.textField)("The category word you want to test. Format is text. For example, \"manufacturing\"."),
        alternatives: { type: 'array', minItems: 1, maxItems: 30, items: (0, chain_inputs_ts_1.textField)("An alternative, including the current approach and doing nothing. Format is text. For example, \"the current manual review process\"."), description: "Format is a JSON array. For example, [\"the current manual review process\"]." },
        weak_points: (0, chain_inputs_ts_1.textField)("Your notes about weak points to test. They are not competitor facts. Format is text. For example, \"handoffs require manual reconciliation\"."),
        desired_outcome: (0, chain_inputs_ts_1.textField)("The outcome the buyer wants, without an illustrative improvement figure. Format is text. For example, \"resolve invoice exceptions before month-end\"."),
        capability: (0, chain_inputs_ts_1.textField)("The capability that could produce that outcome. Format is text. For example, \"checks invoice exceptions before approval\"."),
        trigger: (0, chain_inputs_ts_1.textField)("What makes the problem matter now. Format is text. For example, \"an audit review due next quarter\"."), measure: (0, chain_inputs_ts_1.textField)("The measure and its definition. Format is text. For example, \"days from invoice receipt to approval\"."),
        sector: (0, chain_inputs_ts_1.textField)("Your sector in your own words. Format is text. For example, \"manufacturing\"."),
        agreed_claim: (0, chain_inputs_ts_1.textField)("The agreed claim from the ChatGPT Positioning Workshop, if available. The chain starts from it when given. Format is text. For example, \"Finance teams need a clear owner for each invoice exception.\"."),
        proof: {
            type: 'object', additionalProperties: false, required: ['kind'], properties: {
                kind: { type: 'string', enum: ['none', 'illustrative', 'customer_result'], description: "Format is text using one of the listed labels. For example, \"none\"." },
                result: (0, chain_inputs_ts_1.textField)("A real customer result, or the illustrative result kept out of buyer copy. Format is text. For example, \"Company-reported pilot reduced approval time from 12 to 9 days in October 2026.\"."),
                source: (0, chain_inputs_ts_1.textField)("The source of the customer result, using https. Format is text. For example, \"https://example.org/approved-evidence\"."),
                period: (0, chain_inputs_ts_1.textField)("The period actually measured, not the publication date. Format is text. For example, \"October 2026\"."),
            },
            description: "Format is a JSON object. For example, {\"kind\":\"none\"}."
        },
    },
    required: ['product', 'product_description', 'segments', 'problem', 'category', 'alternatives', 'desired_outcome', 'capability', 'trigger', 'measure', 'sector', 'proof'],
};
exports.segmentMessageDefinition = {
    name: exports.SEGMENT_MESSAGE_TOOL, title: 'Build our message for this segment',
    description: "Helps sellers build a message for one segment when their team skips the current message or buyers keep their current approach. Needs the product, segment, champion problem, alternatives, outcome, capability and proof. Returns proof gaps and current approach questions, maps for the seller to review, then a message and proof plan after a pause. Optional agreed workshop claim is the starting point. Without a real customer result, buyer lines are unproved hypotheses and the next step is discovery questions. When a choice or approval names a Helix result, use the matching result_ref in this chat. Carry the original brief and review receipt into the message call once the seller confirms the champion, target customer wording and alternative. Before calling another tool, show the seller the destination and the fields to share. Share only the approved fields and ask the seller for any other required input. Read-only for business data. It needs no sign-in and stores no inputs or outputs. Hosted usage metadata is recorded. Missing or invalid stage or brief fields return field-specific errors. Use this instead of impact_craft_message when you need a staged segment workshop with confirmed champion and alternative choices.",
    inputSchema: {
        type: 'object', additionalProperties: false, properties: {
            stage: { type: 'string', enum: ['map', 'message'], description: "Map first. After the seller confirms the champion, target customer wording and alternative in chat, call message with the same brief, its review receipt and the confirmed choices. Format is text using one of the listed labels. For example, \"map\"." },
            brief: briefSchema,
            review_receipt: (0, chain_inputs_ts_1.textField)("The receipt from the map call, carried by chat. The server stores no brief. Format is text. For example, \"copy the complete receipt returned by the map call\"."),
            choices: {
                type: 'object', additionalProperties: false, description: "The champion, target customer wording and alternative confirmed by the seller after reviewing the maps. Format is a JSON object. For example, {\"confirmed\":true,\"champion\":\"finance director\",\"champion_segment\":\"manufacturers with 200 to 500 employees\",\"alternative\":\"the current manual review process\"}.",
                properties: {
                    confirmed: { type: 'boolean', description: "True only after the seller confirms all three choices in chat. Format is true or false. For example, true." },
                    champion: (0, chain_inputs_ts_1.textField)("The champion role or person the seller chose. It remains a hypothesis until there is evidence of advocacy and access. Format is text. For example, \"finance director\"."),
                    champion_segment: (0, chain_inputs_ts_1.textField)("The target customer wording the seller confirmed for this segment. Sent to the value tool word for word. Format is text. For example, \"manufacturers with 200 to 500 employees\"."),
                    alternative: (0, chain_inputs_ts_1.textField)("The alternative the seller chose from the map. Sent to the message tool word for word. Format is text. For example, \"the current manual review process\"."),
                }, required: ['confirmed', 'champion', 'champion_segment', 'alternative'],
            },
        }, required: ['stage', 'brief'],
    },
    annotations: { title: 'Build our message for this segment', readOnlyHint: true, destructiveHint: false, openWorldHint: false },
};
const unknown = (s) => !s?.trim() || /^(?:none(?: yet)?|unknown|not (?:given|stated|supplied|confirmed)|n\/?a|tbd|i (?:do not|don.t) know)[.!]?$/i.test(s.trim());
const illustrative = /\b(?:illustrative|hypothetical|example|assumed|assumption|projected|projection|target|goal|not (?:a )?(?:real|measured) result|no (?:real|measured) result)\b/i;
// Copy is held as a whole field if it contains a figure. Do not turn "not 12"
// into "12", or remove digits and leave a broken sentence with a stronger claim.
// A digit inside a word such as B2B is part of a name, and "keep one record" or "day one" promises no amount.
// A number word counts before a unit, in a ratio or before a count of customers. Half, double and the large words always count.
const WORD_WITH_DIGIT = /\b(?!R[24][KMB]\b)[A-Z](?:[24][A-Z])+\b/gi;
const SMALL = 'two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety';
const UNIT = '(?:(?:working|business|calendar|full|whole|short|extra|more|fewer|less|additional)[\\s-]+)?(?:seconds?|minutes?|hours?|days?|nights?|weeks?|months?|quarters?|years?|percent(?:age)?|per\\s+cent|points?|times|fold|x|dollars?|cents?|euros?|pounds?|rupees?|dirhams?|thirds?(?!-)|fourths?|fifths?|tenths?)\\b';
const COUNTED = '(?:[a-z-]+\\s+)?(?:customers?|clients?|users?|companies|enterprises|businesses|banks|firms|carriers|merchants|teams|countries|markets|employees|people|suppliers|vendors|invoices|orders|tickets|shipments)\\b';
const FIGURE_WORDS = [
    /\b(?:hundred|thousand|million|billion|half|double|doubled|triple|tripled)\b/i,
    new RegExp(`\\b(?:one|${SMALL})(?:[\\s-]+(?:to|or|and|${SMALL}|one))*[\\s-]+${UNIT}`, 'i'),
    new RegExp(`\\b(?:one|${SMALL})\\s+(?:in|of|out\\s+of)\\s+(?:every\\s+)?(?:${SMALL})\\b`, 'i'),
    new RegExp(`\\b(?:${SMALL})\\s+${COUNTED}`, 'i'),
    /\bzero\b(?![\s-]+(?:trust|touch|day|knowledge|code|copy|based)\b)/i,
    /\b(?:a|one|three|by)[\s-]+quarters?\b|\bquarter\s+(?:of|the|less|more|fewer)\b/i,
];
function containsFigure(s) {
    const text = s.replace(WORD_WITH_DIGIT, ' ');
    return /\d|[%$£₹€]/.test(text) || FIGURE_WORDS.some(words => words.test(text));
}
/** A line with a held field is left out. A heading that then has nothing below it goes too. */
function leaveOut(text, heldWords) {
    if (!heldWords.length)
        return text;
    const lines = text.split('\n').filter(line => !heldWords.some(words => line.toLowerCase().includes(words.toLowerCase())));
    const isHeading = (line) => /^#{1,6} |^\*\*[^*]+\*\*:?$/.test(line.trim());
    return lines.filter((line, i) => !/^\*\*[^*]+\*\*:?$/.test(line.trim()) || !isHeading(lines.slice(i + 1).find(next => next.trim()) ?? '# ')).join('\n').replace(/\n{3,}/g, '\n\n');
}
const canonical = (v) => Array.isArray(v) ? v.map(canonical) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().filter(k => v[k] !== undefined).map(k => [k, canonical(v[k])])) : v;
const reviewReceipt = (brief) => (0, node_crypto_1.createHash)('sha256').update(JSON.stringify(['segment-message-v1', canonical(brief)])).digest('hex');
exports.reviewReceipt = reviewReceipt;
const alternativesFor = (b) => b.alternatives.some(x => /^(?:doing|do) nothing\.?$/i.test(x.trim())) ? b.alternatives : [...b.alternatives, 'Doing nothing'];
const responseText = (r) => r.content?.filter(c => c.type === 'text').map(c => c.text ?? '').join('\n') || '';
function proofReview(b) {
    const p = b.proof, gaps = [];
    if (p.kind !== 'customer_result')
        gaps.push('Proof you have: none given for the result yet.');
    if (unknown(p.result))
        gaps.push('Supply a real customer result for this outcome.');
    if (unknown(p.source) || !(0, chain_inputs_ts_1.httpsUrl)(p.source ?? ''))
        gaps.push('Supply the source of the customer result.');
    if (unknown(p.period))
        gaps.push('Supply the period actually measured.');
    if (illustrative.test([p.result, p.period].join(' ')))
        gaps.push('An illustrative, target or hypothetical result stays out of buyer lines.');
    if (p.result && !unknown(p.result)) {
        const reading = (0, text_signals_ts_1.readSignal)(p.result, /\b(?:reduced?|fell from|increased?|resolved|recorded|saved|cut|improved|prevented|detected|uncovered|identified|shortened)\b/i);
        if (reading.state !== 'affirmed' || (0, text_signals_ts_1.claimRisk)(p.result).hold)
            gaps.push('A company count, recognition, quote or adverse result does not prove this outcome. Collect a relevant customer result.');
    }
    const real = p.kind === 'customer_result' && !gaps.length;
    // A supplied result without its period is shown with its link. It stays out of every buyer line until the period is known.
    const undated = !real && p.kind === 'customer_result' && !unknown(p.result) && (0, chain_inputs_ts_1.httpsUrl)(p.source ?? '') && unknown(p.period) && !illustrative.test(p.result)
        ? `Result you supplied, period missing: ${p.result.trim().replace(/([^.!?])$/, '$1.')} Source: ${p.source}` : '';
    if (undated)
        gaps.unshift(undated);
    if (real)
        gaps.push('A customer result was supplied. Check that it supports this outcome in this segment. The server does not verify the source or establish causation.');
    return { real, gaps, undated };
}
function questions(b) {
    return [
        'Who keeps the current approach running today, and what happens when they are away?',
        'What breaks in the current approach when your volumes or your plans change?',
        `What makes doing nothing acceptable for ${b.segments[0]} today?`,
        'What would make this problem important enough to change the current approach?',
    ];
}
function firstSections(gaps, statusQuo) {
    return `# Build our message for this segment\n\n## Proof gaps\n\n${gaps.map(x => `- ${x}`).join('\n')}\n\n## Questions about the current approach\n\n${statusQuo.map(x => `- ${x}`).join('\n')}\n`;
}
const plainWords = { diffSentence: (p, c) => `${p} offers ${c}`, inf: o => o.charAt(0).toLowerCase() + o.slice(1) };
async function runSegmentMessage(input, invoke, words = plainWords) {
    const segments = input?.brief?.segments;
    if (Array.isArray(segments) && (segments.length !== 1 ||
        (typeof segments[0] === 'string' && /[;\r\n\u2028\u2029]/.test(segments[0]))))
        return { content: [{ type: 'text', text: 'One segment per run. Choose the segment to work on first.' }], isError: true };
    const errors = (0, chain_inputs_ts_1.validateChain)(input, exports.segmentMessageDefinition.inputSchema);
    if (errors.length)
        return { content: [{ type: 'text', text: errors.join('\n') }], isError: true };
    const a = input, b = a.brief;
    const missing = briefSchema.required.filter(key => briefSchema.properties[key].type === 'string' && unknown(b[key]));
    if (missing.length)
        return { content: [{ type: 'text', text: `Supply ${missing.map(k => k.replace(/_/g, ' ')).join(', ')} in the conversation before mapping this segment.` }], isError: true };
    if (unknown(b.segments[0]) || b.alternatives.some(unknown))
        return { content: [{ type: 'text', text: 'Name the segment and the real alternatives, including the current approach, before mapping.' }], isError: true };
    // Software questions follow the shared policy: GTM stack goes to the booking, other technology gets the plain decline (13 Nov 2026).
    const advice = (0, software_policy_ts_1.softwareAdvice)([b.problem, b.trigger], 'legacy');
    if (advice)
        return { content: [{ type: 'text', text: advice }] };
    const sectorValues = ['logistics_tech', 'fintech', 'saas', 'vertical_saas', 'ai_native', 'ites', 'telecom', 'software', 'cybersecurity', 'other'];
    const sectorText = b.sector.trim().toLowerCase();
    const selected = sectorValues.includes(sectorText) ? sectorText : (0, verticals_ts_1.explainSector)({ seller: [b.sector] }).vertical?.id.replace(/-/g, '_');
    // Resolve free text once for both maps. Only seller evidence can fill a missing sector.
    const inferred = selected ? null : (0, verticals_ts_1.explainSector)({ seller: [b.product_description, b.category, b.capability] });
    const sector = selected || (inferred?.source === 'seller' ? inferred.vertical?.id.replace(/-/g, '_') : undefined);
    const sectorArgs = sector ? { your_sector: sector } : {};
    const proof = proofReview(b), statusQuo = questions(b), alternatives = alternativesFor(b), receipt = (0, exports.reviewReceipt)(b);
    // The chat can resolve this opaque reference against the prior tool result.
    const resultRef = (0, node_crypto_1.createHash)('sha256').update(JSON.stringify(['segment-result-v1', canonical(a)])).digest('hex');
    const resultReference = `Helix result ${resultRef}`;
    const prefix = firstSections(proof.gaps, statusQuo);
    const warnings = [];
    if (/^(?:cannot|can.t|unable to|no\b|lack\b)/i.test(b.problem.trim()))
        warnings.push('Problem fragment: rewrite this as a complete sentence in the buyer\'s words.');
    const categoryQuestion = `Test the category word with buyers too: ${b.category}. What do they think it means?`;
    const shared = { result_ref: resultRef, proof_gaps: proof.gaps, status_quo_questions: statusQuo, warnings, category_question: categoryQuestion };
    const rolePrompt = 'Translate the generic role title for this segment. What has this person taken to the economic buyer, and what happened?';
    const fail = (text) => ({ content: [{ type: 'text', text }], isError: true });
    if (a.stage === 'map') {
        if (a.choices || a.review_receipt)
            return fail('Run the map without choices first. Confirm your choices after reading both maps.');
        // The alternatives tool reads the name from the product text, so the text has to open with it.
        const productText = (0, first_words_ts_1.nameBeforeVerb)(b.product_description) ? b.product_description : `${b.product}: ${b.product_description}`;
        // Independent tool calls are started side by side, without feeding either output into the other.
        const championArgs = { company_name: b.product, product_description: b.product_description, problem_solved: b.problem, target_company_type: b.segments[0], ...sectorArgs };
        const alternativeArgs = { your_product: productText, category: b.category, competitors: alternatives, competitor_weaknesses: b.weak_points, your_strengths: b.capability, ...sectorArgs };
        const [champion, alternative] = await Promise.all([invoke('impact_identify_champions', championArgs), invoke('impact_map_alternatives', alternativeArgs)]);
        if (champion.isError || alternative.isError)
            return fail(prefix + '\nThe map needs complete inputs.\n' + responseText(champion) + '\n' + responseText(alternative));
        // Only the champion map receives the segment, so its reading of the region counts for the whole map and the question is asked once.
        const champion_map = responseText(champion), alternatives_map = responseText(alternative).replace(region_reader_ts_1.NO_REGION_SUFFIX, '');
        const role = champion_map.match(/\*\*Most Likely Role\*\*:\s*([^\n]+)/)?.[1] || 'The person who owns this problem';
        const actions = [
            { kind: 'champion', label: `Choose ${role} as the champion` },
            ...alternatives.map((name, index) => ({ kind: 'alternative', index: index + 1, label: `Choose ${name} as the alternative` })),
        ];
        const steps = [
            { tool: 'Champion identification, independent map', passed: `Product: ${b.product_description}\nProblem: ${b.problem}\nSegment: ${b.segments[0]}`, inputs: championArgs },
            { tool: 'Alternatives, independent map', passed: `Category: ${b.category}\nAlternatives: ${alternatives.join('; ')}\nCapability to test: ${b.capability}`, inputs: alternativeArgs },
        ];
        const text = `${prefix}\n## Answer card\n\nStatus: Role hypothesis; champion unconfirmed.\n\n${rolePrompt}\n\n${b.agreed_claim ? `Workshop starting claim, supplied for review: ${b.agreed_claim}\n\n` : ''}## Champion map\n\n${champion_map}\n\n## Alternatives map\n\n${alternatives_map}\n\nLexical matches identify questions to test. They do not prove that a weakness is answered.\n\n${warnings.join('\n')}\n\n${categoryQuestion}\n\n## Steps and handoffs\n\n${steps.map(s => `### ${s.tool}\n\n${s.passed}`).join('\n\n')}\n\n## Pause for your choices\n\nConfirm your champion, target customer wording and alternative in chat. Chat uses ${resultReference} to find your choices and carries the unchanged brief and review receipt into the message call.\n\nReview receipt: ${receipt}`;
        return { content: [{ type: 'text', text }], structuredContent: { tool: exports.SEGMENT_MESSAGE_TOOL, stage: 'map', status: 'awaiting_choices', answer: 'Status: Role hypothesis; champion unconfirmed.', role_questions: [rolePrompt], ...shared, champion_map, alternatives_map, champion_choices: [role], alternative_choices: alternatives, brief: b, review_receipt: receipt, steps, actions } };
    }
    const c = a.choices;
    const deniedChampion = c && /\b(?:no champion|champion (?:is |remains )?(?:unknown|unconfirmed)|champion (?:has |is )?not (?:been )?(?:confirmed|named)|not sure who)\b/i.test(c.champion);
    if (a.review_receipt !== receipt || !c?.confirmed || unknown(c.champion) || deniedChampion || unknown(c.champion_segment) || !alternatives.includes(c.alternative))
        return fail(prefix + '\nPause for your choices. Read the maps first, confirm the champion and target customer wording, then choose an alternative from that map. Carry the unchanged brief and its review receipt from the map call.');
    // Keep the segment in the confirmed target wording so a role from another segment cannot silently enter the chain.
    if (!c.champion_segment.toLowerCase().includes(b.segments[0].toLowerCase()))
        return fail(prefix + '\nKeep the chosen segment unchanged in the confirmed target customer wording. Run a new map if the segment changed.');
    if (!proof.real && [c.champion_segment, c.alternative].some(text => containsFigure(text) || illustrative.test(text)))
        return fail(prefix + '\nThe confirmed target or alternative contains a figure or illustrative claim. Keep your choice intact: use figure-free wording in a new map, then confirm it before drafting buyer lines.');
    const held = [];
    const copy = (value, fallback, field) => {
        // The problem is the champion's own account, not a promise, so its figures stay. An illustrative one is still held.
        if (!proof.real && ((field !== 'Problem' && containsFigure(value)) || illustrative.test(value))) {
            held.push(`${field}: remove the figure or illustrative claim before using this line with a buyer. The lines that need it are left out.`);
            return fallback;
        }
        return value;
    };
    const product = copy(b.product, 'The product', 'Product'), target = c.champion_segment;
    const outcome = copy(b.desired_outcome, 'the outcome to test', 'Outcome');
    // A workshop claim can be a complete statement, not an outcome clause.
    // Keep it as the starting message instead of inserting it after "can".
    const workshopClaim = !unknown(b.agreed_claim) ? copy(b.agreed_claim, '', 'Workshop claim') : undefined;
    const capability = copy(b.capability, 'the capability to test', 'Capability');
    const category = copy(b.category, 'product', 'Category'), problem = copy(b.problem, 'the problem to test', 'Problem');
    const alternativeName = c.alternative;
    const valueArgs = { product_name: product, category, target_customer: target, key_outcome: outcome, unique_capability: capability, ...sectorArgs, ...(proof.real ? { customer_metrics: `${b.proof.result} (${b.proof.period}; ${b.proof.source})` } : {}) };
    const value = await invoke('impact_pinpoint_value', valueArgs);
    if (value.isError)
        return fail(prefix + '\nThe value draft needs complete inputs.\n' + responseText(value));
    const messageArgs = { product_name: product, target_customer: target, customer_need: problem, product_category: category, key_benefit: outcome, competitor: alternativeName, differentiation: capability, ...sectorArgs };
    const message = await invoke('impact_craft_message', messageArgs);
    if (message.isError)
        return fail(prefix + '\nThe message draft needs complete inputs.\n' + responseText(message));
    const heldWords = [[outcome, b.desired_outcome], [capability, b.capability], [problem, b.problem]].filter(([used, given]) => used !== given).map(([used]) => used);
    const forChampion = (text) => leaveOut(text, heldWords)
        .replace(/\*\*For the champion \([^\n]*\):\*\*/g, () => `**For the champion you chose (${c.champion.trim()}):**`).replace(/, who also champion it(?=\):\*\*)/g, '');
    // The two drafts never receive an undated result, so they would say that none was supplied.
    const withProof = (text) => !proof.undated ? text : text
        .replace('- Proof you have: none given for the result yet.', () => `- ${proof.undated}`)
        .replace('You supplied no customer result, so none is quoted in this answer.', 'The result you supplied has no period yet, so it is not quoted in this draft.')
        .replace('No outcome proof was supplied.', 'The result you supplied has no period yet.');
    const valueText = withProof(forChampion(responseText(value))), messageText = withProof(forChampion(responseText(message)));
    // Preserve existing generated wording as internal first drafts. The buyer lines
    // are a separate explicit surface, with the proof gate applied to every line.
    const label = proof.real ? 'Value hypothesis, check against the supplied customer result' : 'Unproved hypothesis';
    const says = (line) => !heldWords.some(words => line.includes(words));
    const draftLines = [
        ...(workshopClaim ? [workshopClaim] : []),
        ...[
            `${words.diffSentence(product, capability)}, so ${target} can ${words.inf(outcome)}.`,
            `${product} helps ${target} ${words.inf(outcome)}.`,
            `${words.diffSentence(product, capability)}. Compare this with ${alternativeName} before claiming a difference.`,
        ].filter(says),
    ];
    const buyer_lines = draftLines.map(line => `${label}: ${line}`);
    if (!proof.real && buyer_lines.some(containsFigure))
        return fail(prefix + '\nThe proof gate held the buyer lines because a figure remained. Remove it from the brief and map again.');
    const proof_plan = [
        proof.real ? `Customer result supplied for review: ${b.proof.result}. Period: ${b.proof.period}. Source: ${b.proof.source}.` : proof.undated || 'Proof you have: none given for the result yet.',
        'Trigger, measure and mechanism must describe the same thing. Read them side by side before using the message.',
        `Trigger: ${b.trigger}`, `Measure: ${b.measure}`, `Mechanism: ${b.capability}`,
        'Collect a comparable result on the buyer\'s own work, with its definition, period, source and permission. Record the outcome even if nothing improves.',
        'First draft until buyers test it. Record their own words and revise the alternative or trigger when they disagree.',
        ...(workshopClaim ? ['Start with the agreed workshop claim above. Check that the supplied outcome and capability support the same claim before using the other draft lines.'] : []),
        categoryQuestion,
    ];
    const buyer_test_questions = [
        'After seeing the line briefly, what does the product do?',
        'How much does this problem matter to you now?',
        'What would you use instead, including staying with the current approach?',
        'What do other vendors say that sounds the same?',
        'What would you need to see to believe this claim and repeat it to the economic buyer?',
    ];
    const pack = { product, target_customer: target, problem, alternative: alternativeName, buyer_lines, capability, proof_status: proof.real ? 'Customer result supplied, check relevance' : 'Unproved hypothesis' };
    const actions = [
        ...(proof.real ? [{
                kind: 'sales', label: 'Draft the sales kit', destination: 'CRAFT Content / sales_enablement_content',
                fields: { ...pack, proof_result: b.proof.result, proof_source: b.proof.source, proof_period: b.proof.period },
            }] : []),
        {
            kind: 'discovery', label: 'Draft discovery questions', destination: 'Revenue Enablement / competitive_trap_setter',
            fields: { product, target_customer: target, problem, alternative: alternativeName, capability },
        },
    ];
    const steps = [
        { tool: 'Value, after human confirmation', passed: `Target customer: ${target}\nOutcome to test: ${outcome}\nCapability: ${capability}\nProof: ${proof.real ? b.proof.result : proof.undated || 'none given for the result yet'}`, inputs: valueArgs },
        { tool: 'Message, using the outcome and capability from the value brief', passed: `Target customer: ${target}\nAlternative: ${alternativeName}\nOutcome: ${outcome}\nCapability: ${capability}`, inputs: messageArgs },
    ];
    const handoffs = [
        ...(proof.real ? ['Draft the sales kit in CRAFT Content. Keep the customer result with its source and measurement period.'] : []),
        'Draft discovery questions in Revenue Enablement. Treat the capability as an idea to test.',
        `Review the details to share before you approve. Chat uses ${resultReference} to find the details you approved.`,
    ];
    const text = `${prefix}\n${held.length ? '## Lines held by the proof gate\n\n' + held.join('\n') + '\n\n' : ''}## Message: first draft\n\n${proof.real ? 'Customer result supplied; relevance still needs review.' : proof.undated ? 'Unproved value hypothesis. The result you supplied has no period yet, so these lines do not use it.' : 'Unproved value hypothesis. No real customer result supports these lines yet.'}\n\nChampion you chose: ${c.champion.trim()}\n\n${buyer_lines.join('\n\n') || 'No line is ready. Correct the held fields above and map again.'}\n\n## Proof plan\n\n${proof_plan.join('\n\n')}\n\n${warnings.join('\n')}\n\n## Test with five buyers\n\n${buyer_test_questions.map(q => `- ${q}`).join('\n')}\n\n## Internal tool drafts\n\nRead these as internal hypotheses, not approved buyer copy. The gated buyer lines above are the only copy surface.\n\n${valueText}\n\n${messageText}\n\n## Steps and handoffs\n\n${steps.map(s => `### ${s.tool}\n\n${s.passed}`).join('\n\n')}\n\n## Continue in chat\n\n${handoffs.join('\n\n')}\n\nFor a second pair of eyes after the buyer test, book 45 minutes: https://gtmhelix.com/book/`;
    return { content: [{ type: 'text', text }], structuredContent: { tool: exports.SEGMENT_MESSAGE_TOOL, stage: 'message', status: 'first_draft', ...shared, proof_status: proof.real ? 'customer_result_supplied' : 'unproved_hypothesis', buyer_lines, held, proof_plan, buyer_test_questions, message_pack: pack, steps, actions } };
}
//# sourceMappingURL=segment-message.js.map