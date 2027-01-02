"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sourceOr = exports.NO_SOURCE = exports.isPain = exports.THIRD_MORE = exports.partText = void 0;
exports.sentence = sentence;
exports.shapeOf = shapeOf;
exports.baseForm = baseForm;
exports.makeFresh = makeFresh;
exports.parseBenefit = parseBenefit;
exports.partsInline = partsInline;
exports.resultClause = resultClause;
exports.firstParts = firstParts;
exports.channelHeadline = channelHeadline;
exports.shortPhrase = shortPhrase;
exports.leadClause = leadClause;
exports.needShapeOf = needShapeOf;
exports.needSentence = needSentence;
exports.needPieces = needPieces;
exports.differenceSentence = differenceSentence;
exports.parseAudience = parseAudience;
exports.audienceShort = audienceShort;
exports.parseAlternative = parseAlternative;
exports.altObjection = altObjection;
exports.parseDifference = parseDifference;
exports.proofFrom = proofFrom;
exports.sharpenText = sharpenText;
exports.parseStatement = parseStatement;
exports.plainResult = plainResult;
exports.stemSet = stemSet;
exports.shared = shared;
exports.figureMeasures = figureMeasures;
exports.keepLabel = keepLabel;
exports.quoteAround = quoteAround;
exports.brandOnly = brandOnly;
exports.figureClause = figureClause;
exports.toYou = toYou;
exports.durationMeasures = durationMeasures;
exports.priceBasis = priceBasis;
exports.subjectOf = subjectOf;
exports.selfRef = selfRef;
exports.ownNounsOf = ownNounsOf;
const text_signals_ts_1 = require("./text-signals.js");
// Run 22 rewrite of impact_craft_message and impact_translate_execution: text helpers only.
// Everything here is pure string work (no network, no file access, no environment, no logging). It reads the shape of what a user typed (a result, a problem, a
// difference, an alternative, an audience with its notes) and puts the pieces into clean sentences. It holds no sector knowledge (that stays in verticals.ts, rule B82)
// and never adds a figure, a customer, a competitor fact or a promise: a figure the user gave keeps its source label.
const piece_wrap_ts_1 = require("./piece-wrap.js");
const rw_impact_ts_1 = require("./rw-impact.js");
const partText = (p) => (p.label ? `${p.text} ${p.label}` : p.text);
exports.partText = partText;
const hasFigure = (t) => /\d/.test(t);
const WS = (t) => t.replace(/\s+/g, ' ').trim();
const endStop = (t) => t.replace(/(?:\\?[\s,;:])+$/, '').replace(/(?:\\?[.!])+$/, '');
function sentence(...a) { return (0, piece_wrap_ts_1.pieceOf)(sentenceRaw(...a)); }
/** A sentence: first letter up (a word with an inner capital such as eBay is kept), one full stop. */
function sentenceRaw(t, kit) {
    const x = endStop(WS(t));
    if (!x)
        return '';
    return `${kit.capFirst(x)}${/[?"”)]$/.test(x) && /[?]$/.test(x) ? '' : '.'}`;
}
// ---- the shape of a phrase -------------------------------------------------------------------------------------------------------
// Result verbs that the shared table (kindOf) does not hold; a phrase that starts with one is a result written as an action.
const EXTRA_VERBS = new Set('act free end accelerate allow consolidate centralise centralize standardise standardize extend gain drive maximise maximize minimise minimize optimise optimize strengthen widen empower equip predict disrupt keep deliver ship scale lift cut stop shorten simplify unify give take make let bring put reach build fix find see know push pull manage handle win land run track'.split(' '));
const ADVERB = /^[a-z]+ly\s+/i;
// Finite verbs that are rarely anything else: after a subject they make the phrase a clause.
const STRONG = new Set('works is are was were has have had can cannot will would should must may might does do did arrives arrive breaks break spreads spread comes come lacks lack wants want expects expect suffers suffer relies rely drifts drift captures happens happen causes cause piles pile hands hand fails fail loses lose spends spend juggles juggle bleeds bleed chases chase needs need leaves leave creates create forces force slows slow stays stay sits sit falls fall struggles struggle becomes become remains remain requires require includes include makes make takes take gives give let lets keeps keep shows show finds find knows know offers offer provides provide helps help connects connect combines combine delivers deliver automates automate supports support enables enable reduces reduce saves save raises raise runs run learns learn validates validate captures turns turn tracks track sends send sees see'.split(' '));
// Words that can be a verb or a noun: they count as a verb only after a plural noun or a name ("teams manage", "AI agents run").
const AFTER_PLURAL = new Set('manage handle run work move use rank track plan score test order price load pick pay bill hold grow rise cost lead end result miss wait try trust mean waste face go fall'.split(' '));
const NEED_VERBS = new Set('bleed lose waste chase juggle spend struggle miss wait drown rely depend burn leak guess hunt scramble wrestle pay fight stitch patch copy re-key rekey retype chase reconcile'.split(' '));
// Verbs in the third person that the shared table does not know ("owns every layer of the stack", "deploys on cloud"): a difference that starts with one reads "<product> owns ...".
exports.THIRD_MORE = new Set('owns deploys runs handles supports ships tracks keeps lets gives makes uses learns adapts scales connects combines unifies automates detects blocks routes monitors validates ranks generates captures integrates secures protects delivers replaces removes cuts reduces speeds simplifies finds sees shows turns builds works stays operates manages controls checks flags syncs scans prevents enforces ensures covers includes spans wraps embeds exposes supplies serves bills charges prices pays settles reconciles approves collects sends receives stores hosts exports imports maps matches merges splits sorts filters enriches scores predicts recommends suggests drafts writes reads translates transcribes records analyses analyzes measures reports alerts notifies escalates assigns allocates schedules plans optimises optimizes personalises personalizes tailors calls dials routes books cleans cleanses verifies authenticates encrypts masks isolates fixes patches updates upgrades migrates moves transfers backs restores recovers'.split(' '));
/** What a typed phrase is, so it can be put into a sentence of ours: a result verb ("cut cost"), a gerund ("overpaying for shipping"), a noun phrase that starts with a quantity,
 *  comparative or adjective ("fewer late deliveries"), a clause with its own verb ("most tools hand teams thousands of findings"), or another noun phrase. */
