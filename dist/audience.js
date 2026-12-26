"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buyerPhrases = buyerPhrases;
// Treat coordinated phrases as separate buyers unless they continue the
// previous buyer's function, organisation type or location. This avoids
// having to enumerate job titles or discard the rest of a qualified list.
const connector = /[,;&/]|\b(?:and|or|plus|as well as|alongside|together with|along with|in addition to|paired with|versus|vs)\b/i;
const qualifier = /\s+(?:of|at|in|for)\s+/i;
const organisation = /\b(?:banks?|insurers?|retailers?|manufacturers?|wholesalers?|distributors?|lenders?|credit unions?|firms?|companies|businesses|enterprises?|organisations?|organizations?|startups?|agencies|institutions?|providers?|hospitals?|clinics?|schools?|universities|charities|stores?|shops?|factories|warehouses?|departments?)$/i;
const discipline = /^(?:sales|finance|accounting|marketing|logistics|procurement|supply chain|operations|strategy|research|development|engineering|product|design|technology|IT|HR|security|risk|compliance|safety|health|talent|culture|learning|training|legal|analytics|communications|customer success|support)$/i;
// Capitalisation alone cannot distinguish a place from a title.
const places = new Set(['uk', 'us', 'usa', 'uae', 'europe', 'asia', 'africa', 'north america', 'south america']);
let countriesLoaded = false;
function isPlace(text) {
    if (!countriesLoaded) {
        const names = new Intl.DisplayNames(['en'], { type: 'region', fallback: 'none' });
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        for (const a of letters)
            for (const b of letters) {
                const name = names.of(a + b);
                if (name)
                    places.add(name.toLowerCase());
            }
        countriesLoaded = true;
    }
    return places.has(text.toLowerCase().replace(/^the /, ''));
}
function continuesQualifier(previous, next) {
    if (!qualifier.test(previous))
        return false;
    const subject = next.split(/\s+in\s+/i, 1)[0];
    if (qualifier.test(subject))
        return false;
    if (organisation.test(subject) || discipline.test(subject))
        return true;
    // A second place can share "in", as in "in Chile and Peru".
    return /\s+in\s+/i.test(previous) && isPlace(next);
}
function buyerPhrases(text) {
    const buyers = [];
    for (const part of text.split(connector)) {
        const phrase = part.trim();
        if (!phrase || /^(?:not (?!just\b|only\b)|excluding |except |without )/i.test(phrase))
            continue;
        const previous = buyers[buyers.length - 1];
        if (previous && continuesQualifier(previous, phrase))
            buyers[buyers.length - 1] += ' and ' + phrase;
        else
            buyers.push(phrase);
    }
    return buyers;
}
//# sourceMappingURL=audience.js.map