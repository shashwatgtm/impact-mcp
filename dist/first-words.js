"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nameBeforeVerb = nameBeforeVerb;
exports.firstClause = firstClause;
// Text only: the name and the first complete clause of a typed description, so a sentence of the tool never shows half a phrase.
const rw_impact2_ts_1 = require("./rw-impact2.js");
const NAME_WORD = /^[A-Z][\w&'’.+-]*$/;
const START_WORD = /^(?:the|a|an|our|we|this|these|every|each|all|most|one)$/i;
const OTHER_THIRD = new Set('provides offers helps enables supports connects automates turns brings creates runs powers finds writes dials captures codes'.split(' '));
const isVerb = (word) => {
    const w = word.toLowerCase().replace(/[,;:]+$/, '');
    return /^(?:is|are|was|were|has|can)$/.test(w) || (word[0] === word[0].toLowerCase() && (rw_impact2_ts_1.THIRD_MORE.has(w) || OTHER_THIRD.has(w)));
};
/** The name before the first verb ("Brightline is a payroll platform ..." gives "Brightline"); empty when the text opens with no name. */
function nameBeforeVerb(text) {
    const words = text.replace(/\s*\([^)]*\)/g, '').trim().split(/\s+/);
    const verb = words.findIndex((word, i) => i > 0 && isVerb(word));
    if (verb < 1 || verb > 5 || START_WORD.test(words[0]))
        return '';
    const name = words.slice(0, verb);
    return name.every((word) => NAME_WORD.test(word)) ? name.join(' ') : '';
}
const OPEN_END = /(?:^|\s)(?:and|or|the|a|an|of|to|for|with|by|from|in|on|at|as|that|which|who|so|but|while|because|into|its|their|your|our)$/i;
// A clause may end before one of these. A bare comma is no end, because it may stand inside a list.
const CLAUSE_END = /,\s+(?:so|and|but|not|with|from|which|while|because|where|using|giving|slowing)\s|\s+(?:so that|because|while|where|when|by|from|with|across|based on|into|without|that|which)\s|:\s/gi;
/** The whole text when it fits, else its first sentence, else the longest complete clause of that sentence; empty when none fits. */
function firstClause(text, max = 90) {
    const source = text.replace(/\s+/g, ' ').trim();
    const sentence = (/^(.*?)(?:\\?[.!?](?=\s+[A-Z“"])|;|$)/.exec(source)?.[1] ?? source).replace(/(?:\\?[\s.,;:])+$/, '');
    if (!sentence)
        return '';
    if (sentence.length <= max)
        return sentence;
    let best = '';
    for (const end of sentence.matchAll(CLAUSE_END)) {
        const left = sentence.slice(0, end.index).replace(/[\s,;:]+$/, '');
        if (left.length > max)
            break;
        // "plan, execute" before ", and" is a list that has not ended yet
        const openList = /^,\s+and\s/i.test(end[0]) && /,/.test(left);
        // "governed" before "by your team" still needs what follows
        const openVerb = /^\s(?:by|from|with|into|across|based on)\s/i.test(end[0]) && /(?:ed|ing|built|run|made)$/i.test(left);
        if (left.split(/\s+/).length >= 3 && !openVerb && !OPEN_END.test(left) && !openList && !/\\$/.test(left))
            best = left;
    }
    return best;
}
//# sourceMappingURL=first-words.js.map