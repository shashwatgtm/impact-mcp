#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SERVER_VERSION = exports.SERVER_NAME = exports.YOUR_SECTOR_VALUES = void 0;
exports.noNotes = noNotes;
exports.splitItems = splitItems;
exports.subIndustryFor = subIndustryFor;
exports.kindOf = kindOf;
exports.inf = inf;
exports.needClause = needClause;
exports.diffSentence = diffSentence;
exports.shortText = shortText;
exports.shortList = shortList;
exports.catNoun = catNoun;
exports.strengthParts = strengthParts;
exports.splitWeaknesses = splitWeaknesses;
exports.labelOf = labelOf;
exports.leadPhrase = leadPhrase;
exports.committeeParts = committeeParts;
exports.namedTeams = namedTeams;
exports.functionOf = functionOf;
exports.industryOf = industryOf;
exports.pctText = pctText;
exports.parseCounts = parseCounts;
exports.dropFraming = dropFraming;
exports.createServer = createServer;
const input_evidence_ts_1 = require("./input-evidence.js");
const segment_message_registration_ts_1 = require("./segment-message-registration.js");
const chain_results_ts_1 = require("./chain-results.js");
const value_evidence_ts_1 = require("./value-evidence.js");
const region_reader_ts_1 = require("./region-reader.js");
const echo_layer_ts_1 = require("./echo-layer.js");
const pricing_lines_ts_1 = require("./pricing-lines.js");
const anchor_sizing_ts_1 = require("./anchor-sizing.js");
const reader_actions_ts_1 = require("./reader-actions.js");
const first_words_ts_1 = require("./first-words.js");
const verticals_ts_1 = require("./verticals.js");
const software_policy_ts_1 = require("./software-policy.js");
const verticals_ts_2 = require("./verticals.js");
const audit_reader_ts_1 = require("./audit-reader.js");
const conversation_guidance_ts_1 = require("./conversation-guidance.js");
const build_profile_ts_1 = require("./build-profile.js");
const widget_layer_ts_1 = require("./widget-layer.js");
const text_signals_ts_1 = require("./text-signals.js");
const text_signals_ts_2 = require("./text-signals.js");
const text_signals_ts_3 = require("./text-signals.js");
const index_js_1 = require("@modelcontextprotocol/sdk/server/index.js");
const stdio_js_1 = require("@modelcontextprotocol/sdk/server/stdio.js");
const types_js_1 = require("@modelcontextprotocol/sdk/types.js");
const escape_inputs_ts_1 = require("./escape-inputs.js");
const piece_wrap_ts_1 = require("./piece-wrap.js");
const rw_impact_ts_1 = require("./rw-impact.js");
const rw_impact2_ts_1 = require("./rw-impact2.js");
const verticals_ts_3 = require("./verticals.js");
// =============================================================================
// IMPACT MCP v2.0.0 - Hypothesis-Driven B2B Positioning Engine
// =============================================================================
// IMPACT = Identify Champions, Map Alternatives, Pinpoint Value, 
//          Anchor Market, Craft Message, Translate Execution
// =============================================================================
// Output labels (run 5, owner decision 1). A figure that is not the user's input, and not computed only
// from it, carries EXAMPLE on its own line, or sits under an EXAMPLES line placed directly above its table,
// list or code block. SUGGESTED closes outputs that suggest lengths, timings or counts.
const EXAMPLE = '(Example figure: replace with your own)';
const EXAMPLES = 'Example figures: replace with your own.';
const SUGGESTED = 'Suggested timings, lengths and counts: adjust them to your own.';
// Text only (run 9): common words that may open an input phrase. Mid-sentence, only these are lowered
// ("Fewer late deliveries" becomes "fewer late deliveries"). Any other capitalised word is kept as typed, because it may be a
// name or an acronym ("Salesforce data you can trust", "Microsoft Teams approvals", "AI deal scoring", "CRM hygiene").
const COMMON_WORDS = new Set(('a an the this that these those our your their my its his her we you they it me us them all any each every ' +
    'both either neither no not none some many much more most less least fewer few several other another such ' +
    'same own only just even also still very too so as than then there here what which who whom whose when where ' +
    'why how whether if because while until unless though although since once after before during about above ' +
    'across against along among around at by for from in into inside near of off on onto out outside over past ' +
    'per through throughout to toward towards under underneath up upon via with within without is are was were be ' +
    'been being am do does did done doing have has had having can could will would shall should may might must ' +
    'need needs needed get gets got getting give gives gave make makes made let lets keep keeps put puts take ' +
    'takes took see sees show shows find finds know knows think go goes going come comes one two three four five ' +
    'six seven eight nine ten first second third last next new old big small large tiny long short high low full ' +
    'half whole top bottom early late fast faster fastest quick quicker quickest slow slower easy easier easiest ' +
    'simple simpler hard harder better best good great strong stronger weak weaker clear clearer real true right ' +
    'wrong free open closed live smart smarter lean cheaper cheap safe safer secure accurate reliable consistent ' +
    'predictable visible instant instantly automatic automatically manual custom modern legacy digital online ' +
    'offline mobile remote local global central single multiple multi daily weekly monthly quarterly yearly ' +
    'annual real-time realtime end self self-serve self-service one-tap one-click two-way no-code low-code always ' +
    'never often sometimes usually now today tomorrow soon yet again ever already almost nearly exactly directly ' +
    'fully truly entirely highly deeply readily cut cuts reduce reduces reduction lower lowers raise raises boost ' +
    'boosts grow grows growth increase increases improve improves save saves saving savings win wins earn earns ' +
    'drive drives drove speed speeds scale scales help helps support supports enable enables deliver delivers ' +
    'offer offers provide provides build builds create creates launch launches ship ships track tracks measure ' +
    'measures manage manages plan plans run runs start starts stop stops ends avoid avoids prevent prevents ' +
    'remove removes replace replaces fix fixes solve solves close closes book books send sends share shares sync ' +
    'syncs connect connects integrate integrates automate automates simplify simplifies streamline streamlines ' +
    'centralise centralize unify unifies align aligns turn turns spend spends lose loses miss misses waste wastes ' +
    'struggle struggles fail fails hit hits meet meets reach reaches use uses sell sells buy buys pay pays charge ' +
    'charges hire hires onboard onboards train trains coach coaches forecast forecasts prioritise prioritize ' +
    'qualify qualifies convert converts retain retains renew renews expand expands upsell engage engages nurture ' +
    'nurtures personalise personalize target targets segment segments score scores rank ranks route routes assign ' +
    'assigns approve approves review reviews report reports alert alerts notify notifies remind reminds schedule ' +
    'schedules reschedule reschedules capture captures collect collects clean cleans enrich enriches verify ' +
    'verifies protect protects comply complies audit audits monitor monitors test tests learn learns understand ' +
    'understands explain explains answer answers ask asks call calls email emails text texts chat message ' +
    'messages post posts publish publishes write writes read reads edit edits search searches data insights ' +
    'insight analytics reporting dashboards dashboard pipeline pipelines revenue revenues sales marketing success ' +
    'service services product products platform platforms software tool tools app apps system systems process ' +
    'processes workflow workflows team teams people customers customer clients client users user buyers buyer ' +
    'prospects prospect leads lead accounts account deals deal opportunities opportunity contracts contract ' +
    'renewals renewal churn retention onboarding adoption activation engagement conversion conversions demand ' +
    'cost costs price prices pricing budget budgets value roi time times hours days weeks months minutes setup ' +
    'set-up implementation integration integrations security compliance privacy risk risks errors error mistakes ' +
    'issues issue problems problem pain pains gaps gap delays delay bottlenecks friction complexity visibility ' +
    'control access approvals approval handoffs handoff meetings meeting bookings ' +
    'booking reminders reminder cancellations staff employees employee managers manager ' +
    'leaders leader executives reps rep agents agent partners partner vendors vendor suppliers supplier companies ' +
    'company businesses business organisations organizations enterprises enterprise startups startup founders ' +
    'founder owners owner operations operators finance hr legal procurement engineering developers developer ' +
    'admins admin inbound outbound content campaigns campaign ads events event webinars webinar messaging ' +
    'positioning brand trust quality accuracy efficiency productivity performance results outcomes outcome impact ' +
    'coverage capacity forecasting planning scheduling tracking billing invoicing payments payment payroll hiring ' +
    'recruiting training coaching selling buying spending waiting missing losing paper spreadsheets spreadsheet ' +
    'phone inboxes inbox documents document files file forms form tasks task projects project orders order ' +
    'inventory shipping delivery deliveries returns tickets ticket cases case questions question requests request ' +
    'feedback surveys survey notes note records record lists list numbers number figures figure metrics metric ' +
    'goals goal quotas quota territory territories regions region markets market industry industries verticals ' +
    'vertical category categories competitors competitor alternatives alternative options option features feature ' +
    'modules module add-ons tiers tier seats seat licenses license usage traffic visits visitors signups signup ' +
    'trials trial demos demo proposals proposal quotes quote invoices invoice common key main core major minor ' +
    'basic advanced practical proven essential critical important urgent hidden obvious step steps step-by-step ' +
    'approach approaches guide guides framework frameworks strategy strategies playbook playbooks checklist ' +
    'checklists practice practices trend trends future state lesson lessons tip tips way ways idea ideas reason ' +
    'reasons sign signs rule rules example examples mistake myth myths truth truths secret secrets habit habits ' +
    'principle principles pattern patterns everything nothing something anything everyone nobody someone work ' +
    'world life thing things part parts point points story stories change changes shift shifts move moves loss ' +
    'losses level levels stage stages phase phases week month year day higher bigger smaller larger shorter ' +
    'longer greater happier healthier cleaner smooth smoother seamless effortless painless hassle-free ' +
    'frictionless repeatable scalable flexible affordable transparent unified zero unlimited endless entire ' +
    'complete total actionable measurable shorten shortens stay stays handle handles prove proves focus focuses ' +
    'switch switches eliminate eliminates minimise minimize maximise maximize accelerate accelerates ensure ' +
    'ensures empower empowers unlock unlocks discover discovers spot spots catch catches detect detects predict ' +
    'predicts recover recovers resolve resolves respond responds reply replies follow follows hear hears worst ' +
    'lost won ').split(/\s+/).filter(Boolean));
// A word counts as common when it is in the list, or ends in -ing or -ed ("Automated", "Missing"). A hyphenated
// word counts by its first part ("Two-way", "Fewer-errors").
function isCommonWord(word) {
    const head = word.split('-')[0].replace(/[^A-Za-z']+$/, '');
    if (!/^[A-Z][a-z']*$/.test(head) || head === 'I' || /[A-Z]/.test(word.slice(1)))
        return false;
    const w = head.toLowerCase();
    return COMMON_WORDS.has(w) || (w.length > 4 && /(?:ing|ed)$/.test(w));
}
// Text only (run 10): names that keep their capital when they open an input phrase placed mid-sentence. The list holds
// common product and company names and the names found in the test inputs; other names are kept by the rules below.
const KNOWN_NAMES = new Set(('Salesforce Microsoft Slack HubSpot LinkedIn Google Gmail Outlook Excel Zoom Zendesk Jira Notion Shopify Stripe ' +
    'Marketo Pardot Gong Intercom Freshworks Oracle SAP Workday ServiceNow Snowflake Tableau Asana Trello Dropbox ' +
    'Apple Amazon AWS Azure Facebook Instagram WhatsApp YouTube Sam ' +
    // Run 11: the company and competitor names in the test inputs and the page examples.
    'Bengaluru Clari Northwind Metricly India Indian Europe European Asia Africa Singapore Dubai Mumbai Delhi Bangalore London Germany France Japan Australia Brazil Canada American').split(/\s+/).filter(Boolean));
function bareWord(word) {
    return word.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, '');
}
function isKnownName(word) {
    const w = bareWord(word);
    return KNOWN_NAMES.has(w) || KNOWN_NAMES.has(w.split(/['-]/)[0]);
}
// Run 11: a known name typed in lower case gets its capitals back ("bengaluru teams" becomes "Bengaluru teams"). Names
// that are also ordinary words (Slack, Zoom, Notion, Gong, Sam ...) are kept when typed with a capital, never raised.
const PLAIN_WORDS = new Set('slack zoom notion excel oracle stripe apple amazon gong sam outlook workday snowflake asana tableau intercom sap azure'.split(' '));
const NAME_BY_LOWER = new Map([...KNOWN_NAMES].filter(n => !PLAIN_WORDS.has(n.toLowerCase())).map(n => [n.toLowerCase(), n]));
function fixNames(phrase) {
    return phrase.replace(/[A-Za-z]+/g, w => (w === w.toLowerCase() && NAME_BY_LOWER.get(w)) || w);
}
// Run 11: a job title in running text is all lower case ("head of marketing", "operations director"); names and
// acronyms in it keep their capitals ("VP of sales", "director of Salesforce operations").
const JOB_WORD = /^(?:head|directors?|managers?|chief|officers?|president|coordinators?|supervisors?|specialists?|administrators?)$/i;
function isJobTitle(phrase) {
    const w = phrase.trim().split(/\s+/).map(bareWord);
    return w.length <= 6 && w.some((x, i) => JOB_WORD.test(x) && (x.toLowerCase() !== 'head' || (w[i + 1] || '').toLowerCase() === 'of'));
}
function lowerJobTitle(phrase) {
    return phrase.trim().split(/(\s+)/).map(w => (/^[A-Z][a-z'-]+\W*$/.test(w) && !isKnownName(w) ? w.charAt(0).toLowerCase() + w.slice(1) : w)).join('');
}
// Run 10: the first word of an input phrase keeps its capital only when it is a known name, has an inner capital or is
// all capitals (HubSpot, AI, CRM), holds a digit (B2B, Q4), or starts a name of two words: the next word is capitalised
// too (New York, Branch Group A, Competitor A) and is not a known name on its own ("Native Salesforce" is not a name).
// Run 11: a one-letter word keeps its capital (I, X), and a common first word never makes the next word a name ("For
// Cloudmoat exposure ranking" becomes "for Cloudmoat exposure ranking"), unless the next word is a one-letter label after
// a noun (Competitor A) or the phrase opens with three capitalised words (Example Logistics Co).
function keepsFirstCapital(word, next, third = '') {
    const w = bareWord(word);
    if (!/^[A-Z]/.test(w) || (w.length === 1 && !(w === 'A' && next)) || isKnownName(w))
        return true; // the article A is not a one-letter name
    if (/^[A-Z][a-z]+'s$/.test(w) && !isCommonWord(w.slice(0, -2)))
        return true; // a possessive name (India's, Gartner's)
    if (/[A-Z0-9]/.test(w.slice(1)))
        return true;
    const n = bareWord(next || '');
    if (/^\d/.test(n) && !isCommonWord(w))
        return true; // Fortune 500, Series B, Tier 1: a name followed by a number
    if (!/^[A-Z](?:[a-z]+(?:['-][a-z]+)*)?$/.test(n) || isKnownName(n))
        return false;
    if (!isCommonWord(w) || w === 'New')
        return true; // New York, New Delhi
    if (n.length === 1)
        return !/^(?:for|with|from|to|of|in|on|at|by|and|or|the|a|an|into|about|why|how|what|when|where|who|your|our|their|my|this|that)$/i.test(w);
    return /^[A-Z][a-z]/.test(bareWord(third || ''));
}
// An input phrase placed mid-sentence: its first word is lowered unless keepsFirstCapital() keeps it
// ("Native Salesforce integration" becomes "native Salesforce integration"; "Salesforce data you can trust" stays).
function lowerFirstIfCommon(phrase) {
    const t = fixNames(phrase.trim());
    if (isJobTitle(t))
        return lowerJobTitle(t);
    const parts = t.split(/(\s+)/);
    if (keepsFirstCapital(parts[0] || '', parts[2] || '', parts[4] || ''))
        return t;
    parts[0] = parts[0].replace(/[A-Z]/, c => c.toLowerCase());
    // Run 11: after a lowered first word, a capitalised common second word is lowered too ("why forecasting matters now").
    if (parts[2] && isCommonWord(parts[2]))
        parts[2] = parts[2].charAt(0).toLowerCase() + parts[2].slice(1);
    return parts.join('');
}
// The same for a whole phrase (this replaces a plain toLowerCase(), which also lowered names and acronyms): the first
// word follows the rule above, and a later word is lowered only when it is a common word. A capitalised word straight
// after a kept name stays too, so a name of two words keeps both ("Microsoft Teams approvals").
function lowerCommonWords(phrase) {
    let afterName = false;
    let first = true;
    const t = fixNames(phrase.trim());
    if (isJobTitle(t))
        return (0, escape_inputs_ts_1.escapePiece)(lowerJobTitle(t));
    const parts = t.split(/(\s+)/);
    return (0, escape_inputs_ts_1.escapePiece)(parts.map((w, i) => {
        if (!w.trim())
            return w;
        const lower = first ? !keepsFirstCapital(w, parts[i + 2] || '', parts[i + 4] || '') : !afterName && isCommonWord(w);
        first = false;
        afterName = !lower && /^[A-Z]/.test(w);
        return lower ? w.replace(/[A-Z]/, c => c.toLowerCase()) : w;
    }).join(''));
}
// Text only (run 8, run 9): an input phrase placed mid-sentence starts in lower case ("That Fewer late deliveries" becomes
// "That delivers fewer late deliveries") only when its first word is a common word; names and acronyms keep their capitals.
// Run 40S2: every helper below that returns a cut, joined or case-changed piece of caller text returns it through
// escapePiece (src/escape-inputs.ts), after every cut and case change, so the piece is inert in its new context.
function mid(phrase) {
    return (0, escape_inputs_ts_1.escapePiece)(lowerFirstIfCommon(phrase));
}
// Text only: an input phrase that starts a sentence or a headline starts with a capital. A first word written with
// a small letter and an inner capital (iPhone, eBay) is a name and is kept as typed.
// Text only (run 10): "a" or "an" before a phrase, by its first sound (an analytics platform, a CRM, an SMS tool).
function aOrAn(phrase) {
    const w = (phrase.trim().split(/\s+/)[0] || '').replace(/^[^A-Za-z0-9]+/, '');
    if (/^[A-Z0-9]{2,}$/.test(bareWord(w)))
        return /^[AEFHILMNORSX8]/.test(w) ? 'an' : 'a';
    if (/^(hour|honest|heir)/i.test(w))
        return 'an';
    return /^[aeiou]/i.test(w) && !/^(uni|use|usa|usu|uti|eu|one|once)/i.test(w) ? 'an' : 'a';
}
function cap(phrase) {
    const t = fixNames(phrase.trim());
    if (/^[a-z]+[A-Z]/.test(t.split(/\s+/)[0] || ''))
        return (0, escape_inputs_ts_1.escapePiece)(t);
    return (0, escape_inputs_ts_1.escapePiece)(t.charAt(0).toUpperCase() + t.slice(1));
}
// Text only: the first words of a phrase for a short tagline, without a dangling joining word at the end (run 9: also
// no dangling pronoun or helper verb, so "Salesforce data you can trust" gives "Salesforce data", not "Salesforce data you can").
// It never changes capitals.
// Run 11 (R11-07): a tagline never stops inside a phrase ("two-way SMS" from "two-way SMS reminders"). When the cut falls
// mid-phrase, it goes back to before the last joining word, or, when there is none, on to the end of the phrase (at most
// 3 more words).
const JOINING_WORD = /^(with|and|or|of|for|to|the|a|an|in|on|by|that|from|you|your|we|our|they|their|it|its|who|which|can|will|is|are)$/i;
// Run 11 addendum 1 (R11-A1-1): the short audience of a tagline ("Built for ...", "Join 100+ ..."), in running-text case:
// the whole target customer when it is short (see below), otherwise its last two words, stepping back over a joining word
// so the slice never opens with one ("head of marketing", never "of marketing").
// Run 11 addendum 2 (R11-A2-4): the whole target customer when it has at most 5 words ("B2B CMOs in the US", "SaaS CFOs
// at HubSpot partners"). A last-two-words slice that follows a place word ("at", "in", "of" ...) names where the audience
// works or lives, not the audience, so the words before that place word are used instead ("VP of RevOps", never
// "HubSpot partners" or "the US").
const PLACE_WORD = /^(at|in|on|of|for|from|with|by|to|the|a|an|and|or)$/i;
// Run 15 R15-32 (edge-case matrix): a long target customer names its audience first ("CFOs of US and European mid-market
// companies with 200 to 2,000 employees"); its last words are often a size ("2,000 employees") or who the audience serves
// ("hourly staff"). So the audience is the words before the first place or clause word (at, in, for, from, with, who, that,
// which, across, serving, selling, using, or a comma); when that is still over 5 words and holds "of", the role before "of".
const AUDIENCE_STOP = /^(at|in|for|from|with|who|whom|whose|that|which|where|when|across|serving|selling|using|between|within|based)$/i;
function leadAudience(words) {
    let end = words.length;
    let coord = false;
    for (let i = 1; i < words.length; i++) {
        if (AUDIENCE_STOP.test(words[i])) {
            end = i;
            break;
        }
        if (/[,;:(]$/.test(words[i])) {
            // Run 20 round 2: "the world's leading AI, SaaS and consumer subscription businesses" is one list that shares its last noun; a short first item is not an audience.
            const rest = words.slice(i + 1, i + 8);
            if (i + 1 <= 5 && /[,]$/.test(words[i]) && rest.some((w) => /^(?:and|or)$/i.test(w))) {
                const stop = rest.findIndex((w) => AUDIENCE_STOP.test(w) || /[;:(]$/.test(w));
                end = i + 1 + (stop >= 0 ? stop : rest.length);
                coord = true;
                while (end > i + 1 && /[,;:(]$/.test(words[end - 1]) && end - 1 > i) {
                    break;
                }
                break;
            }
            end = i + 1;
            break;
        }
    }
    let lead = words.slice(0, end).map((x, k) => (k === end - 1 ? x.replace(/[,;:(]+$/, '') : x));
    if (coord && lead.length <= 10)
        return /^(?:the|a|an|of|leading|largest|top|best|global)$/i.test(lead[lead.length - 1]) ? null : lead;
    if (lead.length > 5) {
        const of = lead.findIndex((x, k) => k > 0 && /^of$/i.test(x));
        lead = of > 0 ? lead.slice(0, of) : lead.length <= 8 && end < words.length && (/[,;:(]$/.test(words[end - 1] || '') || /^(?:who|whom|whose|that|which|where|when)$/i.test(words[end] || '')) ? lead : lead.slice(0, 0);
    }
    // an audience never ends on a determiner or a modifier ("the world's leading")
    if (lead.length && /^(?:the|a|an|of|leading|largest|top|best|global|new|biggest|most|more|other|many|all|our|their|its)$/i.test(lead[lead.length - 1]))
        return null;
    return lead.length && lead.length <= 8 && !/\d/.test(lead.join(' ')) ? lead : null;
}
// Run 20 round 1: a bracketed note inside an audience ("(the about page calls ...)", "(page claim)") is a source note, not part of the audience.
function noNotes(t) {
    // run 21c round 6: a clause about another business's audience is not the audience
    t = t.replace(/\s*;\s*[^;]*\bserved by (?:a |another |an )?(?:separate|different|sister) (?:business|company|team|brand|product)[^;]*/gi, '');
    return t.replace(/\s*[;:]\s*(?:more than|over|about)?\s*[\d,]+\+?\s.*$/i, '').replace(/,\s+in particular\b.*$/i, '').replace(/,?\s+(?:with )?the (?:about )?(?:page|site|website)\b[^;]*$/i, '').replace(/\s*\([^)]*\)/g, '').replace(/\s*;\s*/g, ', ').replace(/\s{2,}/g, ' ').replace(/[,;:\s]+$/, '').trim() || t.trim();
}
function shortAudience(phrase) {
    return (0, escape_inputs_ts_1.escapePiece)(shortAudienceWords(phrase));
}
function shortAudienceWords(phrase) {
    // "enterprises in insurance, banking and capital markets, retail and CPG ..." is a list of industries: it is shortened to its first two items and "other industries", never cut at the first comma.
    const ind = noNotes(phrase).match(/^(.{3,40}?)\s+(in|across)\s+([^,;]{3,30}),\s+([^,;]{3,30}?)(?:\s+and\s+[^,;]{3,30})?,\s+/i);
    if (ind && !/\b(?:and|or)$/i.test(ind[3]) && ind[1].split(/\s+/).length <= 4 && ![ind[3], ind[4]].some((x) => /^(?:plus|and|or|including|as well|with|such)\b|\d/i.test(x.trim())))
        return `${lowerFirstIfCommon(ind[1])} ${ind[2]} ${ind[3].trim()}, ${ind[4].trim()} and other industries`;
    const w = lowerFirstIfCommon(noNotes(phrase)).split(/\s+/);
    if (w.length <= 5)
        return w.join(' ');
    const lead = leadAudience(w);
    if (lead)
        return lead.join(' ');
    let i = w.length - 2;
    while (i > 0 && JOINING_WORD.test(w[i]))
        i--;
    if (i > 1 && PLACE_WORD.test(w[i - 1])) {
        let j = i - 1;
        while (j > 0 && PLACE_WORD.test(w[j - 1]))
            j--;
        if (j > 0 && j <= 5)
            return w.slice(0, j).join(' ');
    }
    return w.slice(i).join(' ');
}
// The same as a plural for "Join 100+ ...": a job title of the form "head of marketing" becomes "heads of marketing".
function pluralAudience(phrase) {
    const a = shortAudienceWords(phrase);
    const m = a.match(/^([A-Za-z]+)( of .+)$/);
    return (0, escape_inputs_ts_1.escapePiece)(m && !/s$/i.test(m[1]) ? `${m[1]}s${m[2]}` : a);
}
function firstWords(phrase, n) {
    const all = phrase.trim().split(/\s+/);
    let w = all.slice(0, n);
    if (all.length > n && !JOINING_WORD.test(all[n]) && !/[,.;:!?]$/.test(w[w.length - 1])) {
        const back = w.map(x => JOINING_WORD.test(x)).lastIndexOf(true);
        if (back > 0)
            w = w.slice(0, back);
        else {
            let i = n;
            while (i < all.length && i < n + 3 && !JOINING_WORD.test(all[i]) && !/[,.;:!?]$/.test(all[i - 1]))
                i++;
            w = all.slice(0, i);
        }
    }
    while (w.length > 1 && JOINING_WORD.test(w[w.length - 1]))
        w.pop();
    return (0, escape_inputs_ts_1.escapePiece)(w.join(' ').replace(/[,;:]$/, ''));
}
// =============================================================================
// Run 19 (owner decision D80): shared helpers for the 8 problems of the real-world test.
// =============================================================================
// Sector knowledge sits in ONE data file, src/verticals.ts (rule B82: no statistic, market size, benchmark or named-company fact).
function splitItems(...a) { return (0, piece_wrap_ts_1.pieceOf)(splitItemsRaw(...a)); }
// A list typed by the user: one item per line or per semicolon. Commas stay inside an item, so a phrase such as
// "Routes re-planned in under a minute, not overnight" is never cut into a fragment. A plain comma list of short items is split.
function splitItemsRaw(s) {
    if (typeof s !== 'string')
        return [];
    const parts = s.split(/\n|;/).map((x) => x.trim().replace(/^[-*•]\s*/, '')).filter(Boolean);
    // Run 20 round 1: a comma list is cut into items only when it has at least three short items ("live re-routing, address cleaning, offline driver app");
    // "AI, machine learning and mobility based automation" stays one phrase instead of fragments.
    if (parts.length === 1 && /,/.test(parts[0])) {
        const c = parts[0].split(/,(?!\d{3}(?!\d))/).map((x) => x.trim()).filter(Boolean);
        if (c.length >= 3 && c.every((x) => x.split(/\s+/).length <= 4) && !c.some((x) => /^(not|but|and|or|so|which|that)\b/i.test(x)) && !c.some((x) => /\s(?:and|or)\s/i.test(x)))
            return c;
    }
    return parts;
}
function q(...a) { return (0, piece_wrap_ts_1.pieceOf)(qRaw(...a)); }
// Text typed by the user, quoted when it is placed inside one of the tool's own sentences, so a clause never breaks the grammar.
function qRaw(s) {
    const t = s.trim().replace(/^"|"$/g, '');
    return `"${/\.\.\.$/.test(t) ? t : t.replace(/(?:\\?[.!])+$/, '')}"`;
}
function clean(...a) { return (0, piece_wrap_ts_1.pieceOf)(cleanRaw(...a)); }
const cleanRaw = (s) => s.trim().replace(/(?:\\?[.!])+$/, '');
// The sector and the business model read from the inputs, with one line saying how they were read.
// Run 20 round 1: the seller's own fields go first and the buyer's fields second (src/verticals.ts reads them in that order).
// `core` is what the user wrote to say what the product is (description, category); `later` is the other text about the product
// (capability, differentiation, positioning); `names` are brand names, which can mislead ("Brightfield Software" is not a software
// subscription) and are read last. The sector is taken from `core` when it names one, then from core plus later plus names, then
// from the deal text, job titles and the buyer. The business model is read from core plus later only.
// Run 42B: the seller's own industry, one optional input on every tool. When given it decides the sector (no reading of the text overrides it); "other" means neutral wording.
exports.YOUR_SECTOR_VALUES = ['logistics_tech', 'fintech', 'saas', 'vertical_saas', 'ai_native', 'ites', 'telecom', 'software', 'cybersecurity', 'other'];
const YOUR_SECTOR_DESCRIPTION = "Your company's own industry (not your customers'). When given, it decides the sector notes; when left out, the tool reads it from your words and stays neutral if they are unclear. Format is text using one of the listed labels. For example, \"logistics_tech\".";
const YOUR_SECTOR_ID = { logistics_tech: 'logistics-tech', fintech: 'fintech', saas: 'saas', vertical_saas: 'vertical-saas', ai_native: 'ai-native', ites: 'ites', telecom: 'telecom', software: 'software', cybersecurity: 'cybersecurity' };
let forcedSector;
function setYourSector(value) { forcedSector = typeof value === 'string' && exports.YOUR_SECTOR_VALUES.includes(value) ? value : undefined; }
function forcedVertical() { return forcedSector && forcedSector !== 'other' ? verticals_ts_3.VERTICALS.find((x) => x.id === YOUR_SECTOR_ID[forcedSector]) ?? null : null; }
// Run 42B: the ONE gate for sub industry notes. A sub industry (an entry of SUBTYPES: its vocabulary, buyer roles, measures, objections, proof shape, usual model)
// is returned only when the seller's own category or product description contains that sub industry's own words: its name, or at least two different
// keywords (distinctive words) or two different phrases from its match list. Otherwise null, and every caller uses only the sector's general notes (or neutral B2B wording where a line has no general form).
// your_sector fixes the sector, never the sub industry. Every tool reads its sector through readContext, which calls this once for its result.
const SUB_GENERIC = new Set(['of', 'in', 'on', 'to', 'at', 'by', 'an', 'as', 'or', 'is', 'software', 'platform', 'app', 'management', 'system', 'service', 'business', 'businesse', 'compan', 'company', 'tool', 'automation', 'tracking', 'planning', 'and', 'for', 'the', 'with', 'solution', 'suite', 'based', 'data', 'real', 'time']);
function subIndustryFor(v, sellerText) {
    if (!v || !v.subtype)
        return null;
    const st = verticals_ts_3.SUBTYPES.find((x) => x.id === v.subtype);
    if (!st)
        return null;
    const text = sellerText.toLowerCase();
    if (st.name.length >= 4 && text.includes(st.name.toLowerCase()))
        return st;
    // keywords: the distinctive words (not product nouns such as software, platform, app, management, system, service) of the phrases of this sub industry the seller wrote
    const nameWords = new Set(st.name.toLowerCase().split(/[^a-z0-9]+/).map((w) => w.replace(/s$/, '')).filter((k) => k.length >= 3 && !SUB_GENERIC.has(k))); // a phrase that carries a distinctive word of the sub industry's own name counts
    const seen = new Set(), phrases = new Set();
    const pieces = new Set(text.split(/\s*(?:\n|;|\||\.(?:\s|$))\s*/).map((x) => x.trim()));
    for (const m of sellerText.matchAll(new RegExp(st.match.source, st.match.flags.replace('g', '') + 'g'))) {
        phrases.add(m[0].toLowerCase().replace(/s+/g, ' '));
        // a product type that is a known trade phrase in full ("warehouse management software")
        if (/\s(?:software|systems?|platforms?)$/i.test(m[0]) && pieces.has(m[0].toLowerCase().trim()))
            return st;
        for (const w of m[0].toLowerCase().split(/[^a-z0-9]+/)) {
            const k = w.replace(/s$/, '');
            if (k.length >= 2 && !SUB_GENERIC.has(k)) {
                seen.add(k);
                if (nameWords.has(k))
                    return st;
            }
        }
        if (seen.size >= 2 || phrases.size >= 2)
            return st;
    }
    return null;
}
/** The sector entry with the sub industry kept only when subIndustryFor allows it; else the sector's own general entry. */
function gateSubIndustry(v, sellerText) {
    if (!v || !v.subtype || subIndustryFor(v, sellerText))
        return v;
    return verticals_ts_3.VERTICALS.find((x) => x.id === v.id) ?? v;
}
function readContext(explicitModel, r) {
    // A brand name is not a sector word ("Brightfield Software" is not a software product): it is taken out of the other texts before they are read.
    const nameList = (r.names || []).filter((x) => typeof x === 'string' && x.trim().length >= 3).map((x) => x.trim());
    const brand = /\b[A-Z][\w-]*\s+(?:Software|Technologies|Systems|Solutions|Labs|Infotech)\b/g; // "Brightfield Software" is a company name, not a product word
    const strip = (x) => (typeof x === 'string' ? nameList.reduce((t, nm) => t.split(new RegExp(nm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')).join(' '), x).replace(brand, ' ') : x);
    const coreT = (r.core || []).map(strip), laterT = (r.later || []).map(strip);
    const later0 = laterT;
    const descr = [...coreT, ...laterT];
    const full = { seller: [...descr, ...(r.names || [])], context: r.context, role: r.role, buyer: r.buyer };
    const coreOnly = coreT.length ? (0, verticals_ts_3.explainSector)({ seller: coreT }) : null;
    // Run 42b: the seller's own words decide the sector. The seller's text (core, later, names) is read first; the deal text, the job titles and the customers' industries
    // (what the shared reader sees in context, role and buyer) only ever fill a gap, and a gap is not filled by a guess: the answer then uses neutral B2B wording.
    const sellerOnly = (0, verticals_ts_3.explainSector)({ seller: [...descr, ...(r.names || [])] });
    let ex = coreOnly && coreOnly.vertical ? coreOnly : sellerOnly.vertical ? sellerOnly : { ...sellerOnly, vertical: null };
    const coreLabel = coreT.filter((x) => typeof x === 'string').map(x => (0, text_signals_ts_2.sellerSectorLabel)(x)).find(x => x.id);
    if (!forcedSector && coreLabel?.id)
        ex = { ...ex, vertical: verticals_ts_3.VERTICALS.find(v => v.id === coreLabel.id) || null, source: 'seller' };
    // A forced sector keeps the sub-type notes the seller's words earn inside it (the same sector); a different reading never overrides it.
    if (forcedSector) {
        const fv = forcedVertical();
        ex = { ...sellerOnly, vertical: fv && [coreOnly?.vertical, sellerOnly.vertical].find((x) => x && x.id === fv.id && !!x.subtype && verticals_ts_3.SUBTYPES.some((t) => t.id === x.subtype)) || fv, source: 'seller' };
    }
    // Services wording means a services business; a product noun (platform, software, app, cloud, tool) without services wording is a product, never a BPO or IT services firm.
    const servicesWords = /\b(?:outsourc\w*|bpo|managed|consult\w*|staffing|agency|(?:\w+ )?services (?:company|firm|provider|partner|business)|(?:it|business|professional|customer|technology|digital) services|operations (?:company|partner)|transformation company|system integrat\w*)\b/i;
    const productNoun = /\b(?:platform|software|saas|app|apps|cloud|tool|tools|engine|suite|database|api|infrastructure|network|stack|marketplace)\b/i;
    const coreText = coreT.filter((x) => typeof x === 'string').join(' ');
    const sellerWholeText = [...descr].filter((x) => typeof x === 'string').join(' ');
    // Services wording in the seller's own words and no other trade read: the deal text may then say which kind of services (IT services, customer experience), never anything else.
    if (!forcedSector && !ex.vertical && servicesWords.test(sellerWholeText)) {
        const w = (0, verticals_ts_3.explainSector)(full);
        if (w.source !== 'buyer' && w.vertical?.id === 'ites')
            ex = { ...w, source: 'seller' };
    }
    const notServices = (x) => !!x && x.id === 'ites' && productNoun.test(coreText || sellerWholeText) && !servicesWords.test(coreText || sellerWholeText);
    // The shared reader cuts a text at "for ..." (the buyer part), so "cloud platform for testing websites ... AI agents" can still read AI native from the label alone:
    // the seller's own texts are read once more as free text without the AI words, and a trade they name then wins (the shared guard covers the other cases).
    // "AI" is a feature of a product, not a sector: the category and the core of the description are read without it first, then the whole description.
    if (!forcedSector && !(0, text_signals_ts_2.sellerSectorLabel)(coreText || sellerWholeText).id && ex.vertical && ex.vertical.id === 'ai-native' && (0, verticals_ts_3.detectModel)(undefined, { seller: descr }).model !== 'investment') {
        const noAi = (x) => (typeof x === 'string' ? x.replace(/\b(?:AI|A\.I\.)[- ](?:native|powered|led|driven|enabled|first|agents?|analyst|copilot|assistant|layered)\b|\bgenerative AI\b|\bGenAI\b|\bLLMs?\b|\b(?:agent )?copilots?\b|\bchatbots?\b|\bAI\b/gi, ' ') : x);
        // Preserve a use case such as "for supply chain" without treating buyer
        // organizations such as "for insurers" as the product's own trade.
        const productWords = (x) => typeof x === 'string'
            ? noAi(x.replace(/\bfor\s+(?:[\w-]+\s+){0,3}(?:\w+ers|banks|firms|companies|enterprises|teams|organizations)\b.*$/i, '')) : x;
        const tries = [];
        if (coreT.length)
            tries.push({ seller: coreT.map(productWords) }, { context: coreT.map(productWords) });
        tries.push({ context: [...descr, ...(r.names || [])].map(productWords) });
        for (const t of tries) {
            const again = (0, verticals_ts_3.explainSector)(t);
            if (again.vertical && again.vertical.id !== 'ai-native' && !notServices(again.vertical)) {
                ex = { ...again, source: 'seller' };
                break;
            }
        }
    }
    if (!forcedSector && notServices(ex.vertical))
        ex = { ...ex, vertical: null };
    // A payments or billing feature inside a product for another trade does not make the seller a finance company: when the product's own category noun names no money word, a finance reading is not used.
    if (!forcedSector && ex.vertical && (ex.vertical.id === 'fintech' || /billing/i.test(ex.vertical.name))) {
        const heads = [...coreT, ...later0].filter((x) => typeof x === 'string').flatMap((x) => { const m1 = x.match(/^\s*(?:an?\s+|the\s+)?([^.;:,(]{3,60}?)\s+(?:software|platform|solution|system|app|suite)\b/i), m2 = x.match(/\b(?:is|are)\s+(?:an?|the)\s+([^.;:,(]{3,60}?)\s+(?:software|platform|solution|system|app|suite)\b/i); return [m1?.[1], m2?.[1]].filter(Boolean); });
        const money = /\b(?:pay\w*|bank\w*|lend\w*|loan\w*|credit|billing|invoic\w*|expense\w*|spend|insur\w*|financ\w*|fintech|wealth|invest\w*|treasury|accounting|account\w*|card\w*|fraud|tax|procure\w*|commerce|checkout)\b/i;
        if (heads.length && heads.every((h) => !money.test(h) && h.trim().split(/\s+/).length >= 2))
            ex = { ...ex, vertical: null };
    }
    const ownWords = [...descr, ...(r.names || [])].filter((x) => typeof x === 'string').join(' | ');
    const v0 = gateSubIndustry(ex.vertical, ownWords);
    // The model is read from what the product is (core) first; the capability and positioning text can mention "tools" or "cloud" in any business.
    const first = coreT.length ? (0, verticals_ts_3.detectModel)(explicitModel, { seller: coreT }) : null;
    const read = first && (first.how === 'input' || first.how === 'read') ? first : (0, verticals_ts_3.detectModel)(explicitModel, { seller: descr });
    const m0 = read.how === 'input' || read.how === 'read' ? read : forcedSector ? (v0 ? { model: verticals_ts_3.SECTOR_MODEL[v0.id], how: 'sector' } : { model: null, how: 'unknown' }) : v0 ? { model: (v0.subtype ? verticals_ts_3.SUBTYPES.find((x) => x.id === v0.subtype)?.model : undefined) ?? verticals_ts_3.SECTOR_MODEL[v0.id], how: 'sector' } : read;
    // Run 22: a services firm that names "AI-powered tools" or a platform among its capabilities is still a services firm: when the whole text reads as ITeS and
    // only a tool word made it a subscription, the model is services (the shared reader does the same when it sees the whole text).
    const saasWords = /\b(?:saas|subscriptions?|per seat|per user|licen[cs]es?)\b/i;
    const m1 = !forcedSector && v0 && v0.id === 'ites' && m0.model === 'saas' && m0.how === 'read' && !saasWords.test(descr.filter((x) => typeof x === 'string').join(' ')) ? { model: 'services', how: 'sector' } : m0;
    // A seller whose own words say it is a marketplace, an exchange or a network that connects the two sides of a trade is a marketplace, unless it says subscription or licence.
    const sellerText = descr.filter((x) => typeof x === 'string').join(' ');
    const twoSided = /\b(?:marketplace|exchange)\b|\b(?:network|platform|infrastructure)\b[^.;]{0,80}?\bconnecting\b/i;
    const m2 = !forcedSector && m1.how !== 'input' && m1.model === 'saas' && twoSided.test(sellerText) && !saasWords.test(sellerText) ? { model: 'marketplace', how: 'read' } : m1;
    // A managed service (managed detection and response, a managed SOC, outsourced operations) is sold as a service even when it runs on a platform, unless the words say subscription or licence.
    const mgd = /\b(?:managed (?:detection|security|services?|service)|mdr\b|outsourc\w+|bpo\b)/i;
    let m = !forcedSector && m2.how !== 'input' && m2.model === 'saas' && mgd.test(sellerText) && !saasWords.test(sellerText) ? { model: 'services', how: 'read' } : m2;
    // A seller that manages money gets the investment roles and measures, not the sector's own (shared sector file, profileFor).
    if (m.how === 'sector')
        m = { model: null, how: 'unknown' };
    if (m.how !== 'input' && (0, verticals_ts_2.nonRecurringBilling)(sellerText))
        m = { model: null, how: 'unknown' };
    const v = forcedSector ? (m.model === 'investment' ? (0, verticals_ts_3.profileFor)(v0, m.model, full) : v0) : gateSubIndustry((0, verticals_ts_3.profileFor)(v0, m.model, full), ownWords);
    const from = ex.source === 'context' ? ' (from the deal text, because your own description names no sector)' : ex.source === 'role' ? ' (from the job titles, because your own description names no sector)' : ex.source === 'buyer' ? ' (from who you sell to, because your own description names no sector)' : '';
    const sector = forcedSector ? (v ? `from your choice: ${v.name}` : 'from your choice of other, so the wording stays neutral') : v ? `read from your inputs as ${v.name}${from}` : 'not clear from your inputs (name the industry in plain words for sector notes)';
    const model = m.model
        ? `${verticals_ts_3.MODEL_NAME[m.model]} (${m.how === 'input' ? 'from your answer' : m.how === 'sector' ? 'the usual model in this sector, assumed; confirm how you charge' : 'read from your inputs; confirm how you charge'})`
        : 'not stated. Tell us how you charge and the plan will adjust';
    return { v, model: m.model, line: (0, verticals_ts_1.billingLine)(explicitModel, { seller: descr }, `*Sector: ${sector}. Business model: ${model}.*${!m.model ? "\n\nAny priced offer below requires a written quote and buyer agreement." : ""}`) };
}
// The measures of a sector. The AI native list in the data file is written for customer-service automation (resolution, handling time),
// so for AI native only the measures that fit any AI product are shown (accuracy on the buyer's own data, and escalation to a person).
function metricsOf(v) {
    return v.metrics;
}
// Run 21b: the measures of a sector, ordered by the user's own words. A measure that shares a word with the problem the user typed (or, less, with the
// product description) comes first; the rest keep the sector's order, so nothing is dropped and nothing is added. No match: the sector's order stands.
const MEASURE_STOP = new Set(['rate', 'time', 'share', 'effort', 'cost', 'number', 'count', 'average', 'total', 'per', 'and', 'the', 'for', 'with', 'from', 'that', 'this', 'your']);
const measureStems = (t) => new Set((t.toLowerCase().match(/[a-z]{4,}/g) || []).filter((w) => !MEASURE_STOP.has(w)).map((w) => w.replace(/s$/, '').slice(0, 4)));
function rankMeasures(measures, problem, product) {
    const p = measureStems(problem), d = measureStems(product);
    const score = (m) => [...measureStems(m)].reduce((n, w) => n + (p.has(w) ? 2 : 0) + (d.has(w) ? 1 : 0), 0);
    return measures.map((m, i) => ({ m, i, s: score(m) })).sort((a, b) => b.s - a.s || a.i - b.i).map((x) => x.m);
}
const sectorLine = (v) => forcedSector ? (v ? `*Sector: from your choice: ${v.name}.*` : '*Sector: from your choice of other, so no sector notes are added and the wording stays neutral.*') : v
    ? `*Sector: read from your inputs as ${v.name}.*`
    : '*Sector: not clear from your inputs, so no sector notes are added. Name the industry in plain words (for example logistics tech, fintech, SaaS, vertical SaaS, AI native, IT services, telecom, software or cybersecurity).*';
const SECTOR_NAMES = verticals_ts_3.VERTICALS.map((v) => v.name).join(', ');
// A sector typed on its own ("fintech", "IT services"): one word is enough here, unlike detectVertical, which reads whole texts.
const SECTOR_WORDS = [
    ['vertical-saas', /vertical[- ]saas|field sales|fmcg|consumer goods|retail execution/i],
    ['logistics-tech', /logistics|supply chain|last[- ]mile|3pl|freight|fleet/i],
    ['fintech', /fintech|financ|spend|payments?|banking|lending/i],
    ['ai-native', /\bai\b|ai[- ]native|llm|generative/i],
    ['ites', /\bites\b|it services|it-enabled|managed services?|outsourc|bpo/i],
    ['telecom', /telecom|telco|connectivity|sd-wan|isp\b/i],
    ['cybersecurity', /cyber|security|infosec|ciso/i],
    ['software', /software|developer|dev ?tools|\bapi\b/i],
    ['saas', /saas|subscription/i],
];
function findSector(text) {
    const t = text.trim();
    if (!t)
        return null;
    for (const [id, re] of SECTOR_WORDS)
        if (re.test(t))
            return verticals_ts_3.VERTICALS.find((v) => v.id === id) || null;
    return (0, verticals_ts_3.detectVertical)(t);
}
// Typed items placed in one sentence: where an item lands (results, recognition, scale) never changes the list layout of the answer.
const inl = (items) => items.join('; ');
const list = (items, prefix = '- ') => items.map((x) => `${prefix}${x}`).join('\n');
const numbered = (items) => items.map((x, i) => `${i + 1}. ${x}`).join('\n');
function sectorBlock(v, parts, heading = 'Sector view') {
    if (!v)
        return '';
    const out = [`### ${heading}: ${v.name}`];
    if (parts.includes('vocabulary'))
        out.push(`- **Words this sector's buyers use:** ${v.vocabulary.join(', ')}.`);
    if (parts.includes('committee'))
        out.push(`- **Who usually buys:** ${v.committee}`);
    if (parts.includes('motion'))
        out.push(`- **How deals usually run:** ${v.salesMotion}`);
    if (parts.includes('metrics'))
        out.push(`- **What this sector measures:** ${metricsOf(v).join(', ')}.`);
    if (parts.includes('objections'))
        out.push(`- **Objections this sector often raises:** ${v.objections.map((o) => `"${o.objection}"`).join('; ')}.`);
    if (parts.includes('proof'))
        out.push(`- **A proof point that lands:** ${v.proofShape}`);
    if (parts.includes('discovery'))
        out.push(`- **Discovery questions in this sector's language:**\n${numbered(v.discovery).split('\n').map((l) => `  ${l}`).join('\n')}`);
    return out.join('\n');
}
const BASE_VERBS = new Set(('combine merge join link blend orchestrate pair apply scan provide offer include watch ' +
    'cut reduce lift grow increase close resolve fix catch find get save speed shorten avoid prevent stop eliminate boost improve win keep retain ' +
    'scale automate simplify move ship hire deliver protect secure detect respond recover understand see know reconcile prioritise prioritize clean ' +
    'cleanse connect manage turn double halve raise expand launch generate capture convert qualify trim slash lose waste chase drown struggle spend ' +
    'miss wait juggle rely make build create start finish complete approve onboard train sell buy renew upsell reach serve handle assign allocate ' +
    'predict notify escalate comply meet hit beat exceed settle provision deploy migrate integrate import enrich personalise personalize engage ' +
    'activate adopt compare choose select decide show prove lend underwrite insure invest rebalance hedge learn tell ask spot flag rank tighten ' +
    'streamline unify replace remove stay pass clear pay collect bring give let put take use ensure enable help bill refund reclaim recoup ' +
    'restore resolve surface highlight verify validate monitor track stay hold open bridge replace align shrink slim speed-up ' +
    'accelerate transform modernize modernise optimize optimise empower enhance strengthen consolidate standardize standardise centralize centralise minimize minimise maximize maximise extend free equip unlock gain achieve discover supercharge reimagine rethink').split(/\s+/).filter(Boolean));
// verbs that can also stand at the start of a noun phrase ("route planning time", "audit preparation") are left out of BASE_VERBS;
// these bases are safe to read in the third person ("plans every route" is a verb only after re-)
const RE_BASES = new Set('plan route assign allocate book open start balance calculate train check rank score test order schedule price'.split(' '));
const THIRD_BASES = new Set(('restore combine merge join link blend orchestrate pair apply scan provide offer include watch use support work check ' +
    'match rank find catch detect resolve prioritise prioritize reconcile automate clean cleanse connect monitor track turn give show let help keep save ' +
    'cut reduce lift close fix flag map send pull push build learn adapt handle cover protect secure stop block run capture suggest generate surface ' +
    'validate approve notify escalate predict scale ship deliver simplify unify remove replace enrich integrate migrate provision onboard serve assign ' +
    'allocate create make take bring drive raise grow boost improve eliminate avoid prevent recover respond understand know see read write learn ' +
    'compare choose select decide prove verify lend underwrite insure invest rebalance hedge spot tighten streamline pay collect hold open bridge align shrink ' +
    'move enable accelerate transform modernize modernise optimize optimise empower enhance strengthen consolidate standardize standardise centralize centralise minimize minimise maximize maximise extend free equip expand convert engage activate personalize personalise orchestrate reach unlock gain achieve discover supercharge reimagine rethink').split(/\s+/).filter(Boolean));
const NOUNISH = new Set(('fewer more less faster slower lower higher better shorter longer bigger smaller no zero one single a an the our your their every each all any some same ' +
    'real-time realtime live instant automatic automated manual reliable predictable consistent clear accurate full complete end-to-end unified continuous daily ' +
    'weekly monthly cheaper simpler easier safer smarter early late quick rapid critical steady lasting measurable repeatable visible transparent too many much ' +
    'slow long high low poor rising growing failed missed fragmented uneven inconsistent unclear hidden thin weak limited rigid heavy costly expensive falling ' +
    'lost wasted duplicate siloed scattered outdated legacy unreliable unpredictable delayed incomplete inaccurate stale noisy overloaded overdue repeated ' +
    'constant endless frequent sudden unplanned top key main core better best new old own').split(/\s+/).filter(Boolean));
// Words that are a verb only when an object follows: "map suppliers onto a network" and "book more meetings" are actions, "map data" and "book value" are not.
const OBJECT_VERB = /^(?:(?:enforce|fulfill?|focus on)\s+\S|(?:map|book)\s+(?:(?:more|fewer|every|each|all|a|an|the|your|their|its)\s|[a-z-]+[^s\W]s\s+(?:on|onto|to|into|against|across|as|in|with|for|from)\s))/i;
function thirdBase(w) {
    if (!/s$/.test(w) || w.length < 3)
        return null;
    const cands = [w.replace(/ies$/, 'y'), w.replace(/(ch|sh|ss|x|z|o)es$/, '$1'), w.replace(/s$/, ''), w.replace(/es$/, '')];
    for (const c of cands)
        if (c !== w && THIRD_BASES.has(c))
            return c;
    return null;
}
function kindOf(phrase) {
    const w0 = (phrase.trim().split(/\s+/)[0] || '').toLowerCase().replace(/[^a-z0-9$%'-]+$/g, '');
    if (!w0)
        return 'other';
    const rest = w0.startsWith('re-') ? w0.slice(3) : null;
    if (OBJECT_VERB.test(phrase.trim()))
        return 'base';
    if (BASE_VERBS.has(w0) || (rest !== null && RE_BASES.has(rest)))
        return 'base';
    // Run 20 round 1: "plan routes faster, keep every delivery promise and close every invoice": a verb that can also be a noun (plan, route, book)
    // is a verb when a later part of the list starts with an outcome verb.
    if (RE_BASES.has(w0) && phrase.split(/,\s*|\s+and\s+/).slice(1).some((part) => BASE_VERBS.has((part.trim().split(/\s+/)[0] || '').toLowerCase())))
        return 'base';
    if (thirdBase(w0) || (rest !== null && thirdBase(rest)) || (rest !== null && /s$/.test(rest) && RE_BASES.has(rest.slice(0, -1))))
        return 'third';
    if (NOUNISH.has(w0) || /^[\d$]/.test(w0))
        return 'noun';
    return 'other';
}
function lowerFirst(...a) { return (0, piece_wrap_ts_1.pieceOf)(lowerFirstRaw(...a)); }
function lowerFirstRaw(t) {
    const parts = t.split(/\s+/);
    const w = parts[0] || '';
    if (/^(?:A|An|The)$/.test(w) && parts.length > 1)
        return t.charAt(0).toLowerCase() + t.slice(1); // an article never starts a name
    if (/^[A-Z][a-z]+$/.test(parts[1] || '') && !isCommonWord(w) && !isCommonWord(parts[1]))
        return t; // a two-word name (Spec Hub, Platformation Suite)
    // a name that starts a clause about a third party ("Stockmann cut supplier onboarding ...") keeps its capital
    if (/^[A-Z][a-z'-]+$/.test(w) && !isCommonWord(w) && /^(?:cut|saved|grew|doubled|tripled|won|went|gained|raised|lowered|shortened|[a-z]{3,}ed)$/.test(parts[1] || '') && !isCommonWord(parts[1] || ''))
        return t;
    return /^[A-Z][a-z'-]+$/.test(w) && !isKnownName(w) ? t.charAt(0).toLowerCase() + t.slice(1) : t;
}
function lc1(...a) { return (0, piece_wrap_ts_1.pieceOf)(lc1Raw(...a)); }
// The first letter lowered unless the word is an acronym (SLA stays SLA).
const lc1Raw = (t) => (/^[A-Z]{2,}/.test(t) ? t : t.replace(/^./, (c) => c.toLowerCase()));
function inf(...a) { return infRaw(...a); }
// "so you can ..." / "helps them ..." / "trying to ...": the benefit as an infinitive phrase.
function infRaw(benefit) {
    const t = clean(benefit);
    const k = kindOf(t);
    if (k === 'base')
        return lowerFirst(t);
    if (k === 'noun')
        return `get ${lowerFirst(t)}`;
    return `reach this result (${t})`;
}
function needClause(...a) { return (0, piece_wrap_ts_1.pieceOf)(needClauseRaw(...a)); }
// The need or problem as what a buyer does or faces: "lose days chasing alerts" stays; "failed deliveries" becomes "struggle with ...".
function needClauseRaw(need) {
    const t = clean(need);
    const k = kindOf(t);
    if (k === 'base')
        return lowerFirst(t);
    // Run 20 round 1: a text that already holds a verb ("legacy WAN is like a single highway ...") is a clause and cannot follow "struggle with".
    if (k === 'noun' && !/\b(?:is|are|was|were|has|have|had|does|do|did|can|cannot|will|would)\b/i.test(t.split(/\s+/).slice(0, 9).join(' ')))
        return `struggle with ${lowerFirst(t)}`;
    return `face this problem (${t})`;
}
// A sentence with the product as its subject and the typed capability or difference as its predicate.
// Run 20 round 1: a text that is already a sentence about a named feature ("Xpendite captures expense data ...") cannot follow "offers" or "offer".
function isNamedClause(t) {
    const w = t.trim().split(/\s+/);
    return w.length >= 3 && /^[A-Z][A-Za-z0-9-]+$/.test(w[0]) && !isCommonWord(w[0]) && /^[a-z]{3,}s$/.test(w[1]) && !/(?:ss|us|is)$/.test(w[1]);
}
function diffSentence(...a) { return (0, piece_wrap_ts_1.pieceOf)(diffSentenceRaw(...a)); }
function diffSentenceRaw(product, diff) {
    const t = clean(diff);
    if (isNamedClause(t))
        return `${product}: ${t}`;
    const k = kindOf(t);
    if (k === 'base')
        return `${product} can ${lowerFirst(t)}`;
    if (k === 'third')
        return `${product} ${lowerFirst(t)}`;
    if (k === 'other' && /:/.test(t))
        return `${product}: ${t}`; // a phrase with no verb of its own ("sovereign by design: built and run in one country") stands as it was written
    return `${product} offers ${lowerFirst(t)}`;
}
function toBaseVerb(third) {
    const [first, ...rest] = third.trim().split(/\s+/);
    let pre = '';
    let w = first.toLowerCase();
    if (w.startsWith('re-')) {
        pre = 're-';
        w = w.slice(3);
    }
    const b = thirdBase(w) ?? (pre && /s$/.test(w) && RE_BASES.has(w.slice(0, -1)) ? w.slice(0, -1) : null);
    return b ? [pre + b, ...rest].join(' ') : third;
}
function weClause(...a) { return (0, piece_wrap_ts_1.pieceOf)(weClauseRaw(...a)); }
// "We ..." line of a positioning statement.
function weClauseRaw(diff) {
    const t = clean(diff);
    if (isNamedClause(t))
        return `stand behind this: ${t}`;
    const k = kindOf(t);
    if (k === 'base')
        return lowerFirst(t);
    if (k === 'third')
        return toBaseVerb(lowerFirst(t));
    if (k === 'other' && /:/.test(t))
        return `stand behind this: ${t}`;
    return `offer ${lowerFirst(t)}`;
}
function shortClause(...a) { return (0, piece_wrap_ts_1.pieceOf)(shortClauseRaw(...a)); }
// The words of a phrase up to a clause boundary, when the phrase is longer than max words; null when no short form is possible.
function shortClauseRaw(phrase, max, pinpoint = false) {
    const t = clean(phrase);
    if (t.split(/\s+/).length <= max)
        return t;
    // the first clause boundary that leaves 3 to max words before it
    const re = /,|;|\s+(?:by|in|within|from|while|so that|each|every|across|when|after|before|until|because|with|without|at|for|per)\s/gi;
    let m;
    while ((m = re.exec(t))) {
        if (pinpoint && /^\s+(?:each|every)\s$/i.test(m[0]))
            continue;
        const left = t.slice(0, m.index).trim();
        const n = left.split(/\s+/).length;
        if (pinpoint && DANGLING_PREPOSITION.test(left))
            continue;
        // a comma inside a list ("define, design, develop, ...") is not a clause boundary: the item after it is one or two words
        if (m[0] === ',' && (t.slice(m.index + 1).split(/,|;|\sand\s|\sor\s/)[0] || '').trim().split(/\s+/).length <= 2)
            continue;
        if (/^\s+(?:by|in|within|from|at|for|per)\s$/i.test(m[0]) && /^\s*(?:\d|[$₹€£]|a\s+minute|an\s+hour|seconds?|minutes?|hours?|days?|weeks?|months?)/i.test(t.slice(m.index + m[0].length)))
            continue;
        if (n >= 3 && n <= max && !BASE_VERBS.has(left.split(/\s+/).pop().toLowerCase()) && !JOINING_WORD.test(left.split(/\s+/).pop()))
            return left;
        if (n > max)
            break;
    }
    return null;
}
const DANGLING_PREPOSITION = /\b(?:into|onto|to|at|on|in|of|about|through|over|under|towards?|across|around|via|for|with|from|by)$/i;
// PH-3: keep these extra grammar rules local to Pinpoint's draft templates.
function pinpointOutcomeKind(item) {
    // "answer" is an action with a call/question object, but not in "answer rate".
    // Keep this extra outcome verb out of the shared grammar used by other tools.
    if (/^answer\s+(?:(?:borrower|customer|incoming|support|phone|inbound)\s+)?(?:calls?|questions?|queries|messages?|tickets?)\b/i.test(item.trim()))
        return 'base';
    return kindOf(item);
}
function pinpointOutcome(item) {
    if (pinpointOutcomeKind(item) === 'base')
        return item;
    const words = item.trim().split(/\s+/);
    for (let i = 1; i <= 3 && i < words.length; i++) {
        const subject = words.slice(0, i);
        if (!subject.every(w => /^[a-z-]+$/i.test(w)) || !/s$/i.test(subject[i - 1]) || /(?:ss|us|is)$/i.test(subject[i - 1]))
            continue;
        if (BASE_VERBS.has(words[i].toLowerCase()) || /^(?:walk|step|look|run)$/i.test(words[i])) {
            return `${subject.join(' ').replace(/^./, c => c.toLowerCase())} to ${words.slice(i).join(' ')}`;
        }
    }
    return item;
}
function pinpointThirdCapability(text) {
    const word = clean(text).split(/\s+/)[0].toLowerCase();
    return /s$/.test(word) && [word.slice(0, -1), word.replace(/es$/, '')].some(base => BASE_VERBS.has(base) || /^(?:score|write|match)$/.test(base));
}
function pinpointWholeHero(item) {
    const text = clean(item);
    if (text.split(/\s+/).length <= 24)
        return text;
    let cut = '';
    for (const m of text.matchAll(/,|\s+and\s+/gi)) {
        const left = text.slice(0, m.index).trim();
        const words = left.split(/\s+/);
        if (words.length > 24)
            break;
        if (words.length >= 3 && !DANGLING_PREPOSITION.test(left) && !JOINING_WORD.test(words[words.length - 1]))
            cut = left;
    }
    // No grammatical boundary: report the missing short outcome rather than paste
    // an unbounded input again or invent a dangling fragment.
    return cut || null;
}
function genericProductName(name) {
    const words = name.split(/\s+/);
    return /^(?:the|our|this|my)$/i.test(words[0]) && words.length > 1 && words.slice(1).every(w => w === w.toLowerCase())
        ? [words[0].toLowerCase(), ...words.slice(1)].join(' ') : name;
}
function productMidSentence(sentence, product) {
    const start = capFirst(product);
    const mid = genericProductName(product);
    const generic = /^(?:the|our|this|my)\s/.test(mid) && mid === mid.toLowerCase();
    return generic && sentence.startsWith(start + ' ') ? mid + sentence.slice(start.length) : sentence;
}
// Backlog B15-L1 (a very long input pasted whole into sentences): where an input repeats inside the tool's own sentences it is
// shortened at a word boundary after 200 characters; the full text is printed once, in the inputs list.
const LONG_AT = 200;
// Where a typed text sits inside one of the tool's own sentences it is cut at a clause boundary after about this many characters.
const FRAME_AT = 140;
function shortText(...a) { return (0, piece_wrap_ts_1.pieceOf)(shortTextRaw(...a)); }
function shortTextRaw(t, n = LONG_AT) {
    const x = t.trim().replace(/\s+/g, ' ');
    if (x.length <= n)
        return x;
    // Run 20 round 1: a long text is cut at the last clause boundary (a semicolon, a colon, a comma, a closing bracket or a joining word)
    // that leaves at least half the window, never inside a phrase; the cut is marked with "...". Only when the text has no boundary
    // does it stop at a word, and then never on a joining word ("with an", "and the").
    // Run 20 round 2: when the clause ends within 30 characters after the window ("for humans and agents,") the clause is kept whole.
    const ext = x.slice(n, n + 30).search(/[;:,)]/);
    if (ext >= 0 && x.slice(0, n + ext).length > n * 0.6) {
        const whole = x.slice(0, n + ext + (x[n + ext] === ')' ? 1 : 0)).trim();
        if (!(/\(/.test(whole) && (whole.match(/\(/g) || []).length > (whole.match(/\)/g) || []).length))
            return `${whole.replace(/(?:\\?[\s,;:.])+$/, '')}...`;
    }
    const cut = x.slice(0, n);
    // strong boundaries first (a semicolon, a colon, a closing bracket, "while", "which", "because"), then "and" or "with", then a comma
    let at = -1;
    for (const re of [/[;:)]|\s(?:while|which|where|so that|so|because|including|such as)\s/g, /\s(?:and|but|with|plus)\s/g, /,/g]) {
        let m;
        let last = -1;
        while ((m = re.exec(cut)))
            if (m.index >= n * 0.4)
                last = m[0] === ')' ? m.index + 1 : m.index;
        // Run 20 round 3: the latest boundary of any kind wins, so "for humans and agents," is not cut back to "for humans".
        if (last > at)
            at = last;
    }
    let head = at > 0 ? cut.slice(0, at) : cut.slice(0, Math.max(cut.lastIndexOf(' '), Math.floor(n / 2)));
    const open = (head.match(/\(/g) || []).length - (head.match(/\)/g) || []).length;
    if (open > 0)
        head = head.slice(0, head.lastIndexOf('(')).trim();
    let w = head.replace(/(?:\\?[\s,;:.])+$/, '').split(' ');
    while (w.length > 3 && JOINING_WORD.test(w[w.length - 1].replace(/(?:\\?[,;:])$/, '')))
        w.pop();
    return `${w.join(' ').replace(/(?:\\?[\s,;:.])+$/, '')}...`;
}
function shortList(...a) { return (0, piece_wrap_ts_1.pieceOf)(shortListRaw(...a)); }
// A list of capabilities in a sentence: whole when it fits, else cut after a complete item and closed with "and more" (the full list is in the inputs).
function shortListRaw(t, n = 200) {
    const x = t.trim().replace(/\s+/g, ' ');
    if (x.length <= n)
        return x;
    const cut = x.slice(0, n);
    let at = -1;
    let depth = 0;
    for (let i = 0; i < cut.length; i++) {
        const c = cut[i];
        if (c === '(')
            depth++;
        else if (c === ')')
            depth--;
        else if (c === ',' && depth === 0 && i >= n * 0.4)
            at = i;
    }
    if (at < 0)
        return shortText(x, n);
    const head = cut.slice(0, at).replace(/\s+(?:and|or)$/i, '').trim();
    return head.includes(',') || head.split(/\s+/).length > 6 ? `${head} and more` : shortText(x, n);
}
const longNote = (...texts) => (texts.some((t) => (t || '').trim().length > LONG_AT) ? '\n*Long inputs are shortened where they repeat in the sentences below; the full text is in the inputs above.*' : '');
function capFirst(...a) { return (0, piece_wrap_ts_1.pieceOf)(capFirstRaw(...a)); }
const capFirstRaw = (t) => (/^[a-z]+[A-Z]/.test(t.split(/\s+/)[0] || '') ? t : t.charAt(0).toUpperCase() + t.slice(1));
function heroLine(...a) { return (0, piece_wrap_ts_1.pieceOf)(heroLineRaw(...a)); }
// A hero line of 5 to 8 words. An action stands alone with the audience after it; a noun phrase takes "for <audience>".
function heroLineRaw(benefit, audience, label = '') {
    const short = shortClause(benefit, 8);
    if (!short) {
        // Run 20 round 3: with no short clause the hero is the benefit's leading phrase and the audience, then the product label, never an instruction.
        const lead = leadPhrase(benefit);
        const n = lead.split(/\s+/).length;
        if (n >= 3 && n <= 11)
            return `${capFirst(lead)}. Built for ${audience}.`;
        return label ? `${capFirst(label)} for ${audience}.` : `Shorten this to 5 to 8 words: ${q(benefit)}`;
    }
    return kindOf(short) === 'base' || /\bfor\b/i.test(short) ? `${capFirst(short)}. Built for ${audience}.` : `${capFirst(short)} for ${audience}.`;
}
function taglineOf(...a) { return (0, piece_wrap_ts_1.pieceOf)(taglineOfRaw(...a)); }
// A tagline of 3 to 7 words, or an instruction when the phrase cannot be cut at a clause boundary.
function taglineOfRaw(benefit) {
    if ((0, text_signals_ts_1.claimRisk)(benefit).hold)
        return 'Claim held for evidence; write a specific, supported result before drafting a tagline.';
    const short = shortClause(benefit, 7);
    // Run 20 round 1: when the outcome has no clause of 7 words or fewer, its first words (never ending on a joining word) are the tagline.
    return short ? `"${capFirst(short)}"` : `"${capFirst(firstWords(clean(benefit), 6))}"`;
}
function catNoun(...a) { return (0, piece_wrap_ts_1.pieceOf)(catNounRaw(...a)); }
// A category typed in the plural or as a mass noun ("connectivity and digital services") reads as "a provider of ...".
function catNounRaw(category) {
    const t = category.trim();
    const bare = t.replace(/\s*\([^)]*\)\s*$/, '');
    return /s$/i.test(bare) && !/(ss|us|is)$/i.test(bare) ? `provider of ${t}` : t;
}
function nameOf(...a) { return (0, piece_wrap_ts_1.pieceOf)(nameOfRaw(...a)); }
// The name of a competitor or alternative without its description in brackets: "Competitor A (a global suite)" gives "Competitor A".
function nameOfRaw(c) {
    return c.replace(/\s*\(.*$/, '').trim() || c.trim();
}
// A claim of being first or only is never stated as fact: it is wrapped as "[Only if true and provable: ...]".
const SUPERLATIVE = /\b(?:first and only|world's first|industry's first|the only|first[- ]ever|the first)\b/i;
const gateClaim = (claimed, sentence) => (0, text_signals_ts_1.claimRisk)(claimed).hold ? `[Claim held for evidence: ${q(claimed)}]` : (SUPERLATIVE.test(claimed) && !/^\[Only if/.test(sentence) ? `[Only if true and provable: ${sentence}]` : sentence);
function joinList(...a) { return (0, piece_wrap_ts_1.pieceOf)(joinListRaw(...a)); }
const joinListRaw = (xs0, word) => {
    // a label that is part of another label ("billing systems" inside "legacy enterprise billing systems") or a repeat is dropped
    const xs = xs0.filter((x, i) => !xs0.some((y, j) => j !== i && y.length >= x.length && y.toLowerCase().includes(x.toLowerCase()) && (y.length > x.length || j < i)));
    const sep = xs.some((x) => /,| and /i.test(x)) ? '; ' : ', ';
    if (xs.length <= 2)
        return xs.join(` ${word} `);
    return `${xs.slice(0, -1).join(sep)}${sep === '; ' ? '; ' : ' '}${word} ${xs[xs.length - 1]}`;
};
// A text that holds a finite verb in its first words is a clause, not a noun phrase.
const hasFiniteVerb = (t) => /\b(?:is|are|was|were|has|have|had|does|do|did|can|cannot|will|would|combine|combines|run|runs|manage|manages|rely|relies|juggle|suffer|spend|spends|hand|hands|fail|fails|break|breaks|fall|falls|lose|loses|need|needs|make|makes)\b/i.test(t.split(/\s+/).slice(0, 9).join(' '));
// A measure and the words of a result that answer it, by meaning ("uptime per site" and "99.5% uptime", "approval cycle time" and "3 to 5 days").
const MEASURE_CONCEPTS = [
    [/uptime|availability|outage|incident/i, /uptime|availability|outage|incident/i],
    [/cycle|days|time to|lead time|turnaround|handling time|approval|speed|latency|repair|resolve|planning time|build time/i, /\b\d+(?:\.\d+)?\s*(?:to\s*\d+\s*)?(?:days?|hours?|minutes?|weeks?|months?)\b/i],
    [/cycle|time to|lead time|turnaround|approval|speed|planning time|build time|sites live/i, /faster|half the time|\d+x\b|quicker|in hours|cycle/i],
    [/cost|saving|spend|expense|price|per ticket|per fte|payback/i, /cost|saving|\$\s?\d|expense|spend|reduction in|reduced/i],
    [/error|accuracy|defect|breach|finding|audit|quality|compliance|violation|policy|fraud|risk/i, /error|accuracy|defect|compliance|violation|policy|audit|mistake|exposure|fraud/i],
    [/adoption|coverage|calls|productive|usage|utili[sz]ation|active/i, /adoption|coverage|productive|usage|digiti[sz]ed|utili[sz]ation|users/i],
    [/automation|throughput|release|velocity|frequency|volume/i, /automat|faster|\d+x\b|throughput|release|volume/i],
    [/sales|revenue|market share|growth|retention|churn|renewal|expansion/i, /sales|revenue|market share|top line|\bgrow|retention|churn|renewal/i],
];
// Run 21b: some lines below were written for ONE kind of company of a vertical (STOCK_KIND). They are used only when the sector read names that kind
// (v.subtype); every other company of the vertical gets the neutral lines in STATUS_QUO_GENERIC and the model's own call to action.
const STOCK_KIND = { 'logistics-tech': 'last-mile', fintech: 'spend-expense', 'vertical-saas': 'fmcg-retail-execution', telecom: 'operators-connectivity' };
const STATUS_QUO_GENERIC = {
    'logistics-tech': ['Shipments and orders followed by hand in spreadsheets and email', 'The transport or order system already in place, used as it is', 'Status chased by phone calls between teams'],
    fintech: ['Spreadsheets and manual checks', "The ERP's or the bank's own tools, used as they are", 'Work split across several systems that do not talk to each other'],
    'vertical-saas': ['Spreadsheets and paper records', 'A general business tool used as it is', 'Staff reporting by phone or a messaging app'],
    telecom: ['Staying with the current provider and its contract', 'Running it in-house', 'Several providers for different needs'],
};
// The usual status quo of a buyer, by what the seller sells (never spreadsheets and junior staff for an investment manager or a developer platform).
function statusQuoDefaults(v, model) {
    if (v && /investment management/.test(v.name))
        return ['Staying with the incumbent manager, or the managers an investment consultant already recommends', 'Running the strategy with an in-house quant team', 'Passive index exposure'];
    const by = {
        'logistics-tech': ['Manual dispatch and route planning in spreadsheets', 'The transport system already in place, used as it is', 'Planning left to dispatchers and drivers'],
        fintech: ['Spreadsheets and manual approvals', "The ERP's own expense or payment workflow", 'Cards and cash advances handled outside any system'],
        'vertical-saas': ['Paper beat diaries and spreadsheets', "The distributor's own system, used as it is", 'Reps reporting by phone or a messaging app'],
        'ai-native': ['The same work done by the team as today', "A model API wired in by the buyer's own engineers", 'A smaller point tool already in place'],
        ites: ['Staying with the current provider and its contract', 'Doing the work in-house with the existing team', 'Splitting the work across several smaller providers'],
        telecom: ['Staying with the current operator and its contract', 'Running the links in-house', 'Several providers for different sites'],
        software: ['Disconnected tools already in place, used side by side', 'Scripts and documents kept by each team', 'An open-source tool the team maintains itself'],
        cybersecurity: ['The current security tools plus manual review by analysts', 'A periodic scan or audit', 'Doing nothing until an incident or an audit finding'],
    };
    if (v && by[v.id])
        return STOCK_KIND[v.id] && v.subtype !== STOCK_KIND[v.id] ? STATUS_QUO_GENERIC[v.id] : by[v.id];
    return model === 'services' || model === 'connectivity' ? ['Staying with the current provider and its contract', 'Doing the work in-house with the existing team', 'Splitting the work across several smaller providers'] : ['Spreadsheets and manual processes', 'Existing tools cobbled together', "The team's own time"];
}
// Strengths typed as one comma list are shared out over the cards: top-level commas only, brackets kept whole.
function strengthParts(items) {
    const out = [];
    for (const it of items) {
        const note = /\((?:page claims?|page claim)\)\s*$/i.test(it) ? ' (page claim)' : '';
        const body = it.replace(/\s*\((?:page claims?)\)\s*$/i, '');
        const parts = [];
        let depth = 0;
        let cur = '';
        let idx = 0;
        for (const ch of body) {
            if (ch === '(')
                depth++;
            if (ch === ')')
                depth--;
            if (ch === ',' && depth === 0 && !(/\d$/.test(cur) && /^\d{3}(?!\d)/.test(body.slice(idx + 1)))) {
                parts.push(cur);
                cur = '';
            }
            else
                cur += ch;
            idx++;
        }
        parts.push(cur);
        const clean2 = parts.map((x) => x.trim().replace(/^and\s+/i, '')).filter((x) => x.split(/\s+/).length >= 2);
        if (clean2.length >= 2 && !clean2.some((x) => /\s(?:and|or)\s/i.test(x)))
            out.push(...clean2.map((x) => x + note));
        else
            out.push(it);
    }
    return out;
}
function splitWeaknesses(...a) { return (0, piece_wrap_ts_1.pieceOf)(splitWeaknessesRaw(...a)); }
// Weaknesses typed as one comma list ("detection delays from periodic scans, no threat validation, no financial impact quantification, and ...") are
// cut into items when there are at least three and each has two words or more; otherwise they stay as typed.
function splitWeaknessesRaw(s) {
    const items = splitItems(s);
    if (items.length !== 1)
        return items;
    const chunks = items[0].split(/,\s*(?:and\s+)?/).map((c) => c.trim()).filter(Boolean);
    // A sentence cut at its commas ("a congested highway prone to jams, slowdowns and disconnections, with sluggish apps ...") is one weakness, not three:
    // items are split only when none starts with a joining word and each is a short phrase.
    return chunks.length >= 3 && chunks.every((c) => c.split(/\s+/).length >= 2 && c.split(/\s+/).length <= 12 && !/^(?:with|which|that|where|because|so|while|but|or)\b/i.test(c)) && chunks.slice(1).filter((c) => /^(?:no|not|lack|low|poor|slow)\b/i.test(c)).length >= 1 ? chunks : items;
}
const STEM_STOP = new Set('the and for with that this from have has are was were not but its their they them than then into onto over such only more most very also each every any all some other another which what when where while about after before between through under without within among manual legacy tools tool systems system based multiple various existing same'.split(' '));
function contentStems(t) {
    return new Set((t.toLowerCase().match(/[a-z]{4,}/g) || []).filter((w) => !STEM_STOP.has(w)).map((w) => w.slice(0, 5)));
}
// an alternative described as "built for people who ..." is one phrase: its cut head ("software built for people") would be a fragment
const PARTICIPLE_FOR = /\b(?:built|designed|made|meant|aimed|priced|tuned|tailored|created|developed)\s+(?:for|by|around|to|with)\b/i;
function labelOf(...a) { return (0, piece_wrap_ts_1.pieceOf)(labelOfRaw(...a)); }
// A short label for an alternative typed as a long phrase: the words before the first comma, "which" or "that", at most 6 words.
function labelOfRaw(c) {
    const full = nameOf(c).trim();
    if (full.split(/\s+/).length <= 6)
        return full;
    // a phrase of up to 14 words with no list in it is kept whole: cutting it at "who" or "built" leaves a fragment ("software built for people")
    if (full.split(/\s+/).length <= 14 && full.length <= 100 && !/[,;:]/.test(full) && PARTICIPLE_FOR.test(full))
        return full;
    // a long description is shortened to its leading noun phrase: the words before "that", "which", "from", "for", "selling", "built", "only" or a comma
    const head = full.split(/,|\s(?:that|which|where|who|from|for|selling|built|only|with|run|runs|relies|relying)\s/)[0].trim();
    const w = head.split(/\s+/);
    if (w.length >= 2 && w.length <= 8)
        return head;
    const first = full.split(/\s+/).slice(0, 5);
    while (first.length > 2 && JOINING_WORD.test(first[first.length - 1]))
        first.pop();
    return first.join(' ');
}
// The leading noun phrase of a text: the words before the first "that", "which", "where", "with" or punctuation (at least 2 words), else its first 6 words.
function leadPhrase(t) {
    const x = clean(t);
    const m = x.split(/\s(?:that|which|where|who|with|through|by|for)\s|[;:(]/)[0].trim();
    // a list of short items ("travel, expense and payment management platform") is kept whole: the cut falls at the end of the list
    const chunks = m.split(',').map((c) => c.trim());
    let out = chunks[0];
    for (let i = 1; i < chunks.length; i++) {
        const first = chunks[i].split(/\sand\s/)[0].trim().split(/\s+/).length;
        if (first > 2)
            break;
        out += `, ${chunks[i]}`;
        if (/\sand\s/.test(chunks[i]))
            break;
    }
    const n = out.split(/\s+/).length;
    return n >= 2 && n <= 12 ? out : firstWords(x, 6);
}
const STATUS_QUO = /spreadsheet|manual|in-house|in house|status quo|do(?:ing)? nothing|internal|home-?grown|excel|e-?mail|whatsapp|phone|hiring|\bdiy\b|existing (?:tool|process|team)|periodic|current (?:provider|process|team)|incumbent/i;
function committeeParts(v) {
    const strip = (s) => s.replace(/^(the|a|an)\s+/i, '').trim();
    let signer = '';
    let champion = '';
    let users = null;
    const reviewers = [];
    for (const c of v.committee.replace(/\.\s*$/, '').split(/;\s*/)) {
        let m;
        if ((m = c.match(/^(.*?)\s+(?:signs?|decides?)$/i)))
            signer = strip(m[1]);
        else if ((m = c.match(/^(.*?)\s+(?:champions?|sponsors?)\b.*$/i))) {
            // "engineering leads evaluate the interfaces and champion": the role is the words before the first verb
            let rm = m[1].match(/^(.*?)\s+(evaluates?|checks?|reviews?|compares?|joins?|holds?|handles?|runs?|owns?)\b\s*(.*)$/i);
            if (rm && /\b(?:who|that|which)$/i.test(rm[1]))
                rm = null; // "the lead who owns the affected area champions it" is one role
            champion = strip(rm ? rm[1] : m[1]);
            if (rm && /evaluat/i.test(rm[2]))
                reviewers.push({ role: champion, does: rm[2].toLowerCase(), what: rm[3].replace(/\s+and$/i, '').trim() });
        }
        else if ((m = c.match(/^(.*?)\s+(checks?|reviews?|evaluates?|compares?|joins?|holds?|handles?|runs?)\b\s*(.*)$/i)))
            reviewers.push({ role: strip(m[1]), does: m[2].toLowerCase(), what: m[3].trim() });
        else if ((m = c.match(/^(.*?)\s+(?:use|uses|adopt|adopts)\b/i)))
            users = strip(m[1]);
    }
    let inferred = false;
    if (!champion) {
        const ev = reviewers.find((r) => /evaluat/.test(r.does));
        champion = ev ? ev.role : signer;
        inferred = true;
    }
    return { signer, champion, championInferred: inferred, users, reviewers };
}
const FUNCTIONS = [
    { id: 'finance', re: /\b(financ\w*|billing|invoic\w*|reconcil\w*|revenue recognition|collections?|accounts? (?:payable|receivable)|month-end|ledger|treasury|expenses?|accounting|cash flow)\b/gi, champion: 'Finance Controller or Head of Billing Operations', buyer: 'CFO', tech: 'the finance systems owner (ERP and billing) and IT', measures: ['days to close the books', 'billing errors found after invoicing', 'manual reconciliation effort', 'audit findings'], blocker: 'a finance-systems change in the middle of a close, and the audit trail', questions: ['How many days does the close take today, and which step takes longest?', 'Where are invoices, payments and the ledger matched by hand today, and by whom?', 'Which billing errors were found only after an invoice went out?'], proof: 'Close time, billing errors or reconciliation effort before and after for one team, signed off by the finance lead.', vocab: ['month-end close', 'reconciliation', 'invoicing', 'revenue recognition', 'audit trail', 'ERP posting'] },
    { id: 'sales', re: /\b(sales|pipeline|quota|win rates?|reps?|sellers?|revenue (?:teams?|leaders?|leadership|operations)|go-to-market|account executives?|leads?|deals?|prospects?|selling|outbound)\b/gi, champion: 'Head of Sales Operations or Revenue Operations', buyer: 'Chief Revenue Officer', tech: 'the CRM administrator and sales operations', measures: ['pipeline coverage', 'win rate', 'sales cycle length', 'rep ramp time'], blocker: 'rep adoption and CRM data quality', questions: ['How is the pipeline reviewed today, and how late is the view?', 'Where do reps lose time between a lead and a first call?', 'Which number does the sales head answer for each quarter?'], proof: 'Win rate or sales cycle length for one team before and after, from the CRM, with the sales head signing it off.', vocab: ['pipeline', 'win rate', 'quota attainment', 'sales cycle', 'CRM hygiene', 'forecast call'] },
    { id: 'marketing', re: /\b(marketing|campaigns?|brand|demand gen\w*|attribution|content|seo|webinars?)\b/gi, champion: 'Head of Marketing or Demand Generation', buyer: 'CMO', tech: 'marketing operations', measures: ['marketing-sourced pipeline', 'cost per qualified lead', 'attribution coverage'], blocker: 'overlap with the marketing tools already in place', questions: ['How is a campaign tied to pipeline today?', 'Which reports does marketing build by hand each month?', 'Which channel would you cut first if you could see the cost per qualified lead?'], proof: 'Cost per qualified lead or marketing-sourced pipeline for one campaign before and after.', vocab: ['pipeline contribution', 'attribution', 'cost per qualified lead', 'campaign', 'lead scoring'] },
    { id: 'customer', re: /\b(support|customer success|customer experience|tickets?|churn|retention|renewals?|csat|nps)\b/gi, champion: 'Head of Customer Success or Support', buyer: 'Chief Customer Officer or COO', tech: 'support operations and the owner of the help-desk tools', measures: ['first response time', 'time to resolution', 'renewal rate', 'customer satisfaction'], blocker: 'agent workload during the change and tool overlap', questions: ['How long does a first response take today, and who feels it first?', 'Which tickets or renewals slip because of the tools in use?', 'Which number does support or success answer for each month?'], proof: 'First response time or renewal rate for one team before and after, from the help desk or CRM.', vocab: ['first response time', 'time to resolution', 'renewal', 'customer satisfaction', 'escalation'] },
    { id: 'engineering', re: /\b(engineer\w*|developers?|source code|code (?:reviews?|quality|coverage|changes?|search)|codebases?|(?:code|git|source|software) repositor(?:y|ies)|(?:review(?:s|ed|ing)?|merg(?:e[sd]?|ing)|open(?:s|ed|ing)?) (?:a |the )?pull requests?|pull requests? (?:reviews?|merges?)|(?:write|writing|review|debug|ship) code|release\w*|deploy\w*|devops|software delivery|apis?|testing|pipelines?)\b/gi, champion: 'Engineering or Platform Lead', buyer: 'VP Engineering or CTO', tech: 'a staff engineer or architect, with security for code and data access', measures: ['release frequency', 'lead time for changes', 'escaped defects'], blocker: 'developer adoption and security review', questions: ['How often do you release today, and what slows the release down?', 'Where do defects escape, and who finds them?', 'Which tools would this replace or connect to?'], proof: 'Release frequency or escaped defects on one team before and after, from the pipeline data of that team.', vocab: ['release frequency', 'lead time for changes', 'escaped defects', 'CI pipeline', 'technical debt'] },
    { id: 'security', re: /\b(security|threats?|breach\w*|vulnerab\w*|attack\w*|ransomware|compliance|soc|siem)\b/gi, champion: 'Head of Security Operations or the SOC lead', buyer: 'CISO', tech: 'a security engineer or architect', measures: ['mean time to detect', 'mean time to respond', 'open critical exposures'], blocker: 'alert fatigue and tool overlap', questions: ['How many alerts reach an analyst each day, and how many are acted on?', 'How long does it take to find and respond to a real exposure today?', 'Which tools would this replace or feed?'], proof: 'Exposures found and closed during a proof of value, with the time it took to fix them.', vocab: ['alert fatigue', 'mean time to detect', 'exposure', 'proof of value', 'SOC'] },
    { id: 'api', re: /\b(openapi|swagger|api (?:governance|management|catalog|design|first|lifecycle|platform|gateway|standards|programs?|consumers?|discovery|documentation|specs?|contracts?|versioning|testing)|apis? (?:and|or) (?:microservices|integrations)|spec drift|specs and implementations|contract testing)\b/gi, champion: 'Head of API Platform or the API program owner', buyer: 'VP Engineering or CTO', tech: 'enterprise architects and security', measures: ['APIs under governance', 'spec and implementation drift found', 'time to find an existing API', 'time to onboard an API consumer'], blocker: 'developer adoption and a security review of code and data access', questions: ['How do teams find an existing API today, and who owns the catalog?', 'How often do specs and implementations drift apart, and who notices?', 'Which API standards exist, and how is compliance checked?'], proof: 'APIs governed, or specs matched to implementations, for one team before and after.', vocab: ['API governance', 'spec drift', 'API catalog', 'design standards', 'contract testing'] },
    { id: 'modernization', re: /\b(moderni[sz]\w*|legacy|cloud|migrat\w*|replatform\w*|refactor\w*|cloud native|data cent(?:er|re)s?)\b/gi, champion: 'Head of Application Modernization or Cloud Transformation', buyer: 'CIO', tech: 'enterprise architects and security', measures: ['applications moved per wave', 'cost of running the legacy estate', 'incidents during cutover', 'time to a working pilot'], blocker: 'migration risk and keeping the business running during the move', questions: ['Which applications and data centres are in scope, and which move first?', "What does running the legacy estate cost today, in the buyer's own figures?", 'Who signs off a cutover, and what is rolled back if it fails?'], proof: 'A pilot application migrated, with its cutover record and its running cost before and after.', vocab: ['cloud migration', 'legacy applications', 'cutover', 'landing zone', 'run cost', 'transition plan'] },
    { id: 'it', re: /\b(infrastructure|network\w*|it operations|data cent(?:er|re)s?|servers?|hybrid)\b/gi, champion: 'Head of IT Infrastructure or Cloud Operations', buyer: 'CIO', tech: 'the infrastructure or network manager, with security', measures: ['service availability', 'incident volume', 'time to provision'], blocker: 'migration risk and the current contract', questions: ['Which systems or sites are in scope, and which suffer the most incidents?', 'Who runs them today, and when does each contract end?', 'What does a migration or outage cost a day?'], proof: 'Availability or incident volume for the pilot scope before and after, measured over a full cycle.', vocab: ['uptime', 'incident', 'migration', 'service level', 'change window'] },
    { id: 'operations', re: /\b(operations?|supply chain|logistics|warehouses?|delivery|fleet|process\w*|manual|workflows?|back office)\b/gi, champion: 'Head of Operations', buyer: 'COO', tech: 'the operations systems manager and IT', measures: ['cycle time', 'error rate', 'cost per transaction handled'], blocker: 'change management on the floor', questions: ['Which steps are done by hand today, and how long do they take?', 'Where do errors enter the process, and who finds them?', 'Which number does operations answer for each month?'], proof: 'Cycle time or error rate for one process before and after, over a full cycle of busy and quiet weeks.', vocab: ['cycle time', 'error rate', 'throughput', 'handover', 'service level'] },
    { id: 'workplace', re: /\b(service desks?|help ?desks?|it (?:service|support|help)|employee (?:support|service|experience)|internal support|workplace)\b/gi, champion: 'Head of IT Service Desk or Employee Support', buyer: 'CIO or CHRO', tech: 'the service management tool owner and information security', measures: ['time to resolution for employee requests', 'tickets resolved without an agent', 'employee satisfaction with support'], blocker: 'security review of access to company systems and overlap with the service management tool', questions: ['Which employee requests take the longest to resolve today, and who handles them?', 'How many tickets repeat each month?', 'Which systems must it connect to?'], proof: 'Time to resolution and the share of requests resolved without an agent, for one team before and after.', vocab: ['service desk', 'ticket', 'time to resolution', 'employee request', 'knowledge base'] },
    { id: 'people', re: /\b(hiring|recruit\w*|employees?|hr|payroll|attrition|talent|onboarding)\b/gi, champion: 'Head of HR or People Operations', buyer: 'CHRO', tech: 'the HR systems owner', measures: ['time to hire', 'attrition', 'payroll errors'], blocker: 'employee data privacy', questions: ['How long does a hire or a payroll run take today, and which step is slowest?', 'Where do errors or delays reach employees?', 'Which HR systems must this connect to?'], proof: 'Time to hire or payroll errors for one team before and after.', vocab: ['time to hire', 'attrition', 'payroll run', 'onboarding', 'HRIS'] },
    { id: 'risk', re: /\b(audit\w*|risk|regulat\w*|policy|policies|controls?)\b/gi, champion: 'Head of Risk and Compliance', buyer: 'CFO or Chief Risk Officer', tech: 'internal audit and IT', measures: ['audit findings', 'policy breaches', 'time to prepare an audit'], blocker: 'evidence the auditors will accept', questions: ['Which controls are tested by hand today, and how often?', 'How long does an audit take to prepare?', 'Which findings came back last time?'], proof: 'Audit findings or time to prepare an audit before and after, accepted by internal audit.', vocab: ['audit finding', 'control test', 'policy breach', 'evidence', 'risk register'] },
];
function lensOf(v, ...texts) {
    const fn = overlayFn(v, 2, ...texts);
    if (fn)
        return { fn, metrics: fn.measures, questions: fn.questions, proof: fn.proof, vocab: v && v.id !== 'saas' ? [...fn.vocab, ...v.vocabulary] : fn.vocab };
    return { fn: null, metrics: v ? metricsOf(v) : [], questions: v ? v.discovery : [], proof: v ? v.proofShape : '', vocab: v ? v.vocabulary : [] };
}
// Run 42B (set Q): one team is picked only when the input names exactly one; several teams, or a product for teams in general, give the cross team view.
const CROSS_TEAM = { id: 'cross team', re: /(?!)/g, champion: 'Head of Operations, or the business owner of the workflow the product runs', buyer: 'COO or the business owner of the shared process', tech: 'IT and the systems owner, with security', measures: ['time to complete', 'adoption across teams', 'rework'], blocker: 'adoption across teams and change management', questions: ['Which shared process or workflow crosses the most teams today, and who owns it?', 'How long does that work take to complete, and how much of it is redone?', 'Which teams already use the product or an alternative, and which have not adopted it?'], proof: 'A before and after on the same shared workflow: time to complete, share of teams using it and rework, each figure labelled with its source or marked hypothetical.', vocab: ['workflow', 'adoption', 'handoff', 'visibility', 'time to complete'] };
const GENERAL_TEAMS = /\b(?:work|project) management\b|collaboration (?:platform|tool|software)|teams? of (?:all|any|every) (?:kinds?|sizes?|types?)|\b(?:any|every|all|many|multiple|different|various) (?:kinds? of |types? of )?(?:teams|departments)\b|cross-?functional|teams across|teams in general/i;
// The distinct teams a text names. "sales operations" is the sales team, so a team word before "operations" removes the generic operations hit.
// Host review 28 Oct 2026: a company size ("200 to 1000 employees") names how big the company is, not the HR team.
const SIZE_IN_EMPLOYEES = /\b(?:(?:over|under|more than|fewer than|less than|up to|about|around)\s+)?\d[\d,.]*\s*[kK+]?\s*(?:(?:to|-|–|and)\s*\d[\d,.]*\s*[kK+]?\s*)?(?:full[- ]time\s+)?employees\b/g;
const SIZE_IN_WORDS = /\b(?:tens|dozens|hundreds|thousands)(?: of thousands)? of employees\b/gi;
// "People operations" is the HR team, not the operations team.
const withoutSize = (t) => t.replace(SIZE_IN_EMPLOYEES, ' ').replace(SIZE_IN_WORDS, ' ').replace(/\bpeople\s+(?:operations|ops)\b/gi, 'HR');
// Host review 28 Oct 2026: a line that says evidence is missing ("No verified outcome metrics supplied") is not proof of anything.
const statesAbsence = (x) => /^(?:no|none|not|nil|n\/a|without)\b/i.test(x.trim()) && /\b(?:supplied|given|provided|available|known|collected|verified|measured|yet)\b/i.test(x);
function namedTeams(...texts) {
    const t = withoutSize(texts.filter(Boolean).join(' \n ')).replace(/\b(?:sales|revenue|marketing|finance|financial|support|customer|hr|people|it|security|engineering|devops|billing|supply chain|warehouse)\s+operations?\b/gi, (m) => m.replace(/\s+operations?$/i, ''));
    const ids = FUNCTIONS.filter((f) => (0, text_signals_ts_3.hasSignal)(t, f.re, 'team_' + f.id)).map((f) => f.id);
    // an IT or HR service desk is one team (workplace), and the broad IT, API, modernization and engineering words are not separate teams beside a security or api read
    return ids.includes('workplace') ? ids.filter((i) => i !== 'it' && i !== 'people') : ids;
}
/** The one team a buyer text names, in the seller's words: "professional services teams at software companies" gives "professional services". */
function teamIn(text) {
    const m = /^\s*((?:[A-Za-z][\w&\/-]*\s+){1,6}?)(?:teams?|departments?)(?=\s*$|\s+(?:at|in|of|for|from|inside|within|who|that)\b)/i.exec(text || '');
    if (!m || namedTeams(text).length > 1)
        return '';
    const words = m[1].trim().split(/\s+/);
    while (words.length && /^(?:the|an?|our|your|their|all|any|every|many|several|different|most|other|business|small|large|in-house|internal|remote|distributed|hybrid|multiple|various|each|these|those|whole|entire|global|enterprise|lean|busy|modern|startup|[a-z]+-(?:growing|sized?|stage|functional|scale))$/i.test(words[0]))
        words.shift();
    return words.some((w) => /^(?:at|in|of|for|from|by|with|without|that|who|whose|and\/or|compan(?:y|ies)|firms?|business(?:es)?|organi[sz]ations?|providers?|vendors?|customers?|people|teams?)$/i.test(w)) ? '' : words.join(' ');
}
/** "Head of" the named team, unless the known title already says so. Empty when no team was named. */
function headOf(team, known = '') {
    if (!team)
        return '';
    const title = known.toLowerCase(), words = team.toLowerCase().split(/[\s&\/]+/).filter((w) => w && w !== 'and');
    // "marketing and product" keeps the title of the team the list knows
    return known && (words.every((w) => title.includes(w)) || /\s(?:and|&)\s/i.test(team)) ? '' : `Head of ${team}`;
}
const severalTeams = (t) => !!t && (namedTeams(t).length >= 2 || GENERAL_TEAMS.test(t));
const CROSS_NOTE = 'The input names several teams, or a product for teams in general, so this is a cross team view, not one team.';
function crossLens(v) {
    return { fn: CROSS_TEAM, metrics: CROSS_TEAM.measures, questions: CROSS_TEAM.questions, proof: CROSS_TEAM.proof, vocab: v && v.id !== 'saas' ? [...CROSS_TEAM.vocab, ...v.vocabulary] : CROSS_TEAM.vocab };
}
function lensWithBuyer(v, buyer, ...texts) {
    const open = !v || v.id === 'saas';
    // One recognized function in a list of roles cannot supply measures for the whole audience.
    if (open && buyer && namedTeams(buyer).length === 1) {
        const roles = buyer.split(/[,;\/]|\s(?:and|or|&)\s/i).filter(part => isJobTitle(part) || /\b(?:founders?|owners?|heads?|leaders?|executives?|C[A-Z]{1,3}O[s]?|VPs?)\b/i.test(part));
        if (roles.length > 1)
            return lensOf(v, ...texts);
    }
    if (open && buyer && severalTeams(buyer))
        return crossLens(v);
    // The team the seller named wins over words elsewhere, for an AI native product as well. A team outside the list keeps the sector's measures.
    const team = v && (open || v.id === 'ai-native') ? teamIn(buyer) : '';
    const own = buyer && open ? overlayFn(v, 1, buyer) : team ? functionHitsIn(null, 1, team) : null;
    if (!own && team)
        return { fn: null, metrics: metricsOf(v), questions: v.discovery, proof: v.proofShape, vocab: v.vocabulary, team };
    if (!own) {
        // no single team named as the buyer: a product for teams in general is not handed to one team by a word in a feature list or a customer example
        if (open && !(buyer && namedTeams(buyer).length === 1) && texts.some((x) => !!x && GENERAL_TEAMS.test(x)))
            return crossLens(v);
        return lensOf(v, ...texts, buyer);
    }
    const head = headOf(team, own.champion);
    return { fn: head ? { ...own, champion: head } : own, metrics: own.measures, questions: own.questions, proof: own.proof, vocab: v && v.id !== 'saas' ? [...own.vocab, ...v.vocabulary] : own.vocab, team };
}
const fnTeam = (f) => f.id === 'cross team' ? 'teams in general' : `a ${fnName(f)} team`;
const fnName = (f) => f.id.replace('customer', 'customer success or support').replace('workplace', 'IT and employee service desk').replace(/^it$/, 'IT infrastructure');
// The view of a team (finance, sales, ...) when the sector's committee is general: its measures, a proof that lands and its own questions.
function teamBlock(f, v = null) {
    return [`### ${f.id === 'cross team' ? 'Cross team view' : `Team view: ${fnName(f)}`}`, ...(f.id === 'cross team' ? [`- ${CROSS_NOTE}`] : []), ...(v ? [`- **Words buyers in this team use:** ${(v.id === 'saas' ? f.vocab : [...f.vocab, ...v.vocabulary]).join(', ')}.`] : []), `- **What this team measures:** ${f.measures.join(', ')}.`, `- **A proof point that lands:** ${f.proof}`,
        `- **Discovery questions in this team's language:**\n${numbered(f.questions).split('\n').map((l) => `  ${l}`).join('\n')}`].join('\n');
}
// The function a text points to: the one with the most word hits; a tie goes to the earlier one in the table. null when no function word is found.
function functionOf(...texts) { return functionHits(1, ...texts); }
function functionHits(min, ...texts) { return functionHitsIn(null, min, ...texts); }
// Which functions a sector may borrow: a general committee (SaaS, no sector) any; developer tools only the API owner; IT services only modernization.
const OVERLAY = { software: ['api'], ites: ['modernization'] };
function overlayFn(v, min, ...texts) {
    if (v && v.id === 'saas' && /billing/i.test(v.name))
        return null; // the shared billing profile already holds the finance roles, measures and questions
    // run 21c round 5: a seller read as customer service software keeps the customer team's roles (an "employee service" module must not hand the audit to HR)
    if (v && v.id === 'saas' && v.subtype === 'customer-service')
        return FUNCTIONS.find((x) => x.id === 'customer') ?? null;
    if (!v || v.id === 'saas')
        return functionHitsIn(null, min, ...texts);
    return OVERLAY[v.id] ? functionHitsIn(OVERLAY[v.id], min, ...texts) : null;
}
function functionHitsIn(only, min, ...texts) {
    const t = withoutSize(texts.filter(Boolean).join(' \n '));
    let best = null;
    let n = 0;
    for (const f of FUNCTIONS.filter((x) => !only || only.includes(x.id))) {
        const r = (0, text_signals_ts_3.readSignal)(t, f.re, text_signals_ts_3.SIGNALS['team_' + f.id]);
        const hits = r.state === 'affirmed' ? Math.max(r.evidence.reduce((n, c) => n + (c.match(f.re) || []).length, 0), text_signals_ts_3.SIGNALS['team_' + f.id] && (0, text_signals_ts_3.hasSignal)(t, text_signals_ts_3.SIGNALS['team_' + f.id]) ? min : 0) : 0; // two hits of one word ("employees ... employees") do not name a team
        const different = new Set(r.evidence.flatMap((c) => c.match(f.re) || []).map((w) => w.toLowerCase().replace(/s$/, ''))).size;
        if (hits > n && (min < 2 || different >= 2 || text_signals_ts_3.SIGNALS['team_' + f.id] && (0, text_signals_ts_3.hasSignal)(t, text_signals_ts_3.SIGNALS['team_' + f.id]))) {
            best = f;
            n = hits;
        }
    }
    return n >= min ? best : null;
}
const INDUSTRIES = [
    { id: 'asset and wealth management', re: /\b(asset|wealth|fund|portfolio|invest\w*|pensions?|endowments?|allocators?|hedge)\b/i, champion: 'Head of Quantitative Research or a senior portfolio manager', buyer: 'Chief Investment Officer, with the investment committee', tech: 'Head of data and technology, with risk and compliance' },
    { id: 'insurance', re: /\binsur\w*/i, champion: 'Head of claims or underwriting operations', buyer: 'Chief Operating Officer', tech: 'Head of data and IT, with compliance' },
    { id: 'banking and financial services', re: /\b(banks?|banking|lending|nbfcs?|financial services|bfsi|credit|fintech)\b/i, champion: 'Head of the team that owns the work (operations, risk or customer service)', buyer: 'COO or CFO', tech: 'Head of data and technology, with information security and model risk' },
    { id: 'manufacturing', re: /\b(manufactur\w*|factory|factories|plants?|industrial|automotive)\b/i, champion: 'Head of operations or of a plant', buyer: 'COO', tech: 'Head of IT, with the owner of the plant systems' },
    { id: 'retail and e-commerce', re: /\b(retail\w*|e-?commerce|consumer|fmcg|cpg|brands?)\b/i, champion: 'Head of customer experience or of operations', buyer: 'COO or Chief Commercial Officer', tech: 'Head of IT or digital' },
    { id: 'telecom and media', re: /\b(telecom\w*|telco|operators?|media|streaming|broadcast\w*)\b/i, champion: 'Head of customer operations or of network operations', buyer: 'COO or CTO', tech: 'Head of IT, with security' },
    { id: 'logistics', re: /\b(logistics|supply chain|freight|shipping|3pl|courier)\b/i, champion: 'Head of logistics or transport operations', buyer: 'COO', tech: 'Head of IT, with the owner of the TMS and WMS' },
];
// Small businesses run by their owner (shops, restaurants, salons ...): the buyer is the owner or the manager, not a COO or a head of operations.
const OWNER_RUN = /\b(?:independent|small|single[- ](?:bay|location|site|store|unit)|owner[- ](?:run|operated)|family[- ]owned|local|neighbou?rhood)\b[^.;]{0,40}\b(?:shops?|stores?|restaurants?|salons?|studios?|garages?|bars|cafes?|gyms?|businesses|practices|contractors?|dealers?)\b|\b(?:auto|tire|repair|barber|nail|hair)\s+(?:repair\s+)?(?:shops?|salons?|garages?)\b/i;
function industryOf(...texts) {
    const t = texts.filter(Boolean).join(' ; ');
    return INDUSTRIES.find((i) => i.re.test(t)) || null;
}
const MODEL_NOTES = {
    saas: { cta: ['Get a demo', 'Start a trial (only if you offer one)'], commercial: 'term length, users or usage, and how the price grows', cost: 'lower total cost of ownership',
        proofTiers: ['Analyst coverage, review sites such as G2, Capterra or TrustRadius, awards, and certifications such as SOC 2 or ISO 27001 if you hold them', 'Benchmarks against alternatives, integrations, live demos', 'Logo wall, case studies, reviews, user community'],
        assets: 'hero section, sales deck and LinkedIn page' },
    services: { cta: ['Request a scoping call', 'Get a proposal'], commercial: 'scope, price model (per FTE, per ticket or fixed), SLA, service credits and exit terms', cost: 'lower total cost of the outcome',
        proofTiers: ['Certifications and audits you actually hold, industry-body mentions, and client references who agree to take a call', 'SLA and service reports, the transition you delivered and the dates you met, and a named governance model', 'Client logos with consent, case studies, clients who have stayed for years'],
        assets: 'proposal template with a transition plan, a governance one-pager and reference calls' },
    connectivity: { cta: ['Request a site survey', 'Get a quote for your sites'], commercial: 'price per site or link, contract term, SLA, service credits and migration waves', cost: 'lower total cost per site',
        proofTiers: ['Licences and certifications you hold, and independent uptime or repair-time records where they exist', 'Site survey results and pilot-site measurements against the incumbent for the same sites', 'Reference site visits, case studies with consent'],
        assets: 'rate-card comparison, site-survey checklist and a migration wave plan' },
    transactions: { cta: ['Talk to sales', 'Set up a test integration'], commercial: 'price per transaction, volume commitments and settlement terms', cost: 'a lower cost per transaction',
        proofTiers: ['Licences, audits and certifications you hold', 'Success rate, settlement and reconciliation results for a similar client', 'Client references with consent'],
        assets: 'integration guide, a test-environment walkthrough and a pricing one-pager' },
    marketplace: { cta: ['See how it works for buyers and sellers', 'Talk to us'], commercial: 'take rate, volume and how both sides are onboarded', cost: null,
        proofTiers: ['Certifications, audits and policies you hold', 'Proof of activity on both sides of the marketplace, from your own records', 'Buyer and seller references with consent'],
        assets: 'two landing pages (one per side) and a seller onboarding guide' },
    hardware_software: { cta: ['Book a pilot site', 'Request a quote'], commercial: 'device price, software term, installation and support', cost: 'lower total cost of ownership',
        proofTiers: ['Product certifications and test reports you hold', 'Pilot-site results and device reliability records', 'A reference site visit and case studies with consent'],
        assets: 'pilot proposal, installation checklist and a reference-site visit plan' },
    investment: { cta: ['Request a meeting', 'Ask for the strategy documents'], commercial: 'mandate size, fees, reporting and risk limits', cost: null,
        proofTiers: ['Regulatory registrations and audits you hold, and independent verification of how you report', 'The documented investment process, the risk limits and how the portfolio is reported; performance figures only with the disclosures your compliance team requires', 'Social proof: client references with consent'],
        assets: 'strategy document, a reporting sample and a due-diligence pack' },
    unknown: { cta: ['Get a demo', 'See a case study'], commercial: 'term, scope and price', cost: null,
        proofTiers: ['Certifications, awards or analyst mentions you actually hold', 'Results against the alternatives, integrations and live proof', 'Case studies and references with consent'],
        assets: 'hero section, sales deck and case study' },
};
// The first step a buyer in a sector is asked to take (from the sector's usual sales motion).
const SECTOR_CTA = {
    'logistics-tech': 'Book a pilot at one hub', fintech: 'Book a pilot on one entity or department', 'vertical-saas': 'Book a pilot in one region',
    'ai-native': 'Run a proof of concept on your own data', ites: 'Request a scoping call', telecom: 'Request a site survey', cybersecurity: 'Start a time-boxed proof of value',
};
function callsToAction(v, model) {
    const n = MODEL_NOTES[model || 'unknown'];
    const stock = v && STOCK_KIND[v.id] && v.subtype !== STOCK_KIND[v.id] ? undefined : v ? SECTOR_CTA[v.id] : undefined;
    const first = model === 'saas' || model === null ? stock || n.cta[0] : n.cta[0];
    return [...new Set([first, ...n.cta])];
}
// ---- Money and counts for the market anchor (problem 5: the user's own figures only) ---------------------------------------------
function trimDecimals(x) {
    const s = (Math.round(x * 100) / 100).toString();
    return /\./.test(s) ? s : `${s}.0`;
}
function formatMoney(prefix, dealSize) {
    // Keep cents for fractional prices and the existing whole amounts for integer prices.
    const maximumFractionDigits = Number.isInteger(dealSize) ? 0 : 2;
    const full = (v) => prefix + v.toLocaleString('en-US', { maximumFractionDigits });
    function compact(v) {
        if (v >= 1e9)
            return prefix + trimDecimals(v / 1e9) + 'B';
        if (v >= 1e6)
            return prefix + trimDecimals(v / 1e6) + 'M';
        if (v >= 1e5)
            return prefix + (v / 1e6).toFixed(2) + 'M';
        return full(v);
    }
    return { full, compact };
}
// A percentage as printed: at most one decimal and no float noise (12.345678 gives "12.3", 0.1 + 0.2 gives "0.3"); a value above
// 0 that would round to 0 reads "under 0.1". The sizing itself uses the exact figure the user gave.
function pctText(n) {
    const r = Math.round(n * 10) / 10;
    if (n > 0 && r === 0)
        return 'under 0.1';
    return Number.isInteger(r) ? String(r) : r.toFixed(1);
}
// "Mid-size manufacturers: 3,200; IT services firms: 1,800" gives one count per named segment; a bare number has no name.
function parseCounts(s) {
    if (typeof s !== 'string')
        return [];
    const out = [];
    for (const raw of s.split(/\n|;/).map((x) => x.trim()).filter(Boolean)) {
        const m = raw.match(/^(?:(.*?)\s*[:=]\s*)?(?:about |around |roughly |~)?(\d[\d,]*(?:\.\d+)?)\s*([km])?\b/i);
        if (!m)
            continue;
        const n = parseFloat(m[2].replace(/,/g, '')) * (m[3] ? (m[3].toLowerCase() === 'k' ? 1e3 : 1e6) : 1);
        if (Number.isFinite(n) && n > 0)
            out.push({ name: (m[1] || '').trim(), count: Math.round(n) });
    }
    return out;
}
const sameName = (a, b) => {
    const x = a.toLowerCase().replace(/\s+/g, ' ').trim();
    const y = b.toLowerCase().replace(/\s+/g, ' ').trim();
    return !!x && !!y && (x === y || (x.length >= 4 && y.includes(x)) || (y.length >= 4 && x.includes(y)));
};
// =============================================================================
// TOOL DEFINITIONS
// =============================================================================
// Run 22: the helpers of this file that the rewrite helpers in rw-impact.ts need.
const RW_KIT = { kindOf, lowerFirst, toBaseVerb };
// Run 22 round 3: a sector note is kept when at least this share of the sector's measures and words appear in the user's own inputs; below it the note belongs to another kind of work.
const MISMATCH_AT = 0.12;
const RW_KIT2 = { ...RW_KIT, capFirst, mid: (t) => (/^["“'‘]/.test(t.trim()) ? t : mid(t)), noNotes: (t) => noNotes(t), shortAud: (t) => shortAudience(shortText(noNotes(t))) };
const tools = {
    // ---------------------------------------------------------------------------
    // Tool 1: Get Framework Overview
    // ---------------------------------------------------------------------------
    impact_get_framework: {
        description: "Helps you decide which positioning steps to run, and in what order. You give nothing, or one IMPACT step to focus on and your sector. You get the IMPACT positioning method step by step (identify champions, map alternatives, pinpoint value, anchor in a market, craft the message, translate it to execution), with a template or checklist for each step; a focus step returns that step only, and your sector adds its buyer roles, measures and proof points. Read-only for business data. It needs no sign-in and stores no inputs or outputs. Hosted usage metadata is recorded. No input returns all six steps. Invalid focus_phase or sector choices return an error naming the allowed values. Use this instead of impact_full_audit when you need the IMPACT method and templates before applying it to a product.",
        inputSchema: {
            type: 'object',
            properties: {
                focus_phase: {
                    type: 'string',
                    description: "Specific phase to focus on (identify/map/pinpoint/anchor/craft/translate). Format is text using one of the listed labels. For example, \"identify\".",
                    enum: ['identify', 'map', 'pinpoint', 'anchor', 'craft', 'translate', 'all']
                },
                sector: {
                    type: 'string',
                    description: "Your sector in your own words (for example logistics tech, fintech, SaaS, vertical SaaS, AI native, IT services, telecom, software or cybersecurity). Adds how the six steps read in that sector. The same as your selected sector; your selected sector wins when both are given. Format is text."
                }
            }
        },
        execute: (args) => {
            const phase = args.focus_phase || 'all';
            const sectorText = forcedSector ? '' : (args.sector || '').trim();
            const v = forcedSector ? forcedVertical() : sectorText ? findSector(sectorText) : null;
            const cm = v ? committeeParts(v) : null;
            let sectorPart = '';
            if (sectorText && !v) {
                sectorPart = `\n---\n\n## Your sector\n\nYou gave the sector ${q(sectorText)}, which this tool did not recognise. It knows these: ${SECTOR_NAMES}. Call it again with one of those names to add how the six steps read in your sector.\n`;
            }
            else if (v) {
                const c = committeeParts(v);
                sectorPart = `
---

## Your sector: ${v.name}

How the six steps read in this sector. These are patterns, with no figures, from the tool's sector data file.

**I: Identify.** ${v.committee} The usual signer is ${c.signer}; the likeliest champion is ${c.champion}.

**M: Map.** Objections buyers in this sector raise show which alternatives they weigh: ${v.objections.map((o) => `"${o.objection}"`).join('; ')}.

**P: Pinpoint.** What the sector measures: ${v.metrics.join(', ')}. A proof point that lands: ${v.proofShape}

**A: Anchor.** How deals usually run: ${v.salesMotion}

**C: Craft.** Words this sector's buyers use: ${v.vocabulary.join(', ')}.

**T: Translate.** Discovery questions in the sector's language:
${numbered(v.discovery)}
`;
            }
            else {
                sectorPart = `\nTo see the framework in your sector's own terms, call this tool again with \`sector\` (${SECTOR_NAMES}).\n`;
            }
            const phases = {
                identify: `
## I: IDENTIFY CHAMPIONS

**Purpose**: Find the internal advocates who will champion your solution

### Champion Identification Framework

**Primary Champion Characteristics:**
- Owns the problem you solve (has targets or KPIs tied to it)
- Has budget authority or influence over budget holder
- Personally benefits from successful implementation
- Has credibility with decision makers

**Champion Discovery Questions:**
1. Who gets promoted if this problem gets solved?
2. Who's currently being blamed for this problem?
3. Who brought this initiative to leadership?
4. Who's actively researching solutions?

**Champion Mapping Matrix:**
${v ? `These are candidate roles for ${v.name}, not confirmed members of the account. The account owner should check pain, influence and approval access with the buyer before using this map.
| Role | Part in the deal | Pain Level | Influence | Access to Power |
|------|------------------|-----------|-----------|-----------------|
| ${capFirst(cm.champion)} | Likeliest champion | Not confirmed | Ask the buyer | Ask the buyer |
| ${capFirst(cm.signer)} | Signs the budget | Not confirmed | Ask the buyer | Ask the buyer |
${cm.users ? `| ${capFirst(cm.users)} | Uses it day to day | Not confirmed | Ask the buyer | Ask the buyer |\n` : ''}${cm.reviewers.map((r) => `| ${capFirst(r.role)} | ${capFirst(r.does)} ${r.what}`.trim() + ' | Not confirmed | Ask the buyer | Ask the buyer |').join('\n')}` : `The actual buying group is unknown. The account owner should confirm the people responsible for the problem, daily work and budget before using these role hypotheses.
| Role | Part in the deal | Pain Level | Influence | Access to Power |
|------|------------------|-----------|-----------|-----------------|
| The role that owns the problem | Likeliest champion | Not confirmed | Ask the buyer | Ask the buyer |
| The role that runs the process day to day | Uses it day to day | Not confirmed | Ask the buyer | Ask the buyer |
| The role that signs the budget | Economic buyer | Not confirmed | Ask the buyer | Ask the buyer |`}

**Anti-Champion Warning Signs:**
- "Let me get back to you" (no ownership)
- Delegates to junior team members
- Only discusses features, not outcomes
- Can't articulate the business impact
`,
                map: `
## M: MAP ALTERNATIVES

**Purpose**: Understand competitive landscape and find whitespace

### Alternative Analysis Framework

**Four Categories of Alternatives:**
1. **Direct Competitors**: Same solution, same problem
2. **Indirect Competitors**: Different solution, same problem
3. **Status Quo**: Current manual/DIY approach
4. **Do Nothing**: Accept the problem exists

### Competitive Whitespace Analysis

**For each competitor, identify:**
- What they're known for (positioning territory)
- Where they're weak (opportunity zones)
- Who they serve best (segment focus)
- What they ignore (underserved needs)

**Whitespace Questions:**
1. What do customers complain about with alternatives?
2. What use cases do competitors explicitly NOT support?
3. What customer segments do competitors deprioritize?
4. What buying criteria do competitors fail on?

### Compare alternatives on the buyer's criterion

The sales owner should ask a buyer which alternatives they considered and why. Before claiming an open position, compare the named alternatives on that criterion using a dated source. No competitors or unoccupied territory have been supplied to this framework guide.

`,
                pinpoint: `
## P: PINPOINT UNIQUE VALUE

**Purpose**: Articulate your differentiated value with quantification

### Value Proposition Framework

**The Only Statement:**
State the customer, their problem and the outcome you can demonstrate. Use an exclusivity claim only after checking the relevant alternatives; a capability description alone cannot establish that you are the only provider.

**Value Quantification Matrix:**
No measured change has been supplied. The evidence owner should record a baseline and a comparable later observation before calculating improvement.
| Value Driver | Metric | Before | After | Improvement |
|--------------|--------|--------|-------|-------------|
${v ? metricsOf(v).slice(0, 4).map((m) => `| ${capFirst(m)} | ${m} | Not supplied | Not supplied | Not established |`).join('\n') : '| A measure of time | Not confirmed | Ask the buyer | Ask the buyer | |\n| A measure of quality | Not confirmed | Ask the buyer | Ask the buyer | |\n| A measure of money | Not confirmed | Ask the buyer | Ask the buyer | |'}

### Proof Point Categories

1. **Customer Results**: Specific outcomes achieved
2. **Third-Party Validation**: Analyst recognition, awards
3. **Technical Proof**: Benchmarks, certifications
4. **Social Proof**: Logo wall, case studies, reviews

### Value Hypothesis Generator

**Choose a measure before making a quantified claim:**
For speed, compare elapsed time on the same task. For accuracy, compare errors on the same sample. For coverage, name the cases supported and excluded. For integration, measure work avoided after including setup and maintenance. The evidence owner should record the baseline, observation period and limits before marketing uses a number.

`,
                anchor: `
## A: ANCHOR IN RIGHT MARKET

**Purpose**: Select your beachhead market for focused go-to-market

### Beachhead Selection Criteria

**Score each segment (1-5) on:**
1. **Pain Intensity**: How urgent is the problem?
2. **Budget Availability**: Can they pay your price?
3. **Accessibility**: Can you reach them?
4. **Reference Value**: Will they help you expand?
5. **Competition**: Is the segment contested?

### Market Sizing (Bottom-Up)

**TAM/SAM/SOM Calculation:**
\`\`\`
TAM = Total addressable market (everyone who could buy)
    = Total potential customers × Average contract value

SAM = Serviceable addressable market (you can serve)
    = TAM × % that match your ICP

SOM = Revenue at the assumed obtainable share
    = SAM × Expected market share
\`\`\`

### Beachhead Market Selection Matrix
No segment evidence has been supplied. The founder should compare named segments on urgency, budget, access and delivery capacity before selecting a beachhead. Record the source for each judgement; a high total cannot compensate for an unmet delivery or buying constraint.
`,
                craft: `
## C: CRAFT CORE MESSAGE

**Purpose**: Build positioning statement and messaging hierarchy

### Write the position from evidence

The marketing owner should state who buys, the problem they recognize, the category they use, the outcome supported by evidence and the alternative they consider. If the difference has not been measured, label it a hypothesis. No customer, product or alternative has been supplied to this framework guide, so it cannot write a finished positioning statement.

### Message hierarchy

Start with the buyer outcome in plain language. Follow it with the capability that could produce that outcome and the evidence currently available. Keep a difference claim separate from a customer result: each needs its own source and scope. Before release, the sales owner should ask a buyer to explain the message back and record what they misunderstood.

### Message Testing Framework

**Test each message variant for:**
- Clarity (do people understand it?)
- Relevance (do people care?)
- Differentiation (is it unique to you?)
- Believability (do people trust it?)
`,
                translate: `
## T: TRANSLATE TO EXECUTION

**Purpose**: Adapt positioning for each channel and touchpoint

### Channel Adaptation Matrix

${EXAMPLES}\nBusiness model: not stated. Tell us how you charge and the plan will adjust.\nChoose a next step the buyer can accept without assuming a trial, subscription or contract.
| Channel | Format | Length | CTA Focus | Key Message |
|---------|--------|--------|-----------|-------------|
| LinkedIn | Text + Image | 150 words | ${v ? 'Start a conversation' : 'Engage'} | Problem awareness |
| Website Hero | Headline + Sub | 15 words | Discuss the buyer task | Value prop |
| Cold Email | Subject + Body | 75 words | ${v ? 'A short call or a reply' : 'Reply'} | Pain + curiosity |
| Sales Deck | Slides | 10 slides | ${v ? 'The next meeting or the proposal' : 'Meeting'} | Full story |
| Walkthrough | Script | 15 min | Agree an acceptance check | Capability proof |

### Execution Checklist

**Website:**
- [ ] Hero reflects positioning statement
- [ ] Features page shows differentiation
- [ ] Social proof supports claims
- [ ] CTAs align with buyer journey

**Sales Materials:**
- [ ] Deck tells positioning story
- [ ] Battle cards handle objections
- [ ] Case studies prove value
- [ ] ROI calculator quantifies impact

**Marketing Campaigns:**
- [ ] Ads target beachhead segment
- [ ] Content addresses champion's pain
- [ ] Nurture builds toward differentiation
- [ ] Events reinforce market position

### Channel Priority Calculator
Based on your ICP, prioritize channels by:
1. Where your champions research solutions
2. What content format they prefer
3. What stage of awareness they're in
`
            };
            if (phase === 'all') {
                return `# IMPACT framework: complete methodology

The IMPACT framework organizes the customer, alternative and outcome evidence needed for a positioning decision.

**IMPACT = Identify · Map · Pinpoint · Anchor · Craft · Translate**

${Object.values(phases).join('\n---\n')}
${sectorPart}
---

## Getting Started

1. Start with \`Identify Champions\`: provide company context
2. Use \`Map Alternatives\`: add competitor info
3. Run \`Pinpoint Value\`: define differentiation
4. Execute \`Anchor Market\`: select beachhead
5. Call \`Craft Message\`: build messaging
6. Finish with \`Translate Execution\`: channel adaptation

Or run \`IMPACT Full Audit\` for an input completeness score: it shows how complete and specific your inputs are, not whether your positioning is right, and adds a generated positioning draft and a 30-day plan.

${SUGGESTED}
`;
            }
            const single = phases[phase];
            // The craft phase suggests text lengths, so it ends with the suggestions footer.
            if (single && phase === 'craft') {
                return `${single}${sectorPart}\n${SUGGESTED}\n`;
            }
            return single ? `${single}${sectorPart}` : 'Phase not found. Use: identify, map, pinpoint, anchor, craft, translate, or all';
        }
    },
    // ---------------------------------------------------------------------------
    // Tool 2: Identify Champions
    // ---------------------------------------------------------------------------
    impact_identify_champions: {
        description: "Helps you decide who inside the buyer will push for you. You give what your product does and the problem it solves, plus optional company name, target company type, price point and sector. You get hypotheses for the champion, the economic buyer, the technical influencer, commercial and control reviewers and daily users, warning signs of an anti champion, a path to develop the champion and what to give them. These are roles to test, not named people. Read-only for business data. It needs no sign-in and stores no inputs or outputs. Hosted usage metadata is recorded. Missing required fields or invalid values return an error naming what to supply or correct. Use this instead of buyer_group_analyzer when you need champion-role hypotheses from a product and problem.",
        inputSchema: {
            type: 'object',
            properties: {
                company_name: {
                    type: 'string',
                    description: "Your company name. Format is text. For example, \"invoice review service\"."
                },
                product_description: {
                    type: 'string',
                    description: "What your product does (1-2 sentences). Format is text. For example, \"checks invoice exceptions before approval\"."
                },
                problem_solved: {
                    type: 'string',
                    description: "The core problem you solve. Format is text. For example, \"invoice exceptions delay month-end close\"."
                },
                target_company_type: {
                    type: 'string',
                    description: "Type of companies you target (e.g., \"mid-size fintech companies\", \"enterprise manufacturers\"). Format is text."
                },
                price_point: {
                    type: 'string',
                    description: "What you charge, with the period, in your own words (for example \"$50,000 a year\" or \"$3,750 per month\"). Format is text."
                }
            },
            required: ['product_description', 'problem_solved']
        },
        execute: (args) => {
            const company = (args.company_name || '').trim();
            const targetType = (args.target_company_type || '').trim();
            const pricePoint = (args.price_point || '').trim();
            const problem = args.problem_solved;
            const pq = q(shortText(problem, 150));
            // The sector is read from what the product does (core) first, then the deal text and the target companies.
            const v = readContext(undefined, { core: [args.product_description], names: [company], context: [problem], buyer: [targetType] }).v;
            // A generic committee (SaaS, or no sector) takes its roles from the team the problem text names.
            const money = !!v && /investment management/.test(v.name); // a seller that manages money: the investment profile of the shared sector file
            // The team the user named as the buyer (target_company_type) wins over the team a count of words in the problem text points to.
            const ownerRun = !money && !!targetType && OWNER_RUN.test(targetType) && (!v || v.id === 'vertical-saas');
            const givenFn = !money && !ownerRun && targetType && (!v || v.id === 'saas' || v.id === 'ai-native' || v.id === 'vertical-saas') ? (namedTeams(targetType).length >= 2 ? CROSS_TEAM : functionOf(targetType.replace(/\bfinanc\w*\s+(?:services?|institutions?|sector|industry|firms?|companies|research|analy\w+|markets?|advis\w+|news|data|content)\b/gi, ' '))) : null;
            const fn = money ? null : givenFn ? givenFn : ownerRun ? null : !v ? functionHits(1, problem, args.product_description) : v.id === 'ai-native' ? (functionHits(2, problem) ?? functionHits(2, args.product_description)) : overlayFn(v, 2, problem);
            // An AI native product, or no sector, with a buyer industry named: the roles of that industry's teams.
            // Run 42B (set M): the buyer's industry gives the roles only when the input names exactly one such industry; a list of several leaves the sector's general committee, never one industry's roles.
            const ind = !fn && !money && !ownerRun && (!v || v.id === 'ai-native') && INDUSTRIES.filter((i) => i.re.test(targetType)).length <= 1 ? industryOf(targetType) : null;
            // The sector's measures, led by the ones the user's own problem and product words point to.
            const ranked = fn ? rankMeasures(fn.measures, problem, args.product_description) : v && !ind ? rankMeasures(metricsOf(v), problem, args.product_description) : [];
            let primaryChampion = { role: '', pain: '', motivation: '' };
            let economicBuyer = { role: '', concern: '', trigger: '' };
            let technicalInfluencer = { role: '', criteria: '', blocker: '' };
            let otherReviewers = '';
            let usersLine = '';
            let inferredNote = '';
            const triggerAsk = 'an event that releases budget (a renewal, an audit, a season or a target): ask what the event is';
            if (fn) {
                primaryChampion = { role: fn.champion, pain: `the problem you described, in your words: ${pq}`, motivation: `a visible win on ${ranked.slice(0, 3).join(', ')}` };
                economicBuyer = { role: fn.buyer, concern: `${ranked.slice(0, 2).join(' and ')}, and the cost of leaving the problem unsolved`, trigger: triggerAsk };
                technicalInfluencer = { role: capFirst(fn.tech), criteria: `fit with the systems they run today and the effort to implement`, blocker: `${fn.blocker}` };
                inferredNote = ` (read from the team ${givenFn ? 'named in target company type' : 'your problem text names'}: ${fn.id.replace('customer', 'customer success or support').replace('workplace', 'IT and employee service desk').replace('it', 'IT infrastructure')})`;
            }
            else if (ind) {
                primaryChampion = { role: ind.champion, pain: `the problem you described, in your words: ${pq}`, motivation: `a visible win on the measure that team is judged on (ask which)${v ? ', proved on an evaluation set built from their own history' : ''}` };
                economicBuyer = { role: ind.buyer, concern: 'the cost of leaving the problem unsolved, and the risk and oversight the change brings', trigger: triggerAsk };
                technicalInfluencer = { role: capFirst(ind.tech), criteria: 'data privacy, model quality on their own data, and fit with the systems they run', blocker: v ? 'the objections this sector often raises: ' + v.objections.map((o) => `"${o.objection}"`).join('; ') : 'security review and competing priorities' };
                inferredNote = ` (roles for the buyers you named: ${ind.id})`;
            }
            else if (v) {
                const c = committeeParts(v);
                const isTech = (r) => !/procure|vendor|financ|legal|audit|compliance|risk|\bhr\b|commercial/i.test(r.role);
                const tech = c.reviewers.filter(isTech);
                const commercial = c.reviewers.filter((r) => !isTech(r));
                primaryChampion = {
                    role: c.champion,
                    pain: `the problem you described, in your words: ${pq}`,
                    motivation: `a visible win on what this sector measures: ${ranked.slice(0, 4).join(', ')}`
                };
                economicBuyer = {
                    role: c.signer,
                    concern: `the same measures, and the cost of leaving the problem unsolved. How deals usually run here: ${v.salesMotion}`,
                    trigger: triggerAsk
                };
                technicalInfluencer = {
                    role: tech.length ? tech.map((r) => capFirst(r.role)).join('; ') : 'the people who check fit and security',
                    criteria: tech.length ? tech.map((r) => `${capFirst(r.role)} ${r.does} ${r.what}`.trim()).join('; ') : 'technical fit and effort to implement',
                    blocker: 'the objections this sector often raises: ' + v.objections.map((o) => `"${o.objection}"`).join('; ')
                };
                otherReviewers = commercial.length ? commercial.map((r) => `${capFirst(r.role)} ${r.does} ${r.what}`.trim()).join('; ') : '';
                usersLine = c.users ? `\n### Daily Users\n${capFirst(c.users)} use it every day. Ask them what a good week looks like today; their answer is your first proof point.\n` : '';
                inferredNote = c.championInferred ? ' (this sector\'s usual committee names no separate champion, so the person who evaluates it is the likeliest)' : '';
            }
            else {
                primaryChampion = { role: 'the department head who owns this problem', pain: `the problem you described, in your words: ${pq}`, motivation: 'the measure that department is judged on' };
                economicBuyer = { role: 'the executive sponsoring the initiative', concern: 'the cost of leaving the problem unsolved, and the budget it competes with', trigger: triggerAsk };
                technicalInfluencer = { role: 'the senior specialist or manager who implements', criteria: 'technical fit, implementation effort, ongoing maintenance', blocker: 'competing priorities and change resistance' };
            }
            // A general role gives way to the team the seller named, in the buyers or as "your ... team" in the product text.
            const general = !v || v.id === 'saas' || v.id === 'ai-native';
            const named = general && !ind && !ownerRun && !money ? teamIn(targetType) || (fn ? '' : teamIn((args.product_description.match(/\byour\s+((?:[\w&-]+\s+){1,3}teams?)\b/i) || [])[1])) : '';
            const head = headOf(named, fn ? fn.champion : '');
            if (head) {
                primaryChampion = { ...primaryChampion, role: head };
                inferredNote = ' (the team you named)';
            }
            if (ownerRun) {
                // The buyers run their own business: the owner or the manager on site decides, not a COO or a head of operations.
                primaryChampion = { ...primaryChampion, role: 'The owner or general manager (in a larger business, the manager who runs the day to day work)' };
                economicBuyer = { ...economicBuyer, role: 'The owner (in a group of several locations, the owner or operator of the group)' };
                technicalInfluencer = { ...technicalInfluencer, role: 'The manager who would run it day to day, with the bookkeeper or accountant' };
                inferredNote = ' (the buyers you named are small businesses run by their owner)';
            }
            const evidenceNotes = [problem, targetType].join('\n');
            const namedContact = evidenceNotes.match(/(?:Contact|Person|Named contact):\s*([^;\n.]+)/i)?.[1]?.trim();
            const observedAdvocacy = (0, text_signals_ts_3.hasSignal)(evidenceNotes, /\b(?:introduced (?:us|the team) to|advocated (?:for|on behalf of)|presented (?:our|the) (?:case|proposal) to)\b/i);
            const decisionAccess = (0, text_signals_ts_3.hasSignal)(evidenceNotes, /\b(?:met (?:the |with the )?(?:budget owner|decision maker)|access to (?:the )?(?:budget owner|decision maker) (?:is )?confirmed|speaks directly with (?:the )?(?:budget owner|decision maker))\b/i);
            const confirmedChampion = !!namedContact && observedAdvocacy && decisionAccess;
            return `# Champion Identification Analysis

## Confirm the person and evidence
Status: ${confirmedChampion ? 'Confirmed champion from supplied contact, advocacy and decision access evidence' : 'Role hypothesis; champion unconfirmed'}.
Named contact: ${namedContact || 'Unknown'}.
Observed advocacy: ${observedAdvocacy ? 'Supplied in the notes; retain the source and date' : 'Unknown; record what this person did to advocate internally'}.
Access to the decision maker: ${decisionAccess ? 'Supplied in the notes; retain the source and date' : 'Unknown; confirm who they can reach and the observed interaction'}.
${confirmedChampion ? `Evidence supplied: ${evidenceNotes}` : 'Next decision: identify one person and verify their advocacy and decision access before treating the role as a champion.'}

## Company Context
**Company**: ${company || 'not supplied'}
**Product**: ${args.product_description}
**Problem Solved**: ${problem}
**Target Market**: ${targetType || 'not supplied'}
**Price Point**: ${(0, anchor_sizing_ts_1.readAmount)(pricePoint).label || 'not supplied'}

${sectorLine(v)}${longNote(args.product_description, problem, args.target_company_type)}${ind ? `\n*The roles follow the buyers you named (${ind.id}). If your buyers sit in another team, name it in problem solved and run the tool again.*` : ''}${fn ? `\n*${givenFn ? 'These are the roles for the buyers you named' : "This sector's committee is general, so the roles come from the team your problem text names"} (${fn.id.replace('customer', 'customer success or support').replace('workplace', 'IT and employee service desk').replace('it', 'IT infrastructure')}). If the problem sits with another team, say so in problem solved and run it again.*` : v ? '' : '\nThe roles below are generic, because no sector was clear and the problem text names no team. They are a starting point: name your industry or the team that feels the problem (for example finance, sales operations, security) and run the tool again for roles that exist there.'}

---

## Champion Hypothesis

### ${confirmedChampion ? 'Confirmed champion' : 'Primary Champion (Role hypothesis, unconfirmed)'}
**Most Likely Role**: ${capFirst(primaryChampion.role)}${inferredNote}
${fn ? `Sentence read for the team: ${(givenFn ? targetType : problem).replace(/(?:\\?[.])+$/, '')}.` : ''}

**Why This Role**:
- Owns the problem: ${primaryChampion.pain}
- Personal motivation: ${primaryChampion.motivation}
- Credibility is unconfirmed until the named contact demonstrates advocacy and access to the decision maker

**Champion Validation Questions**:
1. ${v && !fn && !ind ? `"Who is responsible for ${ranked[0]} today, and who answers for it when it slips?"` : '"Who is responsible for this problem today?"'}
2. "Who brought this initiative to leadership's attention?"
3. "Who would be promoted/recognized if this problem was solved?"
4. "Who's actively researching solutions in this space?"

### Economic Buyer (Budget Authority)
**Most Likely Role**: ${capFirst(economicBuyer.role)}

**Why This Role**:
- Primary concern: ${economicBuyer.concern}
- Buying trigger: ${economicBuyer.trigger}

**Economic Buyer Discovery Questions**:
1. ${v && !fn && !ind ? `"Which of these would this move for you: ${ranked.slice(0, 3).join(', ')}?"` : fn ? `"Which of these would this move for you: ${ranked.slice(0, 3).join(', ')}?"` : '"What business metrics would this impact?"'}
2. "How does this tie to company strategic priorities?"
3. "What's the cost of not solving this problem?"

### Technical Influencer (Implementation Voice)
**Most Likely Role**: ${technicalInfluencer.role}

**Why This Role**:
- Evaluation criteria: ${technicalInfluencer.criteria}
- Potential blocker: ${technicalInfluencer.blocker}
${otherReviewers ? `\n### Commercial and Control Reviewers\n${otherReviewers}. They rarely champion a purchase, but each can stop one: ask the champion when they join.\n` : ''}
**Technical Influencer Discovery Questions**:
1. "What would a successful implementation look like?"
2. "What's failed before and why?"
3. "What systems does this need to integrate with?"
${usersLine}
---

## Using Your Price Point and Target Companies

- **Price point**: ${pricePoint ? `you gave ${q(pricePoint)}. Ask the champion early whether that sits inside a budget they control or needs the economic buyer's sign-off; the answer tells you how many people you must reach.` : 'not supplied, so no view on who can approve the spend. Add price point (for example "$50,000 a year") and the tool will say what to ask about the budget.'}
- **Target companies**: ${targetType ? `you target ${q(targetType)}. Check how each role above is titled in those companies. In smaller ones one person often holds two of the roles; in larger ones procurement or finance usually joins the committee.` : 'not supplied, so the roles are not tuned to a company size. Add target company type to get a note on how the roles are titled.'}
${fn ? `\n${teamBlock(fn, v)}\n` : v ? `\n${sectorBlock(v, ['vocabulary', 'discovery', 'proof'], 'Sector view')}\n` : ''}
---

## Anti-Champion Warning Signs

Watch for these red flags that indicate you're talking to the wrong person:

| Warning Sign | What It Means | Action |
|--------------|---------------|--------|
| "Let me check with my team" | Decision authority unconfirmed | Ask: "Who else should be in this conversation?" |
| Only discusses features | Problem ownership unconfirmed | Pivot: "What happens if this doesn't get solved?" |
| Delegates to junior staff | Not a priority for them | Ask: "Who's driving this initiative?" |
| No timeline urgency | Nice-to-have, not must-have | Probe: "What changed that made this a priority now?" |

---

## Champion Development Path

If you're starting without an identified champion:

**Week 1**: Map the organization
- Identify 3-5 potential champions based on hypotheses above
- Research their LinkedIn, recent posts, company news
- Find mutual connections for warm introductions

**Week 2**: Multi-thread outreach
- Contact ${primaryChampion.role} with a problem-focused message
- Contact ${v && !fn ? 'the reviewers listed above' : lowerFirst(technicalInfluencer.role)} with a solution-focused message
- See who engages first → likely champion

**Week 3**: Validate and align
- Confirm champion's pain matches your value prop
- Understand their buying process
- Map the decision-making unit together

---

## Champion Enablement Hypothesis

Once you identify your champion, they'll need:

1. **Internal Business Case**: ROI data to share with ${economicBuyer.role}
2. **Technical Validation**: Proof points for ${v && !fn ? 'the reviewers above' : lowerFirst(technicalInfluencer.role)}
3. **Competitive Comparison**: Why not alternatives (status quo, competitors)
4. **Risk Mitigation**: Implementation plan, support structure, success metrics

**Next Step**: Use \`Map Alternatives\` to analyze competitive landscape

${SUGGESTED}
`;
        }
    },
    // ---------------------------------------------------------------------------
    // Tool 3: Map Alternatives
    // ---------------------------------------------------------------------------
    impact_map_alternatives: {
        description: "Helps you decide what buyers compare you with, and where you can lead. You give your product and its category, plus optional competitors, their weaknesses and your strengths. You get one card for each competitor you name, the status quo and doing nothing, where you can lead and discovery questions, with your sector's questions and objections. It uses only what you give and says what would sharpen the map. Read-only for business data. It needs no sign-in and stores no inputs or outputs. Hosted usage metadata is recorded. Missing required fields or invalid values return an error naming what to supply or correct. Use this instead of competitive_intel when you need positioning against competitors, the current approach and doing nothing.",
        inputSchema: {
            type: 'object',
            properties: {
                your_product: {
                    type: 'string',
                    description: "What your product does. Format is text. For example, \"invoice review service\"."
                },
                category: {
                    type: 'string',
                    description: "Your product category (e.g., \"cloud security monitoring\", \"last-mile delivery software\"). Format is text."
                },
                competitors: {
                    type: 'array',
                    items: { type: 'string', description: "Format is text. For example, \"the current manual review process\"." },
                    description: "List of competitor names, and the status-quo options your buyers use (for example \"spreadsheets\"). A description in brackets after a name is kept. Format is a JSON array."
                },
                competitor_weaknesses: {
                    type: 'string',
                    description: "Known competitor weaknesses or customer complaints, one per line or separated by semicolons. A weakness that names a competitor is shown on its card. Format is text. For example, \"handoffs require manual reconciliation\"."
                },
                your_strengths: {
                    type: 'string',
                    description: "What you do better than competitors, one per line or separated by semicolons. Format is text. For example, \"checks invoice exceptions before approval\"."
                }
            },
            required: ['your_product', 'category']
        },
        execute: (args) => {
            // Run 22 rewrite: one part per alternative you named, each weakness set against the strength that answers it, the status quo of your own kind of business,
            // and no competitor, strength or fact that you did not give. What is missing is named once, at the end.
            const competitorsGiven = !!(args.competitors && args.competitors.filter((c) => c && c.trim()).length);
            const named = competitorsGiven ? args.competitors.filter((c) => c && c.trim()).map((c) => c.trim()) : [];
            const weaknessItems0 = splitWeaknesses(args.competitor_weaknesses);
            const statedStrengths = splitItems(args.your_strengths);
            const heldStrengths = statedStrengths.filter(x => (0, text_signals_ts_1.claimRisk)(x).hold || (0, text_signals_ts_1.claimOwnerConflict)(x, named, args.your_product) || weaknessItems0.some(w => w.toLowerCase().replace(/[.!]+$/, '') === x.toLowerCase().replace(/[.!]+$/, '')));
            const strengthItems = statedStrengths.filter(x => !heldStrengths.includes(x));
            const rc = readContext(undefined, { core: [args.category, args.your_product], later: [args.your_strengths], context: [args.competitor_weaknesses] });
            const v = rc.v;
            const lz = lensOf(v, args.your_product, args.category, args.competitor_weaknesses);
            const nsw = (t) => (rc.model === 'saas' || rc.model === null ? t : (0, rw_impact_ts_1.noSeatWords)(t));
            const vendors = named.filter((c) => !STATUS_QUO.test(nameOf(c)) && nameOf(c).toLowerCase() !== 'status quo');
            const statusQuo = named.filter((c) => !vendors.includes(c));
            // A weakness typed as two clauses ("A, and B") is split in two when each half belongs to a different alternative by meaning.
            const altOf = (t) => { let b = null; let bn = 1; let tie = false; for (const c of named) {
                const n = (0, rw_impact_ts_1.linkScore)(t, c);
                if (n > bn) {
                    b = c;
                    bn = n;
                    tie = false;
                }
                else if (n === bn && n > 1)
                    tie = true;
            } return tie ? null : b; };
            const weaknessItems = weaknessItems0.flatMap((w) => { const h = w.split(/,\s+and\s+(?=\S)/); if (named.length > 1 && h.length === 2 && h.every((x) => x.trim().split(/\s+/).length >= 4)) {
                const a = altOf(h[0]), b = altOf(h[1]);
                if (a && b && a !== b)
                    return h.map((x) => x.trim());
            } return [w]; });
            // A weakness is shown on the card of the alternative it names. One that shares at least two content words with an alternative's description belongs there too;
            // the rest are listed once under "Weaknesses you gave" and never hung on an alternative they do not describe.
            const matched = new Map();
            // Taken by position, so a weakness typed twice stays two items (the layout never depends on the typed words).
            const used = new Set();
            for (const c of named) {
                const key = nameOf(c).toLowerCase();
                const leadKey = c.split(/\s*(?:\(|:|—|–|\s-\s)/)[0].trim().toLowerCase();
                const hitIdx = key.length >= 3 ? weaknessItems.map((w, i) => (w.toLowerCase().includes(key) || (leadKey.length >= 3 && w.toLowerCase().includes(leadKey)) ? i : -1)).filter((i) => i >= 0) : [];
                if (hitIdx.length) {
                    matched.set(c, hitIdx.map((i) => weaknessItems[i]));
                    hitIdx.forEach((i) => used.add(i));
                }
            }
            // A weakness about doing the work by hand fits the one status-quo option you listed, when you listed exactly one.
            const sqOnly = named.filter((c) => STATUS_QUO.test(nameOf(c)) && !/^do(?:ing)? nothing$/i.test(nameOf(c)));
            if (sqOnly.length === 1)
                for (const [wi, w] of weaknessItems.entries())
                    if (!used.has(wi) && /\b(?:by hand|spreadsheets?|in-house|paper|excel)\b/i.test(w)) {
                        matched.set(sqOnly[0], [...(matched.get(sqOnly[0]) || []), w]);
                        used.add(wi);
                    }
            // Run 22 round 2: a weakness belongs to an alternative only when it shares meaning with it (at least two specific words, or one meaning pair), and to one alternative alone;
            // with exactly one alternative given, every weakness is about it.
            for (const [wi, w] of weaknessItems.entries()) {
                if (used.has(wi))
                    continue;
                if (named.length === 1) {
                    matched.set(named[0], [...(matched.get(named[0]) || []), w]);
                    used.add(wi);
                    continue;
                }
                let best = null;
                let bestN = 1;
                let tie = false;
                for (const c of named) {
                    const n = (0, rw_impact_ts_1.linkScore)(w, c);
                    if (n > bestN) {
                        best = c;
                        bestN = n;
                        tie = false;
                    }
                    else if (n === bestN && n > 1)
                        tie = true;
                }
                if (tie)
                    best = null;
                if (best) {
                    matched.set(best, [...(matched.get(best) || []), w]);
                    used.add(wi);
                }
            }
            const untied = weaknessItems.filter((_w, i) => !used.has(i));
            const nameLike = (c) => /^[A-Z0-9]/.test(nameOf(c)) && nameOf(c).split(/\s+/).length <= 4;
            const describedOnly = vendors.length > 0 && !vendors.some(nameLike);
            const sParts = (0, rw_impact_ts_1.splitStrengths)(strengthItems);
            const descriptor = (c) => { if (!nameLike(c))
                return ''; const m = c.match(/\(([^)]*)\)/); return m ? m[1].trim() : ''; };
            const head = (c) => {
                if (nameLike(c))
                    return nameOf(c);
                const pre = nameOf(c).split(/:\s/)[0]; // "the old model: one firm writes the strategy ..." is headed "the old model"
                if (pre !== nameOf(c) && pre.split(/\s+/).length >= 2 && pre.split(/\s+/).length <= 6)
                    return pre;
                return (nameOf(c).split(/\s+/).length <= 9 && nameOf(c).length <= 70 || nameOf(c).split(/\s+/).length <= 14 && nameOf(c).length <= 100 && PARTICIPLE_FOR.test(nameOf(c)) && !/[,;:]/.test(nameOf(c))) ? nameOf(c) : (0, rw_impact_ts_1.tidyLabel)(labelOf(c));
            };
            // Run 22 round 2: the lead against an alternative is the part of your own product description (and, where one fits, the strength) that answers what you said about it;
            // an unrelated strength is never set against an alternative. A part or strength qualifies only when it shares meaning with the weakness or the description.
            const pParts = (0, rw_impact_ts_1.productParts)(args.your_product);
            const factFree = sParts.filter((x) => !(0, rw_impact_ts_1.isCompanyFact)(x));
            const x_long = (x) => x.split(/\s+/).length > 12;
            const best = (pool, target, min = 2) => {
                const scored = pool.map((x) => ({ x, n: (0, rw_impact_ts_1.linkScore)(x, target) })).filter((r) => r.n >= (x_long(r.x) ? min + 1 : min)).sort((a, b) => b.n - a.n);
                return scored.slice(0, 3).map((r) => r.x);
            };
            const answerFor = (w) => best(factFree, w)[0] || null;
            const leadFor = (c) => {
                const w = matched.get(c) || [];
                const target = `${w.join(' ')} ${nameLike(c) ? descriptor(c) : c}`;
                const parts = best(pParts, target);
                const strong = best(factFree, target)[0];
                const what = w.length ? `the weakness you reported (${q((0, rw_impact_ts_1.clip)(w[0], 90))})` : `what you described (${q((0, rw_impact_ts_1.clip)(nameLike(c) ? descriptor(c) || nameOf(c) : c, 90))})`;
                if (parts.length)
                    return `your own product text names ${(0, rw_impact_ts_1.joinAnd)(parts.map((x) => q((0, rw_impact_ts_1.clip)(x, 110))))}, which is a lexical match for ${what}; this is a hypothesis, not a supported comparison${strong ? `; your strength ${q((0, rw_impact_ts_1.clip)(strong, 110))} is another seller claim to test` : ''}`;
                if (strong)
                    return `your strength ${q((0, rw_impact_ts_1.clip)(strong, 110))} (your words) is a hypothesis to test against ${what}`;
                return '';
            };
            // One neutral question per card, built from the weakness (or the alternative) and from a sector measure that shares its meaning.
            const askFor = (c) => {
                const w = matched.get(c) || [];
                const text = w.length ? w.join(' ') : c;
                const meas = lz.metrics.find((m) => (0, rw_impact_ts_1.linkScore)(m, text) >= 1);
                if (w.length)
                    return `Does ${q((0, rw_impact_ts_1.clip)(w[0], 90))} describe what you see today, and what does it cost you${meas ? ` in ${meas}` : ''}?`;
                if (nameLike(c))
                    return `What made you choose ${nameOf(c)}, and what would make you look at an alternative?`;
                return `How do you handle ${q((0, rw_impact_ts_1.clip)(nameOf(c), 90))} today, and what does it cost you${meas ? ` in ${meas}` : ''}?`;
            };
            const card = (c, i, kind) => {
                const w = matched.get(c) || [];
                const d = descriptor(c);
                const who = kind === 'status'
                    ? `a way your buyers cope today, in your words: ${q(nameLike(c) ? nameOf(c) : (0, rw_impact_ts_1.clip)(c, 240))}`
                    : `${d ? q(d) : !nameLike(c) ? `the description ${q((0, rw_impact_ts_1.clip)(c, 240))}, which is not a company name` : 'only the name'}`;
                const ld = leadFor(c);
                return `
### Against ${head(c)}
**${nameLike(c) ? nameOf(c) : head(c)}**${d ? ` (${d})` : ''}
- What you told us about them: ${who}
${w.length ? `- Weaknesses you reported:\n${w.map((x) => `  - ${x}`).join('\n')}\n` : ''}${ld ? `- Where you can lead: ${ld}\n` : ''}- A neutral question to ask a buyer about them: ${askFor(c)}`;
            };
            const weakBlock = untied.length ? `\n**Weaknesses you gave** (about the alternatives as a group, not tied to one of them; test each with buyers, they are your notes and not verified facts):\n${list(untied)}\n` : '';
            const defaults = statusQuoDefaults(v, rc.model);
            const prodName = (0, rw_impact_ts_1.brandName)(args.your_product, (0, rw_impact_ts_1.plainName)(args.your_product, runningName(args.your_product.replace(/\s*\([^)]*\)/g, '').trim()))) || 'Your product';
            const linkedStrengths = factFree.filter((x) => weaknessItems.some((w) => answerFor(w) === x));
            const partWeak = weaknessItems.filter((w) => best(pParts, w).length);
            const inShort = `${prodName} is mapped against ${vendors.length ? `${vendors.length} ${describedOnly ? 'alternative' : 'competitor'}${vendors.length > 1 ? 's' : ''} you ${describedOnly ? 'described' : 'named'}` : 'no named competitor (you gave none)'}${statusQuo.length ? ` and ${statusQuo.length} way${statusQuo.length > 1 ? 's' : ''} your buyers cope without a vendor` : ''}. ${weaknessItems.length ? `You reported ${weaknessItems.length} weakness${weaknessItems.length > 1 ? 'es' : ''}: ${weaknessItems.length - untied.length} tied to a single alternative${untied.length ? ` and ${untied.length} about the group` : ''}; ${partWeak.length ? `your own product text has lexical matches for ${partWeak.length === weaknessItems.length ? 'all of them' : `${partWeak.length} of them`}` : 'your product text has no lexical match'}${linkedStrengths.length ? ` and ${linkedStrengths.length} of your strengths ${linkedStrengths.length === 1 ? 'is a claim' : 'are claims'} to test` : ''}.` : 'You reported no weaknesses, so each part asks the buyer instead.'}${strengthItems.length ? '' : ' You gave no strengths, so only your product text is used as a lead.'}${competitorsGiven ? '' : ' Because you gave no competitors, the answer below maps the usual alternatives for a seller like you and names no rival.'}`;
            const missing = [];
            if (!competitorsGiven)
                missing.push({ give: 'competitors (the rivals and the status-quo options your buyers use)', changes: 'the whole answer, which would get one part per alternative' });
            if (!weaknessItems.length)
                missing.push({ give: 'competitor weaknesses (what buyers complain about)', changes: 'each part, which now has no weakness to test' });
            if (!strengthItems.length)
                missing.push({ give: 'your_strengths', changes: 'the "Where you can lead" lines, which now rest on your product text alone' });
            const sharpen = (0, rw_impact_ts_1.sharpenLine)(missing);
            const dq = [
                '"What have you tried before to solve this?"',
                '"What other solutions are you evaluating?"',
                ...(vendors.length ? vendors.slice(0, 2).map((c) => (nameLike(c) ? `"What would make you choose ${nameOf(c)} over us?"` : `"What keeps you with ${head(c)} today, and what would make you change?"`)) : ['"What would make you choose a competitor over us?"']),
                '"What didn\'t work about your previous approach?"',
                '"What\'s missing from solutions you\'ve seen?"',
            ];
            const unlinked = factFree.filter((x) => !linkedStrengths.includes(x));
            const facts = sParts.filter(rw_impact_ts_1.isCompanyFact);
            const testQ = (st) => { const m = lz.metrics.find((x) => (0, rw_impact_ts_1.linkScore)(x, st) >= 1); return m ? `How do you measure ${m} today, and what does a miss cost you?` : `Does ${q((0, rw_impact_ts_1.clip)(st.replace(/\s*\([^)]*\)\s*$/, ''), 110))} matter when you choose a supplier, and who checks it?`; };
            const ownerOf = (w) => named.find((c) => (matched.get(c) || []).includes(w)) || '';
            const weakLines = weaknessItems.map((w) => {
                const parts = best(pParts, `${w} ${ownerOf(w)}`);
                const st = best(factFree, `${w} ${ownerOf(w)}`)[0] || null;
                const own = ownerOf(w);
                return `- ${q((0, rw_impact_ts_1.clip)(w, 260))} (${own ? `about ${head(own)}` : 'about the alternatives as a group'}): ${parts.length ? `your product text names ${(0, rw_impact_ts_1.joinAnd)(parts.map((x) => q((0, rw_impact_ts_1.clip)(x, 110))))}${st ? `; your strength ${q((0, rw_impact_ts_1.clip)(st, 260))} (your words) is another seller claim to test` : ''}` : st ? `your strength ${q((0, rw_impact_ts_1.clip)(st, 260))} (your words) is a lexical match to test` : 'no matched claim was supplied; collect comparable evidence'}`;
            });
            const pairLines = [
                ...(weakLines.length ? ['\n**Weaknesses you gave and lexical matches to test** (your notes, to test with buyers; not verified facts):', ...weakLines] : []),
                ...(unlinked.length ? ['\n**Other strengths: comparison unconfirmed** (each needs a question that tests it):', ...unlinked.map((x) => `- ${x}: to test it, ask buyers: ${testQ(x)}`)] : []),
                ...(facts.length ? ['\n**Company facts, not reasons to choose you** (keep them for credibility):', ...facts.map((x) => `- ${x}`)] : []),
            ];
            const sectorPart = v ? `\n${nsw(sectorBlock(v, lz.fn ? ['committee', 'objections'] : ['vocabulary', 'committee', 'objections', 'discovery'], 'Sector view'))}${lz.fn ? `\n${teamBlock(lz.fn, v)}` : ''}\n` : '';
            const comparisonRows = named.map(c => {
                const their = (args.competitor_weaknesses || '').split('\n').filter(line => line.toLowerCase().includes(nameOf(c).toLowerCase())).join('; ') || (matched.get(c) || []).join('; ');
                const ours = args.your_strengths || '';
                const criterion = (text) => text.match(/(?:Criterion|Comparison measure):\s*([^;\n.]+)/i)?.[1]?.trim() || '';
                const source = (text) => text.match(/https?\\*:\/\/[^\s;)]+/i)?.[0] || '';
                const oc = criterion(ours), tc = criterion(their);
                const ready = !!oc && oc.toLowerCase() === tc.toLowerCase() && !!source(ours) && !!source(their);
                return `| ${head(c)} | ${oc || tc || 'Unknown; agree a buyer criterion'} | ${source(ours) || 'Unknown'} | ${source(their) || 'Unknown'} | ${ready ? 'Comparable sources supplied; verify their content before concluding' : 'Hypothesis only; comparison not established'} | On ${oc || tc || 'the buyer criterion'}, what does each option do on the same task, and which source supports each answer? |`;
            }).join('\n');
            return `# Competitive Landscape Analysis

## Comparison evidence before conclusions
Lexical matches identify questions to test. They do not prove that a weakness is answered. Each option needs the same criterion and a linked source; supplied links still require content verification.

| Alternative | Criterion | Your source | Alternative source | Status | Buyer comparison question |
| --- | --- | --- | --- | --- | --- |
${comparisonRows}

${heldStrengths.length ? `**Statements held, not a strength of your product:**\n${list(heldStrengths)}\nConfirm whose capability each statement describes and supply evidence before using it as your advantage.\n` : ''}
## In short

${inShort}

## Market Context
**Your Product**: ${args.your_product}
**Category**: ${args.category}
**Analyzed Competitors**: ${competitorsGiven ? named.join(', ') : 'none given'}
${rc.line}

---

## Where you can lead
${pairLines.length ? `${pairLines.join('\n')}\n` : '\nNo weaknesses or strengths were given, so nothing is set against anything yet.\n'}${v && lz.metrics.length ? `\nBuyers in ${lz.fn ? `${fnTeam(lz.fn)}` : v.name} compare alternatives on these measures: ${lz.metrics.slice(0, 4).join(', ')}. Ask them how each alternative does on these, and lead only where you can show proof of the shape this sector trusts: ${lz.proof}\n` : ''}
---

## ${describedOnly ? 'Alternatives You Described (no company names were given)' : 'Direct Competitors (Same Solution, Same Problem)'}

The weaknesses and strengths in this answer are your own notes, to test with buyers; none of them is a verified fact, and nothing about a competitor was looked up.
${describedOnly ? '\nThese are alternatives described in words, not named vendors. Add the names of the products your buyers compare you with to `competitors` for parts that carry real names.\n' : ''}${vendors.length ? vendors.map((c, i) => card(c, i, 'vendor')).join('\n') : '\nNo named competitor was given, so no rival is described here. The status quo below is the alternative every deal faces.'}

---

## Status Quo (Current Manual/DIY Approach)
${statusQuo.length ? `\n**What your buyers use today** (in your words):\n${statusQuo.map((c, i) => card(c, i, 'status')).join('\n')}\n` : `\n**What they may be doing instead** (common patterns for this kind of seller; check them with buyers):\n${list(defaults)}\n`}
${v ? `Buyers in this sector often say: ${v.objections.slice(0, 2).map((o) => `"${o.objection}"`).join(' and ')}. The status quo persists while changing costs more effort or budget than the problem costs today, so put the cost of the current approach in the buyer's own figures${lz.metrics.length ? ` (${lz.metrics.slice(0, 3).join(', ')})` : ''} and tie the change to a dated event such as a renewal, an audit, a season or a target.` : "The status quo persists while changing costs more effort or budget than the problem costs today, so put the cost of the current approach in the buyer's own figures and tie the change to a dated event such as a renewal, an audit, a season or a target."}

### Against Do Nothing
Not buying is the alternative every deal faces: it wins when the problem does not yet cost the buyer enough to act. Ask what it costs in the buyer's own figures${lz.metrics.length ? `, for example ${lz.metrics.slice(0, 2).join(' or ')}` : ''}, and what changes if it grows next year.

---

## Discovery Questions for Competitive Intel

Ask prospects these questions to understand their competitive context:

${numbered(dq)}
${sectorPart}${sharpen ? `\n---\n\n## To sharpen this\n\n${sharpen}\n` : ''}
**Next Step**: Use \`Pinpoint Value\` to articulate your unique differentiation
`;
        }
    },
    // ---------------------------------------------------------------------------
    // Tool 4: Pinpoint Unique Value
    // ---------------------------------------------------------------------------
    impact_pinpoint_value: {
        description: "Helps you decide what you can claim that buyers will believe. You give your target customer, the main outcome they get and what you do that others do not, plus optional product name, category, customer results and business model. You get value statements in three versions, a value matrix for your own figures, proof points ranked from customer results to social proof, versions for different audiences and channels, and questions to test the value. Read-only for business data. It needs no sign-in and stores no inputs or outputs. Hosted usage metadata is recorded. Missing required fields or invalid values return an error naming what to supply or correct. Use this instead of impact_craft_message when you need outcome and proof statements before writing the core message.",
        inputSchema: {
            type: 'object',
            properties: {
                product_name: {
                    type: 'string',
                    description: "Your product/company name. Format is text. For example, \"invoice review service\"."
                },
                category: {
                    type: 'string',
                    description: "Product category. Format is text. For example, \"manufacturing\"."
                },
                target_customer: {
                    type: 'string',
                    description: "Who you serve (e.g., \"cloud security leads at mid-size fintech companies\"). Format is text."
                },
                key_outcome: {
                    type: 'string',
                    description: "The main result customers achieve. Format is text. For example, \"resolve invoice exceptions before month-end\"."
                },
                unique_capability: {
                    type: 'string',
                    description: "What you do that others cannot/don't. Format is text. For example, \"checks invoice exceptions before approval\"."
                },
                customer_metrics: {
                    type: 'string',
                    description: "Any customer results data (e.g., \"critical exposures down 70% in one quarter; audit preparation from 3 weeks to 4 days\"). Format is text."
                },
                business_model: {
                    type: 'string',
                    enum: verticals_ts_3.BUSINESS_MODELS,
                    description: "How you sell (saas, services, connectivity, transactions, marketplace, hardware_software or investment). Used to choose proof types; read from your inputs when not given. Format is text using one of the listed labels. For example, \"saas\"."
                }
            },
            required: ['target_customer', 'key_outcome', 'unique_capability']
        },
        execute: (args) => {
            // Run 22 rewrite: a finished value proposition built from the user's own words. Every input is used where it matters, in whole sentences; a supplied result goes to
            // the proof tier it belongs to with its own label; nothing is invented; what is missing is named once, at the end.
            const named = (args.product_name || '').trim();
            const P = (0, rw_impact_ts_1.plainName)(named, runningName(named.replace(/\s*\([^)]*\)/g, ''))) || 'our product';
            const evidenceReview = (0, value_evidence_ts_1.pinpointEvidenceReview)(args, P);
            if (evidenceReview)
                return evidenceReview;
            const catTyped = (args.category || '').trim();
            const validProductType = (0, value_evidence_ts_1.readsAsProductType)(catTyped);
            const categoryNotice = catTyped && !validProductType ? '**Product type missing:** the supplied category is a problem, activity or technology. Supply the kind of product or service before using it as a category statement.\n' : '';
            const catSource = catTyped ? (validProductType ? catTyped : 'product') : 'solution';
            // In a sentence the category is its leading noun phrase ("predictive cybersecurity: attack path intelligence ..." reads "predictive cybersecurity").
            const catPlain = noNotes(catSource).split(/\s*[:;]\s*/)[0] || catSource;
            const category = (0, rw_impact_ts_1.categoryNoun)(catPlain);
            const quotedCat = /^[“"‘']/.test(catPlain);
            const catMid = quotedCat ? category : mid(category);
            const catPlainMid = quotedCat ? catPlain : mid(catPlain);
            const catRest = noNotes(catSource).split(/\s*[:;]\s*/).slice(1).join('; ');
            const ctx = readContext(args.business_model, { core: [args.category], later: [args.unique_capability], names: [args.product_name], context: [args.key_outcome], buyer: [args.target_customer] });
            const v = ctx.v;
            const notes = { ...MODEL_NOTES[ctx.model || 'unknown'], commercial: /Business model: not stated/.test(ctx.line) ? MODEL_NOTES.unknown.commercial : MODEL_NOTES[ctx.model || 'unknown'].commercial };
            const lz = lensWithBuyer(v, args.target_customer, args.category, args.key_outcome, args.unique_capability);
            const com = v ? committeeParts(v) : null;
            // A role read from the sector's committee sentence is used only when it reads as a role (a sentence with a colon or a full stop is not one).
            const signer = (lz.fn ? lz.fn.buyer : com ? (0, rw_impact_ts_1.roleOk)(com.signer) : '') || 'the budget owner';
            const champion = lz.fn ? lz.fn.champion : headOf(lz.team) || (com ? (0, rw_impact_ts_1.roleOk)(com.champion) : '');
            const rv0 = !lz.fn && com && com.reviewers.length ? com.reviewers[0] : null;
            const evaluator = lz.fn ? lz.fn.tech : rv0 ? (0, rw_impact_ts_1.roleOk)(rv0.role) : '';
            const evaluatorChecks = rv0 && (0, rw_impact_ts_1.roleOk)(rv0.role) && rv0.what && !/[.:]/.test(rv0.what) ? `In this sector, ${rv0.role} ${rv0.does} ${rv0.what}.` : '';
            // The audience: the full clause once, a short form inside sentences. A count after a semicolon ("; more than 9,000 teams use it") is a fact for the proof tiers.
            const target = args.target_customer.trim();
            const audFull = noNotes(target);
            const extraFact = (target.match(/\s*[;:]\s*((?:more than|over|about)?\s*[\d,]+\+?\s.*)$/i) || [])[1] || '';
            const aud = mid(audFull.length <= 90 ? audFull : shortAudience(target));
            const sa0 = shortAudience(audFull.length > LONG_AT ? audFull : shortText(audFull));
            const rest0 = audFull.toLowerCase().startsWith(sa0.toLowerCase()) ? audFull.slice(sa0.length).trim() : '';
            const saBad = /\.\.\./.test(sa0) || !audFull.toLowerCase().startsWith(sa0.toLowerCase().slice(0, 10)) || /^(?:and|or)\b/i.test(rest0);
            const aItems = (0, rw_impact_ts_1.topLevel)(audFull).map((x) => x.trim()).filter(Boolean);
            // a short audience that is not the start of the typed one ("large online") is replaced by the typed audience's lead words, or by its first one or two list items
            const saLead = saBad ? ((/^(?:and|or)\b/i.test(rest0) ? null : (0, rw_impact_ts_1.leadAud)(audFull)) || (aItems.length >= 2 && aItems.slice(0, 2).every((x) => x.split(/\s+/).length <= 3) ? `${aItems[0]} and ${aItems[1]}` : aItems[0] && aItems[0].split(/\s+/).length <= 6 ? aItems[0] : audFull.split(/\s+/).slice(0, 5).join(' '))) : '';
            const sa = saBad && saLead ? mid(saLead) : sa0;
            // The outcome as one grammatical clause (the first two results inside the statements, all of them in the matrix); a text that is not a plain result is quoted.
            const oc = (0, rw_impact_ts_1.outcomeItems)(args.key_outcome, RW_KIT);
            const outLeadItems = (0, rw_impact_ts_1.leadItems)(oc.items, 260, 2).map((x) => (0, rw_impact_ts_1.clip)(x, 260));
            // the source label of the outcome stays beside a figure; a claim with no figure carries it in the matrix only (no "(page words)" tag inside a draft line)
            const lab = oc.label && /\d/.test(outLeadItems.join(' ')) ? ` ${oc.label}` : '';
            const outcomeKit = { ...RW_KIT, kindOf: pinpointOutcomeKind };
            const outLead = (0, rw_impact_ts_1.outcomeClause)(outLeadItems.map(pinpointOutcome), outcomeKit) ?? `achieve this: ${q((0, rw_impact_ts_1.clip)(clean(args.key_outcome), FRAME_AT))}`;
            const outFirst = (0, rw_impact_ts_1.outcomeClause)(outLeadItems.slice(0, 1).map(pinpointOutcome), outcomeKit) ?? outLead;
            // The capability: a short text stands whole; a long list gives its first items and "and more" (the evaluator part lists all of it).
            const capText = clean(args.unique_capability);
            const capItems = (0, rw_impact_ts_1.topLevel)(capText);
            const capLong = capText.length > 220 && capItems.length >= 2;
            const capLeadList = capLong ? (0, rw_impact_ts_1.leadItems)(capItems, 150, 4) : capItems;
            const capLead = capLong ? `${capLeadList.join(capLeadList.some((x) => /,/.test(x)) ? '; ' : ', ')}${capLeadList.length < capItems.length ? ' and more' : ''}` : (capText.length > 220 ? (0, rw_impact_ts_1.clip)(capText, 200) : capText);
            const capShown = capLong ? capLeadList : [capText.length > 220 ? (0, rw_impact_ts_1.clip)(capText, 200) : capText];
            const capSentence = pinpointThirdCapability(capLead) ? `${P} ${lowerFirst(capLead)}` : diffSentence(P, capLead);
            const onlyWith = (d) => { const k = kindOf(d); const t = lowerFirst(clean(d)); if (isNamedClause(clean(d)))
                return `where ${clean(d)}`; return k === 'third' || pinpointThirdCapability(d) ? `that ${t}` : k === 'base' ? `that can ${t}` : `with ${t}`; };
            // The supplied results, placed by what each one is.
            const metricItems = splitItems(args.customer_metrics || '').filter((text) => !statesAbsence(text) || /\d/.test(text));
            const given = metricItems.map((text) => ({ text, ...(0, rw_impact_ts_1.classifyProof)(text) }));
            if (extraFact && !given.some((g) => (extraFact.match(/\d[\d,.]*/g) || []).every((n) => g.text.includes(n))))
                given.push({ text: extraFact.replace(/(?:\\?[.!])+$/, ''), ...(0, rw_impact_ts_1.classifyProof)(extraFact) });
            const heldProof = given.filter(g => g.held);
            const isAvoidedCost = (t) => /\b(?:avoids?|avoided|saves the cost of|instead of paying|would otherwise cost|illustrative)\b/i.test(t);
            const tier = (n, kinds) => given.filter((g) => !g.held && g.tier === n && (!kinds || kinds.includes(g.kind)));
            const avoidedCosts = given.filter((g) => !g.held && isAvoidedCost(g.text));
            const results = tier(1).filter((r) => !isAvoidedCost(r.text));
            const cite = (results.find((r) => r.text.length <= 180) || { text: '' }).text;
            // The value matrix: the measures the user's own inputs already speak to, each next to what they say; a measure with nothing behind it is not an empty row.
            const evidence = [...given.filter(g => !g.held).map((g) => ({ text: g.text, label: '' })), ...oc.items.map((x) => ({ text: x, label: oc.label }))];
            const cell = (s) => s.replace(/\|/g, '/').replace(/\s+/g, ' ').trim();
            const measures = rankMeasures(lz.metrics, `${args.key_outcome} ${args.customer_metrics || ''}`, args.unique_capability);
            const rows = [];
            const bare = [];
            const shownFor = new Set();
            for (const m of measures) {
                const ms = contentStems(m);
                const need = Math.min(2, ms.size);
                const hits = evidence.filter((e) => (need > 0 && [...contentStems(e.text)].filter((x) => ms.has(x)).length >= need) || ([...contentStems(e.text)].some((x) => ms.has(x)) && rw_impact_ts_1.MEASURE_LINKS.some(([mr, er]) => mr.test(m) && er.test(e.text))));
                const key = hits.map((h) => h.text).join('|');
                if (hits.length && shownFor.has(key))
                    continue;
                shownFor.add(key);
                if (hits.length)
                    rows.push(`| ${m} | ${cell(hits.slice(0, 2).map((h) => clean(h.text) + (h.label ? ` ${h.label}` : '')).join('; '))} | ${hits.some((h) => h.label) ? 'with the label you gave' : 'your inputs'} |`);
                else
                    bare.push(m);
            }
            // A result that shares no word with a measure of the trade keeps its own row, instead of standing beside a measure it does not speak to.
            const joined = [...shownFor].join('|');
            const loose = evidence.filter((e) => !e.label && given.some((g) => g.text === e.text) && !joined.includes(e.text) && clean(e.text).toLowerCase() !== clean(args.key_outcome).toLowerCase());
            rows.unshift(...loose.slice(0, 3).map((e) => `| Result you supplied | ${cell(clean(e.text))} | your inputs |`));
            const matrix = [`| Your stated outcome | ${cell(clean(args.key_outcome))}${oc.label && !/\(/.test(args.key_outcome) ? ` ${oc.label}` : ''} | your key outcome |`, ...rows.slice(0, 6)].join('\n');
            const matrixNote = v && bare.length ? `\nOther measures that ${lz.fn ? `${fnTeam(lz.fn)} watches` : `buyers in ${v.name} watch`}, where your inputs give no figure yet: ${bare.slice(0, 5).join(', ')}. Add the ones your best customers can show before and after.` : '';
            const hero = (() => {
                let text = '';
                for (const it of oc.items) {
                    const sc = shortClause(clean(it), 11, true);
                    if (sc && sc.split(/\s+/).length >= 3 && !DANGLING_PREPOSITION.test(sc)) {
                        text = sc;
                        break;
                    }
                }
                if (!text) {
                    const whole = pinpointWholeHero(oc.items[0] || args.key_outcome);
                    return whole ? `${capFirst(whole)}. Built for ${sa}.` : `MISSING: no safe clause break within 24 words. Add a complete outcome of 24 words or fewer.`;
                }
                return `${capFirst(text)}. Built for ${sa}.`;
            })();
            const heroLabel = oc.label && /\d/.test(hero) ? ` ${oc.label}` : '';
            const cta = (0, rw_impact_ts_1.ctaNoun)(callsToAction(v, ctx.model)[0]);
            const tailMissing = [];
            if (!named)
                tailMissing.push({ give: 'product_name', changes: 'every statement, which now says "our product"' });
            if (!catTyped || !validProductType)
                tailMissing.push({ give: 'category (a product type)', changes: 'the category wording and the sector read, which now rest on the other inputs' });
            if (!metricItems.length)
                tailMissing.push({ give: 'customer metrics (one real customer result with its source)', changes: 'Tier 1 and the matrix, which quote no customer result today' });
            if (!args.business_model && (!ctx.model || /assumed/.test(ctx.line)))
                tailMissing.push({ give: 'business_model', changes: 'the commercial next step; it remains conditional until you state how you charge' });
            tailMissing.push({ give: "the buyer's current pain and a payback period from your best customers", changes: 'the economic buyer statement, which has no payback figure to cite' });
            const sharpen = (0, rw_impact_ts_1.sharpenLine)(tailMissing);
            const objections = v ? `\n**Objections to prepare for** (the pattern of a good answer, from the sector notes):\n${v.objections.map((o) => `- "${o.objection}"${ctx.model === 'saas' || ctx.model === null || !verticals_ts_3.SAAS_ONLY.test(o.response) ? `: ${o.response}` : ''}`).join('\n')}\n` : '';
            const sectorPart0 = v ? `\n${sectorBlock(v, lz.fn ? [] : ['vocabulary', 'committee'], 'Sector view')}${lz.fn ? `\n- **Who usually buys:** ${lz.fn.buyer} signs; ${lz.fn.champion} champions; ${lz.fn.tech} check the fit.\n${teamBlock(lz.fn, v)}` : ''}\n${objections}` : '';
            const sectorPart = ctx.model === 'saas' || ctx.model === null ? sectorPart0 : (0, rw_impact_ts_1.noSeatWords)(sectorPart0);
            const longAud = audFull.length > LONG_AT;
            return `# Value Proposition${named ? `: ${named.length <= 60 ? named : P}` : ' Analysis'}

${longAud ? `**Who this is for:** ${audFull}.` : `**Who this is for:** ${capFirst(audFull)}.`}${catTyped ? ` ${capFirst(P)} is ${aOrAn(catMid)} ${catMid}.${catRest ? ` It covers ${catRest}.` : ''}` : ''}
${ctx.line}
${categoryNotice}

---

## Value Statements

These drafts use your supplied outcome and capability without claiming exclusivity. Confirm comparison evidence before adding an exclusive claim.

### Version 1 (Category-focused)
> **${P}** is ${aOrAn(catMid)} ${catMid} ${onlyWith(capLead)}. It helps ${aud} ${outLead}${lab}.

### Version 2 (Outcome-focused)
> We help **${aud}** ${outLead}${lab}. ${capFirst(capSentence)}.

### Version 3 (Capability-focused)
> ${capFirst(capSentence)}, so ${aud} can ${outLead}${lab}.

---

## Value Quantification Matrix

This tool adds no figure of its own. The first row is your outcome; the other rows are the measures ${v ? `${lz.fn ? `${fnTeam(lz.fn)} already watches` : `buyers in ${v.name} already watch`}` : 'your inputs speak to'} that your inputs already answer. At each customer, measure the same thing before and after, from the customer's own data, and name the period.

| What to measure | What your inputs say | Where it comes from |
|-----------------|----------------------|---------------------|
${matrix}
${matrixNote}

---

## Proof Point Framework

### Tier 1: Customer Results (Strongest)
${heldProof.length ? `**Adverse or unconfirmed evidence held:** Do not cite these statements as positive results. Sentence read: ${heldProof.map(p => p.text).join("; ")}.\n\n` : ''}
${results.length ? `Results you supplied (supplied by you: use one only if it is real and you can show it): ${inl(results.map((r) => r.text))}` : `You supplied no customer result, so none is quoted in this answer. The strongest proof for ${P} is one named customer with a before and after on ${measures[0] ? measures[0] : 'the result your outcome names'}, from the customer's own data and with the period named.`}${avoidedCosts.length ? `\nCost avoided, as you stated it (a claim to prove with the buyer's own figures, not a customer result): ${inl(avoidedCosts.map((r) => r.text))}` : ''}

**Proof collection questions** (ask your existing customers):
1. "What measure improved most after working with ${named ? P : 'us'}?"
2. "How much time does your team save, and on what?"
3. "What would you have had to spend to achieve this otherwise?"
4. "What was the payback period?"
${v ? `\n**What a good proof point looks like in ${v.name}:** ${lz.proof}\n` : ''}
### Tier 2: Third-Party Validation
${tier(2).length ? `Recognition you supplied (supplied by you: use it only as worded and sourced): ${inl(tier(2).map((r) => r.text))}\n\n` : ''}${tier(2).length ? 'Also worth collecting' : 'To collect'}: ${lc1(notes.proofTiers[0])}.

### Tier 3: Technical or Operational Proof
- ${notes.proofTiers[1]}${capShown.length && !capShown.some((x) => /^(?:[“"])/.test(x)) ? `\n- For the technical evaluator, line up evidence for the first claims in your capability list: ${capShown.join(capShown.some((x) => /,/.test(x)) ? '; ' : ', ')}.` : ''}

### Tier 4: Social Proof
${tier(4).length ? `Scale and voices you supplied (supplied by you: keep the label you gave): ${inl(tier(4).map((r) => r.text))}\n\n` : ''}${tier(4).length ? 'Also worth collecting' : 'To collect'}: ${lc1(notes.proofTiers[2])}.

---

## Value Statement Variations

### For Different Audiences

**For the champion (${champion || sa}):**
> "${capFirst(P)} helps you ${outLead}${lab}."

**For the economic buyer (${signer}):**
> "${capFirst(P)} helps ${aud} ${outLead}${lab}.${cite ? ` A result to cite: ${clean(cite)}.` : ''}"

The ${signer === 'the budget owner' ? 'budget owner' : signer} will weigh ${notes.commercial}; have an answer ready for each.

**For the technical evaluator${evaluator ? ` (${evaluator}${evaluator === champion ? ', who also champion it' : ''})` : ''}:**${evaluatorChecks ? `\n${evaluatorChecks}` : ''}
> "${capFirst(P)}: ${capText}."

### For Different Channels

**Website Hero** (one line):
> "${hero}"${heroLabel}

**LinkedIn Post** (Hook):
> "${capFirst(sa)}: what would it change if you could ${outFirst}${oc.label && /\d/.test(outFirst) ? ` ${oc.label}` : ''}? Here is how: ${capFirst(capSentence)}."

**Cold Email** (Value prop):
> "Hello, we help ${aud} ${outLead}${lab}.${cite ? ` For example: ${clean(cite)}.` : ''} Would ${cta} be useful?"

**Sales Deck** (Slide title):
> "${capFirst(catMid)} for ${sa}"

---

## Value Validation Questions

Before finalizing, validate with prospects:

1. **Clarity**: "After hearing this, what do you think we do?"
2. **Relevance**: "How important is this result to you right now?"
3. **Differentiation**: "Have you heard anything like this from other vendors?"
4. **Believability**: "What would you need to see to believe this?"
${sectorPart}
${sharpen ? `---\n\n## To sharpen this\n\n${sharpen}\n` : ''}
**Next Step**: Use \`Anchor Market\` to select your beachhead market segment
`;
        }
    },
    // ---------------------------------------------------------------------------
    // Tool 5: Anchor in Right Market
    // ---------------------------------------------------------------------------
    impact_anchor_market: {
        description: "Helps you decide which market segment to win first. You give what your product does and the segments you are weighing, plus optional customers, pain, deal size and company counts. You get a beachhead choice: your segments ranked from your own customers, pain and deal size when you give all three (the answer says which method it used), otherwise scored on keywords in their names; a TAM, SAM and SOM calculation from only the figures you give; a three year expansion path and an ICP hypothesis for the chosen segment. It never chooses a segment you did not name. Read-only for business data. It needs no sign-in and stores no inputs or outputs. Hosted usage metadata is recorded. Missing required fields or invalid values return an error naming what to supply or correct. Use this instead of tam_sam_som_calculator when you need to choose among supplied market segments before sizing the chosen one.",
        inputSchema: {
            type: 'object',
            properties: {
                product_description: {
                    type: 'string',
                    description: "What your product does. Format is text. For example, \"checks invoice exceptions before approval\"."
                },
                potential_segments: {
                    type: 'array',
                    items: { type: 'string', description: "Format is text. For example, \"weekly invoice exception review\"." },
                    description: "The market segments you are weighing, in your own words (for example Mid-market fintech, Enterprise banks, Small retail chains). Needed for a recommendation: without segments no segment is chosen, and the answer explains how to find yours. Format is a JSON array."
                },
                current_customers: {
                    type: 'string',
                    description: "Description of your current/best customers. With customer pain and average deal size it ranks the segments (the answer says which method it used); without them it is shown only and the keyword presets score the segments. Format is text. For example, \"manufacturers with 200 to 500 employees\"."
                },
                customer_pain: {
                    type: 'string',
                    description: "The problem your best customers describe, in their words. With current customers and average deal size it ranks the segments from your own inputs; without them the keyword presets are used. Format is text. For example, \"invoice exceptions delay month-end close\"."
                },
                average_deal_size: {
                    type: 'string',
                    description: "Your annual contract value (ACV) as one amount (e.g., \"$50,000\", \"$50K\" or \"$1.5M\"); a range is refused. Format is text."
                },
                sales_cycle: {
                    type: 'string',
                    description: "Typical sales cycle length. Shown in the output; not used in the scoring. Format is text. For example, \"60 days\"."
                },
                company_counts: {
                    type: 'string',
                    description: "How many companies you could sell to in each segment, one per line or separated by semicolons (for example \"Mid-market fintech: 3,200; Enterprise banks: 600\"). A single number is read as the count for the recommended segment. Needed for market sizing. Format is text."
                },
                percent_matching_icp: {
                    type: 'number',
                    exclusiveMinimum: 0,
                    maximum: 100,
                    description: "The percent of those companies that match your ideal customer profile (for example 25). Needed for SAM. Format is a JSON number."
                },
                year_one_share_percent: {
                    type: 'number',
                    exclusiveMinimum: 0,
                    maximum: 100,
                    description: "The share of the matching companies you expect to win in year one, in percent (for example 1). Needed for SOM. Format is a JSON number."
                }
            },
            required: ['product_description']
        },
        execute: (args) => {
            // An empty list is treated like no list. A segment listed twice is scored once (backlog B15-L2).
            const segGiven = !!(args.potential_segments && args.potential_segments.filter((s) => s && s.trim()).length);
            // 27 Oct 2026 (owner): with no segments the tool used to score three example segments and recommend one, for example
            // "Mid-market SaaS (50-500 employees)" for a logistics product. It never chooses a segment or vertical it was not given:
            // without segments it recommends nothing and explains how to find candidate segments from the user's own inputs.
            if (!segGiven) {
                const prodText0 = args.product_description.trim().length <= 400 ? args.product_description.trim() : (0, rw_impact_ts_1.clip)(args.product_description, 300);
                const cc0 = (args.current_customers || '').trim();
                const pain0 = (args.customer_pain || '').trim();
                const acv0 = (args.average_deal_size || '').trim();
                const cycle0 = (args.sales_cycle || '').trim();
                const ctx0 = readContext(undefined, { core: [args.product_description], buyer: [] });
                const sharpen0 = (0, rw_impact_ts_1.sharpenLine)([
                    { give: 'potential segments (two to four segments you are weighing, in your own words)', changes: 'the whole answer: your segments are scored and one is recommended' },
                    ...(cc0 ? [] : [{ give: 'current_customers', changes: 'step 1 below, and with customer pain and average deal size the ranking of your segments' }]),
                    ...(pain0 ? [] : [{ give: 'customer_pain', changes: 'step 2 below, and the Pain Intensity score of your segments' }]),
                    ...(acv0 ? [] : [{ give: 'average_deal_size', changes: 'step 3 below, and the market sizing once segments are named' }]),
                ]);
                return `# Beachhead Market Selection

## In short

No segment is recommended: you named no market segments, and this tool does not choose a segment or a vertical for you. Name the two to four segments you are weighing in potential segments and run it again; the steps below show how to find them from your own customers.

## Market Context

**Product**: ${prodText0}
**Average Deal Size**: ${(0, anchor_sizing_ts_1.readAmount)(acv0).label || 'not given'}
**Sales Cycle**: ${cycle0 || 'not given'}
**Segments**: not given, so nothing is scored or recommended.
${ctx0.line}

---

## How to find your candidate segments

1. **Start from your own customers.** ${cc0 ? `You describe them as ${q((0, rw_impact_ts_1.clip)(cc0, 200))}. Group them by industry, company size and the role that bought; each group that holds two or more of your customers is a candidate segment.` : 'List your best customers and group them by industry, company size and the role that bought; each group that holds two or more of them is a candidate segment.'}
2. **Follow the pain.** ${pain0 ? `Your customers describe the problem as ${q((0, rw_impact_ts_1.clip)(pain0, 200))}. Note which kinds of company raise it first, without being prompted.` : 'Note which kinds of company raise the problem your product solves first, without being prompted.'}
3. **Check who can pay.** A segment qualifies only if its buyers can approve ${acv0 ? acv0 : 'your price'}${cycle0 ? ` within a cycle of about ${cycle0}` : ''}.
4. **Check who you can reach.** Keep the segments where you already have a channel, a partner or a referral.

Write each candidate in your own words, naming its industry and company size, and list them in potential segments.

## How your segments will be scored

Once you name them, each segment is scored 1 to 5 on Pain Intensity, Budget Availability, Accessibility, Reference Value and Competition, and the highest total is recommended. When you also give current customers, customer pain and average deal size, the scores come from your own inputs; otherwise from keywords in the segment names, and the answer says which method it used.

## Market sizing

TAM, SAM and SOM are calculated per segment, so none is calculated here. With segments named, company counts (one line per segment), average deal size, percent matching icp and year one share percent give the figures, using only the numbers you supply.
${sharpen0 ? `\n---\n\n## To sharpen this\n\n${sharpen0}\n` : ''}`;
            }
            const rawSegments = args.potential_segments.filter((s) => s && s.trim());
            const seen = new Set();
            const segments = [];
            const dropped = [];
            for (const s of rawSegments) {
                const k = s.trim().toLowerCase().replace(/\s+/g, ' ');
                if (seen.has(k))
                    dropped.push(s.trim());
                else {
                    seen.add(k);
                    segments.push(s);
                }
            }
            const acvGiven = (args.average_deal_size || '').trim();
            const cycleGiven = (args.sales_cycle || '').trim();
            const acvRead = (0, anchor_sizing_ts_1.readAcv)(acvGiven);
            const acvNumber = acvRead.value;
            const { full, compact } = formatMoney(acvRead.prefix, acvNumber);
            const ctx = readContext(undefined, { core: [args.product_description], buyer: segments });
            const v = ctx.v;
            // Run 21c, owner decision D94: when the user gives all three of their own customers, the pain their customers describe and a deal size (and a list of segments),
            // the segments are ranked from those; otherwise the keyword presets below are used exactly as before. The answer names the method.
            const ccText0 = (args.current_customers || '').trim();
            const painText = (args.customer_pain || '').trim();
            const ownMethod = segGiven && !!ccText0 && !!painText && !!acvNumber;
            const missingForOwn = [!segGiven ? 'potential segments' : '', !ccText0 ? 'current customers' : '', !painText ? 'customer pain' : '', !acvNumber ? (acvGiven ? 'an annual deal size' : 'average deal size') : ''].filter(Boolean);
            const stemsOf = (t) => contentStems(t);
            const ccStems0 = stemsOf(ccText0), painStems = stemsOf(painText);
            const shared = (seg, stems) => [...stemsOf(seg.replace(/\([^)]*\)/g, ''))].filter((x) => stems.has(x));
            const byShared = (n) => (n <= 0 ? 1 : n === 1 ? 3 : n === 2 ? 4 : 5);
            // Market value per segment from the user's own counts and deal size, for the budget criterion (needs counts for at least two segments).
            // Buyer fault fix (25 Nov 2026): counts reach a segment only from the buyer's own words (src/anchor-sizing.ts); a total is never one segment's count.
            const allocation = (0, anchor_sizing_ts_1.allocateCounts)(args.company_counts, segments);
            const tamOf = (seg) => { const n = allocation.named.get(seg); return n !== undefined && acvNumber ? n * acvNumber : null; };
            const tamList = segments.map(tamOf).filter((x) => x !== null);
            const maxTam = tamList.length >= 2 ? Math.max(...tamList) : 0;
            // Segment scores: keyword presets, unchanged (a segment with none of the keywords gets the middle score).
            const segmentScores = segments.map((segment) => {
                if (ownMethod) {
                    const rc = shared(segment, ccStems0).filter(w => (0, text_signals_ts_3.hasSignal)(ccText0, new RegExp('\\b' + w + '\\w*', 'i'))), pn = shared(segment, painStems).filter(w => (0, text_signals_ts_3.hasSignal)(painText, new RegExp('\\b' + w + '\\w*', 'i'))), tm = tamOf(segment);
                    const scoresOwn = {
                        pain: byShared(pn.length), budget: maxTam && tm !== null ? Math.max(1, Math.min(5, Math.round(1 + 4 * tm / maxTam))) : 3,
                        access: 3, reference: byShared(rc.length), competition: 3
                    };
                    return { name: segment, keyword: false, kw: '', ...scoresOwn, total: scoresOwn.pain + scoresOwn.budget + scoresOwn.access + scoresOwn.reference + scoresOwn.competition,
                        ownPain: pn, ownRef: rc, ownTam: tm };
                }
                const segmentLower = segment.toLowerCase();
                let scores = {
                    pain: 3,
                    budget: 3,
                    access: 3,
                    reference: 3,
                    competition: 3
                };
                if ((0, text_signals_ts_3.signal)(segment, 'enterprise').state === 'affirmed') {
                    scores = { pain: 4, budget: 5, access: 2, reference: 5, competition: 2 };
                }
                else if ((0, text_signals_ts_3.signal)(segment, 'midmarket').state === 'affirmed') {
                    scores = { pain: 5, budget: 4, access: 4, reference: 4, competition: 3 };
                }
                else if ((0, text_signals_ts_3.signal)(segment, 'small').state === 'affirmed') {
                    scores = { pain: 4, budget: 2, access: 5, reference: 2, competition: 4 };
                }
                else if ((0, text_signals_ts_3.hasSignal)(segment, /\b(?:saas|tech|technology|software vendors)\b/i)) {
                    scores = { pain: 5, budget: 4, access: 4, reference: 5, competition: 3 };
                }
                else if ((0, text_signals_ts_3.signal)(segment, 'finance').state === 'affirmed') {
                    scores = { pain: 4, budget: 5, access: 3, reference: 4, competition: 2 };
                }
                // Whether a keyword set the scores (a segment with none gets the middle score on every criterion).
                const preset = ['enterprise', 'midmarket', 'small'].find(k => (0, text_signals_ts_3.signal)(segment, k).state === 'affirmed');
                const kwMatch = preset ? [preset] : (0, text_signals_ts_3.hasSignal)(segment, /\b(?:saas|tech|technology|software vendors)\b/i) ? ['tech'] : (0, text_signals_ts_3.signal)(segment, 'finance').state === 'affirmed' ? ['finance'] : null;
                const keyword = !!kwMatch;
                return {
                    name: segment,
                    keyword,
                    kw: kwMatch ? kwMatch[0] : 'fact was not clear; no preset fired',
                    ...scores,
                    total: scores.pain + scores.budget + scores.access + scores.reference + scores.competition,
                    ownPain: [], ownRef: [], ownTam: null
                };
            });
            // Sort by total score (stable: the first-listed segment stays first on a tie)
            segmentScores.sort((a, b) => b.total - a.total);
            const beachhead = segmentScores[0];
            // Market sizing uses only the user's own figures (problem 5 and 6 of the real-world test).
            const countText = (args.company_counts || '').trim();
            const unreadable = countText ? countText.split(/\n|;/).map((x) => x.trim()).filter((x) => x && !/\d/.test(x)) : [];
            const countFor = (name) => allocation.named.get(name) ?? (name === beachhead.name ? allocation.recommendedOnly : null);
            const beachCount = countFor(beachhead.name);
            const pct = typeof args.percent_matching_icp === 'number' ? args.percent_matching_icp : null;
            const share = typeof args.year_one_share_percent === 'number' ? args.year_one_share_percent : null;
            const tam = beachCount !== null && acvNumber ? beachCount * acvNumber : null;
            const sam = tam !== null && pct !== null ? tam * pct / 100 : null;
            const som = sam !== null && share !== null ? sam * share / 100 : null;
            const customers = beachCount !== null && pct !== null && share !== null ? Math.round(beachCount * (pct / 100) * (share / 100) * 1e6) / 1e6 : null;
            const customersText = (n) => Number.isInteger(n) ? `${n.toLocaleString('en-US')} customers` : n < 1 ? 'less than 1 customer' : `about ${n >= 10 ? Math.round(n).toLocaleString('en-US') : (Math.round(n * 10) / 10)} customers`;
            const needs = [];
            if (beachCount === null)
                needs.push(allocation.named.size ? `company counts for ${beachhead.name} (you gave counts, but none for this segment: add "${beachhead.name}: <number>")` : `company counts (for example "${beachhead.name}: 3,200")`);
            if (!acvNumber)
                needs.push(acvGiven ? 'one annual deal size' : 'average deal size');
            if (pct === null)
                needs.push('percent matching icp (for example 25)');
            if (share === null)
                needs.push('year one share percent (for example 1)');
            // Labels only: a segment the user did not supply is an example.
            const segEx = segGiven ? '' : ` ${EXAMPLE}`;
            // A tie at the top is said plainly; the first-listed segment stays first (stable sort), no score changes.
            const tied = segmentScores.filter((s) => s.total === beachhead.total);
            // Every segment has the same total: the scores choose nothing, and the answer says so instead of crowning the first-listed one.
            const allTied = tied.length === segmentScores.length && segmentScores.length > 1;
            const tieLine = tied.length > 1
                ? `\nTie: ${tied.length === 2 ? 'both segments have' : `${tied.length} segments have`} the same total score (${beachhead.total}/25)${ownMethod ? ', because no segment shares a word with your customers or your pain and no counts separate them' : beachhead.keyword ? '' : ', the preset middle score, because no affirmative preset category was established'}. The scores cannot choose between them, and ${beachhead.name} is shown first only because you listed it first: choose using your own data.\n`
                : '';
            const segLine = segGiven ? '' : '\nExample segment: replace with your own.\n';
            const acvShown = acvGiven ? `${acvGiven}${/\bACV\b/i.test(acvGiven) ? '' : ' ACV'}` : 'your price';
            const c = v ? committeeParts(v) : null;
            // Run 22 rewrite: from here down the answer is a finished analysis. The scores, the presets and the sizing arithmetic are unchanged (D80, D94); what is new is a plain
            // verdict first, the user's own inputs used segment by segment, and one closing list of what is missing.
            const prodName = (0, rw_impact_ts_1.brandName)(args.product_description, (0, rw_impact_ts_1.plainName)(args.product_description, runningName(args.product_description.replace(/\s*\([^)]*\)/g, '').trim()))) || 'your product';
            const prodText = args.product_description.trim().length <= 400 ? args.product_description.trim() : (0, rw_impact_ts_1.clip)(args.product_description, 300);
            const ccText = (args.current_customers || '').trim();
            const ccStems = contentStems(ccText);
            const overlap = (seg) => [...contentStems(seg.replace(/\([^)]*\)/g, ''))].filter((x) => ccStems.has(x) && !['team', 'teams', 'compa', 'custo', 'buyer', 'firms'].includes(x) && (0, text_signals_ts_3.hasSignal)(ccText, new RegExp('\\b' + x + '\\w*', 'i')));
            const prodStems = contentStems(args.product_description);
            const prodShare = (seg) => [...contentStems(seg.replace(/\([^)]*\)/g, ''))].filter((x) => prodStems.has(x));
            // The words behind a shared stem, as the segment name spells them ("retai" is the stem of "retail").
            const real = (seg, stems) => [...new Set((seg.toLowerCase().match(/[a-z]{4,}/g) || []).filter((w) => stems.includes(w.slice(0, 5))))];
            const matchedSegs = segmentScores.map((x) => ({ x, hit: overlap(x.name) })).filter((m) => m.hit.length).sort((a, b) => b.hit.length - a.hit.length);
            const secondView = ccText
                ? matchedSegs.length
                    ? `**Second view (from your current customers; it is a reading of words and does not change the scores below).** These segments share words with the customers you described, strongest first: ${matchedSegs.map((m) => `${m.x.name} (shares "${real(m.x.name, m.hit).join('", "')}")`).join('; ')}. The segment where your customers already are is the strongest candidate for a first beachhead.`
                    : `**Second view.** None of the segment names shares a word with the customers you described. Say which segment each of your customers belongs to, and the segment with the most customers is your strongest candidate.`
                : 'No current customers were given, so no segment can be tied to where your customers already are, and the scores below are only a keyword match.';
            const dealWord = acvGiven ? acvGiven : 'your price';
            const nSeg = segmentScores.length;
            const topShares = beachhead.ownRef.length || beachhead.ownPain.length
                ? `, because its name shares ${[beachhead.ownRef.length ? `"${real(beachhead.name, beachhead.ownRef).join('", "')}" with your customers` : '', beachhead.ownPain.length ? `"${real(beachhead.name, beachhead.ownPain).join('", "')}" with your pain` : ''].filter(Boolean).join(' and ')}`
                : '';
            const nsw = (t) => (ctx.model === 'saas' || ctx.model === null ? t : (0, rw_impact_ts_1.noSeatWords)(t));
            const oneFact = ` Two or three facts per segment, from the sector notes and your own deal size and cycle, would break it for this product; the one that helps most is which of these segments already buys from you (current customers)${painText ? '' : ', or where buyers raise your problem first (customer pain)'}.`;
            const inShort = ownMethod
                ? (allTied
                    ? `None of your ${nSeg} segment names shares a word with your customers or your pain, so the scores built from them tie and choose nothing for ${prodName}. Use the checks below to choose.`
                    : `${beachhead.name} comes first for ${prodName}${topShares}: your ${nSeg} segments were ranked from your own customers, pain and deal size.${tied.length > 1 ? ` ${tied.map((t) => t.name).join(' and ')} tie for the top score, and ${beachhead.name} is shown first only because you listed it first.` : ''} The match is by words, so ask three buyers in ${tied.length > 1 ? 'those segments' : beachhead.name} which problem they raise first before you commit.`)
                : (tied.length > 1
                    ? `The keyword presets cannot separate ${tied.length === nSeg ? `any of your ${nSeg} segments` : `the top ${tied.length} segments (${tied.map((t) => t.name).join(', ')})`}, so nothing here chooses a beachhead for ${prodName}; ${missingForOwn.join(' and ')} ${missingForOwn.length > 1 ? 'were' : 'was'} not given. Choose with the segment-by-segment facts below.${oneFact}`
                    : `${capFirst(beachhead.name)} ${beachhead.keyword ? `comes first under the keyword presets because its description is read as the preset category "${beachhead.kw}"` : `has the middle score because no affirmative preset category was established from its description`}: the presets do not use your deal size${acvGiven ? ` of ${acvGiven}` : ''}${cycleGiven ? `, your sales cycle of ${cycleGiven}` : ''} or anything known about your market (${missingForOwn.join(' and ')} ${missingForOwn.length > 1 ? 'were' : 'was'} not given). Treat ${beachhead.name} as the segment to test first for ${prodName}.${oneFact}`);
            const askQ = (i) => nsw(v && v.discovery.length ? v.discovery[i % v.discovery.length] : 'Which problem do you raise first, and what have you tried before?');
            const prodParts = (0, rw_impact_ts_1.productParts)(args.product_description);
            const named = prodParts.slice(1); // the parts named after the lead description (platforms, modules, products)
            const comm = v ? committeeParts(v) : null;
            const typeSeen = new Map();
            const usedObjections = new Set(), usedMeasures = new Set(), usedKinds = new Map();
            const perSegment = segmentScores.map((s) => {
                const cshare = overlap(s.name);
                const fit = (0, rw_impact_ts_1.segmentFit)(s.name, prodParts);
                const type = (0, rw_impact_ts_1.segmentType)(s.name);
                const order = typeSeen.get(type) || 0;
                typeSeen.set(type, order + 1);
                const facts = (0, rw_impact_ts_1.segmentFacts)({
                    seg: s.name, deal: acvGiven.replace(/\s*\([^)]*\)\s*$/, ''), cycle: cycleGiven.replace(/\s*\([^)]*\)\s*$/, ''), signer: comm ? (0, rw_impact_ts_1.roleOk)(comm.signer) : '', motion: v ? nsw(v.salesMotion) : '',
                    objections: v ? v.objections.map((o) => ({ objection: nsw(o.objection), response: nsw(o.response) })) : [], metrics: v ? v.metrics : [], parts: named, fit, usedObjections, usedMeasures, usedKinds,
                }, order);
                return `**${s.name}** (${ownMethod ? `${s.total} of 25 from your own inputs` : s.keyword ? `${s.total} of 25 from the preset category "${s.kw}"` : `${s.total} of 25, no affirmative preset category`}).${cshare.length ? ` Your customers share "${real(s.name, cshare).join('", "')}" with it.` : ''} Find out ${facts.map((f, k) => `(${k + 1}) ${f}`).join('; ')}.`;
            }).join('\n\n');
            // The product fit: which segments the parts of the product text sit closest to (words only; it never changes a score).
            const fitOrder = segmentScores.map((x) => ({ x, fit: (0, rw_impact_ts_1.segmentFit)(x.name, prodParts) })).filter((r) => r.fit.length).sort((a, b) => b.fit.length - a.fit.length);
            const fitTop = fitOrder.filter((r) => r.fit.length === (fitOrder[0] ? fitOrder[0].fit.length : 0)).slice(0, 3);
            const presetFirst = tied.length === 1 ? beachhead.name : '';
            const productFit = fitTop.length
                ? `**Product fit.** The parts of your product text sit closest to ${(0, rw_impact_ts_1.joinAnd)(fitTop.map((r) => `${r.x.name} (${(0, rw_impact_ts_1.joinAnd)(r.fit.map((p) => q((0, rw_impact_ts_1.partLabel)(p))))})`))}; this is a reading of words, not a score. ${presetFirst ? (fitTop.some((r) => r.x.name === presetFirst) ? `That agrees with the presets, which put ${presetFirst} first.` : `This differs from the presets, which put ${presetFirst} first, so weigh the presets less.`) : 'The presets give no order here, so start the checks with these segments.'}`
                : `**Product fit.** No part of your product text sits close to a segment name by its words, so the facts below carry the decision.${named.filter(rw_impact_ts_1.isNamedPart).length >= 2 ? ` Your description names ${(0, rw_impact_ts_1.joinAnd)(named.filter(rw_impact_ts_1.isNamedPart).slice(0, 5).map((x) => q((0, rw_impact_ts_1.clip)(x, 70))))}; ask each segment which of them it wants first.` : ''}`;
            const overlapNotes = (0, rw_impact_ts_1.segmentOverlap)(segmentScores.map((x) => x.name));
            const howToDecideKeyword = `## ${ownMethod ? 'How the segments were ranked' : 'How to decide'}, from your own inputs

What you gave: deal size ${acvGiven || 'not given'}, sales cycle ${cycleGiven || 'not given'}, current customers ${ccText ? `(${q((0, rw_impact_ts_1.clip)(ccText, 200))})` : 'not given'}${ownMethod ? ` and customer pain (${q((0, rw_impact_ts_1.clip)(painText, 200))}). The scores below are built from your customers, your pain and your deal size (see "Method used" above), not from keywords in the segment names; check them with these:` : '. The keyword scores below do not use any of these, so use them first:'}

- ${secondView}
- ${productFit}
- **Deal size and cycle.** ${acvGiven || cycleGiven ? `A deal of ${acvGiven || 'your size'}${cycleGiven ? ` with a cycle of ${cycleGiven}` : ''} needs, in each segment, a buyer who can approve that amount and a team that can run a process of that length. Check that for each segment before you rank it.` : 'Each segment must have a buyer who can approve your price and a team that can run a process of your sales length. Check that for each segment before you rank it.'}
- **Strongest pain.** ${painText ? `Your customers describe it as ${q((0, rw_impact_ts_1.clip)(painText, 200))}. Ask three buyers in each segment whether they raise that first; the segment where it is raised unprompted comes first.` : 'Ask three buyers in each segment which problem they raise first; the segment where it is raised unprompted comes first.'}${overlapNotes.length ? `\n- **Overlap.** ${overlapNotes.join(' ')}` : ''}

### Segment by segment

${perSegment}

---

`;
            const howToDecide = howToDecideKeyword;
            const sharpenItems = [];
            if (!segGiven)
                sharpenItems.push({ give: 'potential_segments', changes: 'the whole answer, which now scores three example segments' });
            if (!ccText0)
                sharpenItems.push({ give: 'current_customers', changes: 'the ranking, which would follow where your best customers already are' });
            if (!painText)
                sharpenItems.push({ give: 'customer_pain', changes: 'the ranking, which would follow the problem your customers describe; with current customers and average deal size it replaces the keyword presets' });
            if (!acvNumber)
                sharpenItems.push({ give: acvGiven ? 'average_deal_size as one annual amount' : 'average_deal_size', changes: 'the deal-fit checks and the sizing, which now say "your price"' });
            if (!cycleGiven)
                sharpenItems.push({ give: 'sales_cycle', changes: 'the deal-fit checks, which cannot name how long a decision may take' });
            if (beachCount === null)
                sharpenItems.push({ give: allocation.named.size ? `company counts for ${beachhead.name} (a line written as "${beachhead.name}: " followed by the number)` : 'company counts, one line per segment', changes: 'the sizing, which cannot yet count companies' + (ownMethod ? ' and the budget score' : '') });
            if (pct === null)
                sharpenItems.push({ give: 'percent_matching_icp', changes: 'SAM, which cannot be calculated yet' });
            if (share === null)
                sharpenItems.push({ give: 'year_one_share_percent', changes: 'SOM and the Year 1 customer goal' });
            const sharpen = (0, rw_impact_ts_1.sharpenLine)(sharpenItems);
            return `# Beachhead Market Selection

## In short

${inShort}${segGiven ? '' : ' You gave no segments, so the segments below are examples.'}

## Market Context

**Product**: ${prodText}
**Average Deal Size**: ${acvRead.label || 'not given'}
**Sales Cycle**: ${cycleGiven || 'not given'}
**Method used: ${ownMethod ? 'ranked from your own customers, pain and deal size' : `keyword presets (not given: ${missingForOwn.join(', ')}; with potential segments, current customers, customer pain and average deal size the segments are ranked from your own inputs instead)`}.**
${dropped.length ? `**Segments listed twice**: ${dropped.map((d) => `"${d}"`).join(', ')} was listed more than once and is scored once (duplicate dropped).\n` : ''}${ctx.line}

---

${howToDecide}## Segment Scoring Matrix

### Scoring Criteria (1-5 scale)
- **Pain Intensity**: How urgent is the problem?
- **Budget Availability**: Can they pay your price?
- **Accessibility**: Can you reach them?
- **Reference Value**: Will they help you expand?
- **Competition**: Is the segment less contested?

### Segment Scores

${ownMethod ? `These scores are built from your own inputs, not from keywords: Pain Intensity from the words each segment name shares with your customer pain (none 1, one word 3, two 4, three or more 5), Reference Value from the words it shares with your current customers (same scale), and Budget Availability from your company counts times your deal size when you gave counts for at least two segments (the largest market value 5, the others in proportion), otherwise the middle score 3. Accessibility and Competition are the middle score 3 for every segment, because your inputs say nothing about them. Your sales cycle is shown for context; it does not change the scores or the market sizes.` : `These scores are presets, not research on your market: each segment is scored from keywords in its name (enterprise, mid-market, SMB, small, SaaS, tech, finance), and a segment with none of these keywords gets the middle score on every criterion.${segGiven ? '' : ' You supplied no segments, so the segments are examples too.'} Your current customers and sales cycle are shown for context; they do not change the scores or the market sizes.`}
${EXAMPLES}
| Segment | Pain | Budget | Access | Reference | Competition | **TOTAL** |
|---------|------|--------|--------|-----------|-------------|-----------|
${segmentScores.map((s, i) => `| ${i === 0 && !allTied ? '**' + s.name + '** (beachhead)' : s.name} | ${s.pain} | ${s.budget} | ${s.access} | ${s.reference} | ${s.competition} | **${s.total}** |`).join('\n')}

---

## ${allTied ? `No segment is chosen by the scores: ${tied.length} segments tie` : `Recommended Beachhead: ${beachhead.name}`}
${tieLine}${!ownMethod && tied.length === 1 && beachhead.keyword ? `\nRead this as the highest keyword match only: ${beachhead.name} scores highest because its description is read as the preset category "${beachhead.kw}", not because of anything known about your market. Score each segment yourself with your own data before you commit.\n` : ''}
**What decided each score:** ${segmentScores.map((x) => ownMethod ? `${x.name}: ${x.ownRef.length ? `shares "${real(x.name, x.ownRef).join('", "')}" with your customers` : 'shares no word with your customers'}; ${x.ownPain.length ? `shares "${real(x.name, x.ownPain).join('", "')}" with your pain` : 'shares no word with your pain'}; ${x.ownTam !== null && maxTam ? `market value ${full(x.ownTam)} from your counts and deal size` : 'budget at the middle score (no counts for two segments)'}` : `${x.name}: ${x.keyword ? `preset category "${x.kw}", read from "${x.name}"` : 'no affirmative preset category, so the middle score'}`).join('; ')}.

${`### ${tied.length > 1 ? 'What would break the tie' : 'Before you trust this ranking'}

${ownMethod ? 'The ranking uses the words your segment names share with your customers and your pain, so name the segment in your own words where you can.' : 'The scores come from words in the segment names, so settle the ranking with these checks:'}
1. **Which segment already holds your own customers?** The segment where your customers already are is the strongest candidate for a first beachhead.
2. **Where is the strongest pain?** In which segment do buyers raise this problem first, or lose most to it? Ask three buyers in each segment.
3. **Which segment can pay ${acvGiven ? acvShown : 'your price'} and has a buyer you can reach?** The roles in the sector view below say who to look for.
4. Drop the segments that fail and keep the one or two that are left for the sizing below.

`}### How This Segment Scored

${EXAMPLES}
**${tied.length > 1 ? 'Joint highest score' : 'Highest score'} (${beachhead.total}/25)**, ${ownMethod ? 'from your own inputs' : 'from the presets'}:
- Pain Intensity ${beachhead.pain}/5 | Budget ${beachhead.budget}/5 | Accessibility ${beachhead.access}/5 | Reference Value ${beachhead.reference}/5 | Competition (less contested is higher) ${beachhead.competition}/5
${ownMethod ? `- Budget ${beachhead.budget}/5 comes from ${beachhead.ownTam !== null && maxTam ? 'your company counts times your deal size' : 'the middle score (company counts for at least two segments would score it from your own figures)'}; Accessibility and Competition are the middle score 3 because your inputs say nothing about them.` : beachhead.budget >= 4 ? `- Budget ${beachhead.budget}/5 is a preset for this keyword: check it against your own price${acvGiven ? ` (${acvShown})` : ''} before you rely on it.` : `- Budget ${beachhead.budget}/5 is a preset: ${acvGiven ? `check whether ${acvShown} fits what this segment can spend.` : 'check it against your own price.'}`}
${!ownMethod && beachhead.access <= 2 ? `- Accessibility ${beachhead.access}/5 is low in the preset: plan how you will reach these buyers (a channel, a partner or a referral).` : ''}

${v ? `${ctx.model === 'saas' || ctx.model === null ? sectorBlock(v, ['vocabulary', 'committee', 'metrics', 'proof', 'motion'], 'What to check in each segment (sector view)') : (0, rw_impact_ts_1.noSeatWords)(sectorBlock(v, ['vocabulary', 'committee', 'metrics', 'proof', 'motion'], 'What to check in each segment (sector view)'))}\n\nBefore you commit to a segment, check that the roles above exist in its companies, that they can reach your price, and that the sector's usual objections do not block the first sale.${ctx.model ? ` In a business like yours, buyers also weigh: ${/Business model: not stated/.test(ctx.line) ? MODEL_NOTES.unknown.commercial : MODEL_NOTES[ctx.model].commercial}.` : ''}\n` : ''}
---

## Market Sizing (your figures only)

This tool adds no company count, ICP share, market share or deal size of its own. TAM, SAM and SOM are calculated only from the figures you supply: company counts, average deal size, percent matching icp and year one share percent.

| Figure | Value | Source |
|--------|-------|--------|
| Companies in ${beachhead.name} | ${beachCount !== null ? beachCount.toLocaleString('en-US') : 'not supplied'} | ${beachCount !== null ? 'your company counts' : 'not supplied'} |
| Average deal size | ${acvGiven || 'not supplied'} | ${acvGiven ? 'your average deal size' : 'not supplied'} |
| % that match your ICP | ${pct !== null ? `${pctText(pct)}%` : 'not supplied'} | ${pct !== null ? 'your percent matching icp' : 'not supplied'} |
| Year 1 share | ${share !== null ? `${pctText(share)}%` : 'not supplied'} | ${share !== null ? 'your year one share percent' : 'not supplied'} |
${[pct, share].some((x) => x !== null && pctText(x) !== String(x)) ? '\n*Percentages are shown to one decimal; the sizing uses the exact figures you gave.*\n' : ''}${unreadable.length ? `\nNot read as a count (no number in it): ${unreadable.map((u) => `"${u}"`).join('; ')}.\n` : ''}${allocation.note ? `\n${allocation.note}\n` : ''}${acvRead.issue ? `\n${acvRead.issue}\n` : ''}
\`\`\`
TAM = Total potential customers × ACV
${tam !== null ? `TAM = ${beachCount.toLocaleString('en-US')} companies × ${acvGiven}\nTAM = ${full(tam)} (${compact(tam)})` : `TAM: cannot be calculated yet`}

SAM = TAM × % that match your ICP
${sam !== null ? `SAM = ${compact(tam)} × ${pctText(pct)}%\nSAM = ${full(sam)} (${compact(sam)})` : `SAM: cannot be calculated yet`}

SOM = SAM × expected market share (Year 1)
${som !== null ? `SOM = ${compact(sam)} × ${pctText(share)}%\nSOM = ${full(som)} (${compact(som)})` : `SOM: cannot be calculated yet`}
\`\`\`
${allocation.named.size > 1 && acvNumber ? `\n### TAM by segment (your counts × your deal size)\n| Segment | Companies | TAM |\n|---------|-----------|-----|\n${segmentScores.map((s) => { const n = countFor(s.name); return n === null ? null : `| ${s.name} | ${n.toLocaleString('en-US')} | ${compact(n * acvNumber)} |`; }).filter(Boolean).join('\n')}\n` : ''}
**Validation Required**: Check your counts against dated records you can inspect and customer interviews on how the segment sees the problem.\n\n${software_policy_ts_1.SOFTWARE_REFERRAL}

---

## Beachhead Expansion Path

### Year 1: ${allTied ? `Start with the segment you choose (shown here: ${beachhead.name}, the first you listed)` : `Focus on ${beachhead.name}`}
- Focus: your whole GTM effort on this segment
- Goal: ${customers !== null ? customersText(customers) + ' (your counts and percentages)' : 'the customer target comes from the sizing above once company counts, percent matching icp and year one share percent are given'}
- Revenue: ${som !== null ? `${compact(som)} (SOM, from your figures)` : 'comes from the same sizing'}

### Year 2: Adjacent Expansion
- Add: ${allTied ? 'the segment you rank next after the first one is chosen and its results are in (the scores tie, so none is ahead)' : `${segmentScores[1]?.name || 'the next highest-scoring segment'}${segmentScores[1] ? segEx : ''}`}
- Leverage: references from beachhead customers
- Goal: set it after the first beachhead results are in

### Year 3: Market Leadership
- Expand: full SAM coverage
- Position: ${allTied ? 'set it once you have chosen a first segment and have its results' : `decide it from the Year 1 and Year 2 results in ${beachhead.name}${segEx}`}

---

## ICP Hypothesis for ${beachhead.name}${allTied ? ' (the first segment you listed; the scores tie)' : ''}

Based on the beachhead selection, your ICP likely includes:

**Company Characteristics**:
- Industry: ${beachhead.name.split('(')[0].trim()}
- Size: ${(() => { const br = beachhead.name.match(/\(([^)]+)\)/)?.[1]; return br && /\d|employees|revenue|small|large|mid/i.test(br) ? `${br}${!segGiven ? ` ${EXAMPLE}` : ''}` : 'not given, so no size is assumed'; })()}
${c ? `\n**Buying Characteristics**:\n- Decision maker: ${(0, rw_impact_ts_1.roleOk)(c.signer) && (0, rw_impact_ts_1.roleOk)(c.champion) ? `${(0, rw_impact_ts_1.roleOk)(c.signer)} signs; ${(0, rw_impact_ts_1.roleOk)(c.champion)} is the likeliest champion (this sector's usual committee)` : (0, rw_impact_ts_1.roleOk)(c.signer) ? `${(0, rw_impact_ts_1.roleOk)(c.signer)} signs (this sector's usual committee; see the sector view above for the rest)` : "see the sector view above for the usual committee"}` : '\n**Buying Characteristics**:\n- Decision maker: no sector was read, so no committee is assumed'}
- Budget: ${acvGiven ? `your price is ${acvGiven}; confirm that this segment's budget holders can approve that amount` : 'no price was given, so no budget is assumed'}
- Sales cycle: ${cycleGiven || 'not given'}
- Buying trigger: ${v ? `ask your best customers what set off their purchase. In this sector: ${nsw(v.salesMotion)}` : 'ask your best customers what set off their purchase (an audit finding, a season or a competitive threat are common)'}
${sharpen ? `\n---\n\n## To sharpen this\n\n${sharpen}\n` : ''}
**Next Step**: Use \`Craft Message\` to build positioning for this beachhead
`;
        }
    },
    // ---------------------------------------------------------------------------
    // Tool 6: Craft Core Message
    // ---------------------------------------------------------------------------
    impact_craft_message: {
        description: "Helps you decide what your core message is, and how to test it. You give your target customer, the key benefit and what sets you apart, plus optional product name, customer need, category, main competitor and business model. You get a positioning statement (full and one sentence), a message hierarchy from tagline to three supporting pillars, versions for different audiences, objection handling and ways to test the message. It writes from your own words, in whole sentences. Read-only for business data. It needs no sign-in and stores no inputs or outputs. Hosted usage metadata is recorded. Missing required fields or invalid values return an error naming what to supply or correct. Use this instead of impact_translate_execution when you need the core positioning statement and message hierarchy.",
        inputSchema: {
            type: 'object',
            properties: {
                product_name: {
                    type: 'string',
                    description: "Your product name. Format is text. For example, \"invoice review service\"."
                },
                target_customer: {
                    type: 'string',
                    description: "Target customer description. Format is text. For example, \"manufacturers with 200 to 500 employees\"."
                },
                customer_need: {
                    type: 'string',
                    description: "The need they have, written as an action (for example \"lose days chasing low-risk cloud alerts\"). Format is text."
                },
                product_category: {
                    type: 'string',
                    description: "Your product category, written as a noun phrase (for example \"cloud security monitoring platform\"). Format is text."
                },
                key_benefit: {
                    type: 'string',
                    description: "Primary benefit/reason to buy. Format is text. For example, \"resolve invoice exceptions before month-end\"."
                },
                competitor: {
                    type: 'string',
                    description: "Primary alternative/competitor. Format is text. For example, \"the current manual review process\"."
                },
                differentiation: {
                    type: 'string',
                    description: "Your unique differentiation. Format is text. For example, \"checks invoice exceptions before approval\"."
                },
                business_model: {
                    type: 'string',
                    enum: verticals_ts_3.BUSINESS_MODELS,
                    description: "How you sell (saas, services, connectivity, transactions, marketplace, hardware_software or investment). Used to choose the cost and proof lines; read from your inputs when not given. Format is text using one of the listed labels. For example, \"saas\"."
                }
            },
            required: ['target_customer', 'key_benefit', 'differentiation']
        },
        execute: (args) => {
            // Run 22 rewrite: a finished positioning and message draft built from the user's own words. Every input is used where it matters, in whole sentences; a result with a
            // figure keeps its source label; nothing is invented; what is missing is named once, at the end. The helpers are in rw-impact2.ts.
            const kit = RW_KIT2;
            const fresh = (0, rw_impact2_ts_1.makeFresh)();
            const named = (args.product_name || '').trim();
            const brand = (0, rw_impact2_ts_1.brandOnly)(named);
            const P = genericProductName((brand && !isCommonWord(brand) ? brand : '') || (0, rw_impact_ts_1.plainName)(named, runningName(named.replace(/\s*\([^)]*\)/g, ''))) || 'the product');
            const PC = capFirst(P);
            const ctx = readContext(args.business_model, { core: [args.product_category], later: [args.differentiation], names: [args.product_name], context: [args.key_benefit, args.customer_need], buyer: [args.target_customer] });
            const v = ctx.v;
            const lz = lensWithBuyer(v, args.target_customer, args.product_category, args.customer_need, args.key_benefit);
            // Relevance: a sector note is used as it is when the inputs share words with it; when they share none, the note belongs to another kind of work and the user's own figures and words are used instead.
            // what the product does (category, problem, result, alternative, difference), not who buys it: the audience's words would make every measure about developers fit a developer tool
            const inputStems = (0, rw_impact2_ts_1.stemSet)(args.customer_need || '', args.product_category || '', args.key_benefit, args.competitor || '', args.differentiation);
            const relevantTo = (t, n = 1) => (0, rw_impact2_ts_1.shared)(t, inputStems) >= n;
            const fitItems = v ? [...lz.metrics, ...lz.vocab] : [];
            const weak = !!v && fitItems.length > 0 && fitItems.filter((x) => relevantTo(x)).length / fitItems.length < MISMATCH_AT;
            const metricsRel = lz.metrics.filter((x) => relevantTo(x));
            const ownMeasuresFig = (0, rw_impact2_ts_1.figureMeasures)([args.key_benefit, args.differentiation, args.target_customer]);
            // a time the pitch itself promises ("live in under 10 minutes") is a measure too, and comes first when the text gives it first
            const ownMeasures = [...(0, rw_impact2_ts_1.durationMeasures)([args.key_benefit, args.differentiation, args.target_customer]), ...ownMeasuresFig];
            const measures = !weak && metricsRel.length ? metricsRel : ownMeasures.length ? ownMeasures : lz.metrics;
            const measuresAreSector = measures === metricsRel || measures === lz.metrics;
            const proofSector0 = ctx.model && ctx.model !== 'saas' ? (0, rw_impact_ts_1.noSeatWords)(lz.proof) : lz.proof;
            const proofSector = !weak && (metricsRel.length > 0 || relevantTo(proofSector0, 2)) ? proofSector0 : '';
            // the user's own results name what is measured (two or more own measures) and no sector measure touches them: the sector's words, roles and objections are those of another field
            const ownLed = !weak && metricsRel.length === 0 && ownMeasuresFig.length >= 2;
            const allStems = (0, rw_impact2_ts_1.stemSet)(args.target_customer, args.customer_need || '', args.product_category || '', args.key_benefit, args.competitor || '', args.differentiation);
            const vocabShown = weak || ownLed ? [] : lz.vocab.filter((w) => !verticals_ts_3.SAAS_ONLY.test(w) || inputStems.has(w.toLowerCase().replace(/s$/, '').slice(0, 5)));
            const notes = { ...MODEL_NOTES[ctx.model || 'unknown'], commercial: /Business model: not stated/.test(ctx.line) ? MODEL_NOTES.unknown.commercial : MODEL_NOTES[ctx.model || 'unknown'].commercial };
            // The price basis the inputs give: a usage priced product (usage, credits, infrastructure the buyer's workloads run on) is compared on usage, not on seats.
            const pb = (0, rw_impact2_ts_1.priceBasis)([args.product_name || '', args.product_category || '', args.key_benefit, args.differentiation, args.target_customer], [args.product_name || '', args.product_category || '']);
            const usagePriced = pb.kind === 'usage' && (!ctx.model || ctx.model === 'saas');
            const usageWords = ['usage', ...pb.words.filter((w) => !/^usage/.test(w))];
            const commercial = usagePriced ? `${usageWords.length > 1 ? `${usageWords.slice(0, -1).join(', ')} and ${usageWords[usageWords.length - 1]}` : usageWords[0]}, term length and how the price grows` : notes.commercial;
            const com = v ? committeeParts(v) : null;
            const roleOk = (r) => (r && r.length <= 70 && !/[.:]/.test(r) ? r : '');
            const rv0 = !lz.fn && com && com.reviewers.length ? com.reviewers[0] : null;
            // The audience, with the notes typed inside the target text.
            const A = (0, rw_impact2_ts_1.parseAudience)(args.target_customer, kit);
            const aud = (0, rw_impact2_ts_1.audienceShort)(A.aud, kit);
            const audGlossed = A.gloss ? `${aud} (${A.gloss})` : aud;
            // The category: the leading noun phrase; a text after a colon says what the product covers; a note "(its own words: ...)" is the user's own description.
            const catTyped = (args.product_category || '').trim();
            const catNoteM = catTyped.match(/\s*\(((?:in )?its own words|the page calls[^)]*?)[:,]?\s*([^)]*)\)\s*$/i);
            const catBody = (catNoteM ? catTyped.slice(0, catNoteM.index) : catTyped).trim();
            // a category that arrives wrapped in quotes (the entry point quotes a text that looks like a chat marker, such as "System:") keeps its quotes around each part when it is split at the colon
            const catWrapped = catBody.match(/^([“"])([^]*)([”"])$/);
            const catInner = catWrapped ? catWrapped[2] : catBody;
            const catHead0 = catInner.split(/\s*:\s+/)[0] || catInner;
            const catCovers0 = catInner.split(/\s*:\s+/).slice(1).join(': ');
            const catHeadSrc = catWrapped ? (catCovers0 ? `“${catHead0}”` : catBody) : catHead0;
            const catCovers = catWrapped && catCovers0 ? `“${catCovers0}”` : catCovers0;
            // A phrase with a head noun before a participle ("Frontier AI company building voice AI ...") is a noun phrase, not a field of work.
            const catCut = catHeadSrc.split(/\s(?:building|offering|providing|delivering|developing|creating|making|selling|running|powering|helping|that|which)\s/)[0];
            const category = catHeadSrc ? (catCut !== catHeadSrc && !/^provider of/i.test((0, rw_impact_ts_1.categoryNoun)(catCut)) ? catHeadSrc : (0, rw_impact_ts_1.categoryNoun)(catHeadSrc)) : '';
            const artOf = (c) => (/^(?:the|an?)\s+\S/i.test(c) ? mid(c) : /^provider of/i.test(c) ? `a ${c}` : /^["“'‘]/.test(c) ? `a ${c}` : `${aOrAn(c)} ${mid(c)}`);
            const catPlain = category ? category.replace(/\s*\([^)]*\)\s*$/, '') : '';
            // the first sentence says what the product is in the category's own noun phrase; a bracket after it (other names, a note) is a sentence of its own, never echoed inside the first one
            const catArt = catPlain ? artOf(catPlain) : category ? artOf(category) : '';
            const catBracket = (() => {
                const m = category.match(/\(([^()]*)\)\s*$/);
                if (!m || catWrapped || catPlain === category)
                    return '';
                const lowName = `${named} ${P}`.toLowerCase();
                const parts = m[1].split(/\s*[,;]\s*/).map((x) => x.trim()).filter((x) => x && !lowName.includes(x.toLowerCase()) && x.toLowerCase() !== catPlain.toLowerCase());
                if (!parts.length)
                    return '';
                // one short phrase is another name of the product ("also called software testing"); a list or a longer note says what it covers
                if (parts.length === 1 && parts[0].split(/\s+/).length <= 5 && !hasFiniteVerb(parts[0]))
                    return `It is also called ${parts[0]}.`;
                return `It covers ${parts.length === m[1].split(/\s*[,;]\s*/).filter(Boolean).length ? clean(m[1]) : parts.join(', ')}.`;
            })();
            // The alternative.
            const hasAlt = !!(args.competitor && args.competitor.trim());
            const alt = hasAlt ? (0, rw_impact2_ts_1.parseAlternative)(args.competitor, kit) : null;
            // The benefit: a headline, results, and figures the page claims.
            const cap4 = (t) => (t.length > 420 ? (0, rw_impact_ts_1.clip)(t, 380) : t);
            const B = (0, rw_impact2_ts_1.parseBenefit)(args.key_benefit, kit);
            B.headline = cap4(B.headline);
            B.parts = B.parts.map((p) => ({ ...p, text: cap4(p.text) }));
            B.claims = B.claims.map((p) => ({ ...p, text: cap4(p.text) }));
            const lead = B.parts.length ? (0, rw_impact2_ts_1.firstParts)(B.parts, 230, 3) : [];
            const headShape = B.headline ? (0, rw_impact2_ts_1.shapeOf)(B.headline, kit) : 'np';
            const headVerb = !!B.headline && headShape === 'verb';
            const bareHead = B.headline ? (0, rw_impact2_ts_1.baseForm)(B.headline, kit) : '';
            const clauseAll = B.parts.length ? (0, rw_impact2_ts_1.resultClause)(B.parts, kit) : null;
            const clauseLead = lead.length ? (0, rw_impact2_ts_1.resultClause)(lead, kit) : null;
            const clauseOne = lead.length ? (0, rw_impact2_ts_1.resultClause)(lead.slice(0, 1), kit) : null;
            const oneBare = clean((0, rw_impact2_ts_1.partsInline)(lead.slice(0, 1))[0] || '');
            const leadOf = (t, n = 100) => (0, rw_impact2_ts_1.leadClause)(t, n) || (t.length > n ? (0, rw_impact_ts_1.clip)(t, n - 10) : t);
            const clauseShort = lead.length ? (0, rw_impact2_ts_1.resultClause)([{ text: leadOf(lead[0].text, 100), label: lead[0].label }], kit) : null;
            // What the product does, as a clause that follows "that" and as a sentence of its own.
            const npLead = !B.headline && B.parts.length && ['np', 'noun'].includes((0, rw_impact2_ts_1.shapeOf)(B.parts[0].text, kit)) && !clauseLead ? (0, rw_impact2_ts_1.partsInline)(B.parts).map((x) => clean(x)).join(', ') : '';
            // A benefit with its own subject and predicate cannot follow "get" or "can".
            const fullBenefit = B.headline ? headShape === 'clause' : B.parts.length === 1 && (0, rw_impact2_ts_1.shapeOf)(oneBare, kit) === 'clause';
            const benefitClause = fullBenefit && !args.key_benefit.includes('?') ? kit.lowerFirst(clean(B.headline || oneBare)) : '';
            const outcomeProof = /https?\\*:\/\//i.test(args.key_benefit) && (0, text_signals_ts_3.hasSignal)(args.key_benefit, /\b(?:measured|observed|customer result)\b/i);
            const hypothesisLabel = outcomeProof ? '' : 'Unproved value hypothesis: ';
            const resultThatRaw = headVerb ? `helps them ${bareHead}` : B.headline && headShape !== 'clause' ? `delivers ${kit.lowerFirst(clean(B.headline))}` : !B.headline && clauseLead ? `helps them ${clauseLead.includes(';') ? clauseOne || clauseLead : clauseLead}` : npLead ? `delivers ${kit.lowerFirst(npLead)}` : '';
            const resultThat = resultThatRaw.replace(/^delivers (have|get|ensure)\b/i, 'aims to help them $1');
            const resultOwn = benefitClause || resultThat ? '' : headShape === 'clause' && B.headline
                ? (0, rw_impact2_ts_1.sentence)(B.headline, kit) : `The result ${P} is built for: ${clean(oneBare)}.`;
            const detail = (() => {
                if (!B.parts.length || !B.headline)
                    return '';
                if (headVerb && clauseAll)
                    return `In practice, ${aud} can ${clauseAll}.`;
                return `In practice: ${(0, rw_impact2_ts_1.partsInline)(B.parts).map((x) => clean(x)).join('; ')}.`;
            })();
            const oneSentence = benefitClause ? `${PC} is built for ${aud}, so ${benefitClause}.` : headVerb ? `${PC} helps ${aud} ${bareHead}.` : B.headline && headShape !== 'clause' ? `${PC} delivers ${kit.lowerFirst(clean(B.headline))}.` : clauseShort ? `${PC} helps ${aud} ${clauseShort}.` : (B.headline || oneBare ? `${PC} is built for ${aud}: ${leadOf(clean(B.headline || oneBare), 90)}.` : `${PC} is built for ${aud}.`);
            const youCan = headVerb ? bareHead : clauseShort || '';
            // The difference: items at the semicolons; a recognition goes to the proof.
            const D = (0, rw_impact2_ts_1.parseDifference)(args.differentiation);
            const diffItems = (D.items.length ? D.items : [args.differentiation.trim()]).map(cap4);
            const diffSents = diffItems.map((d) => gateClaim(d, (0, rw_impact2_ts_1.differenceSentence)(PC, d, kit, diffSentence)));
            const plain = (s) => s.replace(/^\[Only if true and provable: /, '').replace(/\]$/, '');
            const diffMain = diffSents[0];
            const startsWithP = (s) => plain(s).startsWith(PC);
            // Proof the user already gave: counts about customers, recognition, figures with their labels.
            const counts = A.facts.map((f) => ({ ...f, text: (0, rw_impact2_ts_1.selfRef)(f.text, P) }));
            const recog = [...D.recognition, ...(0, rw_impact2_ts_1.parseDifference)(args.key_benefit).recognition.filter((r) => !D.recognition.some((x) => x.text === r.text))];
            const resultFigs = [...B.parts.filter((p) => /\d/.test(p.text)), ...B.claims];
            const haveProof = counts.length + recog.length + resultFigs.length + diffItems.filter((d) => (0, rw_impact2_ts_1.figureClause)(d)).length > 0;
            const m0 = measures[0] || '';
            const m1 = measures[1] || '';
            const seatless = (t) => (ctx.model && ctx.model !== 'saas' ? t.replace(/\b([Pp])er seat or /g, '$1er ') : t);
            const seatFree = (o) => !(usagePriced && /\bper[- ]seat|\bseats?\b|\bper user\b/i.test(`${o.objection} ${o.response}`));
            const objsRel = v ? (ownLed ? v.objections.filter((o) => (0, rw_impact2_ts_1.shared)(o.objection, allStems) >= 1) : v.objections).filter(seatFree) : [];
            const objection0 = objsRel.length ? { ...objsRel[0], objection: seatless(objsRel[0].objection) } : null;
            const needPcs = args.customer_need ? (0, rw_impact2_ts_1.needPieces)(args.customer_need) : [];
            const needFirst = needPcs.length ? (0, rw_impact_ts_1.clip)(needPcs[0], 420) : '';
            // roles: the sector's when it is used, else the user's own words (the subject of the problem), else the plain role
            const topic = (() => {
                for (const p of needPcs) {
                    const s0 = (0, rw_impact2_ts_1.subjectOf)(clean(p), kit);
                    const n = s0 ? s0.split(/\s+/).length : 0;
                    if (n >= 2 && n <= 5 && !/^(?:the|a|an|our|their|your|this|that|these|those)\s/i.test(s0) && !/\b(?:and|or|of|for|to|by|with)$/i.test(s0) && !/\b(?:also|still|often|now|too|just|only|even|already|usually|never|always|not|rarely|then)\b/i.test(s0))
                        return s0;
                }
                return '';
            })();
            const champion = (ownLed ? '' : lz.fn ? lz.fn.champion : headOf(lz.team) || (com ? roleOk(com.champion) : '')) || (topic ? `the person who owns ${topic}` : 'the person who owns the problem');
            const signer = (ownLed ? '' : lz.fn ? lz.fn.buyer : com ? roleOk(com.signer) : '') || (topic ? `the budget owner for ${topic}` : 'the budget owner');
            const evaluator = (ownLed ? '' : lz.fn ? lz.fn.tech : rv0 ? roleOk(rv0.role) : '') || 'the technical evaluator';
            const needMore = (() => {
                const rest = needPcs.slice(1);
                const tail = needPcs.length && needPcs[0].length > needFirst.length ? needPcs[0].slice(needFirst.length).replace(/^[\s,;:]+/, '') : '';
                return [...(tail ? [tail] : []), ...rest];
            })();
            // the problem up to a whole clause (used by the question of Variation A and by the not-now objection)
            const needClean = needFirst ? clean(needFirst) : '';
            const leadCut = needClean ? (0, rw_impact2_ts_1.leadClause)(needClean, 130, true) : '';
            // "inbound, picking, packing" before ", and shipping" is half a list
            const halfList = !!leadCut && needClean.length <= 170 && /,\s+\S+$/.test(leadCut) && /^,?\s+(?:and|or)\s/.test(needClean.slice(leadCut.length));
            const needLeadQ = needClean ? (halfList ? '' : leadCut) || (needClean.length <= 170 ? needClean : (0, rw_impact2_ts_1.leadClause)(needClean, 240, true) || (0, rw_impact_ts_1.clip)(needClean, 90)) : '';
            const needShape = needFirst ? (0, rw_impact2_ts_1.needShapeOf)(needFirst, kit) : 'np';
            // a wish ("fix issues without waiting") is not what the buyer does today, so it is asked as a need
            const needTo = needFirst && (0, rw_impact2_ts_1.isPain)(needFirst) ? '' : 'need to ';
            const needLc = needFirst ? kit.lowerFirst(clean(needFirst)) : '';
            const needBare = needShape === 'verb' ? (0, rw_impact2_ts_1.baseForm)(needFirst, kit) : '';
            const altBack = alt ? (alt.kind === 'activity' ? alt.label : alt.kind === 'name' ? `relying on ${alt.label}` : `living with ${alt.label}`) : '';
            const altGap = (() => {
                if (!alt || !alt.tail)
                    return '';
                const t = alt.tail.replace(/^[,;\s]+/, '');
                const m = t.match(/^(that|which|who|where|whose)\s+(.*)$/i);
                if (m)
                    return `${/[a-z]s$/i.test(alt.label) && !/(?:ss|us|is)$/i.test(alt.label) ? 'they' : 'it'} ${clean(m[2])}`;
                if (/^relying\b/i.test(t))
                    return `it relies${clean(t).slice('relying'.length)}`;
                if (/^relies\b/i.test(t))
                    return `it ${clean(t)}`;
                if (/^because\b/i.test(t))
                    return `it falls short ${clean(t)}`;
                if (/^with\b/i.test(t))
                    return `it comes ${clean(t)}`;
                return clean(t);
            })();
            // The user's own nouns stand in for a sector word list when the sector notes are not used.
            const ownNouns = (0, rw_impact2_ts_1.ownNounsOf)(needPcs, ownMeasures, diffItems, kit);
            const vocabNeutral = (ownLed || !v) && vocabShown.length < 2 && ownNouns.length >= 3 ? ownNouns : [];
            // Objections the inputs themselves raise, when the sector has none that fit: the alternative, the price, the proof, the not-now and the switch, each answered from the user's own words and figures.
            const neutralObjs = ownLed || !objsRel.length;
            const proofObj = 'We need proof that this works for a business like ours';
            const figSrc = B.claims.length ? B.claims : B.parts.filter((p) => /\d/.test(p.text));
            const measureText = `${m0 || 'one figure the buyer already watches'}${m1 ? ` and ${m1}` : ''}`;
            const neutralRows = !neutralObjs ? [] : [
                { objection: proofObj, response: `${figSrc.length ? `Show what you have: ${(0, rw_impact2_ts_1.partsInline)(figSrc.slice(0, 2)).join('; ')}. Then offer` : 'Offer'} to measure ${measureText} on one scope of the buyer's own data${figSrc.length ? ', before anything wider' : ' first, and show the result with its source'}.` },
                ...(needLeadQ ? [{ objection: 'This is not a priority right now', response: `Go back to the problem in your own words: "${needLeadQ}". Ask who owns it and what another quarter of waiting costs, then agree one small first step.` }] : []),
                ...(alt ? [{ objection: 'Switching is a risk for us', response: `Start with one scope next to ${alt.label} instead of replacing it, measure ${m0 || 'one figure the buyer already watches'} on both, and agree the cost and the exit up front: ${commercial}.` }] : []),
            ];
            // a figure inside the difference ("direct connection to 35% of Internet routes") is proof of the difference; without a source typed it says so
            const diffFigs = diffItems.map((d) => (0, rw_impact_ts_1.takeLabel)(d)).map((l) => ({ text: (0, rw_impact2_ts_1.figureClause)(l.body), label: (0, rw_impact2_ts_1.sourceOr)((0, rw_impact2_ts_1.figureClause)(l.body), l.label) })).filter((x) => x.text && !B.claims.some((q) => q.text.includes(x.text)));
            // the products named in the brackets of the product name
            const prodItems = (() => { const m = named.match(/\(([^()]*)\)\s*$/); const it = m ? m[1].split(/\s*(?:,|;|\sand\s)\s*/).map((x) => x.trim()).filter(Boolean) : []; return it.length >= 2 && it.every((x) => x.split(/\s+/).length <= 5) ? it : []; })();
            const prodList = prodItems.length ? (0, rw_impact_ts_1.joinAnd)(prodItems) : '';
            const out = [];
            out.push(`# Positioning and Messaging${named ? `: ${P}` : ''}`);
            out.push(ctx.line);
            out.push(`## Confirm one claim and its proof\n${outcomeProof ? 'Outcome source supplied; confirm its measured scope, period and permission before using the claim.' : 'No outcome proof was supplied. Choose one desired outcome below, retain a measured result with its period and source, and confirm permission before publishing. Every proposed benefit remains an unproved value hypothesis.'}`);
            out.push('---');
            // ---- the statement
            const firstSentence = (() => {
                if (benefitClause)
                    return catArt ? `For ${audGlossed}, ${P} is ${catArt}, so ${benefitClause}.` : oneSentence;
                if (catArt && resultThat && catArt.length > 70)
                    return `For ${audGlossed}, ${P} is ${catArt}. It ${resultThat}.`;
                if (catArt)
                    return `For ${audGlossed}, ${P} is ${catArt}${resultThat ? ` that ${resultThat}` : ''}.`;
                return resultThat ? `For ${audGlossed}, ${P} ${resultThat.replace(/^helps them/, `helps ${aud}`)}.` : `${PC} is built for ${audGlossed}.`;
            })();
            const stmt = [firstSentence];
            // when the first sentence carries only the first result (the others would read as a semicolon list), the others follow as a sentence of their own
            const clauseRest = !B.headline && clauseLead && clauseLead.includes(';') && lead.length > 1 ? (0, rw_impact2_ts_1.resultClause)(lead.slice(1), kit) : null;
            if (clauseRest && !clauseRest.includes(';') && !(clauseOne && clauseOne.includes(';')))
                stmt.push(`It also helps them ${clauseRest}.`);
            if (catBracket)
                stmt.push(catBracket);
            if (prodList && !`${stmt.join(' ')} ${catCovers}`.includes(prodList))
                stmt.push(`It includes ${prodList}.`);
            if (catCovers)
                stmt.push(`It covers ${clean(catCovers)}.`);
            if (needFirst)
                stmt.push((0, rw_impact2_ts_1.needSentence)(needFirst, kit));
            if (resultOwn)
                stmt.push(resultOwn);
            if (detail)
                stmt.push(detail);
            if (alt && startsWithP(diffMain))
                stmt.push(`Unlike ${alt.label}, ${productMidSentence(plain(diffMain), P)}`);
            else {
                if (alt)
                    stmt.push(`The alternative buyers weigh today is ${alt.label}.`);
                stmt.push(diffMain);
            }
            for (const s of stmt)
                fresh(s);
            const audFullShown = A.aud && (0, rw_impact2_ts_1.audienceShort)(A.aud, kit) !== kit.mid(A.aud.trim()) && A.aud.length < 500;
            out.push(`## Positioning Statement

### Complete Positioning Statement
> ${hypothesisLabel}${stmt.join(' ')}

### One-Sentence Version
> ${hypothesisLabel}${fresh(oneSentence)}${A.exclusion || audFullShown ? '\n' : ''}${A.exclusion ? `\n**Who this is not for:** ${capFirst(clean(A.exclusion))}, so these messages speak to ${aud} only.` : ''}${audFullShown ? `\n**The audience in full:** ${clean(A.aud)}.` : ''}${needMore.length ? `\n\n**More of the buyer's problem, in your words:**\n${needMore.map((p) => `- ${(0, rw_impact2_ts_1.sentence)((0, rw_impact_ts_1.clip)(p, 300), kit)}`).join('\n')}` : ''}

---`);
            // ---- message hierarchy
            const outShort = (0, rw_impact2_ts_1.shortPhrase)(B, 9, kit, 2);
            const diffShortSrc = (0, rw_impact_ts_1.takeLabel)(diffItems[0]).body;
            const diffShort = (() => { const sc = shortClause(diffShortSrc, 6); return sc && !hasFiniteVerb(sc) && !(sc.length < diffShortSrc.length && /(?:ed|ing)$/i.test(sc.split(/\s+/).pop() || '')) ? sc.replace(/[\s:;,.]+$/, '') : null; })();
            const tagAud0 = shortAudience(shortText(noNotes(args.target_customer)));
            const audWordsLc = aud.toLowerCase().split(/\s+/).map((x) => x.replace(/s$/, ''));
            const tagSharesAud = tagAud0.toLowerCase().split(/\s+/).some((x) => x.length >= 4 && audWordsLc.includes(x.replace(/s$/, '')));
            // the audience head, cut before a relative clause ("large enterprises whose IT leaders ..." gives "large enterprises")
            const audHead = aud.split(/\s+(?:whose|who|that|which|where|whom|responsible|accountable)\b/i)[0].replace(/[\s,]+$/, '');
            const tagAud = /\.\.\.|\d|^(?:the|a|an)\s+\S+\s+\S+$/i.test(tagAud0) || !tagAud0 || !tagSharesAud ? audHead : tagAud0;
            const tags = [];
            if (outShort)
                tags.push(`| **Outcome** | "${capFirst(outShort)}" | Clarity |`);
            if (diffShort && !SUPERLATIVE.test(diffItems[0]))
                tags.push(`| **Differentiator** | "${capFirst(diffShort)}" | Uniqueness |`);
            else if (diffShort)
                tags.push(`| **Differentiator** | [Only if true and provable: "${capFirst(diffShort)}"] | Uniqueness |`);
            if (tagAud.split(/\s+/).length <= 7)
                tags.push(`| **Audience** | "Built for ${tagAud}" | Targeting |`);
            if (needPcs.length && needShape === 'verb' && needLc.split(/\s+/).length <= 10)
                tags.push(`| **Problem** | "Do you ${needTo}${needBare}?" | Attention |`);
            // The difference as a short clause, for the places where the statement already holds the whole sentence.
            const diffLeadSrc = (0, rw_impact2_ts_1.leadClause)(diffShortSrc) || (diffShortSrc.length > 110 ? (0, rw_impact_ts_1.clip)(diffShortSrc, 90) : null);
            const diffLead = diffLeadSrc ? gateClaim(diffItems[0], (0, rw_impact2_ts_1.differenceSentence)(PC, diffLeadSrc, kit, diffSentence)) : '';
            const diffRest = (() => {
                if (!diffLeadSrc || diffLeadSrc.length >= diffShortSrc.length)
                    return '';
                const m = diffShortSrc.slice(diffLeadSrc.length).trim().match(/^,?\s*(?:that|which)\s+(.{20,})$/i);
                const np = diffLeadSrc.replace(/^(?:an?|the|one)\s+/i, '');
                return m && (0, rw_impact2_ts_1.shapeOf)(diffLeadSrc, kit) !== 'clause' && (0, rw_impact2_ts_1.shapeOf)(diffLeadSrc, kit) !== 'verb' ? (0, rw_impact2_ts_1.sentence)(`The ${kit.lowerFirst(np)} ${m[1]}`, kit) : '';
            })();
            // The evaluator's own concern, from the user's words: a security reviewer gets the security words the user typed, else the sector's note on what that role checks.
            // A reviewer for security gets the user's security words; a reviewer for finance gets the difference sentences about payments and money (not integrations); a service list is not proof.
            const EVAL_SECURITY = { label: /secur\w*|complian\w*|risk|audit\w*|privacy|legal/i, quote: /secur|complian|privacy|encrypt|audit|gdpr|pci|sovereign|residency/i };
            const EVAL_FINANCE = { label: /financ\w*|account\w*|billing|payments?|treasury/i, quote: /payment|reconcil|refund|invoic|ledger|billing|\btax|\bgst\b|\bvat\b|financ|account|treasury|settle/i };
            const evalGroup = [EVAL_SECURITY, EVAL_FINANCE].find((g) => g.label.test(evaluator)) || null;
            // the sentence that holds the whole difference is already in the statement: a shorter lead of it, or another sentence, is used here
            const evalOwn = evalGroup === EVAL_FINANCE ? [...diffSents.slice(1), ...(diffLead && diffLead !== diffMain ? [diffLead] : []), ...(diffRest ? [diffRest] : [])].filter((x) => EVAL_FINANCE.quote.test(x)).slice(0, 2) : [];
            // the user's own clause about money, from the first money word to the end of its clause ("payments embedded so that ... refunds happen in one place"), when it is short enough to quote whole
            const moneyClause = (texts) => {
                for (const t of texts) {
                    const body = (0, rw_impact_ts_1.takeLabel)(t).body;
                    const at = body.search(/(?<![\w-])(?:payments?|reconcil\w*|refunds?|invoic\w*|billing|ledger|treasury|settle\w*)\b/i);
                    if (at < 0)
                        continue;
                    const q = body.slice(at).split(/;/)[0].replace(/[\s,.:]+$/, '');
                    if (q.length <= 150 && (q.match(/\(/g) || []).length === (q.match(/\)/g) || []).length && q.split(/\s+/).length >= 4)
                        return q;
                }
                return '';
            };
            const evalConcern = (() => {
                if (!evalGroup)
                    return '';
                const cw = (evaluator.match(evalGroup.label) || [''])[0].toLowerCase();
                const q = evalGroup === EVAL_SECURITY ? (0, rw_impact2_ts_1.quoteAround)([...B.parts.map((p) => p.text), ...B.claims.map((p) => p.text), ...diffItems, args.product_category || '', args.customer_need || ''], EVAL_SECURITY.quote) : evalOwn.length ? '' : moneyClause([...diffItems, ...B.parts.map((p) => p.text)]);
                if (q)
                    return `On ${cw}, in your words: "${q}".`;
                return rv0 && rv0.what && rv0.what.split(/\s+/).length >= 3 && !weak ? `In this sector, ${rv0.role} ${rv0.does} ${rv0.what}.` : '';
            })();
            const evalPool = diffSents.length > 1 ? diffSents.slice(1, 3) : [diffRest || diffLead || diffMain];
            // a label that is only finance gets no integrations; a label with IT in it ("finance and IT") keeps the technical sentences
            const evalPicked = evalOwn.length ? evalOwn : evalGroup === EVAL_FINANCE && evalConcern && !/\b(?:IT|technical|systems?|ERP|engineer\w*|architect\w*|data|integration\w*)\b/.test(evaluator) ? [] : evalPool;
            const evalWord = evalGroup === EVAL_FINANCE && evalOwn.length ? 'finance' : 'technical';
            const optA = (() => {
                if (!needPcs.length || !(benefitClause || clauseLead) || !(startsWithP(diffMain) || startsWithP(diffLead)) || /^\[/.test(diffMain))
                    return null;
                const needIf = needShape === 'verb' ? `you ${needTo}${needBare}` : needShape === 'gerund' || needShape === 'noun' ? `you struggle with ${needLc}` : '';
                if (!needIf || needLc.split(/\s+/).length > 22)
                    return null;
                const pred = productMidSentence(plain(diffLead || diffMain), P).replace(/\.$/, '');
                return fresh(`If ${needIf}, ${pred}, so ${benefitClause || `you can ${clauseLead}`}.`);
            })();
            const optBTail = diffLead || (startsWithP(diffMain) ? diffMain : '');
            const optB = `${outShort || B.headline || oneBare ? `${capFirst(outShort || (0, rw_impact_ts_1.clip)(clean(B.headline || oneBare), 90))}.` : `${PC} is built for ${aud}.`} ${optBTail ? fresh(optBTail, `Under the hood: ${plain(optBTail)}`) : fresh(`Built for ${aud}.`, `Made for ${aud}.`)}`.trim();
            const optM = startsWithP(diffLead || diffMain) && (benefitClause || youCan) && !/^\[/.test(diffMain) ? fresh(`${plain(diffLead || diffMain).replace(/\.$/, '')}, so ${benefitClause || `${aud} can ${youCan}`}.`) : '';
            out.push(`## Message Hierarchy

### Level 1: Tagline
| Style | Tagline | Best For |
|-------|---------|----------|
${tags.length ? tags.map(t => outcomeProof ? t : t.replace(/ \|$/, ' (unproved hypothesis) |')).join('\n') : `| **Audience** | "Built for ${(0, rw_impact_ts_1.clip)(aud, 40)}" | Targeting |`}

### Level 2: Value Proposition
${optA ? `**Problem to solution**\n> ${hypothesisLabel}${optA}\n\n` : ''}**Outcome first**
> ${hypothesisLabel}${optB}
${optM ? `\n**Mechanism first**\n> ${hypothesisLabel}${optM}\n` : ''}
### Level 3: Three Supporting Pillars

**Pillar 1: the result.** ${hypothesisLabel}${B.headline ? `${capFirst(clean(B.headline))}.${B.parts.length ? ` What sits behind it: ${(0, rw_impact2_ts_1.partsInline)(B.parts).map((x) => clean(x)).join('; ')}.` : ''}` : B.parts.length === 0 ? `Your key benefit holds only results others got (they are the proof lines below), so no result line of the product itself is written yet: add what a buyer gets in one clause.` : B.parts.length === 1 ? `What buyers get: ${kit.lowerFirst(clean((0, rw_impact2_ts_1.partText)(B.parts[0]).length > 150 ? `${leadOf(B.parts[0].text, 110)}${B.parts[0].label ? ` ${B.parts[0].label}` : ''}` : (0, rw_impact2_ts_1.partText)(B.parts[0])))}.` : `What buyers get: ${B.parts.map((p) => capFirst(clean((0, rw_impact2_ts_1.partText)(p).length > 150 ? `${leadOf(p.text, 110)}${p.label ? ` ${p.label}` : ''}` : (0, rw_impact2_ts_1.partText)(p)))).join('; ')}.`}
- Proof you have: ${B.claims.length ? (0, rw_impact2_ts_1.partsInline)(B.claims).join('; ') + '.' : B.parts.some((p) => /\d/.test(p.text)) ? 'the figures in the results above, with the labels you gave.' : 'none given for the result yet.'}
- Proof to collect: ${proofSector ? lc1(proofSector) : `one customer, one measure${m0 ? ` (${m0})` : ''}, before and after, from the customer's own data`}

**Pillar 2: the difference.** ${diffLead ? fresh(`At its core: ${plain(diffLead)}`, `What sets it apart: ${plain(diffLead)}`) : fresh(`What sets it apart: ${plain(diffMain)}`, `At its core: ${plain(diffMain)}`)}${diffSents.length > 1 ? ` ${diffSents.slice(1, 3).map((x) => fresh(x, `Also: ${x}`)).join(' ')}` : ''}
- Proof you have: ${recog.length || diffFigs.length ? [...(0, rw_impact2_ts_1.partsInline)(recog), ...diffFigs.map(rw_impact2_ts_1.partText)].join('; ') + '.' : 'none given for the difference yet.'}
- Proof to collect: a side by side with ${alt ? alt.label : 'the way your buyers do it today'} on the same customer data${m0 ? `, for ${m0}${m1 ? ` and ${m1}` : ''}` : ''}.

**Pillar 3: why it is safe to buy.** ${objection0 ? `Buyers in this sector often raise "${objection0.objection.replace(/[.?!]+$/, '')}"; the answer is under Objection Handling.` : `Buyers often raise "${proofObj}"; the answer is under Objection Handling. Tell the buyer what a first step costs and how it works: ${commercial}.`}
- Proof you have: ${counts.length ? (0, rw_impact2_ts_1.partsInline)(counts).join('; ') + '.' : 'no customer count or reference given yet.'}
- Proof to collect: a reference or pilot result that answers that objection.

${vocabShown.length >= 2 ? `Words this sector's buyers use, to check your wording against: ${vocabShown.join(', ')}.\n` : vocabNeutral.length ? `Words from your own inputs, to check your wording against: ${vocabNeutral.join(', ')}.\n` : ''}What buyers in a business like yours also weigh: ${commercial}.

---`);
            // ---- variations
            const varA = (() => {
                if (!needPcs.length)
                    return fresh(`${plain(diffMain)}`, `In short: ${plain(diffMain)}`);
                // the question ends on a whole clause of the problem: the first clause boundary in reach, else the whole text when it is not long, else the next boundary
                const needLead = needLeadQ;
                const leadBare = needShape === 'verb' ? (0, rw_impact2_ts_1.baseForm)(needLead, kit) : '';
                const ask = needShape === 'verb' ? `Do you ${needTo}${leadBare}?` : needShape === 'gerund' || needShape === 'noun' ? `Are you struggling with ${kit.lowerFirst(needLead)}?` : `Does this sound familiar: ${kit.lowerFirst(needLead)}?`;
                const answer = headVerb ? fresh(`${capFirst(bareHead)} with ${P}.`, `${PC} can help you ${bareHead}.`) : B.headline && headShape !== 'clause' ? fresh(`${capFirst(kit.lowerFirst(clean(B.headline)))}, with ${P}.`, `With ${P}: ${kit.lowerFirst(clean(B.headline))}.`) : fresh(plain(diffLead || diffMain), `The difference in one line: ${plain(diffLead || diffMain)}`);
                return `${ask} ${answer}`;
            })();
            const varB = outShort || B.headline || oneBare ? `${PC}: ${capFirst(outShort || (0, rw_impact_ts_1.clip)(clean(B.headline || oneBare), 90))}. ${fresh(`Built for ${aud}.`, `Designed for ${aud}.`, `For ${aud}.`)}` : `${PC} is built for ${aud}.`;
            const stillQ = alt ? `Still ${altBack}?` : '';
            const varC = alt && startsWithP(diffMain) ? fresh(`${stillQ} ${plain(diffLead || diffMain)}`, `${stillQ} The alternative is this: ${plain(diffLead || diffMain)}`) : '';
            // a percentage or multiplier typed inside a result or a difference is a proof line too, with the label of its text
            const figLines = [...B.parts.filter((p) => p.label), ...diffItems.map((d) => (0, rw_impact_ts_1.takeLabel)(d)).map((l) => ({ text: l.body, label: l.label }))].map((p) => ({ c: (0, rw_impact2_ts_1.figureClause)(p.text), label: (0, rw_impact2_ts_1.sourceOr)((0, rw_impact2_ts_1.figureClause)(p.text), p.label) })).filter((x) => x.c && !B.claims.some((q) => q.text.includes(x.c))).map((x) => ({ text: x.c, label: x.label }));
            // Run 42 port: a line that is only digits would become a numbered item with the tool's own full stop, so no stop follows it.
            const stopped = (t) => (/^\d+$/.test(t.trim()) ? t : `${t}.`);
            const proofLines = [...counts.slice(0, 2).map((f) => stopped(capFirst(clean((0, rw_impact2_ts_1.partText)(f))))), ...recog.slice(0, 1).map((r) => stopped(capFirst((0, rw_impact2_ts_1.partText)(r)))), ...B.claims.slice(0, 3).map((r) => stopped(capFirst((0, rw_impact2_ts_1.partText)(r)))), ...figLines.slice(0, 2).map((r) => stopped(capFirst((0, rw_impact2_ts_1.partText)(r))))];
            out.push(`## Message Variations

**Variation A: lead with the problem**
> ${hypothesisLabel}${varA}

**Variation B: lead with the outcome**
> ${hypothesisLabel}${varB}
${varC ? `\n**Variation C: lead with the difference**\n> ${hypothesisLabel}${varC}\n` : ''}
**Variation D: lead with social proof**
${proofLines.length ? `> ${proofLines.join(' ')} Use each only as worded and sourced, and close with the outcome.` : `> No customer count, result or recognition was typed, so there is no honest proof line to write yet. The first pillar says what to collect.`}

### Audience-Specific Messaging

**For the champion (${champion}):**
> ${benefitClause ? `With ${P}, ${benefitClause}.` : youCan ? fresh(`${PC} gives you a way to ${youCan}${altBack ? `, instead of ${altBack}` : ''}.`, `${PC} gives you a way to ${youCan}.`) : fresh(`For you, the difference is this: ${plain(diffLead || diffMain)}`)}

**For the economic buyer (${signer}):**
> ${benefitClause ? `The intended result is that ${benefitClause}.` : youCan ? fresh(`${PC} lets your team ${youCan}.`, `With ${P}, your team can ${youCan}.`) : B.headline && headShape !== 'clause' ? fresh(`With ${P}, your team gets ${kit.lowerFirst(clean(B.headline))}.`, `Your team gets ${kit.lowerFirst(clean(B.headline))} with ${P}.`) : fresh(`${PC} is built for ${aud}.`)} ${m0 ? `Measure it in ${m0}${m1 ? ` and ${m1}` : ''}, ${measuresAreSector ? 'the figures this sector already watches' : m1 ? 'the figures in your own results' : 'the figure in your own results'}.` : 'Measure it in a figure your buyer already watches.'} They will also weigh ${commercial}.

**For the technical evaluator${evaluator === 'the technical evaluator' ? '' : ` (${evaluator})`}:**
> ${[evalConcern, ...evalPicked.map((x, i) => fresh(x, i === 0 ? `For the ${evalWord} review: ${plain(x)}` : `Also: ${plain(x)}`, `And: ${plain(x)}`)), ...(catPlain ? [`${PC} is ${artOf(catPlain)}${catCovers ? ` that covers ${clean(catCovers)}` : ''}.`] : []), ...(prodList ? [`A reviewer can look at ${prodList}.`] : [])].filter(Boolean).join(' ')}

---`);
            // ---- objections
            const rows = [];
            void 0;
            if (alt)
                rows.push(`- **"${(0, rw_impact2_ts_1.altObjection)(alt).replace(/\.$/, '')}."** Acknowledge it${alt.note ? ` (${alt.note})` : ''}, then ${altGap ? `point to the gap: ${altGap}.` : `ask where it leaves ${aud} short.`} Then show the difference: ${plain(diffLead || diffMain)}`);
            rows.push(`- **"The price is too high."** Tie the price to ${m0 || 'a figure the buyer already measures'}, measured in the buyer's own data, and agree how the cost will be compared (${commercial}).`);
            for (const o of objsRel.slice(0, 4))
                rows.push(`- **"${(ctx.model && ctx.model !== 'saas' ? o.objection.replace(/\b([Pp])er seat or /g, '$1er ') : o.objection).replace(/[.?!]+$/, '')}."** ${ctx.model && ctx.model !== 'saas' ? (0, rw_impact_ts_1.noSeatWords)(o.response) : o.response}`);
            for (const o of neutralRows)
                rows.push(`- **"${o.objection}."** ${o.response}`);
            out.push(`## Objection Handling

${rows.join('\n')}

---

## Message Tests

- Show the headline to someone outside the company for five seconds and ask what ${P} does.
- Ask a customer to confirm in their own words the result ${P} gives them, and use their words.
- ${vocabShown.length >= 2 ? `Check every line against the words ${lz.fn ? 'this team' : "this sector's buyers"} use (${vocabShown.slice(0, 5).join(', ')}).` : vocabNeutral.length ? `Check every line against the words of your own inputs (${vocabNeutral.slice(0, 5).join(', ')}).` : 'Check every line against the words your buyers use.'}`);
            // ---- what is missing
            const missing = [];
            if (!named)
                missing.push({ give: 'product_name', changes: 'every line, which now says "the product"' });
            if (!(args.customer_need || '').trim())
                missing.push({ give: 'customer_need', changes: 'the problem sentence, the pain-led message and the problem tagline' });
            if (!catTyped)
                missing.push({ give: 'product_category', changes: 'the sentence that says what the product is' });
            if (!hasAlt)
                missing.push({ give: 'competitor', changes: 'the Unlike sentence and the first objection' });
            if (!haveProof)
                missing.push({ give: 'a customer count or a result with its source typed into key benefit or differentiation', changes: 'the proof lines of the three pillars and the proof-led variation' });
            if (!args.business_model && !ctx.model)
                missing.push({ give: 'business_model', changes: 'the cost, call to action and proof wording' });
            const sh = (0, rw_impact2_ts_1.sharpenText)(missing);
            out.push(`${sh ? `${sh}\n\n` : ''}**Next Step**: Use \`Translate Execution\` to adapt these messages for each channel
`);
            return out.join('\n\n').replace(/\n{3,}/g, '\n\n');
        }
    },
    // ---------------------------------------------------------------------------
    // Tool 7: Translate to Execution
    // ---------------------------------------------------------------------------
    impact_translate_execution: {
        description: "Helps you decide how your positioning should read in each channel. You give a positioning statement, your target customer and the key benefit, plus optional channels, product name and business model. You get copy to edit: a website hero, a LinkedIn tagline and post drafts, a three email cold sequence, a sales deck outline and a 15 minute demo script, with calls to action that fit your business model and the order to work the channels in. Read-only for business data. It needs no sign-in and stores no inputs or outputs. Hosted usage metadata is recorded. Missing required fields or invalid values return an error naming what to supply or correct. Use this instead of impact_craft_message when you already have positioning and need channel-specific copy.",
        inputSchema: {
            type: 'object',
            properties: {
                positioning_statement: {
                    type: 'string',
                    description: "Your core positioning statement. Format is text. For example, \"Finance teams need a clear owner for each invoice exception.\"."
                },
                target_customer: {
                    type: 'string',
                    description: "Target customer profile. Format is text. For example, \"manufacturers with 200 to 500 employees\"."
                },
                key_benefit: {
                    type: 'string',
                    description: "Primary benefit, written as an action (for example \"fix critical exposures first\"). Format is text."
                },
                channels: {
                    type: 'array',
                    items: { type: 'string', description: "Format is text. For example, \"website\"." },
                    description: "Which channels to cover, from website, linkedin, cold_email, sales_deck and product_demo. Others are listed as not covered; with none, all five are covered. Format is a JSON array. For example, [\"website\"]."
                },
                product_name: {
                    type: 'string',
                    description: "Your product name. Format is text. For example, \"invoice review service\"."
                },
                business_model: {
                    type: 'string',
                    enum: verticals_ts_3.BUSINESS_MODELS,
                    description: "How you sell (saas, services, connectivity, transactions, marketplace, hardware_software or investment). Used to choose calls to action and commercial terms; read from your inputs when not given. Format is text using one of the listed labels. For example, \"saas\"."
                }
            },
            required: ['positioning_statement', 'target_customer', 'key_benefit']
        },
        execute: (args) => {
            // Run 22 rewrite: channel copy a client could use as a first draft. It is built from the positioning statement (its alternative, its differences, its category), the target and the
            // benefit, in whole sentences. No long input is pasted or repeated, a figure keeps its source label, nothing is invented, and what is missing is named once at the end.
            const kit = RW_KIT2;
            const fresh = (0, rw_impact2_ts_1.makeFresh)();
            const named = (args.product_name || '').trim();
            const P = genericProductName((0, rw_impact_ts_1.plainName)(named, runningName(named.replace(/\s*\([^)]*\)/g, ''))) || 'the product');
            const PC = capFirst(P);
            const statement = args.positioning_statement;
            const nameList = [P === 'the product' ? '' : P, named.replace(/\s*\([^)]*\)/g, '').trim(), named, (named.split(/[\s,]+/)[0] || '')].filter((x, i, a) => x && x.length >= 2 && a.indexOf(x) === i);
            const SP = (0, rw_impact2_ts_1.parseStatement)(statement, nameList);
            const ctx = readContext(args.business_model, { core: [SP.category && /systematic strateg(?:y|ies)/i.test(SP.category) && /investment|asset allocators|pensions|wealth managers/i.test(args.target_customer) ? SP.category.replace(/systematic strateg/i, 'systematic investment strateg') : SP.category || statement], later: [statement.match(/\b(?:is|are)\s+(?:an?|the)\s+/i) ? statement.replace(/^[^]*?\b(?:is|are)\s+(?:an?|the)\s+/i, '') : undefined], names: [args.product_name], context: [statement, args.key_benefit], buyer: [args.target_customer] });
            const v = ctx.v;
            const notes = { ...MODEL_NOTES[ctx.model || 'unknown'], commercial: /Business model: not stated/.test(ctx.line) ? MODEL_NOTES.unknown.commercial : MODEL_NOTES[ctx.model || 'unknown'].commercial };
            // a bundle of several service lines (network, cloud, security, voice, IoT) is sold like a service, not with a site survey, which suits plain connectivity
            const kindHits = ['network', 'cloud', 'secur', 'interaction|communicat|cpaas|voice|messaging', 'iot', 'collaborat', 'analytic', 'software|platform'].filter((k) => new RegExp(k, 'i').test(`${SP.category} ${named} ${args.key_benefit}`)).length;
            const ctas0 = callsToAction(v, ctx.model);
            const ctas = kindHits >= 3 && /site survey/i.test(ctas0[0]) ? MODEL_NOTES.services.cta.slice() : ctas0;
            const lz = lensWithBuyer(v, args.target_customer, args.key_benefit, statement);
            const proofSector0 = ctx.model && ctx.model !== 'saas' ? (0, rw_impact_ts_1.noSeatWords)(lz.proof) : lz.proof;
            // Relevance: a sector note is used when the statement, the problem and the benefit share words with it; otherwise the user's own words and figures are used.
            const inputStems = (0, rw_impact2_ts_1.stemSet)(SP.need, SP.category, SP.alt, SP.diff.join(' '), args.key_benefit);
            const relevantTo = (t, n = 1) => (0, rw_impact2_ts_1.shared)(t, inputStems) >= n;
            const fitItems = v ? [...lz.metrics, ...lz.vocab] : [];
            const weak = !!v && fitItems.length > 0 && fitItems.filter((x) => relevantTo(x)).length / fitItems.length < MISMATCH_AT;
            const metricsRel = lz.metrics.filter((x) => relevantTo(x));
            const ownMeasures = [...(0, rw_impact2_ts_1.durationMeasures)([args.key_benefit, statement]), ...(0, rw_impact2_ts_1.figureMeasures)([args.key_benefit, statement])];
            const measures = !weak && metricsRel.length ? metricsRel : ownMeasures.length ? ownMeasures : lz.metrics;
            const proofSector = !weak && (metricsRel.length > 0 || relevantTo(proofSector0, 2)) ? proofSector0 : '';
            const vocab = weak ? [] : lz.vocab.filter((w) => !verticals_ts_3.SAAS_ONLY.test(w) || inputStems.has(w.toLowerCase().replace(/s$/, '').slice(0, 5)));
            const committee = lz.fn ? { signer: lz.fn.buyer, champion: lz.fn.champion, championInferred: false, users: null, reviewers: [] } : v ? { ...committeeParts(v), ...(lz.team ? { champion: headOf(lz.team) } : {}) } : null;
            // a developer led software product starts with a try on a real project; the demo stays as the second step
            const devLed = (ctx.model === 'saas' || ctx.model === null) && !!v && v.id === 'software' && /developer|engineer/i.test(args.target_customer);
            const primary = devLed ? 'Try it on one real project' : ctas[0];
            const secondary = devLed ? ctas[0] : ctas.find((c) => c !== primary && !/only if/i.test(c)) || 'See how it works';
            const nextNoun = devLed ? 'to try it on one real project' : (0, rw_impact_ts_1.ctaNoun)(primary);
            const nextStep = `If useful, the next step is ${nextNoun}.`;
            // what the price is based on: the user's words, or an API that handles calls, conversations or messages is priced on usage; a seat word keeps the seat wording
            const pbT = (0, rw_impact2_ts_1.priceBasis)([args.product_name || '', SP.category, args.key_benefit, statement, args.target_customer], [args.product_name || '', SP.category]);
            const volumeApi = pbT.kind !== 'seat' && /\bAPIs?\b/.test(`${args.key_benefit} ${statement}`) && /\b(?:calls?|conversations?|minutes|messages?|requests?|transactions?|queries|events)\b/i.test(`${args.key_benefit} ${statement}`);
            const usageT = (pbT.kind === 'usage' || volumeApi) && (!ctx.model || ctx.model === 'saas');
            const usageWordsT = ['usage', ...pbT.words.filter((w) => !/^usage/.test(w))];
            const commercialT = usageT ? `${usageWordsT.length > 1 ? `${usageWordsT.slice(0, -1).join(', ')} and ${usageWordsT[usageWordsT.length - 1]}` : usageWordsT[0]}, term length and how the price grows` : notes.commercial;
            const demoWord = ctx.model === 'saas' || ctx.model === null ? 'demo' : 'walkthrough';
            // Channels: the input selects the sections. Unknown names are listed as not covered.
            const CHANNEL_WORDS = [
                ['website', /^(website|web|webpage|homepage|site|landing_?page)$/],
                ['linkedin', /^(linkedin|social)$/],
                ['cold_email', /^(email|cold_?email|outbound_?email|outreach|email_?sequence)$/],
                ['sales_deck', /^(sales_?deck|deck|slides|presentation|pitch_?deck)$/],
                ['product_demo', /^(demo|product_?demo|walkthrough|pilot_?review)$/],
            ];
            const asked = (args.channels || []).map((c) => String(c).trim()).filter(Boolean);
            const chosen = new Set();
            const notCovered = [];
            for (const c of asked) {
                const key = c.toLowerCase().replace(/[\s-]+/g, '_');
                const hit = CHANNEL_WORDS.find(([, re]) => re.test(key));
                if (hit)
                    chosen.add(hit[0]);
                else
                    notCovered.push(c);
            }
            const noneRecognised = asked.length > 0 && chosen.size === 0;
            if (asked.length === 0 || noneRecognised)
                CHANNEL_WORDS.forEach(([k]) => chosen.add(k));
            const channelNote = asked.length === 0 ? '' : noneRecognised
                ? `\n**Channels**: none of the channels you listed (${asked.join(', ')}) is one this tool covers, so all five are shown. It covers website, LinkedIn, cold email, sales deck and demo.`
                : `\n**Channels requested**: ${asked.join(', ')}.${notCovered.length ? ` Channels not covered by this tool: ${notCovered.join(', ')} (it covers website, LinkedIn, cold email, sales deck and demo).` : ''}`;
            // The audience, with its notes; the benefit; the alternative and the differences of the statement.
            const A = (0, rw_impact2_ts_1.parseAudience)(args.target_customer, kit);
            const aud = (0, rw_impact2_ts_1.audienceShort)(A.aud, kit);
            const cap4 = (t) => (t.length > 420 ? (0, rw_impact_ts_1.clip)(t, 380) : t);
            const B = (0, rw_impact2_ts_1.parseBenefit)(args.key_benefit, kit);
            B.headline = cap4(B.headline);
            B.parts = B.parts.map((p) => ({ ...p, text: cap4(p.text) }));
            B.claims = B.claims.map((p) => ({ ...p, text: cap4(p.text) }));
            const alt = SP.alt ? (0, rw_impact2_ts_1.parseAlternative)(SP.alt, kit) : null;
            const diffItems = SP.diff.length ? SP.diff : [];
            const D = (0, rw_impact2_ts_1.parseDifference)(diffItems.join('; '));
            const dItems = D.items.map(cap4);
            const dSents = dItems.map((d) => gateClaim(d, (0, rw_impact2_ts_1.differenceSentence)(PC, d, kit, diffSentence)));
            const plain = (s) => s.replace(/^\[Only if true and provable: /, '').replace(/\]$/, '');
            const leadOf = (t, n = 100) => (0, rw_impact2_ts_1.leadClause)(t, n) || (t.length > n + 40 ? (0, rw_impact_ts_1.clip)(t, n) : t);
            const tightOf = (t, n = 80) => (0, rw_impact2_ts_1.leadClause)(t, n, false, true) || leadOf(t, n);
            // the lead of a long difference: its first clause, else the text up to the last "and" in reach, else a cut at a clause boundary
            const cutAnd = (x, n) => { const i = x.slice(0, n + 25).lastIndexOf(' and '); return i >= 30 ? x.slice(0, i) : (0, rw_impact_ts_1.clip)(x, n); };
            const dLeadSrc0 = dItems.length ? (0, rw_impact2_ts_1.leadClause)((0, rw_impact_ts_1.takeLabel)(dItems[0]).body) || ((0, rw_impact_ts_1.takeLabel)(dItems[0]).body.length > 110 ? cutAnd((0, rw_impact_ts_1.takeLabel)(dItems[0]).body, 90) : null) : null;
            const dLeadSrc = dLeadSrc0 ? (0, rw_impact2_ts_1.keepLabel)(dItems[0], dLeadSrc0) : null;
            const dLead = dLeadSrc ? gateClaim(dItems[0], (0, rw_impact2_ts_1.differenceSentence)(PC, dLeadSrc, kit, diffSentence)) : '';
            const dMain = dSents[0] || '';
            const dShort = dLead || dMain;
            const startsWithP = (s) => plain(s).startsWith(PC);
            const lead = B.parts.length ? (0, rw_impact2_ts_1.firstParts)(B.parts, 230, 3) : [];
            const headShape = B.headline ? (0, rw_impact2_ts_1.shapeOf)(B.headline, kit) : 'np';
            const headVerb = !!B.headline && headShape === 'verb';
            const bareHead = B.headline ? (0, rw_impact2_ts_1.baseForm)(B.headline, kit) : '';
            const clauseShort = lead.length ? (0, rw_impact2_ts_1.resultClause)([{ text: leadOf(lead[0].text, 100), label: lead[0].label }], kit) : null;
            const clauseLead = lead.length ? (0, rw_impact2_ts_1.resultClause)(lead, kit) : null;
            const clauseAt = (n) => {
                if (!lead.length)
                    return null;
                const np0 = ['np', 'noun'].includes((0, rw_impact2_ts_1.shapeOf)(lead[0].text, kit));
                // a noun phrase result is cut at its list ("one secure integration for local payment methods, regional expansion and ..." gives the part before the comma), never at the first "for"
                const npItem = np0 ? lead[0].text.split(/,\s+/)[0] : '';
                const cut = lead[0].text.length > 85 ? (np0 && npItem.length >= 20 && npItem.length <= 89 && npItem.split(/\s+/).length >= 4 ? npItem : tightOf(lead[0].text, n)) : lead[0].text;
                return (0, rw_impact2_ts_1.resultClause)([{ text: cut, label: /\d/.test(cut) ? lead[0].label : '' }], kit);
            };
            const youCan = headVerb ? (bareHead.length > 85 ? tightOf(bareHead, 80) : bareHead) : clauseAt(80) || clauseShort || '';
            const youShort = headVerb ? (bareHead.length > 85 ? tightOf(bareHead, 80) : bareHead) : clauseAt(80) || youCan;
            const oneBare = clean((0, rw_impact2_ts_1.partsInline)(lead.slice(0, 1))[0] || '');
            // The headline of a page: a whole phrase of the benefit, never cut.
            const headline = (0, rw_impact2_ts_1.channelHeadline)(B, args.key_benefit, kit);
            // A single item can title the page without replacing supporting benefits or email subjects.
            const heroPhrase = headline.partial ? null : headline.phrase;
            const catPlainT = SP.category ? SP.category.split(/\s*[;,]\s*/)[0].replace(/\s*\([^)]*\)\s*/g, ' ').trim() : '';
            const heroLine = headline.phrase ? capFirst(headline.phrase) : catPlainT ? `${capFirst(catPlainT)} for ${aud}` : `${PC} for ${aud}`;
            const firstNp = !B.headline && B.parts.length && ['np', 'noun'].includes((0, rw_impact2_ts_1.shapeOf)(B.parts[0].text, kit)) ? `${leadOf(B.parts[0].text, 120)}${B.parts[0].label ? ` ${B.parts[0].label}` : ''}` : '';
            const resultLine = headVerb ? `${PC} helps ${aud} ${bareHead}.`
                : B.headline && headShape !== 'clause' ? `${PC} delivers ${kit.lowerFirst(clean(B.headline))}.`
                    : clauseLead ? `${PC} helps ${aud} ${clauseLead}.`
                        : clauseShort ? `${PC} helps ${aud} ${clauseShort}.`
                            : firstNp && firstNp === heroPhrase && firstNp.includes(',') ? `For ${aud}, ${P} delivers ${kit.lowerFirst(clean(firstNp))}.`
                                : firstNp ? `${PC} delivers ${kit.lowerFirst(clean(firstNp))}.`
                                    : B.headline ? (0, rw_impact2_ts_1.sentence)(B.headline, kit) : `${PC} is built for ${aud}.`;
            // The same result in other sentence shapes, so no sentence is written twice.
            const resForms = youCan
                ? [resultLine, `With ${P}, ${aud} can ${youCan}.`, `${PC} gives your team a way to ${youCan}.`, `${PC} is for ${aud} who want to ${youCan}.`, `${capFirst(youCan)}: that is what ${P} is built for.`]
                : [resultLine, `${PC} is built for ${aud}: ${kit.lowerFirst(clean(firstNp || B.headline || oneBare))}.`, `For ${aud}, the result is this: ${kit.lowerFirst(clean(firstNp || B.headline || oneBare))}.`];
            const nextRes = () => fresh(...resForms);
            const detail = (() => {
                if (!B.parts.length)
                    return '';
                const cl = (0, rw_impact2_ts_1.resultClause)(B.parts, kit);
                if (headVerb && cl)
                    return `That means ${aud} can ${cl}.`;
                return '';
            })();
            const bullets = (B.parts.length ? B.parts : B.headline ? [{ text: B.headline, label: '' }] : []).filter((p) => !heroPhrase || clean(p.text).toLowerCase() !== heroPhrase.toLowerCase()).map((p) => capFirst(clean((0, rw_impact2_ts_1.partText)(p).length > 150 ? `${leadOf(p.text, 110)}${p.label ? ` ${p.label}` : ''}` : (0, rw_impact2_ts_1.partText)(p))));
            const counts = A.facts.map((f) => ({ ...f, text: (0, rw_impact2_ts_1.selfRef)(f.text, P) }));
            const recog = [...D.recognition, ...(0, rw_impact2_ts_1.parseDifference)(args.key_benefit).recognition];
            const claims = B.claims;
            // a count or a share typed without a source says so; a certification is proof as typed
            const scaleFacts = SP.facts.map((x) => ({ text: x, label: /^\d|%/.test(x) && !/\b(?:page claims?|about page|source)\b/i.test(x) ? (0, rw_impact2_ts_1.sourceOr)(x, '') : '' }));
            const proofAll = [...counts, ...claims, ...recog, ...scaleFacts];
            // a percentage typed inside a result is a proof line as well ("a 99.99% uptime SLA on production plans"); the sentence of the result itself stays in the headline and the statement
            const figProof = [...B.parts, ...dItems.map((d) => (0, rw_impact_ts_1.takeLabel)(d))].map((p) => ({ p, c: (0, rw_impact2_ts_1.figureClause)('body' in p ? p.body : p.text) })).filter((x) => x.c).map((x) => ({ text: x.c, label: (0, rw_impact2_ts_1.sourceOr)(x.c, 'label' in x.p ? x.p.label : '') }));
            const resultProof = [...proofAll, ...figProof.filter((f) => !proofAll.some((q) => q.text.includes(f.text)))];
            const offers = A.offers;
            const proofYou = proofSector ? (0, rw_impact2_ts_1.toYou)(lc1(clean(proofSector))) : '';
            const proofText = (f) => { const t = (0, rw_impact2_ts_1.partText)(f); return A.aud && t.toLowerCase().startsWith(A.aud.toLowerCase().slice(0, 18)) ? `Used by ${kit.lowerFirst(t)}` : capFirst(t); };
            const measuresAreSector2 = measures === metricsRel || measures === lz.metrics;
            const m0 = measures.length ? measures[0] : '';
            const m1 = measures.length ? measures[1] || measures[0] : '';
            const seatless = (t) => (ctx.model && ctx.model !== 'saas' ? t.replace(/\b([Pp])er seat or /g, '$1er ') : t);
            const objsFit = v ? v.objections.filter((o) => !weak || relevantTo(o.objection)) : [];
            const objection0 = objsFit.length ? { ...objsFit[0], objection: seatless(objsFit[0].objection) } : null;
            const inHouse = !!alt && /in[- ]house|internal|\bDIY\b|ourselves|yourself/i.test(SP.alt);
            const qs = lz.questions.filter((x) => !(inHouse && /provider|incumbent|vendor/i.test(x))).filter((x) => !weak || relevantTo(x)).map((x) => (ctx.model && ctx.model !== 'saas' ? (0, rw_impact_ts_1.noSeatWords)(x) : x));
            // a sector question is used only when it shares words with the problem or the result the user typed; else the user's own problem is the hook
            const needStems = (0, rw_impact2_ts_1.stemSet)(SP.need || args.key_benefit);
            const needS = SP.need ? (0, rw_impact2_ts_1.shapeOf)(SP.need, kit) : 'np';
            const needHook = SP.need && needS === 'verb' && SP.need.split(/\s+/).length <= 14 ? `Do you ${(0, rw_impact2_ts_1.baseForm)(SP.need, kit)}?` : '';
            // the hook is the first piece of the user's problem, whole when it is not long, else up to a clause boundary; a cut that leaves a fragment is not used as a hook
            const needInfo = (() => {
                if (!SP.need)
                    return { t: '', ok: false };
                const p0 = clean((0, rw_impact2_ts_1.needPieces)(SP.need)[0] || SP.need);
                const t = p0.length <= 170 ? p0 : (0, rw_impact2_ts_1.leadClause)(p0, 130, true) || (0, rw_impact2_ts_1.leadClause)(p0, 240, true) || '';
                if (!t)
                    return { t: (0, rw_impact_ts_1.clip)(p0, 140), ok: false };
                return { t, ok: t.split(/\s+/).length >= 6 && !/\b(?:and|or|of|for|to|the|a|an|by|from|in|on|with|that|either|neither|both|also|not)$/i.test(t) };
            })();
            const needLeadQ = needInfo.t;
            const qsFit = needInfo.ok ? qs.filter((x) => (0, rw_impact2_ts_1.shared)(x, needStems) >= 1) : qs;
            const needAsk = !needHook && SP.need && (weak || !qsFit.length) ? `Does this sound familiar: ${kit.lowerFirst(needLeadQ)}?` : '';
            const hook = needHook || needAsk || (qsFit.length ? qsFit[0] : '');
            const hookForms = needHook ? [needHook, `Do you recognise this: ${kit.lowerFirst(needLeadQ)}?`] : needAsk ? [needAsk, `Is this your situation: ${kit.lowerFirst(needLeadQ)}?`, `Sound familiar: ${kit.lowerFirst(needLeadQ)}?`] : qsFit.slice(0, 2);
            const nextHook = () => (hookForms.length ? fresh(...hookForms) : '');
            const hook2 = qsFit.length ? ((needHook || needAsk) ? qsFit[0] : qsFit[1] || '') : '';
            const altBack = alt ? (alt.kind === 'activity' ? alt.label : alt.kind === 'name' ? `relying on ${alt.label}` : `living with ${alt.label}`) : '';
            const subject = heroPhrase ? capFirst(heroPhrase) : capFirst((0, rw_impact_ts_1.clip)(clean(B.headline || oneBare), 60));
            const altGapOf = (a) => {
                const t = a.tail.replace(/^[,;\s]+/, '');
                if (!t)
                    return '';
                const m = t.match(/^(that|which|who|where|whose)\s+(.*)$/i);
                if (m)
                    return `${/[a-z]s$/i.test(a.label) && !/(?:ss|us|is)$/i.test(a.label) ? 'they' : 'it'} ${clean(m[2])}`;
                if (/^relying\b/i.test(t))
                    return `it relies${clean(t).slice('relying'.length)}`;
                if (/^relies\b/i.test(t))
                    return `it ${clean(t)}`;
                if (/^because\b/i.test(t))
                    return `it falls short ${clean(t)}`;
                if (/^with\b/i.test(t))
                    return `it comes ${clean(t)}`;
                return clean(t);
            };
            const weRest = (sent) => { const t = plain(sent); return t.startsWith(`${PC} `) ? t.slice(PC.length + 1).replace(/^(?:offers|is|can)\s+/, '') : t; };
            const diffForms = dMain ? [
                alt && startsWithP(dMain) ? `Unlike ${alt.label}, ${productMidSentence(plain(dMain), P)}` : `${alt ? `${capFirst(clean(alt.label))} is what ${aud} use today. ` : ''}${dMain}`,
                ...(dLead ? [alt && startsWithP(dLead) ? `Unlike ${alt.label}, ${productMidSentence(plain(dLead), P)}` : plain(dLead)] : []),
                `What sets it apart: ${plain(dLead || dMain)}`, `The difference: ${plain(dMain)}`, `In one line, the difference: ${plain(dLead || dMain)}`, `Put simply: ${plain(dLead || dMain)}`,
            ] : [];
            const nextDiff = () => (diffForms.length ? fresh(...diffForms) : '');
            const signOff = P.split(/\s+/).length > 3 ? 'The team' : `The ${P} team`;
            const feats = SP.features.slice(0, 12).map((x) => capFirst(clean(x)));
            const sections = [];
            const langNouns = (0, rw_impact2_ts_1.ownNounsOf)(SP.need ? (0, rw_impact2_ts_1.needPieces)(SP.need) : [], ownMeasures, dItems, kit);
            if (chosen.has('website')) {
                // One bold label and one line whatever was typed, so the layout never depends on how many figures were read.
                const proofStrip = proofAll.length ? `${proofAll.map((f) => proofText(f)).join('; ')}.` : 'no customer count, result or recognition was typed, so none is shown.';
                sections.push(`## Website Execution

### Homepage Hero
**Headline**
> "${heroLine}"

**Subheadline**
> ${nextRes()}${detail ? ` ${fresh(detail)}` : ''}

${bullets.length > 1 && !detail ? `Benefit points under the hero: ${bullets.slice(clauseShort ? 1 : 0, 5).join('; ')}.\n\n` : ''}${feats.length ? `**What it includes**\n${feats.map((x) => `- ${x}`).join('\n')}\n\n` : ''}${proofStrip ? `**Proof strip**: ${proofStrip}\n\n` : ''}${dMain ? `**Why ${P}**\n> ${nextDiff()}\n\n` : ''}${offers.length ? `**Offer**\n- ${capFirst((0, rw_impact2_ts_1.partText)(offers[0]))}\n\n` : ''}**Calls to action**
- Primary: "${primary}"
- Secondary: "${secondary}"
${vocab.length ? `\nWords ${lz.fn ? 'buyers in this team' : "this sector's buyers"} use, to work into the page: ${vocab.slice(0, 5).join(', ')}.\n` : ''}${proofSector ? `\nUnder the fold, ${lc1(clean(proofSector))}: use a real result of yours in that shape and its source.\n` : ''}`);
            }
            if (chosen.has('linkedin')) {
                const plainRes = (0, rw_impact2_ts_1.plainResult)(B, kit);
                const taglineA = headVerb ? `Helping ${aud} ${bareHead}` : plainRes ? `Helping ${aud} ${plainRes}` : '';
                const tagline = taglineA && taglineA.length <= 125 ? taglineA : subject.trim() ? `${PC}: ${subject}` : `${PC}: built for ${aud}`;
                const post1 = [nextHook(), '', nextRes(), dMain ? nextDiff() : '', '', hook2 ? `A question to put to your own team this week: ${hook2}` : 'Ask your own team how they handle this today.'].filter((x, i, a) => x !== '' || (a[i - 1] !== '' && i > 0)).join('\n');
                const stand = [...claims, ...recog, ...scaleFacts, ...figProof].slice(0, 4).map((f) => kit.lowerFirst((0, rw_impact2_ts_1.partText)(f)));
                const claimLine = stand.length ? `What stands behind it: ${stand.join('; ')}.` : '';
                const featLine = feats.length ? `${PC} includes ${feats.slice(0, 4).map((x) => kit.lowerFirst(x)).join('; ')}.` : '';
                // the answer to the alternative's objection says what the product does about the gap the user named (the alternative's tail and the problem sentences that name it), else it shows the difference
                const gapPieces = alt && SP.need ? (0, rw_impact2_ts_1.needPieces)(SP.need).filter((x) => x.toLowerCase().includes(alt.label.toLowerCase().split(/\s+/).slice(0, 3).join(' '))) : [];
                const gapStems = alt ? (0, rw_impact2_ts_1.stemSet)(alt.tail, ...gapPieces) : new Set();
                const whatItDoes = firstNp ? clean(firstNp) : B.headline && ['np', 'noun'].includes(headShape) ? clean(B.headline) : '';
                const doesScore = whatItDoes ? (0, rw_impact2_ts_1.shared)(whatItDoes, gapStems) : youCan ? (0, rw_impact2_ts_1.shared)(youCan, gapStems) : 0;
                const diffScore = dMain ? (0, rw_impact2_ts_1.shared)(plain(dLead || dMain), gapStems) : 0;
                const altShow = doesScore > diffScore ? (whatItDoes ? ` and show what it does instead: ${kit.lowerFirst(whatItDoes)}` : ` and show how ${P} lets them ${youCan}`) : dMain ? ` and show the difference: ${plain(dLead || dMain)}` : '';
                const offerLine = offers.length ? `Worth knowing: ${kit.lowerFirst((0, rw_impact2_ts_1.partText)(offers[0]))}.` : '';
                const post2 = [`${fresh(`How we would show it, not just say it: ${proofYou || 'one customer, one measure, before and after'}.`)}`, measures.length ? `The figures that matter here are ${measures.slice(0, 3).join(', ')}.` : '', featLine, claimLine, offerLine, '', objection0 ? `A fair question: "${objection0.objection.replace(/[.?!]+$/, '')}". Our answer: ${(0, rw_impact2_ts_1.toYou)(ctx.model && ctx.model !== 'saas' ? (0, rw_impact_ts_1.noSeatWords)(objection0.response) : objection0.response)}` : alt ? `A fair question: "${(0, rw_impact2_ts_1.altObjection)(alt).replace(/\.$/, '')}". Our answer: ${altGapOf(alt) ? `start from the gap (${altGapOf(alt)})` : `ask where it leaves ${aud} short`}${altShow}` : 'A fair question is what switching involves. We would answer it with a pilot.'].filter((x, i, a) => x !== '' || (a[i - 1] !== '' && i > 0)).join('\n');
                sections.push(`## LinkedIn Execution

### Company Page Tagline
> "${tagline}"

### Post Drafts

**Post 1: the question your buyers ask themselves**
\`\`\`
${post1}
\`\`\`

**Post 2: the claim and how you will prove it**
\`\`\`
${post2}
\`\`\`

**Post 3: a customer story** (write it only from a real customer who agreed)
Outline: the customer's situation, what they measured before, what changed, what they measure now${m0 ? ` (${measuresAreSector2 ? `${m0}${m1 && m1 !== m0 ? ` or ${m1}` : ''} ${m1 && m1 !== m0 ? 'are' : 'is'} typical in this sector` : `for example ${m0}`})` : ''}, and the customer's own words.
`);
            }
            if (chosen.has('cold_email')) {
                const verbBen = headVerb || (lead.length > 0 && (0, rw_impact2_ts_1.shapeOf)(lead[0].text, kit) === 'verb');
                // a subject line is short and whole: the question (cut before its last long phrase when needed), else the topic when it is a noun phrase, else the product's name
                const subjOk = (x, n) => x.length <= n && !/\b(?:and|or|of|the|a|an|that|with|to|for|in|on|by)$/i.test(x.replace(/\?$/, ''));
                const noBrackets = (x) => x.replace(/\s*\([^)]*\)/g, '').trim();
                const trimQ = (t, n) => {
                    const x = noBrackets(t);
                    if (x.length <= n)
                        return x;
                    let best = '';
                    for (const m of x.matchAll(/\s(?:at|in|with|without|across|for|by|on|through|that|which|so|while|using)\s/g)) {
                        const left = x.slice(0, m.index).trim();
                        if (left.length <= n && left.split(/\s+/).length >= 5 && !/\b(?:and|or|of|for|to|the|a|an|by|from|in|on|with|that|at)$/i.test(left))
                            best = left;
                    }
                    return best;
                };
                const subjVerb = ['verb', 'clause'].includes((0, rw_impact2_ts_1.shapeOf)(subject, kit));
                const subjCut = (() => { const c = kit.lowerFirst(subject).split(/\s+(?:that|which|with|for|who|using|across)\s+|[,;:]/)[0].trim(); return c.split(/\s+/).length >= 3 ? c : ''; })();
                const qFull = verbBen && youShort ? `How would you ${noBrackets(youShort)}?` : '';
                const qCut = verbBen && youShort && trimQ(youShort, 66) ? `How would you ${trimQ(youShort, 66)}?` : '';
                const subjCands = [[qFull, 80], [qCut, 80], [!subjVerb && subject.trim() ? `A question about ${kit.lowerFirst(subject)}` : '', 70], [!subjVerb && subjCut ? `A question about ${subjCut}` : '', 70], [P !== 'the product' ? `A question about ${P}` : '', 70], [`A question for ${aud}`, 70]];
                const subj1 = (subjCands.find(([x, n]) => x && subjOk(x, n)) || ['A quick question', 0])[0];
                sections.push(`## Cold Email Execution

Open each email with a trigger you can see for the buyer (a renewal, an audit, a season, a target); that is the one line only you can write.

### Email 1: problem-focused
**Subject**: ${subj1}

\`\`\`
Hello,

${hook ? (/^(?:Does this sound familiar|Do you recognise|Is this your situation|Sound familiar)/.test(hook) ? nextHook() : `A question I ask teams like yours: ${nextHook()}`) : `Teams like yours often weigh ${m0 || 'the same few measures'}.`}

${nextRes()}${dMain ? `\n${nextDiff()}` : ''}

${nextStep}

Best regards,
${signOff}
\`\`\`

### Email 2: value-focused
**Subject**: How we would prove it for you

\`\`\`
Hello,

Following up with how we would show the result, not just claim it: ${proofYou || 'one measure, before and after, on one team, agreed with you in advance'}.${feats.length ? `\n\nWhat it covers: ${feats.slice(0, 3).join('; ')}.` : ''}${resultProof.length ? `\n\n${resultProof.slice(0, 3).map((f) => `For context: ${kit.lowerFirst(proofText(f))}.`).join(' ')}` : ''}${offers.length ? `\n\nOne more thing: ${kit.lowerFirst((0, rw_impact2_ts_1.partText)(offers[0]))}.` : ''}

Worth a conversation?

Best regards,
${signOff}
\`\`\`

### Email 3: breakup
**Subject**: Closing the loop

\`\`\`
Hello,

I have reached out a few times about helping your team ${youShort || `see the result ${P} is built for`}.

If the timing is not right, no worries at all. ${objection0 ? `If "${objection0.objection.replace(/[.?!]+$/, '')}" is the concern, I can answer it in one call.` : 'If switching is the concern, I can answer it in one call.'}

Best regards,
${signOff}
\`\`\`
`);
            }
            if (chosen.has('sales_deck')) {
                const addAlternative = "To add: the alternative buyers use today (write it after 'Alternatives buyers use today:' in the statement)";
                const addDifference = "To add: what sets you apart (write it after 'What sets it apart:' in the statement)";
                const problemSlide = SP.need ? (0, rw_impact2_ts_1.needPieces)(SP.need).slice(0, 2).map((p) => (0, rw_impact2_ts_1.sentence)((0, rw_impact_ts_1.clip)(p, 420), kit)).join(' ') : `To add: the problem ${aud} face today (describe it on the Problem slide)`;
                sections.push(`## Sales Deck Execution

### Slide Structure

| Slide | Title | Content |
|-------|-------|---------|
| 1 | Title | ${P}: ${heroLine} |
| 2 | The Problem | ${problemSlide} |
| 3 | Cost of Inaction | ${m0 ? `The cost of staying as things are, in the measures your buyer tracks: ${[m0, m1].filter((x, i, a) => x && a.indexOf(x) === i).join('; ')}` : 'To add: the cost of the current approach in a measure the buyer tracks (show the baseline on the Cost of Inaction slide)'} |
| 4 | The Solution | ${nextRes()} |
| 5 | How It Works | ${feats.length ? feats.slice(0, 6).join('; ') : dItems.length ? dItems.slice(0, 3).map((d) => capFirst(clean((0, rw_impact_ts_1.takeLabel)(d).body.length > 150 ? leadOf((0, rw_impact_ts_1.takeLabel)(d).body, 120) : (0, rw_impact_ts_1.takeLabel)(d).body))).join('; ') : 'To add: how the product works (show the steps on the How It Works slide)'} |
| 6 | Differentiation | ${alt ? `Why ${P} rather than ${alt.label}` : addAlternative}${dItems.length ? `${alt ? '' : `. ${PC}`}: ${weRest(dLead || dMain)}` : `. ${addDifference}`} |
| 7 | Results | ${resultProof.length ? resultProof.slice(0, 4).map((f) => (0, rw_impact2_ts_1.partText)(f)).join('; ') : proofYou || 'To add: a measured customer result with its source (cite the period and source on the Results slide)'} |
| 8 | Case Study | To add: a customer story with the measure before and after the change (use an approved example on the Case Study slide) |
| 9 | Commercials | ${capFirst(commercialT)} |
| 10 | Next Steps | ${primary} |

### Key Slide: Differentiation
\`\`\`
${alt ? `Unlike ${alt.full}:\n\nThey: ${alt.full}${altGapOf(alt) ? `; ${altGapOf(alt)}` : ''}` : dItems.length ? `${addAlternative} (They: what does that option offer the buyer?)` : addAlternative}
${dItems.length ? `${P}: ${weRest(dLead || dMain)}` : addDifference}

To add: the figure your buyer already tracks${m0 ? ` (${m0})` : ''}, from a real customer (cite the source on the Differentiation slide)
\`\`\`
`);
            }
            if (chosen.has('product_demo')) {
                sections.push(`## Product Demo Execution

### ${demoWord === 'demo' ? 'Demo' : 'Walkthrough'} Script Structure (15 minutes)

**0-2 min: Context Setting**
> "Based on our conversation, here is what I will show you: how ${P} helps ${aud} ${youCan || 'reach the result they came for'}."${hook ? `\nA question to open with, in this sector's language: ${q(hook)}` : ''}

**2-8 min: Core Value Demonstration**
${dItems.length ? `Start with what sets ${P} apart. ${[nextDiff(), ...dSents.slice(1, 3).map((x) => fresh(x, `Also: ${plain(x)}`))].filter(Boolean).join(' ')} ` : ''}${feats.length ? `Then walk through what it includes, in this order: ${feats.slice(0, 8).join('; ')}. ` : "Then show the two or three features that answer the buyer's stated needs. "}Keep the order of what the buyer measures${measures.length ? `: ${measures.slice(0, 3).join(', ')}` : ''}.

**8-12 min: Differentiation Proof**
> "You might be wondering how this compares to ${alt ? alt.label : 'what you use today'}. Let me show you."
Show one thing they cannot get from ${alt ? alt.label : 'their current approach'}, using their own data or sites where you can.

**12-15 min: Close and Next Steps**
> "What would success look like for you in the first 90 days?"
> "The next step is ${nextNoun}."

### Best Practices
- Customise to their specific use case.
- Use their industry terms${vocab.length ? ` (${vocab.slice(0, 4).join(', ')})` : ''}.
- Show outcomes, not features.
- Leave time for questions and agree the next step before the end.
`);
            }
            // generic roles ("owner of the process the AI changes") are tied to the user's own words: the work the audience runs and the measure it carries
            const genericRoles = !!committee && !/\b(?:head|chief|officer|director|manager|vp|cto|cio|cfo|coo|ceo|ciso|cmo|president|controller|administrator)\b/i.test(`${committee.signer} ${committee.champion}`);
            const roleTopic = (() => { const m = A.aud.match(/\b(?:that|who|which)\s+(?:run|runs|handle|handles|manage|manages|operate|operates|own|owns)\s+(.{6,60}?)(?:,|;|$)/i); return m ? m[1].trim() : ''; })();
            const roleTail = genericRoles && roleTopic ? `; in your inputs, that means whoever owns ${roleTopic}${m0 ? ` and carries ${m0}` : ''}` : '';
            // One list: the order follows how buyers in this sector usually buy.
            const selfServe = ctx.model === 'saas' && !(v && ['cybersecurity', 'fintech', 'logistics-tech', 'vertical-saas', 'ai-native'].includes(v.id));
            const order = (selfServe
                ? [['website', 'Website + SEO', 'foundation: buyers research you here before they reply'], ['linkedin', 'LinkedIn Organic', 'awareness among your target roles'], ['cold_email', 'Cold Email', 'pipeline from named accounts'], ['sales_deck', 'Sales Deck', 'conversion once there is a conversation'], ['product_demo', 'Demo', 'proof of capability']]
                : [['cold_email', 'Cold Email', `direct outreach to the roles that buy${committee ? `: ${committee.signer}; ${committee.champion}${roleTail}` : ''}`], ['linkedin', 'LinkedIn Organic', 'awareness among those same roles'], ['sales_deck', 'Sales Deck', 'the story you tell once there is a meeting'], ['website', 'Website', 'credibility: proof, references and the facts buyers check'], ['product_demo', ctx.model === 'saas' || ctx.model === null ? 'Demo' : 'Walkthrough or pilot review', 'proof of capability']]).filter(([k]) => chosen.has(k));
            const missing = [];
            if (!named)
                missing.push({ give: 'product_name', changes: 'every line, which now says "the product"' });
            if (!alt)
                missing.push({ give: 'the alternative buyers use today, written in the statement as "Unlike X" or "Alternatives buyers use today: X"', changes: 'the comparison lines on the page, in the posts, the deck and the demo' });
            if (!dItems.length)
                missing.push({ give: 'what sets the product apart, written in the statement after "What sets it apart:"', changes: 'the why-us block, the key slide and the first part of the demo' });
            if (!proofAll.length)
                missing.push({ give: 'a customer count, a result or a recognition with its source (for example in target customer or key benefit)', changes: 'the proof strip, the emails and the results slide' });
            if (!args.business_model && !ctx.model)
                missing.push({ give: 'business_model', changes: 'the calls to action and the commercial terms' });
            const sh = (0, rw_impact2_ts_1.sharpenText)(missing);
            const headlineNote = headline.partial ? 'To add: a headline that names all the results\n\n' : '';
            return `# Channel Execution Playbook

${named ? `**Product supplied:** ${named}` : ''}

## What the copy is built from
- **The message**: ${heroLine}
- **The audience**: ${aud}${A.gloss ? ` (${A.gloss})` : ''}.${A.exclusion ? ` ${capFirst(clean(A.exclusion))}, so the copy speaks to ${aud} only.` : ''}
${dItems.length ? `- **Difference to carry**: ${plain(dShort)}\n` : ''}${alt ? `- **The alternative**: ${alt.label}.\n` : ''}${channelNote}
${ctx.line}

---

${sections.join('\n---\n\n')}
---
${v && !weak ? `
## Sector Language

Use the words buyers in ${lz.fn ? fnName(lz.fn) : v.name} use, and keep claims to what you can show. ${vocab.length ? `Words ${lz.fn ? 'buyers in this team' : 'this sector\'s buyers'} use: ${vocab.join(', ')}. ` : ''}${measures.length ? `What ${measuresAreSector2 ? (lz.fn ? 'this team' : 'the sector') : 'your results'} measure${measuresAreSector2 ? 's' : ''}: ${measures.join(', ')}.` : ''}${proofSector ? ` A proof point that lands: ${proofSector}` : ''}

---
` : (langNouns.length >= 3 ? `
## Language from Your Inputs

Use the words your own inputs use, and keep claims to what you can show. Words from your inputs: ${langNouns.join(', ')}.${measures.length ? ` What your results measure: ${measures.slice(0, 3).join(', ')}.` : ''}

---
` : '')}
## Channel Priority

${v ? `The order follows how deals usually run in ${v.name}: ${ctx.model && ctx.model !== 'saas' ? (0, rw_impact_ts_1.noSeatWords)(v.salesMotion) : v.salesMotion}\n\n` : ''}**Recommended Priority Order**:
${numbered(order.map(([, name, why]) => `${name} (${why})`))}

${sh ? `${sh}\n\n` : ''}${headlineNote}**Next Step**: Use \`IMPACT Full Audit\` for an input completeness score (how complete and specific your inputs are, not whether your positioning is right), with a generated positioning draft and a 30-day plan

${SUGGESTED}
`;
        }
    },
    // ---------------------------------------------------------------------------
    // Tool 8: Full Positioning Audit
    // ---------------------------------------------------------------------------
    impact_full_audit: {
        description: "Helps you decide whether your positioning is working and what to fix first. You give what your product does, your target customer and the problem you solve, plus optional company name, differentiation, competitors, current positioning, customer feedback and business model. You get a positioning audit: an input completeness score for each IMPACT step, the proof you already have, your current positioning checked in words, a recommended positioning with tagline options, a 30 day action plan and the measures to track. The score measures how complete your inputs are, not how strong your positioning is. Read-only for business data. It needs no sign-in and stores no inputs or outputs. Hosted usage metadata is recorded. Missing required fields or invalid values return an error naming what to supply or correct. Use this instead of impact_craft_message when you need a full positioning review across all six IMPACT steps.",
        inputSchema: {
            type: 'object',
            properties: {
                company_name: {
                    type: 'string',
                    description: "Your company name. Format is text. For example, \"invoice review service\"."
                },
                product_description: {
                    type: 'string',
                    description: "What your product does. Format is text. For example, \"checks invoice exceptions before approval\"."
                },
                target_customer: {
                    type: 'string',
                    description: "Who you serve. Format is text. For example, \"manufacturers with 200 to 500 employees\"."
                },
                problem_solved: {
                    type: 'string',
                    description: "The problem you solve. Format is text. For example, \"invoice exceptions delay month-end close\"."
                },
                key_differentiation: {
                    type: 'string',
                    description: "What makes you unique. Format is text. For example, \"checks invoice exceptions before approval\"."
                },
                competitors: {
                    type: 'array',
                    items: { type: 'string', description: "Format is text. For example, \"the current manual review process\"." },
                    description: "Main competitors. Format is a JSON array. For example, [\"the current manual review process\"]."
                },
                current_positioning: {
                    type: 'string',
                    description: "Your current positioning statement or tagline. Format is text. For example, \"manual invoice review\"."
                },
                customer_feedback: {
                    type: 'string',
                    description: "What customers say about you. Format is text. For example, \"The reviewer asked who owns unresolved exceptions.\"."
                },
                business_model: {
                    type: 'string',
                    enum: verticals_ts_3.BUSINESS_MODELS,
                    description: "How you sell (saas, services, connectivity, transactions, marketplace, hardware_software or investment). Used in the plan; read from your inputs when not given. It does not change the score. Format is text using one of the listed labels. For example, \"saas\"."
                }
            },
            required: ['product_description', 'target_customer', 'problem_solved']
        },
        execute: (args) => {
            const company = (args.company_name || '').trim() || 'your product';
            const competitors = args.competitors || ['Status quo', 'DIY solutions'];
            const differentiation = args.key_differentiation?.trim() && !statesAbsence(args.key_differentiation) && !/\b(?:not (?:yet )?established|unknown|unverified|no unique approach)\b/i.test(args.key_differentiation) ? args.key_differentiation : '';
            const givenCompetitors = (args.competitors || []).filter((c) => c && c.trim());
            const allFeedback = splitItems(args.customer_feedback).filter((x) => !statesAbsence(x));
            // A company-wide claim ("$8B+ deployed", "more than 1,000 teams use X") or a recognition is not a result a customer describes.
            const isCompanyClaim = (x) => /^(?:more than|over|about|around)?\s*[$]?\d[\d,.]*\+?\s*(?:billion|million|bn|[bm])\b/i.test(x.trim()) || /\bdeployed\b|\bassets under management\b|\bAUM\b/i.test(x) || /^(?:more than|over|about|around)?\s*[$\d][\d,.]*\+?\s*(?:[kmb]\b|million|billion)?\+?\s*(?:\w+\s+){0,3}(?:teams|companies|businesses|customers|users|clients|developers|enterprises|brands|merchants)\b/i.test(x.trim()) || /^(?:named|featured|recognised|recognized|ranked|winner|a leader|leader in)\b|\b(?:awards?|excellence award|magic quadrant|frost radar|major contender|enterprise innovator|gartner|forrester|idc|everest|hfs|g2|capterra|recogni[sz]ed|recognition|best [\w&' -]{3,40}(?:platform|solution|tool|software)|cio choice)\b/i.test(x);
            const companyClaims = allFeedback.filter(isCompanyClaim);
            const feedbackLimited = (x) => (0, text_signals_ts_1.claimRisk)(x).hold || (0, text_signals_ts_3.readSignal)(x, /\b(?:unmeasured|not (?:yet )?measured|no measurements?|not recorded|unknown)\b/i).state === 'affirmed';
            const heldFeedback = allFeedback.filter(feedbackLimited);
            const feedbackItems = allFeedback.filter((x) => !isCompanyClaim(x) && !feedbackLimited(x));
            const ctx = readContext(args.business_model, { core: [args.product_description], later: [args.key_differentiation, args.current_positioning], names: [args.company_name], context: [args.problem_solved, args.customer_feedback], buyer: [args.target_customer] });
            const v = ctx.v;
            const notes = { ...MODEL_NOTES[ctx.model || 'unknown'], commercial: /Business model: not stated/.test(ctx.line) ? MODEL_NOTES.unknown.commercial : MODEL_NOTES[ctx.model || 'unknown'].commercial };
            const lz = lensWithBuyer(v, args.target_customer, args.problem_solved, args.product_description);
            const vocab = lz.vocab;
            const committee = lz.fn ? { signer: lz.fn.buyer, champion: lz.fn.champion, championInferred: false, users: null, reviewers: [] } : v ? { ...committeeParts(v), ...(lz.team ? { champion: headOf(lz.team) } : {}) } : null;
            // Run 40S2: the scores count the characters the caller typed, not the backslashes of the escape pass (each backslash
            // and the character after it are one typed character), so an escaped value scores exactly like its twin.
            const typedLength = (s) => s.replace(/\\([\s\S])/g, '$1').replace(/\\$/, '').length;
            // Calculate scores based on input completeness and clarity (unchanged: owner decision D72 pauses the grade)
            const scores = {
                identify: 0,
                map: 0,
                pinpoint: 0,
                anchor: 0,
                craft: 0,
                translate: 0
            };
            // Scoring logic based on provided inputs
            // Identify Champions (based on target customer clarity)
            if (typedLength(args.target_customer) > 20 && args.target_customer.includes(' ')) {
                scores.identify = typedLength(args.target_customer) > 50 ? 85 : 70;
            }
            else {
                scores.identify = 45;
            }
            // Map Alternatives (based on competitors)
            if (competitors.length > 2) {
                scores.map = 80;
            }
            else if (competitors.length > 0 && competitors[0] !== 'Status quo') {
                scores.map = 65;
            }
            else {
                scores.map = 40;
            }
            // Pinpoint Value (based on differentiation)
            if (typedLength(differentiation) > 30) {
                scores.pinpoint = (0, text_signals_ts_3.hasSignal)(differentiation, /only|unique/i, 'unique') ? 85 : 70;
            }
            else {
                scores.pinpoint = 50;
            }
            // Anchor Market (based on target specificity)
            if ((0, text_signals_ts_3.hasSignal)(args.target_customer, /employees|revenue|Series/, 'specificity')) {
                scores.anchor = 80;
            }
            else if (args.target_customer.split(' ').length > 3) {
                scores.anchor = 65;
            }
            else {
                scores.anchor = 45;
            }
            // Craft Message (based on current positioning)
            if (args.current_positioning && typedLength(args.current_positioning) > 50) {
                scores.craft = (0, text_signals_ts_3.hasSignal)(args.current_positioning, /unlike|only/, 'unique') ? 85 : 70;
            }
            else if (args.current_positioning) {
                scores.craft = 55;
            }
            else {
                scores.craft = 30;
            }
            // Translate Execution (based on customer feedback indicating market presence)
            if (args.customer_feedback && allFeedback.length > 0 && typedLength(args.customer_feedback) > 50) {
                scores.translate = 75;
            }
            else if (args.customer_feedback && allFeedback.length > 0) {
                scores.translate = 55;
            }
            else {
                scores.translate = 35;
            }
            const overallScore = Math.round((scores.identify + scores.map + scores.pinpoint + scores.anchor + scores.craft + scores.translate) / 6);
            // This is an input rule tally, not a grade of positioning quality.
            const inputDescription = overallScore >= 85 ? 'Very complete: every area has detailed input'
                : overallScore >= 75 ? 'Mostly complete: a few inputs could be more specific'
                    : overallScore >= 65 ? 'Partly complete: several inputs are short or missing'
                        : overallScore >= 50 ? 'Thin: many inputs are short or missing'
                            : 'Very thin: most inputs are short or missing';
            // Find weakest areas
            const sortedScores = Object.entries(scores).sort((a, b) => a[1] - b[1]);
            const weakest = sortedScores.slice(0, 2);
            const strongest = sortedScores.slice(-2).reverse();
            // Tool name for each phase key (the tool list below names real tools, not phase keys).
            const phaseTool = {
                identify: 'impact_identify_champions', map: 'impact_map_alternatives', pinpoint: 'impact_pinpoint_value',
                anchor: 'impact_anchor_market', craft: 'impact_craft_message', translate: 'impact_translate_execution'
            };
            // ---- Words only (not part of the score): the generated positioning, tagline options, proof and word checks ----
            const problemShort = (0, text_signals_ts_1.claimRisk)(args.problem_solved).hold ? null : shortClause(shortText(args.problem_solved), 6);
            const diffShort = differentiation && !(0, text_signals_ts_1.claimRisk)(differentiation).hold ? shortClause(differentiation, 5) : null;
            const taglines = [];
            const heldClaimSources = [args.key_differentiation, args.current_positioning, args.product_description, args.problem_solved].filter((x) => !!x && (0, text_signals_ts_1.claimRisk)(x).hold);
            // A reported problem does not establish that it has been solved; do not turn it into a solved claim.
            if (diffShort && !['base', 'third'].includes(kindOf(diffShort)))
                taglines.push(`"${capFirst(diffShort)}"`);
            taglines.push(`"Built for ${shortAudience(shortText(noNotes(args.target_customer)))}"`);
            // Run 20 round 1: more options, each built from the user's own words and cut at a clause end.
            const diffWide = differentiation && !(0, text_signals_ts_1.claimRisk)(differentiation).hold ? shortClause(differentiation, 9) : null;
            if (diffWide && diffWide !== diffShort && !['base', 'third'].includes(kindOf(diffWide)))
                taglines.push(`"${capFirst(diffWide)}"`);
            const posLead = (args.current_positioning || args.product_description || '').split(/[:;]|\s-\s/)[0].trim();
            const posShort = posLead && !(0, text_signals_ts_1.claimRisk)(args.current_positioning || args.product_description || '').hold && shortClause(posLead, 9);
            // Some words such as "clear" can also be adjectives. Preserve an intact
            // supplied line in that case, never a clipped predicate from a longer claim.
            const suppliedPhrase = posShort && posShort === clean(args.current_positioning || '') && NOUNISH.has(posShort.split(/\s+/)[0].toLowerCase());
            if (posShort && (suppliedPhrase || !['base', 'third'].includes(kindOf(posShort))) && !taglines.some((t) => t.toLowerCase().includes(posShort.toLowerCase())))
                taglines.push(`"${capFirst(posShort)}"`);
            // When no clause of 9 words or fewer exists, the first words of the differentiation and of the positioning (never ending on a joining word) are offered.
            for (const src of [differentiation, posLead]) {
                const fw = src && !(0, text_signals_ts_1.claimRisk)(src).hold && !heldClaimSources.some(x => x.startsWith(src)) ? leadPhrase(src) : '';
                if (fw && !['base', 'third'].includes(kindOf(fw)) && fw.split(/\s+/).length >= 3 && !taglines.some((t) => t.toLowerCase().includes(fw.toLowerCase())))
                    taglines.push(`"${capFirst(fw)}"`);
            }
            const visibleTaglines = taglines.map((t) => (SUPERLATIVE.test(t) && !/Only if true/.test(t) ? `[Only if true and provable: ${t}]` : t)).filter((t) => { const w = t.replace(/^\[Only if true and provable: |\]$/g, '').replace(/^"|"$/g, '').split(/\s+/); return w.length <= 9 && !/^(?:combined|made|built|based|layered|powered)$/i.test(w[w.length - 1]); });
            // One sentence a seller can paste, from the same fields. What still needs a check stands below it, never inside it.
            const buyerWords = mid(noNotes(args.target_customer).length <= 90 ? noNotes(args.target_customer) : shortAudience(args.target_customer));
            const shortDescription = (0, text_signals_ts_1.claimRisk)(args.product_description).hold ? '' : (0, first_words_ts_1.firstClause)(args.product_description, FRAME_AT);
            const whatItIs = (() => {
                if (!shortDescription)
                    return '';
                if ((0, first_words_ts_1.nameBeforeVerb)(shortDescription) || shortDescription.startsWith(`${company}'s `))
                    return shortDescription;
                const words = shortDescription.toLowerCase().startsWith(`${company.toLowerCase()} `) ? shortDescription.slice(company.length + 1) : shortDescription;
                if (['base', 'third'].includes(kindOf(words)))
                    return diffSentence(company, words);
                const thing = /^(?:the|an?)\s/i.test(words) || !/\b(?:platform|tool|system|app|service|suite|solution|product|network|marketplace|engine|company|provider|agency|assistant|partner)$/i.test(words.split(/\s(?:for|that|which|with|by|of|to|in|from)\s/)[0]) ? mid(words) : `${aOrAn(words)} ${mid(words)}`;
                return `${company} is ${thing}`;
            })();
            const differenceWords = differentiation && !(0, text_signals_ts_1.claimRisk)(differentiation).hold ? (0, first_words_ts_1.firstClause)(differentiation, 170) : '';
            const itDoes = differenceWords ? (0, rw_impact2_ts_1.differenceSentence)('It', differenceWords, { kindOf, lowerFirst, toBaseVerb, capFirst, mid, noNotes, shortAud: shortAudience }, diffSentence).replace(/\.$/, '') : '';
            // "Named reviewer resolves exceptions" is a sentence of its own and cannot follow "it offers".
            const before = differenceWords.toLowerCase().split(/\s+(?:that|which|who|for|with|to|of|in|on)\s/)[0].split(/\s+/).slice(1, 5);
            const ownSentence = /^It offers /.test(itDoes) && before.some((w) => thirdBase(w) !== null);
            const gated = !!itDoes && gateClaim(differentiation, itDoes) !== itDoes; // a superlative stays below, with its caution
            const rivals = joinList(givenCompetitors.slice(0, 3).map((c) => labelOf(c)), 'or');
            const differencePart = !itDoes || gated ? ''
                : /^It [a-z]/.test(itDoes) && !ownSentence ? `${rivals ? `unlike ${rivals}, ` : ''}${whatItIs ? 'it' : company}${itDoes.slice(2)}`
                    : `what sets it apart${rivals ? ` from ${rivals}` : ''}: ${lowerFirst(differenceWords)}`;
            const positioning = `For ${buyerWords}, ${[whatItIs, differencePart].filter(Boolean).join('; ') || `${company} still needs a description you can support`}.`;
            // Inputs are already escaped: keep the punctuation and never leave a cut escape.
            const bounded = (value) => `"${value.trim().length > 280 ? value.trim().slice(0, 280).replace(/\\+$/, '') + '...' : value.trim()}"`;
            // A missing, held or superlative difference is said beside the sentence, so the short view shows the gap too.
            const openDifference = !differentiation ? '> Difference not established: what verified difference does the buyer recognise?'
                : (0, text_signals_ts_1.claimRisk)(differentiation).hold ? `> Difference held for evidence: ${bounded(differentiation)}`
                    : gated ? `> [Only if true and provable: ${rivals ? `unlike ${rivals}, ` : ''}it${itDoes.slice(2)}]` : '';
            const positioningNotes = [
                '**Before you use it:**',
                `- Problem described: ${bounded(args.problem_solved)}`,
                ...(whatItIs ? [] : [`- Description held for evidence: ${bounded(args.product_description)}`]),
                feedbackItems.length ? `- Reported customer observation: ${q(shortText(feedbackItems[0], 160))}` : '- Result: not supplied. Add a customer outcome you can support.',
                ...(differentiation && !(0, text_signals_ts_1.claimRisk)(differentiation).hold ? [`- Difference described: ${bounded(differentiation)}. Use this claim only if you can support it.`] : []),
                ...(givenCompetitors.length ? [] : ['- Alternative: not supplied. Name what buyers use today before using this draft.']),
            ];
            const stop = new Set('the and for with who that this our your their its are was were been from they them you can will not but all any'.split(' '));
            const wordsOf = (s) => (s.toLowerCase().match(/[a-z][a-z-]{2,}/g) || []).filter((w) => !stop.has(w));
            const cur = (args.current_positioning || '').trim();
            const targetWords = wordsOf(args.target_customer);
            const curWords = wordsOf(cur);
            const yn = (b) => (b ? 'Yes' : 'No');
            const genericHits = [...new Set((cur.match(/\b(smarter way|smarter|leading|best-in-class|world-class|cutting-edge|next-generation|innovative|seamless|powerful|robust|all-in-one|revolutionary|solution|platform)\b/gi) || []).map((w) => w.toLowerCase()))];
            const checks = cur ? `| Word check on your current positioning | Result |
|---|---|
| Names the buyer (shares a word with your target customer) | ${yn(targetWords.some((w) => curWords.includes(w)))} |
| Names an alternative or says what it replaces | ${yn(/\b(unlike|instead of|rather than|than|versus|vs\.?|replaces?|replacing)\b/i.test(cur) || givenCompetitors.some((c) => cur.toLowerCase().includes(nameOf(c).toLowerCase())))} |
| States a result (a number or a result word) | ${yn(/\d/.test(cur) || /\b(cut|cuts|reduce|reduces|grow|grows|save|saves|faster|fewer|more|less|lower|higher|increase|improve|improves|win|wins|fix|fixes)\b/i.test(cur))} |
| Uses generic words | ${genericHits.length ? `Yes: ${genericHits.join(', ')}` : 'No'} |` : 'No current positioning was supplied, so there is nothing to check in words. Add current positioning.';
            return `# IMPACT Positioning Audit

## Company Overview
**Company**: ${args.company_name || 'not supplied'}
**Product**: ${args.product_description}
**Target**: ${args.target_customer}
**Problem**: ${args.problem_solved}
**Differentiation**: ${args.key_differentiation || 'not supplied'}
**Competitors**: ${givenCompetitors.length ? givenCompetitors.join('; ') : 'not supplied (the score uses the default alternatives: status quo and DIY solutions)'}
${args.current_positioning ? `**Current Positioning**: ${args.current_positioning}` : ''}
${args.customer_feedback ? `**Customer Feedback**: ${args.customer_feedback}` : ''}
${ctx.line}${longNote(args.product_description, args.target_customer, args.problem_solved, args.key_differentiation, args.current_positioning, args.customer_feedback)}

---

## Input detail checklist

**Input completeness score: ${overallScore}/100**
**This is not a positioning quality grade.** It is a rule tally based on input length, supplied fields and matched words. Buyer evidence is needed to assess the positioning.
**Inputs**: ${inputDescription}
**What this score measures**: how complete and specific your inputs are, not whether your positioning is right. Longer inputs and certain words (such as only, unique, unlike, employees, revenue and Series) raise it.

| Phase | Input rule score | Input detail | Priority |
|-------|-------|--------|----------|
| **I**: Identify Champions | ${scores.identify}/100 | ${scores.identify >= 70 ? 'Detailed' : scores.identify >= 50 ? 'Partial' : 'Thin'} | ${scores.identify < 60 ? 'High' : 'Low'} |
| **M**: Map Alternatives | ${scores.map}/100 | ${scores.map >= 70 ? 'Detailed' : scores.map >= 50 ? 'Partial' : 'Thin'} | ${scores.map < 60 ? 'High' : 'Low'} |
| **P**: Pinpoint Value | ${scores.pinpoint}/100 | ${scores.pinpoint >= 70 ? 'Detailed' : scores.pinpoint >= 50 ? 'Partial' : 'Thin'} | ${scores.pinpoint < 60 ? 'High' : 'Low'} |
| **A**: Anchor Market | ${scores.anchor}/100 | ${scores.anchor >= 70 ? 'Detailed' : scores.anchor >= 50 ? 'Partial' : 'Thin'} | ${scores.anchor < 60 ? 'High' : 'Low'} |
| **C**: Craft Message | ${scores.craft}/100 | ${scores.craft >= 70 ? 'Detailed' : scores.craft >= 50 ? 'Partial' : 'Thin'} | ${scores.craft < 60 ? 'High' : 'Low'} |
| **T**: Translate Execution | ${scores.translate}/100 | ${scores.translate >= 70 ? 'Detailed' : scores.translate >= 50 ? 'Partial' : 'Thin'} | ${scores.translate < 60 ? 'High' : 'Low'} |

---

## Most detailed inputs
${strongest.map(([phase, score]) => score < 50 ? `
### Least thin input: ${phase.charAt(0).toUpperCase() + phase.slice(1)} (${score}/100)
Rated Thin: it is listed here only because the other areas scored lower.
` : `
### ${phase.charAt(0).toUpperCase() + phase.slice(1)} (${score}/100)
${phase === 'identify' ? `Your target customer ("${shortText(noNotes(args.target_customer))}") is long and specific enough for a high score in this area.` : ''}
${phase === 'map' ? `You named ${competitors.length} competitor${competitors.length === 1 ? '' : 's'}; this area counts how many you name, not who they are.` : ''}
${phase === 'pinpoint' ? (args.key_differentiation ? `Your differentiation ("${shortText(args.key_differentiation)}") is long enough for a high score in this area${score >= 85 ? ' and states a differentiator' : ''}.` : 'No differentiation supplied yet.') : ''}
${phase === 'anchor' ? (score >= 80 ? `Your target customer mentions employees, revenue or a funding series.` : `Your target customer is several words long.`) : ''}
${phase === 'craft' ? (score >= 85 ? `Your current positioning is long and states a contrast.` : score >= 70 ? `Your current positioning is long.` : `You supplied a current positioning statement.`) : ''}
${phase === 'translate' ? `You supplied customer feedback; this area scores its length, not what it says.` : ''}
`.replace(/\n{2,}/g, '\n')).join('')}

---

## Sentences read by score rules
- Differentiation: ${(0, text_signals_ts_3.readSignal)(differentiation, /only|unique/i, /no other vendor|one.of.a.kind/i).evidence.join('; ') || 'No affirmative differentiator was clear.'}
- Target specificity: ${(0, text_signals_ts_3.readSignal)(args.target_customer, /employees|revenue|Series/, /staff|annual sales|funding round/i).evidence.join('; ') || 'No employee, sales or funding fact was clear.'}
- Positioning: ${(0, text_signals_ts_3.readSignal)(args.current_positioning || '', /unlike|only/, /no other vendor|one.of.a.kind/i).evidence.join('; ') || 'No affirmative contrast was clear.'}

## Areas to work on next
${weakest.map(([phase, score]) => `
### ${phase.charAt(0).toUpperCase() + phase.slice(1)} (${score}/100)

${score >= 70 ? 'This input is already detailed: sharpen it next.' : `**Input**: ${phase === 'identify' ? 'Your target customer is short. Who exactly is your buyer?' :
                phase === 'map' ? `This area counts the competitors you name, and you named ${givenCompetitors.length || 'none'}. Naming more of the alternatives customers consider raises it.` :
                    phase === 'pinpoint' ? `${args.key_differentiation ? 'Your differentiation is short.' : 'You supplied no differentiation.'} What specific outcomes do customers achieve?` :
                        phase === 'anchor' ? 'Your target customer does not mention employees, revenue or a funding series. What makes a company ideal for you?' :
                            phase === 'craft' ? `${args.current_positioning ? 'Your current positioning is short.' : 'You supplied no current positioning statement.'} How do you articulate your unique value?` :
                                `${args.customer_feedback ? 'Your customer feedback is short.' : 'You supplied no customer feedback.'} How does positioning show up in your channels?`}`}

**Action**: Run \`impact_${phase === 'identify' ? 'identify_champions' : phase === 'map' ? 'map_alternatives' : phase === 'pinpoint' ? 'pinpoint_value' : phase === 'anchor' ? 'anchor_market' : phase === 'craft' ? 'craft_message' : 'translate_execution'}\` to add this detail.

**Possible input score change**: +${20 - Math.floor(score / 10)} points to this area when you add the detail above ${EXAMPLE}
`).join('')}

---

## Proof You Already Have

${heldFeedback.length ? `**Adverse or unsupported feedback, held out of proof:**\n${list(heldFeedback)}\n\n` : ''}${companyClaims.length ? `Company claims you supplied (about the company as a whole, not a customer result; show them as company claims and cite their source):\n${list(companyClaims)}\n\n` : ''}${feedbackItems.length ? `Customer observations you supplied, not independently verified (check each source and its scope before using it as evidence):\n${list(feedbackItems)}\n` : companyClaims.length ? 'No customer result was supplied beyond the company claims above. Add what a customer says or a result they report.' : heldFeedback.length ? 'The feedback supplied is held above; no usable customer result is available as proof. Collect a customer-confirmed result with its baseline, period and source.' : 'No customer feedback was supplied, so there is no proof to list. Add customer feedback (what customers say, or results they report).'}${v ? `${feedbackItems.length ? '' : '\n'}\nWhat a good proof point looks like in ${lz.fn ? fnName(lz.fn) : v.name}: ${lz.proof}\n` : ''}

---

## Your Current Positioning, Checked in Words

These checks read your words only. They are not part of the score above.

${checks}

---

## Recommended Positioning

Based on your inputs, here's a generated positioning statement:

> ${positioning}${openDifference ? `\n${openDifference}` : ''}

${positioningNotes.join('\n')}

### ${visibleTaglines.length === 1 ? 'Tagline option' : 'Tagline Options'}
${heldClaimSources.length ? 'Unsupported or generic claims were held out of these options. A proof review is needed before drafting a claim from them.\n' : ''}${numbered(visibleTaglines)}

---

## 30-Day Action Plan

### Week 1: Foundation
- [ ] Confirm who champions and who signs: ${committee ? `${committee.champion} and ${committee.signer} (this sector's usual committee)` : 'the champion and the economic buyer'}
- [ ] Document 5+ weaknesses of ${givenCompetitors.length ? joinList(givenCompetitors.map((c) => labelOf(c)), 'and') : 'your alternatives'} from customer research
- [ ] ${feedbackItems.length ? 'Check each supplied result against its source, period and permission before using it as proof' : 'Collect a customer-confirmed result with a baseline, period and source; no customer proof is available to turn into proof points yet'}

### Week 2: Positioning
- [ ] Finalize positioning statement (3 variations)
- [ ] Test with 5 existing customers
- [ ] Refine based on feedback

### Week 3: Execution
- [ ] Update your ${notes.assets}${vocab.length ? `, in the words this sector's buyers use (${vocab.slice(0, 6).join(', ')})` : ''}
${v ? `- [ ] Prepare answers to this sector's usual objections: ${v.objections.map((o) => `"${o.objection}"`).join('; ')}\n` : ''}- [ ] Be ready to discuss what buyers weigh in a business like yours: ${notes.commercial}\n
### Week 4: Validation
- [ ] A/B test messaging in outreach
- [ ] Track ${lz.metrics.length ? lz.metrics.slice(0, 3).join(', ') : 'the measures your buyers already use'}
- [ ] Gather qualitative feedback from prospects

---

## Measures To Track

The operations owner should record a baseline and agree a target before the plan is approved. Neither has been supplied here.

| Measure | Baseline (yours) | Target (yours) |
|---------|------------------|----------------|
${(lz.metrics.length ? lz.metrics.slice(0, 4) : ['A measure of reach', 'A measure of conversion', 'A measure of cycle time']).map((m) => `| ${m} | Not supplied | Not agreed |`).join('\n')}

**Investment**: decide how many hours your team can give to positioning work; this tool does not estimate it.

---

## Tools to Use Next

Based on your scores, prioritize these tools:

1. **\`${(0, text_signals_ts_1.readerLabel)(phaseTool[weakest[0][0]])}\`**: Address your lowest-scoring area first
2. **\`${(0, text_signals_ts_1.readerLabel)(phaseTool[weakest[1][0]])}\`**: Then the second-lowest-scoring area
${[['impact_craft_message', 'Synthesize into final positioning'], ['impact_translate_execution', 'Activate across channels']]
                .filter(([t]) => t !== phaseTool[weakest[0][0]] && t !== phaseTool[weakest[1][0]])
                .map(([t, what], i) => `${i + 3}. **\`${t}\`**: ${what}`).join('\n')}

${SUGGESTED}
`;
        }
    }
};
// =============================================================================
// SERVER HANDLERS
// =============================================================================
// =============================================================================
// SERVER (shared by the stdio entry below and netlify/functions/mcp.mjs)
// Added for the hosted connector: tool titles and annotations, and a clear
// message when a required input is missing. Tool code above is unchanged.
// =============================================================================
exports.SERVER_NAME = 'impact-mcp';
exports.SERVER_VERSION = '2.2.28';
// Every tool only builds text from its inputs: no storage, no network, no side effects.
const TOOL_TITLES = {
    "impact_get_framework": "IMPACT Framework Guide",
    "impact_identify_champions": "Identify Champions",
    "impact_map_alternatives": "Map Alternatives",
    "impact_pinpoint_value": "Pinpoint Value",
    "impact_anchor_market": "Anchor Market",
    "impact_craft_message": "Craft Message",
    "impact_translate_execution": "Translate Execution",
    "impact_full_audit": "IMPACT Full Audit"
};
// Older callers put a standalone selection request in these free text
// slots. Keep their routing separate from a request alongside the brief.
// Check every legacy slot against the corresponding published input schema.
const SOFTWARE_REQUEST_FIELDS = {
    impact_get_framework: ['sector'],
    impact_identify_champions: ['product_description'],
    impact_map_alternatives: ['your_product'],
    impact_pinpoint_value: ['category', 'unique_capability'],
    impact_anchor_market: ['product_description'],
    impact_craft_message: ['target_customer', 'customer_need'],
    impact_translate_execution: ['positioning_statement'],
    impact_full_audit: ['product_description', 'problem_solved'],
};
function withMeta(tool) {
    const title = TOOL_TITLES[tool.name] ?? tool.name;
    return {
        ...tool,
        title,
        annotations: { title, readOnlyHint: true, destructiveHint: false, openWorldHint: false },
    };
}
const currencyMark = String.raw `(?:s\$|us\$|[$₹€£]|usd|sgd|inr|eur|gbp|aed|rs\.?)`;
const NEGATIVE_AMOUNT = new RegExp(String.raw `${currencyMark}\s*[-−]\s*\d|(^|[\s(:=,;])[-−]\s*${currencyMark}?\s*\d[\d,]*(?:\.\d+)?(?![\d,.]|\s*%)`, 'i');
const NEGATIVE_MONEY = /[-−]\s?[$₹€£]\s*\d|[$₹€£]\s*[-−]\s*\d|\b(?:mrr|arr|cac|ltv|acv)\b[:\s]*[-−]\s*\d/i;
const AMOUNT_RANGE = new RegExp(String.raw `\d\s*(?:[kmbl]|lacs?|lakhs?|cr|crores?)?\s*(?:-|\u2013|\u2014|to)\s*${currencyMark}?\s*\d`, 'i');
function checkValue(schema, holder, key, path, problems) {
    const box = holder;
    const value = box[key];
    if (value === undefined || (value === null && !Array.isArray(holder)))
        return;
    // Match the hosted MCP limit for text, including array entries and numeric text.
    if (typeof value === "string" && value.length > 4000) {
        problems.push(`${path} is longer than 4,000 characters. Shorten it`);
        return;
    }
    if (schema.type === "string" && typeof value !== "string") {
        problems.push(`${path} must be text`);
        return;
    }
    if (schema.type === "array" && !Array.isArray(value)) {
        problems.push(`${path} must be a list`);
        return;
    }
    if (schema.properties && typeof value === "object" && !Array.isArray(value)) {
        for (const [k, p] of Object.entries(schema.properties))
            checkValue(p, value, k, path ? `${path}.${k}` : k, problems);
        return;
    }
    if (schema.items && Array.isArray(value)) {
        value.forEach((_, i) => checkValue(schema.items, value, i, `${path}[${i}]`, problems));
        return;
    }
    if (Array.isArray(schema.enum) && typeof value === "string" && !schema.enum.includes(value)) {
        problems.push(`${path} must be one of: ${schema.enum.join(", ")}`);
        return;
    }
    if (schema.type !== "number" && schema.type !== "integer")
        return;
    let v = value;
    if (typeof v === "string") {
        const n = v.trim() === "" ? NaN : Number(v.replace(/,/g, "").trim());
        if (!Number.isFinite(n)) {
            problems.push(`${path} must be a number, written with digits only (for example 220000)`);
            return;
        }
        box[key] = n;
        v = n;
    }
    if (typeof v !== "number" || !Number.isFinite(v)) {
        problems.push(`${path} must be a number`);
        return;
    }
    if (typeof schema.minimum === "number" && v < schema.minimum)
        problems.push(`${path} must be ${schema.minimum} or more`);
    if (typeof schema.exclusiveMinimum === "number" && v <= schema.exclusiveMinimum)
        problems.push(`${path} must be more than ${schema.exclusiveMinimum}`);
    if (typeof schema.maximum === "number" && v > schema.maximum)
        problems.push(`${path} must be ${schema.maximum} or less`);
}
const MONEY_TEXT = { impact_anchor_market: ["average_deal_size"], impact_identify_champions: ["price_point"] };
const METRIC_TEXT = {};
const ONE_AMOUNT = { impact_anchor_market: ["average_deal_size"] };
function checkRequiredInputs(name, args) {
    const tool = tools[name];
    if (!tool) {
        return `Unknown tool: ${(0, escape_inputs_ts_1.escapeText)(String(name))}. Available tools: ${Object.keys(tools).map(text_signals_ts_1.readerLabel).join(', ')}.`;
    }
    const required = tool.inputSchema.required ?? [];
    // Run 16 R16-10 (rule B52): a required text (a string with no fixed list of choices) that is empty or only whitespace counts as missing.
    const props = (tool.inputSchema.properties ?? {});
    const blankText = (key) => typeof args?.[key] === "string" && args[key].trim() === "" && props[key]?.type === "string" && !Array.isArray(props[key]?.enum);
    const missing = required.filter((key) => args?.[key] === undefined || args?.[key] === null || blankText(key));
    if (missing.length > 0) {
        return `Missing required input for ${(0, text_signals_ts_1.readerLabel)(name)}: ${missing.map(text_signals_ts_1.readerLabel).join(', ')}. Provide ${missing.length === 1 ? 'it' : 'them'} and call the tool again.`;
    }
    // Decision N2 (run 6) and run 7: schema limits at any depth, choices, money text and single amounts.
    const problems = [];
    if (args) {
        for (const [k, p] of Object.entries(tool.inputSchema.properties ?? {}))
            checkValue(p, args, k, k, problems);
    }
    for (const key of MONEY_TEXT[name] ?? []) {
        const raw = args?.[key];
        if (typeof raw !== "string")
            continue;
        if (NEGATIVE_AMOUNT.test(raw))
            problems.push(`${key} must not contain a negative amount`);
        else if ((0, anchor_sizing_ts_1.readAmount)(raw).ambiguous)
            problems.push(`${key} is unclear. Please give one amount without thousands separators and use a decimal point for any fraction`);
    }
    for (const key of METRIC_TEXT[name] ?? []) {
        const raw = args?.[key];
        if (typeof raw === "string" && NEGATIVE_MONEY.test(raw))
            problems.push(`${key} must not contain a negative amount of money`);
    }
    for (const key of ONE_AMOUNT[name] ?? []) {
        const raw = args?.[key];
        if (typeof raw === "string" && AMOUNT_RANGE.test(raw))
            problems.push(`${key} must be one amount`);
    }
    if (problems.length > 0) {
        return `Invalid input for ${(0, text_signals_ts_1.readerLabel)(name)}: ${problems.map(text_signals_ts_1.readerIssue).join("; ")}.`;
    }
    return null;
}
/** Run 21c round 3: a product typed as a long description is named in running sentences by its noun phrase ("Freight visibility platform"); a clear name is used as typed. The Product line keeps the full text. */
function runningName(text) {
    const t = text.replace(/\s+/g, ' ').trim();
    const name = (0, first_words_ts_1.nameBeforeVerb)(t);
    if (name)
        return name;
    if (!t || (t.split(' ').length <= 6 && t.length <= 60))
        return t;
    const head = t.split(/[:;]|,\s/)[0].replace(/\s*\([^)]*\)/g, '').trim(); // a bracket note is not part of a short name
    const words = head.split(' ');
    if (words.length <= 6 && head.length <= 60)
        return head;
    const j = words.findIndex((w, i) => i >= 2 && /^(?:that|which|who|where|for|with|by|from|to|connects?|helps?|lets?|gives?|makes?|builds?|runs?|designs?|turns?|unifies?|joins?|uses?)$/i.test(w));
    // "Freight platform powered by ..." ends on a participle, which is no name either
    if (j >= 2 && j <= 7 && !/(?:ed|built|made)$/i.test(words[j - 1]))
        return words.slice(0, j).join(' ');
    return ''; // the first few words of a sentence are no name; the caller says "Your product"
}
// Run 42B (set M): a typed result that opens with a framing phrase ("A featured case study states that ...", "The home page cites ...") keeps its claim and its label; the framing phrase is dropped so no later step can cut the text to that phrase.
const FRAMING = /^\s*(?:(?:a|an|the|one|our|their)\s+)?(?:[\w'’-]+\s+){0,5}?(?:page|site|website|study|case study|story|report|review|headline|article|press release|testimonial|survey|analysis|analyst|customer|customers|brand|award|ranking)\s+(?:also\s+)?(?:states?|says?|cites?|reports?|notes?|shows?|claims?|highlights?|reads?|quotes?|lists?|features?|mentions?|describes?)\s+(?:that\s+)?(?=\S)/i;
function dropFraming(text) {
    const m = FRAMING.exec(text);
    if (!m || m[0].split(/\s+/).length > 14)
        return text;
    let rest = text.slice(m[0].length).trim();
    if (rest.split(/\s+/).length < 3)
        return text;
    return /\((?:[^()]*)\)\s*\.?$/.test(rest) ? rest : `${rest.replace(/[.\s]+$/, '')} (page claim)`;
}
const FRAMED_FIELDS = ['key_benefit', 'key_outcome'];
// Run 42B: every tool takes the same optional your_sector.
for (const t of Object.values(tools)) {
    const props = (t.inputSchema.properties ??= {});
    props.your_sector = { type: 'string', enum: [...exports.YOUR_SECTOR_VALUES], description: YOUR_SECTOR_DESCRIPTION };
}
// Preserve each supplied passage once, including overlapping contract fields.
function heldClaimEvidence(args) {
    const recorded = [];
    return ['product_name', 'target_customer', 'key_benefit', 'positioning_statement']
        .filter(field => typeof args[field] === 'string' && args[field].trim())
        .map(field => {
        let text = args[field];
        for (const prior of [...recorded].sort((a, b) => b.text.length - a.text.length))
            if (prior.text.length >= 40 && text.includes(prior.text)) {
                text = text.split(prior.text).join(`(see supplied ${prior.field.replace(/_/g, ' ')} above)`);
            }
        recorded.push({ field, text: args[field] });
        return `**Supplied ${field.replace(/_/g, ' ')} (unvalidated):** ${text}`;
    }).join('\n\n');
}
function createServer() {
    const server = new index_js_1.Server({ name: exports.SERVER_NAME, version: exports.SERVER_VERSION }, { capabilities: { tools: {} }, ...(build_profile_ts_1.BUILD_PROFILE.profile !== "current" ? { instructions: conversation_guidance_ts_1.CONVERSATION_INSTRUCTIONS } : {}) });
    if (build_profile_ts_1.BUILD_PROFILE.profile !== "current")
        (0, widget_layer_ts_1.attachWidgets)(server);
    server.setRequestHandler(types_js_1.ListToolsRequestSchema, async () => ({
        tools: Object.entries(tools).map(([name, config]) => withMeta((0, conversation_guidance_ts_1.conversationDefinition)({ name, description: config.description, inputSchema: config.inputSchema }))),
    }));
    server.setRequestHandler(types_js_1.CallToolRequestSchema, async (request, extra) => {
        // Run 20 round 1d (D086), the one choke point: every tools/call (stdio, hosted /mcp and /api/tools all come through here)
        // reaches a tool here. Run 40S (D6, safe by design): the input checks read the text as typed (hidden characters removed); then every text is escaped once, so nothing the caller typed can form markup in any answer. The words stay (src/escape-inputs.ts).
        let typed = (0, escape_inputs_ts_1.cleanDeep)(request.params.arguments);
        const inputEvidence = (0, input_evidence_ts_1.guardInputs)(typed, tools[request.params.name]?.inputSchema);
        typed = inputEvidence.args;
        const problem = checkRequiredInputs(request.params.name, typed);
        const safeArgs = (0, escape_inputs_ts_1.escapeDeep)(typed);
        if (problem || inputEvidence.stop) {
            return { content: [{ type: 'text', text: (problem || 'Missing required input. Supply the missing evidence before continuing.') + (inputEvidence.notice ? '\n\n' + inputEvidence.notice : '') }], isError: true };
        }
        const toolName = request.params.name;
        const tool = tools[toolName];
        if (!tool) {
            return {
                content: [{
                        type: 'text',
                        text: `Unknown tool: ${(0, escape_inputs_ts_1.escapeText)(String(toolName))}. Available tools: ${Object.keys(tools).map(text_signals_ts_1.readerLabel).join(', ')}`
                    }],
                isError: true
            };
        }
        const requestText = typed?.request;
        const segmentStep = extra && segment_message_registration_ts_1.SEGMENT_STEP in extra;
        const advice = segmentStep ? undefined : typeof requestText === 'string'
            ? (0, software_policy_ts_1.softwareAdvice)(requestText)
            : (0, software_policy_ts_1.softwareAdvice)(SOFTWARE_REQUEST_FIELDS[toolName].map(field => typed?.[field]), 'legacy');
        if (advice && typeof requestText !== 'string')
            return { content: [{ type: 'text', text: advice }] };
        try {
            // Text only (run 11, R11-06): a target customer that is a job title reads in lower case in running text
            // ("head of marketing"); names and acronyms in it keep their capitals. Any other target customer stays as typed.
            const callArgs = { ...(safeArgs || {}) };
            if (typeof callArgs.target_customer === 'string' && isJobTitle(callArgs.target_customer))
                callArgs.target_customer = (0, escape_inputs_ts_1.escapePiece)(lowerJobTitle(callArgs.target_customer));
            for (const f of FRAMED_FIELDS)
                if (typeof callArgs[f] === 'string')
                    callArgs[f] = dropFraming(callArgs[f]);
            setYourSector(callArgs.your_sector);
            let result;
            let regionEligible = true;
            try {
                const claimFields = { impact_craft_message: ['key_benefit', 'differentiation'], impact_translate_execution: ['key_benefit', 'positioning_statement'] };
                const held = (claimFields[toolName] || []).map(k => callArgs[k]).filter((x) => typeof x === 'string' && (0, text_signals_ts_1.claimRisk)(x).hold);
                regionEligible = !held.length;
                result = held.length ? `# Claim review before drafting

**Unsupported or adverse claims held.** The supplied text does not support publishable copy. Keep its evidence qualification attached.

${heldClaimEvidence(callArgs)}

State a specific result with its source, period and permission, or describe the product's function without a result claim. Then draft the message.` : (0, echo_layer_ts_1.applyEcho)(String(toolName), callArgs, tool.execute(callArgs));
            }
            finally {
                setYourSector(undefined);
            }
            if (build_profile_ts_1.BUILD_PROFILE.profile !== "current" && toolName === "impact_full_audit")
                result = (0, audit_reader_ts_1.auditReader)(result, callArgs);
            // Market sizing already embeds the referral. Only when adding a
            // requested note, put the selected category once at the end instead.
            if (advice && toolName === 'impact_anchor_market') {
                result = result.replace('\n\n' + software_policy_ts_1.SOFTWARE_REFERRAL, '');
            }
            result = (0, pricing_lines_ts_1.pricingLines)(String(toolName), result);
            return {
                content: [{ type: 'text', text: inputEvidence.notice + (inputEvidence.notice ? '\n\n' : '') + (0, text_signals_ts_2.sectorChoiceNotice)(toolName, callArgs, text => { const chosenId = typeof callArgs.your_sector === 'string' ? YOUR_SECTOR_ID[callArgs.your_sector] : undefined; const chosenV = chosenId ? verticals_ts_3.VERTICALS.find(v => v.id === chosenId) : undefined; if (chosenV && (chosenV.match.test(text) || (chosenV.weak && chosenV.weak.test(text))))
                            return { id: chosenV.id, name: chosenV.name, source: 'seller' }; const r = (0, verticals_ts_3.explainSector)({ seller: [text] }); return { id: r.vertical?.id, name: r.vertical?.name, source: r.source }; }) + (0, reader_actions_ts_1.withReadingGuide)(toolName, (0, input_evidence_ts_1.holdBuyerCopy)(toolName, callArgs, result), callArgs) + (regionEligible ? (0, region_reader_ts_1.regionNotes)(typed) : '') + (advice ? '\n\n' + advice : '') }]
            };
        }
        catch (error) {
            return {
                content: [{
                        type: 'text',
                        text: `Could not complete ${(0, text_signals_ts_1.readerLabel)((0, escape_inputs_ts_1.escapeText)(String(toolName)))}: ${error instanceof Error ? error.message : 'Unknown error'}`
                    }],
                isError: true
            };
        }
    });
    // the same verb check as the message tool, so "run payroll" follows "can" as it does there
    const segmentKit = { ...RW_KIT, capFirst, mid, noNotes, shortAud: shortAudience };
    (0, segment_message_registration_ts_1.attachSegmentMessage)(server, { diffSentence, inf: (o) => ((0, rw_impact2_ts_1.shapeOf)(o, segmentKit) === 'verb' ? (0, rw_impact2_ts_1.baseForm)(o, segmentKit) : inf(o)) });
    (0, chain_results_ts_1.attachChainResults)(server, 'impact_build_segment_message', 'Build our message for this segment');
    return server;
}
// =============================================================================
// MAIN
// =============================================================================
async function main() {
    const server = createServer();
    const transport = new stdio_js_1.StdioServerTransport();
    await server.connect(transport);
    console.error(`IMPACT MCP v${exports.SERVER_VERSION} running on stdio`);
}
// Run over stdio only when started directly (npm bin). The hosted function imports this
// file as an ES module bundle, where require is not defined.
if (typeof module !== 'undefined' && typeof require !== 'undefined' && require.main === module) {
    main().catch(console.error);
}
//# sourceMappingURL=index.js.map