function shapeOf(text, kit) {
    const t = endStop(WS(text));
    const adv = (t.match(ADVERB) || [''])[0];
    const w = t.slice(adv.length).split(/\s+/);
    const first = (w[0] || '').toLowerCase().replace(/[^a-z-]/g, '');
    const k = kit.kindOf(adv ? t.slice(adv.length) : t);
    // "clean, developer-friendly APIs": a word followed by a comma is an adjective in a list, not a result verb
    if ((k === 'base' || k === 'third' || NEED_VERBS.has(first) && w.length > 1 || EXTRA_VERBS.has(first) && !STRONG.has(w[1] || '')) && !/^[A-Za-z-]+,/.test(adv ? t.slice(adv.length) : t))
        return 'verb';
    if (/^[a-z]+ing$/.test(first) && first.length > 5 && !/^(?:billing|during|nothing|something|anything|everything|morning|evening|building|ceiling|pricing|marketing|accounting|engineering|consulting|outsourcing|holding|trading|banking|lending|testing|planning|reporting|training|onboarding|manufacturing|logistics)$/.test(first))
        return 'gerund';
    // a subject followed by a finite verb is a clause
    for (let i = 1; i < Math.min(w.length, 7); i++) {
        const x = (w[i] || '').toLowerCase().replace(/[^a-z]/g, '');
        const prev = (w[i - 1] || '').replace(/[^A-Za-z]/g, '');
        // the verb of a clause follows its subject; a preposition or a relative word ends the subject, and what comes after belongs to a noun phrase ("a view that dispatchers trust")
        if (/^(?:of|for|with|in|to|on|by|from|at|that|which|who|whose|where|across|between|within|per|via|without|into|onto|over|under)$/.test(x) && !STRONG.has(x))
            break;
        if (/^(?:and|or|the|a|an)$/i.test(prev))
            continue;
        if (STRONG.has(x) && (kit.kindOf(x) !== 'noun'))
            return 'clause';
        if (AFTER_PLURAL.has(x) && (/s$/i.test(prev) && !/(?:ss|us|is)$/i.test(prev) || /^[A-Z][A-Za-z0-9]*$/.test(prev) && /^[A-Z]{2,}/.test(prev)))
            return 'clause';
    }
    if (/[;]/.test(t) && /\b(?:so|because|while)\b/.test(t))
        return 'clause';
    return k === 'noun' ? 'noun' : 'np';
}
function baseForm(...a) { return (0, piece_wrap_ts_1.pieceOf)(baseFormRaw(...a)); }
/** The same result verb in its base form ("acts before ..." and "act before ..." both give "act before ..."). */
function baseFormRaw(t, kit) {
    const x = kit.lowerFirst(endStop(WS(t)));
    return kit.kindOf(x) === 'third' ? kit.toBaseVerb(x) : x;
}
/** A sentence registry: the same sentence (seven words or more) is never written twice; each slot offers alternatives, the first unused one wins. */
function makeFresh() {
    const used = new Set();
    const norm = (x) => x.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const sents = (x) => x.split(/(?<=[.!?])\s+|\n+/).map(norm).filter((y) => y.split(' ').length >= 7);
    return (...alts) => {
        const pick = alts.find((a) => a && sents(a).every((y) => !used.has(y))) ?? alts[alts.length - 1];
        sents(pick).forEach((y) => used.add(y));
        return pick;
    };
}
const CLAIM_LEAD = /^(?:examples?\s+(?:the\s+)?(?:pages?|site|websites?)\s+(?:gives?|shows?|lists?)\s+(?:are|is)\s+|(?:the\s+)?(?:[\w-]+\s+){0,2}?(?:pages?|site|websites?)\s+(?:states?|says?|claims?|reports?|lists?|shows?|mentions?)\s+(?:that\s+)?)/i;
const STUDY_LEAD = /^(?:an?\s+|the\s+)?[A-Z][\w-]*(?:\s+[A-Z][\w-]*){0,5}\s+(?:study|survey|report|analysis|review)\b.*\b(?:found|shows?|showed|reports?|reported)\b/;
function splitSemi(...a) { return (0, piece_wrap_ts_1.pieceOf)(splitSemiRaw(...a)); }
function splitSemiRaw(text) {
    const out = [];
    let depth = 0;
    let cur = '';
    for (const ch of text.replace(/\n+/g, '; ')) {
        if (ch === '(' || ch === '[')
            depth++;
        else if (ch === ')' || ch === ']')
            depth = Math.max(0, depth - 1);
        if (ch === ';' && depth === 0) {
            out.push(cur);
            cur = '';
        }
        else
            cur += ch;
    }
    out.push(cur);
    return out.map((x) => x.trim()).filter(Boolean);
}
function partsOf(...a) { return (0, piece_wrap_ts_1.pieceOf)(partsOfRaw(...a)); }
/** The results of a segment as parts. A label sitting after every item belongs to its item; one label at the very end belongs to every figure of the segment. */
function partsOfRaw(seg, kit) {
    const labelsInside = (seg.match(/\((?:[^()]*\b(?:page claims?|case stud(?:y|ies)|hypothetical|customer stor(?:y|ies)|story titles?|analyst reports?|sources?)\b[^()]*)\)/gi) || []).length;
    const oc = (0, rw_impact_ts_1.outcomeItems)(seg, kit);
    // an item that holds several results written with verbs the shared table does not know ("avoid X, free up Y") is cut at the comma before the next verb
    const regroup = (it) => {
        const groups = [];
        for (const piece of (0, rw_impact_ts_1.topLevel)(it)) {
            if (groups.length && shapeOf(piece, kit) === 'verb' && shapeOf(groups[groups.length - 1], kit) === 'verb')
                groups.push(piece);
            else if (groups.length)
                groups[groups.length - 1] += `, ${piece}`;
            else
                groups.push(piece);
        }
        return groups;
    };
    // "deliver accuracy, speed and scalability": a word that is a verb or a noun, followed by "and", belongs to the list before it
    const merged = [];
    for (const it of oc.items.flatMap((x) => (x.includes('(') ? [x] : regroup(x)))) {
        const [w0, w1] = it.trim().split(/\s+/);
        if (merged.length && /^(?:speed|scale|cost|plan|order|price|test|score|balance|load|pick|run|track|handle|manage|support|control|quality|access|time)$/i.test(w0 || '') && /^(?:and|or)$/i.test(w1 || ''))
            merged[merged.length - 1] += `, ${it}`;
        else
            merged.push(it);
    }
    const items = merged.map((x) => (0, rw_impact_ts_1.takeLabel)(x));
    const own = items.filter((x) => x.label).length + (oc.label ? 1 : 0);
    return items.map((it, i) => {
        let label = it.label;
        if (!label && oc.label && (i === items.length - 1 || (labelsInside <= 1 && own <= 1 && hasFigure(it.body))))
            label = oc.label;
        return { text: it.body.replace(/^[\s,;:]+|[\s,;:]+$/g, ''), label };
    }).filter((p) => p.text);
}
const CUSTOMER_RESULT = new RegExp('^(?:customers?|clients?|users?|merchants?|teams?)\\s+(?:say|said|report|reported|see|saw)\\b.*\\b[a-z]{3,}ed\\b|^(?:(?:one|a|an|the|\\d+)\\s+(?:[a-z-]+\\s+){0,3}(?:customer|client|merchant|bank|retailer|company|team|brand|partner|user|firm|operator|carrier|shipper|seller)s?|[A-Z][\\w-]*(?:\\s+[A-Z][\\w-]*){0,3})\\s+(?:went|grew|rose|fell|dropped|moved|reached|achieved|saved|cut|reduced|increased|improved|boosted|lifted|raised|doubled|halved|launched|gained|won|got|saw|[a-z]{3,}ed)\\b');
function parseBenefit(...a) { return (0, piece_wrap_ts_1.pieceOf)(parseBenefitRaw(...a)); }
// Run 42B: a sentence that tells what happened to somebody else ("Shops saw an average revenue increase of 40% in their first year", "a retailer doubled its volume") is proof somebody got, never the result the product promises.
const PAST_RESULT = /^(?:an?\s+|the\s+)?(?:[A-Za-z&.'\u2019-]+\s+){1,9}?(?:saw|saved|cut|reduced|increased|doubled|tripled|halved|grew|raised|lifted|boosted|achieved|generated|recovered|improved|lowered|shortened|reached|gained|cited|reported)\b/;
function parseBenefitRaw(text, kit) {
    const out = { headline: '', parts: [], claims: [] };
    const segs = splitSemi(WS(text));
    const anyLabel = /\((?:page claims?|[^()]*\bclaims?\b[^()]*)\)/i.test(text);
    segs.forEach((seg, i) => {
        const lead = seg.match(CLAIM_LEAD);
        const study = i > 0 && STUDY_LEAD.test(seg);
        const past = !lead && PAST_RESULT.test(seg) && (hasFigure(seg) || /\b(?:doubled|tripled|halved)\b/i.test(seg)) && (anyLabel || segs.length > 1) && !['base', 'third'].includes(kit.kindOf(seg)) && shapeOf(seg, kit) !== 'verb' && /^(?:an?|the|one|this|that)\b|^[A-Z]/.test(seg) && (i > 0 || segs.length > 1 || anyLabel);
        if (lead || study || past || (i > 0 && hasFigure(seg) && /\(page claims?\)\s*$/i.test(seg) && kit.kindOf(seg) === 'other' && shapeOf(seg, kit) !== 'verb' && /^(?:an?|the|one|this|that)\b|^[A-Z]/.test(seg))) {
            const body = lead ? seg.slice(lead[0].length) : seg;
            const { body: b, label } = (0, rw_impact_ts_1.takeLabel)(body);
            const pieces = (0, rw_impact_ts_1.topLevel)(b).flatMap((x) => (x.split(/\s+and\s+/).length > 1 && x.split(/\s+and\s+/).every(hasFigure) ? x.split(/\s+and\s+/) : [x]));
            for (const p of pieces)
                if (p.trim())
                    out.claims.push({ text: p.trim().replace(/^(?:a|an)\s+(?=\d)/i, ''), label: label || (past && anyLabel ? '(page claim)' : '') });
            return;
        }
        let body = seg;
        const ex = i === 0 ? seg.match(/^(.{6,100}?),?\s+(?:such as|for example|for instance|e\.g\.|including)\s+(.{8,})$/i) : null;
        if (ex && hasFigure(ex[2]) && !out.headline) {
            out.headline = ex[1].trim();
            const { body: b, label } = (0, rw_impact_ts_1.takeLabel)(ex[2]);
            const pieces = (0, rw_impact_ts_1.topLevel)(b).flatMap((x) => (x.split(/\s+and\s+/).length > 1 && x.split(/\s+and\s+/).every(hasFigure) ? x.split(/\s+and\s+/) : [x]));
            for (const p of pieces)
                if (p.trim())
                    out.claims.push({ text: p.trim().replace(/^(?:a|an)\s+(?=\d)/i, ''), label });
            return;
        }
        if (i === 0 && !out.headline) {
            const m = seg.match(/^([^:()]{8,110}?):\s+(.{8,})$/);
            if (m && m[1].split(/\s+/).length <= 14 && !/^examples?\b/i.test(m[1])) {
                out.headline = m[1].trim();
                body = m[2];
            }
        }
        const kept = [];
        for (let p of partsOf(body, kit)) {
            // "understand context and act in real time, with enterprises typically seeing a 60% reduction ...": the tail after "with" is a result somebody got, so it is proof
            const wt = p.text.match(/^(.*?),\s+with\s+((?:[a-z]+\s+){0,2}(?:seeing|seen|reporting|achieving|getting|reaching|saving|cutting|gaining|average|typically)\b.*\d.*)$/i);
            if (wt && !hasFigure(wt[1])) {
                out.claims.push({ text: wt[2].trim(), label: p.label });
                p = { text: wt[1].trim(), label: '' };
            }
            // "one customer went from discovery to go-live in 6 days": a result somebody else got is proof, not what the product does
            // a clause with a figure and a source label ("hoteliers using it see 8.7% revenue growth (page claim)") is a result somebody got, so it is proof as well
            if (hasFigure(p.text) && ((shapeOf(p.text, kit) !== 'verb' && CUSTOMER_RESULT.test(p.text)) || (p.label && shapeOf(p.text, kit) === 'clause')))
                out.claims.push(p);
            else
                kept.push(p);
        }
        out.parts.push(...mergeRelative(kept, kit));
    });
    return out;
}
/** "AI agents that automate conversations, understand context and act in real time" is read as items ("AI agents that automate conversations", "understand context and act in real time"): the verbs
 *  that follow continue the relative clause of the first item (the agents understand and act, not the buyer), so they are joined back to it. */
function mergeRelative(parts, kit) {
    if (parts.length < 2 || hasFigure(parts[0].text))
        return parts;
    const m = parts[0].text.match(/^.{3,60}?\s+(?:that|which|who)\s+([a-z]+)\b/i);
    if (!m)
        return parts;
    const k0 = kit.kindOf(m[1]);
    if (k0 !== 'base' && k0 !== 'third')
        return parts;
    let end = 1;
    while (end < parts.length && !hasFigure(parts[end].text) && shapeOf(parts[end].text, kit) === 'verb' && kit.kindOf(parts[end].text) === k0)
        end++;
    if (end === 1)
        return parts;
    const tail = parts.slice(1, end).map((p) => endStop(p.text));
    const joined = tail.length === 1 ? tail[0] : `${tail.slice(0, -1).join(', ')} and ${tail[tail.length - 1]}`;
    return [{ text: `${endStop(parts[0].text)}, ${joined}`, label: parts[end - 1].label || parts[0].label, lead: endStop(parts[0].text) }, ...parts.slice(end)];
}
function partsInline(...a) { return (0, piece_wrap_ts_1.pieceOf)(partsInlineRaw(...a)); }
/** The label to show after a group of parts: one shared label once at the end (plural when it is shared), or each part with its own. */
function partsInlineRaw(parts) {
    const labels = parts.map((p) => p.label);
    const withLabel = labels.filter(Boolean);
    if (parts.length >= 2 && withLabel.length === parts.length && new Set(withLabel).size === 1) {
        const l = withLabel[0].replace(/\((page claim)\)/i, '($1s)').replace(/\((case study)\)/i, '(case studies)');
        return parts.map((p, i) => (i === parts.length - 1 ? `${p.text} ${l}` : p.text));
    }
    return parts.map(exports.partText);
}
function resultClause(...a) { return (0, piece_wrap_ts_1.pieceOf)(resultClauseRaw(...a)); }
/** "cut X, get Y and save Z" from parts that are result verbs or noun phrases; null when one of them is a clause, a gerund or any other text that cannot follow "can". */
function resultClauseRaw(parts, kit) {
    const inf = [];
    const merged = new Set();
    const shown = partsInline(parts);
    for (let i = 0; i < parts.length; i++) {
        const sh = shapeOf(parts[i].text, kit);
        if (sh === 'clause' || sh === 'gerund' || sh === 'np' && !/^(?:an?|the|one|\d)\b/i.test(parts[i].text))
            return null;
        const adv = (shown[i].match(ADVERB) || [''])[0];
        const s = shapeOf(parts[i].text, kit) === 'verb' ? `${adv.toLowerCase()}${baseForm(shown[i].slice(adv.length), kit)}` : (0, rw_impact_ts_1.asInfinitive)(shown[i], kit);
        if (s === null)
            return null;
        const prev = inf[inf.length - 1];
        if (prev && /^get /.test(prev) && /^get /.test(s) && !/[;,]/.test(prev + s)) {
            inf[inf.length - 1] = `${prev}, ${s.slice(4)}`;
            merged.add(inf.length - 1);
        }
        else
            inf.push(s);
    }
    // "get a, b, c" reads "get a, b and c"
    const fixed = inf.map((x, i) => (merged.has(i) ? x.replace(/, ([^,]+)$/, ' and $1') : x));
    return (0, rw_impact_ts_1.joinAnd)(fixed);
}
/** The first parts that fit in about n characters, at least one. */
function firstParts(parts, n = 230, max = 3) {
    const out = [];
    let len = 0;
    for (const p of parts) {
        if (out.length && (out.length >= max || len + p.text.length > n))
            break;
        out.push(p);
        len += p.text.length + 2;
    }
    return out;
}
// what a customer reports or says is a quote, not a headline of the product
const CUSTOMER_QUOTE = /^(?:an?\s+|one\s+|the\s+)?(?:\w+\s+)?customers?\s+(?:report|reports|say|says|state|states|call|calls|describe|describes)\b/i;
const INCOMPLETE_END = /\b(?:for|with|to|of|and|a|the|by|in|that|from|at|or)$/i;
// Match the nesting rules of topLevel so a parenthetical list stays intact.
function firstConjunct(part) {
    let depth = 0;
    for (const token of part.matchAll(/[()[\]]|\s+and\s+/gi)) {
        if (token[0] === '(' || token[0] === '[')
            depth++;
        else if (token[0] === ')' || token[0] === ']')
            depth = Math.max(0, depth - 1);
        else if (!depth)
            return part.slice(0, token.index);
    }
    return null;
}
/** Keep the seller reminder separate from the headline used in buyer copy. */
function channelHeadline(...a) { return (0, piece_wrap_ts_1.pieceOf)(channelHeadlineRaw(...a)); }
function channelHeadlineRaw(b, channelBenefit, kit) {
    const whole = (phrase) => ({ phrase, partial: false });
    // The benefit parser separates parallel actions. Read the original first
    // benefit before selecting any one of those actions as the channel headline.
    if (!b.headline && b.parts.length) {
        const first = endStop(splitSemi(WS(channelBenefit))[0] || '');
        const clause = first.split(/,?\s+(?:so|while|because|but)\s+|,\s+(?:from|with|using)\s+/i)[0];
        if (first.startsWith(b.parts[0].text.split(',')[0]) && !CUSTOMER_QUOTE.test(first) &&
            /,\s+[^;.!?]+(?:,|\s(?:and|or)\s)/i.test(clause)) {
            const fits = (s) => s.split(/\s+/).length <= 12 && !INCOMPLETE_END.test(s) && !hasFigure(s) && !(0, rw_impact_ts_1.takeLabel)(s).label;
            if (fits(first))
                return whole(first);
            if (fits(clause))
                return whole(clause);
            // Repeated audience qualifiers can be omitted when the audience is
            // already on the page. Keep every benefit in the same order.
            const items = clause.split(/,\s+(?:and |or )?|\s+(?:and|or)\s+/i);
            if (!hasFigure(clause) && items.every(item => /\sfor\s+\S+$/i.test(item))) {
                const compact = clause.replace(/\sfor\s+[^,\s]+(?=,|\s+(?:and|or)\s+|$)/gi, '');
                if (fits(compact))
                    return whole(compact);
            }
            const list = clause.replace(/(\s(?:and|or)\s+[^,]+?)\s+(?:across|for|with|using|by|from)\s+.*$/i, '$1');
            if (fits(list))
                return whole(list);
            // A list can qualify a standalone lead ("one integration for ...").
            const lead = clause.split(/\s+(?:for|including|across|with|using|that|which)\s+/i)[0];
            if (!lead.includes(',') && fits(lead))
                return whole(lead);
            // Preserve a coordinated final item and skip claims, figures and fragments.
            // Only an item used in place of the full list needs a seller reminder.
            const complete = (part) => part.split(/\s+/).length >= 3 && !CUSTOMER_QUOTE.test(part) &&
                !/^(?:from|with|by|so|to|for|in|on|at|while|because|but)\b/i.test(part) &&
                !/\b(?:an|into|across|without|which|who|whose|where|using|than|through|via)$/i.test(part) &&
                ['verb', 'noun', 'np'].includes(shapeOf(part, kit));
            for (const part of (0, rw_impact_ts_1.topLevel)(clause)) {
                const item = fits(part) ? part : firstConjunct(part);
                if (item && item !== part && /^(?:give|offer|send|show|tell|let|help|grant|hand)\s+\S+(?:\s+\S+)?$/i.test(item))
                    continue;
                if (item && fits(item) && complete(item))
                    return { phrase: item, partial: true };
            }
            return whole(null);
        }
    }
    return whole(shortPhrase(b, 9, kit));
}
function shortPhrase(...a) { return (0, piece_wrap_ts_1.pieceOf)(shortPhraseRaw(...a)); }
/** A short phrase (3 to max words) that can stand alone as a headline or tagline: the headline, a part, the start of a part cut at a comma, or its first clause. A phrase with a figure is a last
 *  resort (a headline carries no claim without its label). Never cut mid phrase; null when none exists. */
function shortPhraseRaw(b, max, kit, min = 3) {
    const cands = [b.headline, ...b.parts.flatMap((p) => (p.lead ? [p.lead, p.text] : [p.text]))].filter((x) => !!x && !CUSTOMER_QUOTE.test(x.trim()));
    const ok = (t) => { const n = t.split(/\s+/).length; return n >= min && n <= max && !INCOMPLETE_END.test(t) && !/^(?:from|with|by|so|to)\b/i.test(t) && !/[:;,]$/.test(t); };
    // a cut at a comma must not leave a relative clause open ("One fabric that connects network" from "... connects network, cloud, security and IoT")
    const openClause = (f) => /\b(?:that|which|who|where)\s+\w+/i.test(f);
    const pass = (fig) => {
        // the first candidate that gives a phrase wins, so the headline of a list is its first part and never a later, weaker one
        for (const c of cands) {
            const t = endStop(WS(c));
            if (ok(t) && (fig || !hasFigure(t)))
                return t;
            const f = (t.split(/,\s+|\s+and\s+(?=\S+\s+\S+\s+\S+)/)[0] || '').trim();
            if (f !== t && ok(f) && !openClause(f) && (fig || !hasFigure(f)))
                return f;
            const g = leadClause(t, 90) || '';
            if (g && g !== t && ok(g.replace(/\s*\([^)]*\)\s*$/, '')) && !openClause(g) && (fig || !hasFigure(g)))
                return g;
        }
        return null;
    };
    const whole = (fig) => {
        for (const c of cands) {
            const t = endStop(WS(c));
            const n = t.split(/\s+/).length;
            if (n >= min && n <= max + 4 && !INCOMPLETE_END.test(t) && !/^(?:from|with|by|so|to)\b/i.test(t) && (fig || !hasFigure(t)))
                return t;
        }
        return null;
    };
    // a whole first part of a few words more than the limit beats a later part that carries a figure
    return pass(false) ?? whole(false) ?? pass(true) ?? whole(true);
}
function leadClause(...a) { return (0, piece_wrap_ts_1.pieceOf)(leadClauseRaw(...a)); }
/** The first clause of a long text (before its first "with", "so that", comma or "that" once 18 characters are in), or null when the text is short or has no such boundary. */
function leadClauseRaw(text, max = 110, need = false, tight = false) {
    const t = endStop(WS(text));
    if (t.length <= max)
        return null;
    const re = need ? /\s(?:so|while|but|because)\s|,\s|;\s/g : tight ? /\s(?:with|so that|so|which|that|while|because|using|across|including|for|within|from|over)\s|,\s|;\s/g : /\s(?:with|so that|so|which|that|while|because|using|across|including)\s|,\s|;\s/g;
    for (const m of t.matchAll(re)) {
        const at = m.index ?? 0;
        if (at >= 18 && at <= max) {
            // a comma before a conjunction ("..., while the roadmap waits") ends a clause whatever follows it
            const conj = m[0].startsWith(',') && /^(?:while|but|so|because|whereas|although|yet)\b/i.test(t.slice(at + 2));
            // a comma inside a list ("combines A, B and C") is not a clause boundary: the piece after it is one to five words and the list goes on
            if (m[0].startsWith(',') && !conj) {
                const after = t.slice(at + 2).split(/,|;|\sand\s|\sor\s/)[0].trim().split(/\s+/).length;
                if (after <= 5)
                    continue;
            }
            if (/^\s(?:that|which|with|using|across)\s/i.test(m[0]) && at < 45)
                continue;
            const left = t.slice(0, at).trim();
            if (/^\s(?:with|by|from|for|to)\s/.test(m[0]) && /(?:ed|ing)$/i.test(left.split(/\s+/).pop() || ''))
                continue;
            const open = (left.match(/\(/g) || []).length - (left.match(/\)/g) || []).length;
            if (open <= 0 && (conj || !/\b(?:and|or|of|for|to|the|a|an|by|from|in|on)$/i.test(left)))
                return left;
        }
    }
    return null;
}
/** A need that says what the buyer suffers today ("lose days", "retype orders by hand"), not what the buyer wishes for. */
const isPain = (need) => PAIN.test(need.trim()) || (/\b(?:manually|by hand)\b/i.test(need) && !/\bwithout\b/i.test(need));
exports.isPain = isPain;
const PAIN = new RegExp(`^(?:[a-z]+ly\\s+)?(?:${[...NEED_VERBS, 'suffer', 'fail', 'overpay', 'face', 'lack', 'cannot', "can't", "don't"].join('|')})(?:s|es)?\\b`, 'i');
/** The shape of a need. "Too many crews finish a job and ..." opens like a noun phrase but has its own verb, so it is a clause. */
function needShapeOf(need, kit) {
    const shape = shapeOf(need, kit);
    if (shape !== 'noun')
        return shape;
    if (/\b(?:result(?:ed|s) in|led to|leads to)\b/i.test(need))
        return 'clause';
    const words = need.trim().split(/\s+/).slice(0, 12);
    const ownVerb = words.some((word, i) => i > 1 && (/[a-z]s$/i.test(words[i - 1]) && kit.kindOf(word) === 'base' && /^(?:a|an|the|their|its|and|more|every)$/i.test(words[i + 1] || '')
        || /^(?:[a-z]+ed|left|took|made|cost|lost|gave)$/.test(word) && /^(?:a|an|the|another|their|its|more|new|someone|everyone|us|them)$/i.test(words[i + 1] || '')));
    return ownVerb ? 'clause' : shape;
}
function needSentence(...a) { return (0, piece_wrap_ts_1.pieceOf)(needSentenceRaw(...a)); }
// ---- a problem --------------------------------------------------------------------------------------------------------------------
/** The buyer's problem as a sentence: a result verb takes "They", a noun phrase or gerund "They struggle with", a clause stands as it is, anything else follows "Their problem today:". */
function needSentenceRaw(need, kit) {
    const t = endStop(WS(need));
    const sh = needShapeOf(t, kit);
    const lc = kit.lowerFirst(t);
    if (sh === 'verb' && !(0, exports.isPain)(t))
        return `Their need, in your words: ${lc}.`;
    if (sh === 'verb')
        return `They ${kit.kindOf(t) === 'third' ? kit.toBaseVerb(lc) : lc}.`;
    if (sh === 'gerund' || sh === 'noun')
        return `They struggle with ${lc}.`;
    if (sh === 'clause')
        return sentence(t, kit);
    return `${/\bwithout\b/i.test(t) ? 'Their need, in your words' : 'Their problem today'}: ${lc}.`;
}
function needPieces(...a) { return (0, piece_wrap_ts_1.pieceOf)(needPiecesRaw(...a)); }
/** The problem split at its semicolons into separate pieces (each a sentence), for a list; one piece when there is no semicolon. */
function needPiecesRaw(need) { return splitSemi(WS(need)); }
// ---- a difference -----------------------------------------------------------------------------------------------------------------
const PARTICIPLE = /^(?:built|designed|made|powered|trained|grounded|based|backed|engineered|delivered|run|owned|governed|certified|licensed|hosted|managed|developed|created|focused|tuned|tailored|aimed|set|priced|billed|rooted|wired|sold|supported|integrated|specialized|specialised|optimized|optimised|dedicated|certified|accredited|trusted|proven|positioned|located|founded|headquartered)\b/i;
/** "rank" -> "ranks", "catch" -> "catches", "verify" -> "verifies", "are" -> "is", "have" -> "has", "do" -> "does". */
function thirdPerson(verb) {
    const w = verb.toLowerCase();
    if (w === 'are')
        return 'is';
    if (w === 'have')
        return 'has';
    if (w === 'do')
        return 'does';
    if (/[^aeiou]y$/.test(w))
        return verb.slice(0, -1) + 'ies';
    if (/(?:s|sh|ch|x|z|o)$/.test(w))
        return verb + 'es';
    return verb + 's';
}
/** A finite verb within the first five words, before any "that", "which" or "who": the text is a sentence, not a noun phrase. */
function hasOwnVerb(t) {
    const words = t.split(/\s+/).slice(0, 6);
    for (let i = 1; i < words.length; i++) {
        const w = words[i].toLowerCase().replace(/[^a-z']/g, '');
        if (/^(?:that|which|who|whose|where|when|to|for|with|of|and|or)$/.test(w))
            return false;
        if (/^(?:is|are|was|were|has|have|had|can|cannot|can't|will|won't|does|doesn't|did)$/.test(w))
            return true;
    }
    return false;
}
function differenceSentence(...a) { return (0, piece_wrap_ts_1.pieceOf)(differenceSentenceRaw(...a)); }
/** A difference as a sentence about the product. A named clause, a result verb, a third person verb, a noun phrase, a participle ("built from the ground up ...") and a head with a colon each get their own wording. */
function differenceSentenceRaw(P, item, kit, fallback) {
    const t = endStop(WS(item));
    // 13 Nov 2026: a difference written as a full sentence about the product ("our product ranks every
    // misconfiguration ...", "we rank ...", "<name> ranks ...") is rebuilt with the product as its subject,
    // so it never follows "offers" as if it were a noun phrase.
    const own = t.match(/^(?:our|my|the|this)\s+(?:own\s+)?(?:product|platform|solution|tool|software|app|service|offering|system)\s+(.*)$/i)
        || (P && t.toLowerCase().startsWith(P.toLowerCase() + ' ') ? [t, t.slice(P.length + 1)] : null);
    // a verb is read from the word itself or from an object that follows it ("replans every route", "replan every route")
    const objectNext = (rest) => /^\S+\s+(?:every|each|all|the|a|an|your|their|its|any|both|more|fewer|less|them|it|you)\b/i.test(rest);
    if (own && own[1].split(/\s+/).length >= 2 && (kit.kindOf(own[1]) === 'third' || (/^[a-z]{3,}s\s/.test(own[1]) && !/^[a-z]+(?:ss|us|is)\s/.test(own[1]) && objectNext(own[1]))))
        return sentence(`${P} ${own[1]}`, kit);
    if (own && own[1].split(/\s+/).length >= 2 && /^(?:is|has|can|will|does)\b/i.test(own[1]))
        return sentence(`${P} ${own[1]}`, kit);
    const weLead = t.match(/^we\s+(\S+)(\s+.*)$/i);
    if (weLead && (kit.kindOf(weLead[1]) === 'base' || (/^[a-z]{3,}$/.test(weLead[1]) && !/s$/.test(weLead[1]) && objectNext(weLead[1] + weLead[2]))))
        return sentence(`${P} ${thirdPerson(weLead[1])}${weLead[2]}`, kit);
    const lead = t.match(/^(?:it|we|they|this)\s+(.*)$/i);
    if (lead)
        return sentence(`${P} ${lead[1]}`, kit);
    const colon = t.match(/^([^:]{4,60}):\s+(.+)$/);
    if (colon && colon[1].split(/\s+/).length <= 7 && shapeOf(colon[1], kit) !== 'clause' && !/^[A-Z][\w-]+ [a-z]+s\b/.test(t))
        return sentence(`${P} is ${kit.lowerFirst(colon[1])}: ${colon[2]}`, kit);
    if (PARTICIPLE.test(t) && /^[a-z]+\s+(?:from|for|on|in|by|to|with|around|into|across|as|entirely|fully|natively)\b/i.test(t))
        return sentence(`${P} is ${kit.lowerFirst(t)}`, kit);
    const sh = shapeOf(t, kit);
    if (sh === 'clause')
        return sentence(t, kit);
    if (exports.THIRD_MORE.has((t.split(/\s+/)[0] || '').toLowerCase()) && !/^[A-Za-z-]+,/.test(t))
        return sentence(`${P} ${kit.lowerFirst(t)}`, kit);
    const k = kit.kindOf(t);
    // a noun phrase follows "offers" (the shared fallback would read a name-like start such as "AI agents that learn" as a clause about a named feature);
    // a text whose own subject already has a finite verb in its first words ("every alert is ranked by risk") stands after a colon instead (13 Nov 2026)
    if ((sh === 'np' || sh === 'noun') && k !== 'base' && k !== 'third' && hasOwnVerb(t))
        return sentence(`${P}: ${t}`, kit);
    if ((sh === 'np' || sh === 'noun') && k !== 'base' && k !== 'third')
        return sentence(`${P} offers ${kit.lowerFirst(t)}`, kit);
    return sentence(fallback(P, t), kit);
}
const EXCLUDES = /\b(?:served by|handled by|sold by|covered by|belong(?:s)? to)\s+(?:a |another |an )?(?:separate|different|sister|other)\b/i;
function parseAudience(...a) { return (0, piece_wrap_ts_1.pieceOf)(parseAudienceRaw(...a)); }
function parseAudienceRaw(target, kit) {
    const segs = splitSemi(WS(target));
    let first = segs[0] || '';
    const out = { aud: '', gloss: '', exclusion: '', facts: [], rest: '', offers: [] };
    for (const s of segs.slice(1)) {
        if (EXCLUDES.test(s))
            out.exclusion = endStop(s);
        else if (hasFigure(s) || /\(page claims?\)/i.test(s)) {
            const l = (0, rw_impact_ts_1.takeLabel)(s);
            out.facts.push({ text: l.body, label: l.label });
        }
        else
            out.rest = out.rest ? `${out.rest}; ${s}` : s;
    }
    // a bracketed note with a figure in the middle of the audience text ("startups (eligible startups can receive up to $100,000 in credits for 12 months)") is an offer of the seller
    const anyLabel = (target.match(/\((?:page claims?|case stud(?:y|ies)|analyst reports?)\)/i) || [''])[0];
    for (const m of first.matchAll(/\(([^()]{12,160})\)/g))
        if (hasFigure(m[1]) && !/page claim|about page|source|analyst|story/i.test(m[1]) && !first.trim().endsWith(m[0]))
            out.offers.push({ text: m[1].trim(), label: anyLabel });
    const g = first.match(/^(.+?)\s*\(([^()]{6,90})\)\s*$/);
    if (g && hasFigure(g[2]) && !/\b(?:page claims?|about page|the site|the page)\b/i.test(g[2])) {
        out.facts.push({ text: g[2].trim(), label: '' });
        first = g[1].trim();
    }
    else if (g && !/\b(?:page claims?|about page|the site|the page)\b/i.test(g[2]) && !/\bsource|analyst|story\b/i.test(g[2])) {
        out.gloss = g[2].trim();
        first = g[1].trim();
    }
    // a count or a claim typed inside the audience text ("500,000 companies, including 98% of the Fortune 500 (page claim)") is proof as well; the audience stays the role or group
    const pageClaim = first.match(/,?\s+(?:with\s+)?the\s+(?:about\s+)?(?:page|site|website)\s+(?:claim(?:s|ing)|says?|saying|states?|stating)\s+(.+)$/i);
    if (pageClaim) {
        out.facts.push({ text: pageClaim[1].trim(), label: '(page claim)' });
        first = first.slice(0, pageClaim.index).trim();
    }
    const lbl = (0, rw_impact_ts_1.takeLabel)(first);
    if (lbl.label) {
        out.facts.push({ text: lbl.body.replace(/\s*\([^()]*\)/g, ''), label: lbl.label });
        first = (hasFigure(lbl.body) && (0, rw_impact_ts_1.leadAud)(lbl.body)) || lbl.body;
    }
    first = kit.noNotes(first.replace(/\s*\([^()]*\)/g, '').replace(/\s+/g, ' ').trim());
    out.aud = first;
    return out;
}
function audienceShort(...a) { return (0, piece_wrap_ts_1.pieceOf)(audienceShortRaw(...a)); }
/** The audience in running text: the whole phrase when it is up to 90 characters (a list that shares one noun stays whole), else its lead words. */
function audienceShortRaw(aud, kit) {
    const a = kit.mid(aud.trim());
    if (a.length <= 90)
        return a;
    const lead = (0, rw_impact_ts_1.leadAud)(aud);
    if (lead && lead.length <= 120)
        return kit.mid(lead);
    // a list of industries ("enterprises in insurance, banking and capital markets, retail ...") is shortened to its first two items, never cut at the first comma
    const ind = aud.trim().match(/^(.{3,40}?)\s+(in|across)\s+([^,;]{3,30}),\s+([^,;]{3,30}?)(?:\s+and\s+[^,;]{3,30})?,\s+/i);
    if (ind && !/\b(?:and|or)$/i.test(ind[3]) && ind[1].split(/\s+/).length <= 4 && ![ind[3], ind[4]].some((x) => /^(?:plus|and|or|including|as well|with|such)\b|\d/i.test(x.trim())))
        return kit.mid(`${ind[1]} ${ind[2]} ${ind[3].trim()}, ${ind[4].trim()} and other industries`);
    const first = aud.split(/,|\sincluding\s/)[0].trim();
    if (first.split(/\s+/).length >= 2 && first.split(/\s+/).length <= 9)
        return kit.mid(first);
    return kit.mid((0, rw_impact_ts_1.clip)(aud, 70));
}
function parseAlternative(...a) { return (0, piece_wrap_ts_1.pieceOf)(parseAlternativeRaw(...a)); }
/** The alternative the buyer uses today: a name, a description ("a legacy system that cannot ...") or an activity ("negotiating deals yourself"); its label is the short noun phrase, its tail what the user said about it. */
function parseAlternativeRaw(text, kit) {
    const t = endStop(WS(text.replace(/\s*\(a seller's words\)\s*$/i, '')));
    const bracket = t.match(/^(.*?)\s*\(([^()]+)\)\s*$/);
    const base = bracket ? bracket[1].trim() : t;
    const note = bracket ? bracket[2].trim() : '';
    const w0 = (base.split(/\s+/)[0] || '').toLowerCase();
    // "the old model: one firm writes the strategy, another builds the tech": the head before the colon names the alternative, what follows says how it works
    const colon = base.match(/^([^:]{4,50}):\s+(.{12,})$/);
    const m = colon && colon[1].split(/\s+/).length <= 6 ? [base, colon[1], colon[2]] : base.match(/^(.{3,}?)(?:,\s*|\s+)((?:that|which|who|where|whose|relying|relies|because|with)\b.*)$/i);
    let label = m && m[1].split(/\s+/).length >= 2 ? m[1].trim() : base;
    let tail = m && m[1].split(/\s+/).length >= 2 ? m[2].trim() : '';
    // a phrase of up to 14 words is one label: cutting it at "who" or "that" leaves a fragment ("software built for people")
    if (!colon && tail && base.split(/\s+/).length <= 14 && base.length <= 100 && !/[,;]/.test(base) && /\b(?:built|designed|made|meant|aimed|priced|tuned|tailored|created|developed)\s+(?:for|by|around|to|with)\b/i.test(base)) {
        label = base;
        tail = '';
    }
    if (!tail && note)
        tail = note;
    if (label.split(/\s+/).length > 14 || label.length > 100) {
        const c = (0, rw_impact_ts_1.clip)(label, 60);
        tail = tail || label.slice(c.length).replace(/^[\s,;]+/, '');
        label = c;
    }
    label = label.replace(/\s+yourself$/i, '').trim() || label;
    // a label never ends on a dangling word ("... test and release, each")
    const lw = label.split(/\s+/);
    while (lw.length > 2 && /^(?:each|every|all|both|only|also|still|not|and|or|with|of|for|to|the|a|an)[,;]?$/i.test(lw[lw.length - 1])) {
        tail = tail ? tail : lw[lw.length - 1];
        lw.pop();
    }
    label = lw.join(' ').replace(/[,;]+$/, '');
    const kind = /^(?:an?|the|some|our|their|your|one|several|general|traditional|typical|most|many|legacy|manual|periodic|spreadsheets?|point|collections?|disconnected|self-managed)\b/i.test(w0) || /s$/.test(w0) && !/ing$/.test(w0) ? 'description'
        : /^[a-z]+ing$/.test(w0) || /^(?:doing|using|building|running|negotiating|dealing)/.test(w0) ? 'activity'
            : /^[A-Z]/.test(base.split(/\s+/)[0] || '') ? 'name' : 'description';
    return { label: kit.mid(label), tail: note && tail === note ? '' : tail, note, full: note ? `${kit.mid(label)} (${note})` : kit.mid(label), kind };
}
function altObjection(...a) { return (0, piece_wrap_ts_1.pieceOf)(altObjectionRaw(...a)); }
/** What a buyer says about staying with the alternative. */
function altObjectionRaw(a) {
    if (a.kind === 'name')
        return `We already use ${a.label}.`;
    if (a.kind === 'activity')
        return 'We already handle this ourselves.';
    return /^(?:an?|the|our|their|some|several|one)\s/i.test(a.label) ? `We already have ${a.label}.` : `We already use ${a.label}.`;
}
function parseDifference(...a) { return (0, piece_wrap_ts_1.pieceOf)(parseDifferenceRaw(...a)); }
// ---- proof the user gave ----------------------------------------------------------------------------------------------------------
/** Differences typed as one text: the items at the semicolons; an item that is a recognition (an analyst ranking, an award) goes to the proof. */
function parseDifferenceRaw(text) {
    const items = [];
    const recognition = [];
    for (const seg of splitSemi(WS(text))) {
        const l = (0, rw_impact_ts_1.takeLabel)(seg);
        const isRec = (x) => (0, rw_impact_ts_1.classifyProof)(x).kind === 'recognition' && /\b(?:named|ranked|recogni[sz]ed|leader|winner|award|certified|rated)\b/i.test(x);
        const tail = l.body.match(/^(.{25,}?)\s*(?:,|\s+and)\s+((?:ranked|named|rated|recogni[sz]ed|awarded|voted)\b.*|certified\s+(?:as|by|for)\b.*)$/i);
        if (isRec(l.body) && /^(?:named|ranked|recogni[sz]ed|rated|certified|awarded|voted|winner|finalist|(?:an?\s+)?leader\b|an?\s+award)/i.test(l.body))
            recognition.push({ text: l.body, label: l.label });
        else if (tail && /\d|#\d|leader|first/i.test(tail[2])) {
            items.push(l.label && /\d/.test(tail[1]) ? `${tail[1].trim()} ${l.label}` : tail[1].trim());
            recognition.push({ text: tail[2].trim(), label: l.label });
        }
        else
            items.push(seg.trim());
    }
    return { items, recognition };
}
function proofFrom(...a) { return (0, piece_wrap_ts_1.pieceOf)(proofFromRaw(...a)); }
/** Which of the user's texts give a customer count, a result with a figure or a recognition (with their labels). */
function proofFromRaw(texts) {
    const counts = [];
    const recognitions = [];
    for (const t of texts)
        for (const seg of splitSemi(WS(t))) {
            const l = (0, rw_impact_ts_1.takeLabel)(seg);
            const k = (0, rw_impact_ts_1.classifyProof)(l.body);
            if (k.kind === 'recognition' && /\b(?:named|ranked|recogni[sz]ed|leader|winner|award|certified|rated|finalist)\b/i.test(l.body))
                recognitions.push({ text: l.body, label: l.label });
        }
    return { counts, recognitions };
}
/** The closing list of what is missing. */
function sharpenText(missing) {
    // Always one line, so the layout of the answer never depends on which figures the user typed.
    return missing.length ? `**To sharpen this, give:** ${missing.map((m) => `${(0, text_signals_ts_1.readerLabel)(m.give)} (it would change ${m.changes})`).join('; ')}.` : '**To sharpen this, give:** nothing more; every input this answer reads was given.';
}
function parseStatement(...a) { return (0, piece_wrap_ts_1.pieceOf)(parseStatementRaw(...a)); }
/** The pieces of a positioning statement that the channel copy needs: the alternative ("Unlike X," or "Alternatives buyers use today: X"), the differences ("What sets it apart: ..." or the rest of the
 *  "Unlike" sentence), the category ("P is the C that ...") and the need ("who struggle with N, P is"). Anything it cannot read is left empty; nothing is guessed. */
function parseStatementRaw(statement, products) {
    const names = (Array.isArray(products) ? products : [products]).map((x) => x.trim()).filter((x) => x.length >= 2);
    const out = { alt: '', diff: [], category: '', need: '', features: [], facts: [] };
    const text = WS(statement).replace(/\s+(?=(?:Alternatives? buyers (?:use|used|weigh|consider) today|What sets it apart|Business model|Proof|Objections):)/gi, '. ');
    const sents = text.split(/(?<=[.!?])\s+(?=[A-Z])/);
    for (const s0 of sents) {
        const s = endStop(s0);
        let m;
        if ((m = s.match(/^alternatives?(?: buyers)? (?:use|used|weigh|consider) today:\s*(.+)$/i))) {
            out.alt = out.alt || m[1].trim();
            continue;
        }
        if ((m = s.match(/^what sets it apart:\s*(.+)$/i))) {
            out.diff.push(...splitSemi(m[1]));
            continue;
        }
        if ((m = s.match(/(?:^|\s)unlike\s+([^,]+?(?:\([^)]*\))?),\s*(.+)$/i))) {
            out.alt = out.alt || m[1].trim();
            out.diff.push(m[2].trim());
            continue;
        }
    }
    const esc1 = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const nameRe = names.length ? `(?:${names.map(esc1).join('|')})` : '';
    const cm = (nameRe ? text.match(new RegExp(`${nameRe}\\s+(?:is|are)\\s+(?:an?|the)\\s+`, 'i')) : null) || text.match(/\b(?:is|are)\s+(?:an?|the)\s+/i);
    if (cm && cm.index !== undefined) {
        const rest = text.slice(cm.index + cm[0].length);
        let depth = 0;
        let end = rest.length;
        for (let i = 0; i < rest.length && i < 200; i++) {
            const ch = rest[i];
            if (ch === '(')
                depth++;
            else if (ch === ')')
                depth = Math.max(0, depth - 1);
            else if (depth === 0 && (ch === '.' || /^\s(?:that|which|who)\s/.test(rest.slice(i, i + 8)))) {
                end = i;
                break;
            }
        }
        const c = rest.slice(0, end).trim();
        if (c.split(/\s+/).length >= 1 && c.split(/\s+/).length <= 32 && c.length >= 3 && !/\bunlike\b/i.test(c))
            out.category = c;
        // "... that 20+ payment methods; unified API and hosted checkout; embedded 3D Secure; ...": a list of what the product includes, written after "that" and separated by semicolons
        const th = rest.slice(end).match(/^\s(?:that|which)\s+([^]*)$/);
        if (th) {
            const sentenceEnd = th[1].search(/\.\s+[A-Z]|\.$/);
            const body = sentenceEnd >= 0 ? th[1].slice(0, sentenceEnd) : th[1];
            let items = splitSemi(body).map((x) => endStop(x)).filter((x) => x.length >= 4 && x.split(/\s+/).length <= 26);
            // a list written with commas and bracketed groups ("network (A, B), cloud (C, D), IoT (E, F), 190+ countries voice footprint") is a list of what the product includes as well
            if (items.length < 3) {
                const commas = (0, rw_impact_ts_1.topLevel)(body).map((x) => endStop(x)).filter((x) => x.length >= 4 && x.split(/\s+/).length <= 12 && !/\b(?:so|because|while)\b/i.test(x));
                if (commas.length >= 4 && commas.filter((x) => /\(/.test(x)).length >= 2)
                    items = commas;
            }
            // a count starts with a digit ("190+ countries voice footprint"); "24/7 live chat support" is a service line, and a certification ("PCI DSS Level 1") is proof
            const isFact = (x) => (/^\d/.test(x) && !/^24\s*[/x]\s*7\b/i.test(x)) || /\b(?:PCI(?:\s+DSS)?|SOC\s?2|ISO\s?\d{3,}|GDPR|HIPAA|certified|certification|accredited)\b/i.test(x);
            if (items.length >= 3) {
                out.features = items.filter((x) => !isFact(x));
                out.facts = items.filter(isFact);
            }
        }
    }
    if (nameRe) {
        const nd = text.match(new RegExp(`\\bwho\\s+(.{6,400}?),\\s+(?:the\\s+)?${nameRe}\\s+(?:is|are|helps?|gives?)\\b`, 'i'));
        if (nd)
            out.need = nd[1].trim().replace(/^struggle with\s+/i, '');
    }
    if (!out.diff.length) {
        const m = text.match(/^for\s+[^,]+(?:\([^)]*\))?[^,]*,\s*(.+)$/i);
        if (m) {
            const rest = endStop((cm && cm.index !== undefined ? text.slice(cm.index) : m[1]).split(/\.\s+(?=(?:Alternatives?|Business model|Proof|Objections|What sets it apart)\b)/i)[0]);
            if (!/\bunlike\b/i.test(rest))
                out.diff.push(rest);
        }
    }
    return out;
}
function plainResult(...a) { return (0, piece_wrap_ts_1.pieceOf)(plainResultRaw(...a)); }
/** The first result of a benefit without any figure or label, as an infinitive clause ("instantly save on shipping"): for a tagline, which carries no claim. null when there is none. */
function plainResultRaw(b, kit) {
    const heads = b.headline && shapeOf(b.headline, kit) === 'verb' ? [{ text: b.headline, label: '' }] : [];
    for (const p of [...heads, ...b.parts]) {
        let t = endStop(WS(p.text));
        // a figure the user typed with a source label is a claim and stays out of a tagline; a figure typed without one is the user's own message
        if ((hasFigure(t) && p.label) || t.length > 80)
            t = leadClause(t, 80) || (hasFigure(t) && p.label ? '' : t.length <= 110 ? t : (0, rw_impact_ts_1.clip)(t, 70));
        if (!t || (hasFigure(t) && p.label) || t.split(/\s+/).length < 2)
            continue;
        const c = resultClause([{ text: t, label: '' }], kit);
        if (c)
            return c;
    }
    return null;
}
// ---- relevance: what a sector note says against what the user's own inputs describe ----------------------------------------------------
const GENERIC_STEM = new Set(['doe', 'does', 'today', 'which', 'whom', 'when', 'been', 'will', 'would', 'could', 'shoul', 'than', 'then', 'them', 'their', 'there', 'these', 'those', 'about', 'after', 'also', 'just', 'like', 'many', 'most', 'much', 'only', 'over', 'some', 'such', 'very', 'well', 'were', 'whose', 'while', 'where', 'rate', 'time', 'share', 'effort', 'cost', 'numbe', 'count', 'avera', 'total', 'quali', 'custo', 'servi', 'busin', 'compa', 'manag', 'syste', 'platf', 'solut', 'produ', 'team', 'user', 'tool', 'work', 'with', 'that', 'this', 'your', 'from', 'have', 'they', 'what', 'each', 'more', 'less', 'data', 'help', 'mean', 'every', 'under', 'while', 'basic', 'start', 'stop', 'build', 'live', 'plan', 'tied', 'run', 'need', 'make', 'take', 'only', 'also', 'into', 'over', 'across', 'their', 'there', 'about']);
/** The stems (first five letters, plural cut) of the words of 4 letters or more of some texts, without the words that fit any business. */
function stemSet(...texts) {
    const out = new Set();
    for (const w of texts.join(' ').toLowerCase().match(/[a-z][a-z-]{3,}/g) || []) {
        const st = w.replace(/s$/, '').slice(0, 5);
        if (!GENERIC_STEM.has(st))
            out.add(st);
    }
    return out;
}
/** How many different stems of an item (a sector measure, objection, question or word) the user's own inputs share. */
function shared(item, inputs) {
    let n = 0;
    for (const st of stemSet(item))
        if (inputs.has(st))
            n++;
    return n;
}
function figureMeasures(...a) { return (0, piece_wrap_ts_1.pieceOf)(figureMeasuresRaw(...a)); }
/** Measures read from the user's own figures: "99.99% uptime SLA on production plans" gives "uptime SLA", "a 51% reduction in review time" gives "review time". */
function figureMeasuresRaw(texts) {
    const out = [];
    const STOP = /^(?:on|in|for|of|with|and|to|by|from|at|over|after|before|across|per|using|when|while|within|than|or|plans?|off|up|as)$/i;
    const SKIP = /^(?:faster|slower|lower|higher|fewer|more|less|better|quicker|reduction|increase|improvement|growth|drop|decrease|gain|rise|cut)$/i;
    const THIN = /^(?:time|rate|cost|value|number|speed|users?|customers?|companies|businesses|enterprises|teams?)$/i;
    // only a percentage or a multiplier says that the words after it are a measure ("99.99% uptime SLA"); a count of things ("14 million hours", "40+ languages") is not
    for (const t of texts)
        for (const m of WS(t).matchAll(/(?:\d[\d.,]*\+?\s?%|\b\d+(?:\.\d+)?[xX]\b)\s+((?:[A-Za-z-]+(?:\s+|(?=[;,.)]|$))){1,6})/g)) {
            const words = m[1].trim().split(/\s+/);
            let i = 0;
            while (i < words.length && SKIP.test(words[i]))
                i++;
            if (i > 0 && /^(?:in|of)$/i.test(words[i] || ''))
                i++;
            const pick = [];
            for (; i < words.length && pick.length < 3; i++) {
                if (STOP.test(words[i]))
                    break;
                pick.push(words[i]);
            }
            const phrase = pick.join(' ');
            if (phrase.length >= 4 && !(pick.length === 1 && THIN.test(phrase)) && !out.some((x) => x.toLowerCase() === phrase.toLowerCase()))
                out.push(phrase);
        }
    return out;
}
function keepLabel(...a) { return (0, piece_wrap_ts_1.pieceOf)(keepLabelRaw(...a)); }
/** The label "(page claims)" that belongs to a cut of an item: kept when the cut holds a superlative ("the most extensively licensed ...") and the item carries the label further on. */
function keepLabelRaw(item, cut) {
    const lab = item.match(/\((?:[^()]*\b(?:page claims?|case stud(?:y|ies)|analyst reports?|sources?)\b[^()]*)\)/i);
    const sup = /\b(?:most|first|only|best|largest|leading|#\d|number one|top)\b/i.test(cut);
    return lab && sup && !cut.includes(lab[0]) && item.indexOf(lab[0]) >= cut.length ? `${cut} ${lab[0]}` : cut;
}
function quoteAround(...a) { return (0, piece_wrap_ts_1.pieceOf)(quoteAroundRaw(...a)); }
/** A short quotation of the user's words around a concern word ("patching, scaling, security and uptime handled"), or '' when no text holds it. A window that is only a list of
 *  service lines ("network, cloud, security, interactions and IoT") names what is sold, not what is proved, so it is passed over. */
function quoteAroundRaw(texts, concern) {
    for (const t of texts) {
        const w = WS(t).replace(/\([^)]*\)/g, ' ').split(/\s+/);
        for (let i = 0; i < w.length; i++) {
            if (!concern.test(w[i]))
                continue;
            const from = Math.max(0, i - 2);
            const to = Math.min(w.length, i + 4);
            const win = w.slice(from, to);
            const commas = win.filter((x) => /,$/.test(x)).length;
            if ((commas >= 2 || (commas >= 1 && win.includes('and'))) && !win.some((x) => /(?:ed|ing|able)$/i.test(x.replace(/[^A-Za-z]/g, ''))))
                continue;
            return endStop(win.join(' ')).replace(/^(?:(?:with|and|the|a|an|of|to|in|on|under|by|for)\s+)+/i, '').replace(/(?:\s+(?:with|and|the|a|an|of|to|in|on|by|for|or))+$/i, '');
        }
    }
    return '';
}
function brandOnly(...a) { return (0, piece_wrap_ts_1.pieceOf)(brandOnlyRaw(...a)); }
/** A product name typed as "Brand lowerwords, ..." where the lower word starts a list ("Voxel digital, data and ..."): the brand alone. */
function brandOnlyRaw(named) {
    const m = named.trim().match(/^(\S+)\s+([a-z]+),\s/);
    // only a word that is built like a name (an inner capital, a digit or a dot: Voxel, Fin2go, Voxa.ai) is taken as a brand; an ordinary capitalised word that opens a description ("Modern cloud, security ...") is not
    return m && /^[A-Za-z][\w.-]*$/.test(m[1]) && (/[a-z][A-Z]/.test(m[1]) || /\d/.test(m[1]) || /[a-z]\.[a-z]/i.test(m[1])) ? m[1] : '';
}
function figureClause(...a) { return (0, piece_wrap_ts_1.pieceOf)(figureClauseRaw(...a)); }
/** The clause of a text that holds a percentage or a multiplier ("zero-downtime upgrades and a 99.99% uptime SLA on production plans" gives "a 99.99% uptime SLA on production plans"). '' when there is none. */
function figureClauseRaw(text) {
    const t = WS(text).replace(/\s*\((?:page claims?|case stud(?:y|ies)|hypothetical|analyst reports?)\)\s*$/i, '');
    for (const frag of t.split(/,\s+|;\s+/)) {
        if (!/\d[\d.,]*\+?\s?%|\b\d+(?:\.\d+)?[xX]\b/.test(frag))
            continue;
        const and = frag.split(/\s+and\s+/);
        const hit = and.filter((x) => /\d[\d.,]*\+?\s?%|\b\d+(?:\.\d+)?[xX]\b/.test(x)).pop() || frag;
        return hit.trim().replace(/^(?:with|and|on)\s+/i, '');
    }
    return '';
}
/** The verb of "the buyer cares about" in the form that follows "you" ("cares" gives "care", "has" gives "have", "tries" gives "try"). */
const afterYou = (w) => {
    const x = w.toLowerCase();
    const irregular = { has: 'have', is: 'are', does: 'do', goes: 'go' };
    if (irregular[x])
        return irregular[x];
    if (/ies$/.test(x) && x.length > 4)
        return `${x.slice(0, -3)}y`;
    if (/(?:ch|sh|ss|x|z)es$/.test(x))
        return x.slice(0, -2);
    return x.slice(0, -1);
};
function toYou(...a) { return (0, piece_wrap_ts_1.pieceOf)(toYouRaw(...a)); }
/** Advice written to the seller ("the buyer's own transaction data", "the outcome the buyer cares about") read as copy to the buyer ("your own transaction data", "the outcome you care about"). */
function toYouRaw(t) {
    return t
        .replace(/\bthe buyer ([a-z]+s)\b/gi, (m, w) => (/(?:ss|us)$/i.test(w) || (/is$/i.test(w) && w.toLowerCase() !== 'is') ? m : `you ${afterYou(w)}`))
        .replace(/\bthe buyer's own\b/gi, 'your own').replace(/\bthe buyer's\b/gi, 'your').replace(/\bthe buyer\b/gi, 'you').replace(/\bbuyers'? own\b/gi, 'your own');
}
function durationMeasures(...a) { return (0, piece_wrap_ts_1.pieceOf)(durationMeasuresRaw(...a)); }
// ---- the user's own measures, price basis and nouns ------------------------------------------------------------------------------------
/** A time the user promises ("a new service live in under 10 minutes") read as a measure ("time to a live service"). Only a state word after a noun is read; nothing is added. */
function durationMeasuresRaw(texts) {
    const out = [];
    const re = /(?:\b([A-Za-z-]+)\s+)?\b([A-Za-z-]{3,})\s+(live|ready|running|working|operational)\s+(?:in|within)\s+(?:under|less than|just|about|only|around)?\s*\d[\d.,]*\s*(?:seconds?|minutes?|hours?|days?|weeks?)\b/gi;
    // the word before "live" has to be a thing ("service", "sites"), not a verb or a pronoun's verb ("it goes live in ...")
    const NOT_THING = /^(?:goes|go|went|gone|going|is|are|was|were|be|been|being|gets|get|got|getting|becomes|become|stays|stay|remains|remain|runs|run|works|work|then|and|or|it|they|that|which|who|ready|live)$/i;
    const PRONOUN = /^(?:it|they|you|we|he|she|which|that|who|can|will|could|would|to|then|and|or|goes|get|gets)$/i;
    for (const t of texts)
        for (const m of WS(t).matchAll(re)) {
            const noun = m[2].toLowerCase();
            if (NOT_THING.test(noun) || (m[1] && PRONOUN.test(m[1])))
                continue;
            const x = /s$/.test(noun) && !/(?:ss|us|is)$/.test(noun) ? `time to ${m[3].toLowerCase()} ${noun}` : `time to a ${m[3].toLowerCase()} ${noun}`;
            if (!out.includes(x))
                out.push(x);
        }
    return out;
}
/** How the product is priced, read from the user's own words: per seat, or by usage (usage, credits, pay as you go, a unit price; or a product that is infrastructure the buyer's workloads run on). */
function priceBasis(texts, kindTexts) {
    const t = texts.filter(Boolean).join(' \n ');
    if (/\b(?:per[- ](?:seat|user|licen[cs]e|agent|rep|head)|seats?|licen[cs]es?)\b/i.test(t))
        return { kind: 'seat', words: [] };
    const words = [...new Set((t.match(/\b(?:usage[- ]based|usage[- ]priced|usage pricing|pay[- ]as[- ]you[- ]go|pay only for|metered|consumption|credits?|per[- ](?:gb|tb|request|call|message|minute|hour|event|transaction|query|node|instance|cluster|use))\b/gi) || []).map((x) => x.toLowerCase()))];
    const infra = /\b(?:infrastructure|databases?|hosting|data platform|cloud platform|cloud service|managed services?)\b/i.test(kindTexts.filter(Boolean).join(' \n '));
    return words.length || infra ? { kind: 'usage', words } : { kind: '', words: [] };
}
function subjectOf(...a) { return (0, piece_wrap_ts_1.pieceOf)(subjectOfRaw(...a)); }
/** The subject of a clause ("customer experience management is the new battleground" gives "customer experience management"); a short noun phrase is its own subject; otherwise ''. */
function subjectOfRaw(text, kit) {
    const t = endStop(WS(text)).replace(/\s*\([^)]*\)/g, '');
    const w = t.split(/\s+/);
    if (w.length <= 4 && shapeOf(t, kit) !== 'clause' && shapeOf(t, kit) !== 'verb')
        return t;
    for (let i = 1; i <= Math.min(5, w.length - 1); i++) {
        if (shapeOf(w.slice(0, i + 1).join(' '), kit) === 'clause')
            return w.slice(0, i).join(' ');
    }
    return '';
}
/** The label of a figure the user typed without a source. */
exports.NO_SOURCE = '(your figure, source not stated)';
/** The label of a figure: the one the user typed, else the note that no source was stated; a text that already ends with its own note in brackets needs no more. */
const sourceOr = (text, label) => label || (/\([^)]*\)\s*$/.test(text) ? '' : exports.NO_SOURCE);
exports.sourceOr = sourceOr;
function selfRef(...a) { return (0, piece_wrap_ts_1.pieceOf)(selfRefRaw(...a)); }
/** "thousands of companies run on it" says nothing on its own: the pronoun that ends a fact about the product is the product's name. */
function selfRefRaw(text, name) {
    return text.replace(/(\b(?:on|with|by|use|uses|trust|trusts|choose|chooses|rely on|relies on|depend on|depends on))\s+(?:it|us)(?=\s*(?:\([^)]*\))?\s*$)/i, `$1 ${name}`);
}
function ownNounsOf(...a) { return (0, piece_wrap_ts_1.pieceOf)(ownNounsOfRaw(...a)); }
/** The user's own nouns: the subjects of the problem, the measures of the results and the head of the difference, each as typed (at most six). They stand in for a sector word list when the sector notes are not used. */
function ownNounsOfRaw(needPcs, measures, diffItems, kit) {
    const got = [];
    const add = (x) => {
        // a noun phrase with a determiner ("the right tool for each workload") is a piece of a sentence, not a term; a quantity word is dropped ("one control plane")
        if (/^(?:the|a|an|our|their|your|this|that|most|many|all|some|several|few|more|less)\s/i.test(x.trim()))
            return;
        // a phrase that starts with a verb ("owns every layer") is a clause, not a noun
        if (kit.kindOf(x.trim()) === 'base' || kit.kindOf(x.trim()) === 'third' || exports.THIRD_MORE.has((x.trim().split(/\s+/)[0] || '').toLowerCase()))
            return;
        const y = x.replace(/^(?:one|two|three|each|every|any)\s+/i, '').trim();
        if (y.length < 6 || y.split(/\s+/).length > 4 || /^(?:it|they|we|you|this|that|these|those|there)\b/i.test(y) || /^(?:work|time|data|costs?|technology|things?|everything|teams?)$/i.test(y))
            return;
        if (!got.some((g) => g.toLowerCase() === y.toLowerCase()))
            got.push(y);
    };
    const headNp = (d) => {
        const c = (0, rw_impact_ts_1.takeLabel)(d).body.split(/\s(?:combined|with|and|that|which|of|for|on|in|across|so|but|while)\s|[,;:]/)[0].trim();
        const n = c.split(/\s+/).length;
        return n >= 2 && n <= 4 && ['np', 'noun'].includes(shapeOf(c, kit)) ? c : '';
    };
    for (const p of needPcs)
        add(subjectOf(endStop(WS(p)), kit));
    for (const m of measures)
        add(m);
    for (const d of diffItems)
        add(headNp(d));
    return got.slice(0, 6);
}
//# sourceMappingURL=rw-impact2.js.map