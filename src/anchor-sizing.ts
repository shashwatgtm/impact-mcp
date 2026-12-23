// Buyer fault fix (25 Nov 2026), built on branch commit b103283 ("Allocate company counts to individual IMPACT market
// segments"). Company counts are given to segments only from the buyer's own words:
// - "Segment: 900; Other segment: 300" gives each named segment its count (as before);
// - "900 in total, 600 enterprise and 300 mid-market" gives the named counts only if the breakdown reconciles;
// - "1,400 companies across both segments, split equally" gives each of the N segments 1,400 / N, when it divides into
//   whole companies; "700 each" gives every segment 700;
// - one bare number ("1,800") is the count for the recommended segment, as the input description says;
// - anything else (a total with an uneven split such as "60/40", a total in a sentence) is not read, and the answer says
//   so. A total is never used as one segment's count.
type Count = { name: string; count: number };
const quantity = String.raw`(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?\s*[km]?`;
const countLine = new RegExp(`^(?:(.*?)\\s*[:=]\\s*)?(?:about |around |roughly |~)?(${quantity})(?:\\s+(?:companies|accounts|firms))?$`, 'i');
const total = `(?:total\\s*[:=]?\\s*)?(?:about |around |roughly |~)?(${quantity})\\s*(?:total\\s+)?(?:(?:companies|accounts|firms)\\s*)?(?:in total\\s*|total\\s*|in all\\s*)?`;
const allocation = '(?:(?:split|divided|distributed|shared)\\s+(?:equally|evenly)|(?:equally|evenly)\\s+(?:split|divided|distributed|shared)|split\\s+50/50)';
const across = '(?:\\s*(?:across|between|among)\\s+(?:the\\s+)?(?:all\\s+(?=two|three|four|five|\\d))?(?:(both|all|two|three|four|five|\\d+)\\s+)?(?:named\\s+)?segments?)?';
const equalSplit = new RegExp('^' + total + '[,;:]?' + across + '\\s*[,;:]?\\s*' + allocation + across + '[.!]?$', 'i');
const eachLine = new RegExp(`^(?:about |around |~)?(${quantity})\\s*(?:companies|accounts|firms)?\\s+(?:each|per segment|in each segment|in each)[.!]?$`, 'i');

function wholeCount(raw: string): number | null {
  const compact = raw.replace(/[,\s]/g, '').toLowerCase();
  const scale = compact.endsWith('k') ? 1000 : compact.endsWith('m') ? 1000000 : 1;
  const n = Number(compact.replace(/[km]$/, '')) * scale;
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 1e6) / 1e6 : null;
}

export function parseCountLines(value: unknown): Count[] {
  if (typeof value !== 'string') return [];
  const rows: Count[] = [];
  for (const line of value.split(/[;\n]/)) {
    const match = countLine.exec(line.trim().replace(/[.!]$/, ''));
    if (!match) continue;
    const count = wholeCount(match[2]);
    if (count !== null && Number.isInteger(count) && count > 0) rows.push({ name: (match[1] || '').trim(), count });
  }
  return rows;
}

const key = (s: string) => s.toLowerCase().replace(/\s+/g, ' ').trim();

const breakdownLine = new RegExp('^' + total + ',\\s+(.+?)[.!]?$', 'i');
const countedLabel = new RegExp('^(' + quantity + ')\\s+(.+)$', 'i');

// Read a complete breakdown as a unit. Never assign the total or infer a missing remainder.
function readBreakdown(raw: string, segments: string[]): Map<string, number> | null {
  const match = breakdownLine.exec(raw);
  if (!match) return null;
  const parts = match[2].split(/,\s+(?:and\s+)?|\s+and\s+/i);
  if (parts.length < 2 || parts.length !== segments.length) return null;
  const named = new Map<string, number>();
  let sum = 0;
  for (const part of parts) {
    const entry = countedLabel.exec(part);
    if (!entry) return null;
    const count = wholeCount(entry[1]);
    if (count === null || !Number.isSafeInteger(count) || count <= 0) return null;
    const label = key(entry[2]);
    const matches = segments.filter(s => (' ' + key(s) + ' ').includes(' ' + label + ' '));
    if (matches.length !== 1 || named.has(matches[0])) return null;
    named.set(matches[0], count);
    sum += count;
  }
  return Number.isSafeInteger(sum) && sum === wholeCount(match[1]) ? named : null;
}

export type Allocation = { named: Map<string, number>; recommendedOnly: number | null; unread: string[]; note: string };

export function allocateCounts(value: string | undefined, segments: string[]): Allocation {
  const raw = value?.trim() || '';
  const named = new Map<string, number>();
  if (!raw) return { named, recommendedOnly: null, unread: [], note: '' };
  const split = equalSplit.exec(raw);
  if (split) {
    const count = wholeCount(split[1]);
    const words: Record<string, number> = { both: 2, two: 2, three: 3, four: 4, five: 5 };
    const word = (split[2] || split[3])?.toLowerCase();
    const divisor = !word || word === 'all' ? segments.length : words[word] ?? Number(word);
    if (segments.length > 0 && divisor === segments.length && count !== null && Number.isInteger(count / divisor) && (!/50\/50/.test(raw) || divisor === 2)) {
      for (const name of segments) named.set(name, count / divisor);
      return { named, recommendedOnly: null, unread: [], note: `Your total of ${count.toLocaleString('en-US')} companies is split equally: ${(count / divisor).toLocaleString('en-US')} in each of your ${divisor} segments.` };
    }
    const why = divisor !== segments.length
      ? `it names ${divisor} segments and you listed ${segments.length}`
      : `${count?.toLocaleString('en-US')} does not divide into ${divisor} equal whole numbers of companies`;
    return { named, recommendedOnly: null, unread: [raw], note: `Not read as segment counts: "${raw}", because ${why}. Give one count per segment (for example "${segments[0] || 'Segment'}: <number>").` };
  }
  const each = eachLine.exec(raw);
  if (each && segments.length > 0) {
    const count = wholeCount(each[1]);
    if (count !== null && Number.isInteger(count) && count > 0) {
      for (const name of segments) named.set(name, count);
      return { named, recommendedOnly: null, unread: [], note: `You gave ${count.toLocaleString('en-US')} companies in each segment.` };
    }
  }
  const breakdown = readBreakdown(raw, segments);
  if (breakdown) return { named: breakdown, recommendedOnly: null, unread: [], note: '' };
  const lines = raw.split(/[;\n]/).map((x) => x.trim()).filter(Boolean);
  const rows = parseCountLines(raw);
  // The documented bare number denotes only the recommended segment.
  const recommendedOnly = lines.length === 1 && rows.length === 1 && !rows[0].name ? rows[0].count : null;
  const duplicates = new Set<string>();
  const used = new Set<string>();
  for (const row of rows) {
    if (!row.name) continue;
    const label = key(row.name);
    const exact = segments.filter((s) => key(s) === label);
    const matches = exact.length ? exact : segments.filter((s) => (label.length >= 4 && key(s).includes(label)) || (key(s).length >= 4 && label.includes(key(s))));
    if (matches.length !== 1) continue;
    const name = matches[0];
    if (named.has(name)) duplicates.add(name);
    named.set(name, row.count);
    used.add(label);
  }
  for (const name of duplicates) named.delete(name);
  // Lines with a number that were not read as a count are named, so a total is never silently used for one segment.
  const unread = lines.filter((l) => /\d/.test(l) && !(recommendedOnly !== null) && !rows.some((r) => r.name && used.has(key(r.name)) && countLine.test(l.replace(/[.!]$/, '')) && key((countLine.exec(l.replace(/[.!]$/, '')) || [])[1] || '') === key(r.name)));
  const note = unread.length
    ? `Not read as segment counts: ${unread.map((u) => `"${u}"`).join('; ')}. A total or an uneven split is not shared out by the tool; give one count per segment (for example "${segments[0] || 'Segment'}: <number>").`
    : '';
  return { named, recommendedOnly, unread, note };
}

// The handler escapes dollar signs inside words, so S$ can arrive as S\$.
// Match explicit currencies before inferring rupees from lakh or crore.
function currencyPrefix(text: string, indianScale: boolean): string {
  const t = text.replaceAll('\\$', '$');
  if (/\bs\$|\bsgd(?![a-z])|singapore dollars?/i.test(t)) return 'S$';
  if (/₹|\b(?:rs\.?|inr|rupees?)(?![a-z])/i.test(t)) return '₹';
  if (/£|\b(?:gbp|pounds?)(?![a-z])/i.test(t)) return '£';
  if (/€|\b(?:eur|euros?)(?![a-z])/i.test(t)) return '€';
  if (/\b(?:aed|dirhams?)(?![a-z])/i.test(t)) return 'AED ';
  if (/\busd(?![a-z])|\bus\$|(?<![a-z])\$/i.test(t)) return '$';
  return indianScale ? '₹' : '';
}

const multipliers: Record<string, number> = {
  k: 1e3, thousand: 1e3, m: 1e6, mn: 1e6, million: 1e6, b: 1e9, bn: 1e9, billion: 1e9,
  l: 1e5, lac: 1e5, lakh: 1e5, cr: 1e7, crore: 1e7,
};

// Validate the entire number before removing separators. A comma followed by
// three digits is grouping, while one or two digits can be a fractional price.
function priceNumber(raw: string, prefix: string, scaled: boolean): number | null {
  if (/^\d+(?:[.,]\d{1,2})?$/.test(raw)) return Number(raw.replace(',', '.'));
  // With a multiplier, a single group of three could also be a fraction.
  if (scaled && /^\d{1,3}[.,]\d{3}$/.test(raw)) return null;
  if (/^\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?$/.test(raw) ||
      (prefix === '₹' && /^\d{1,2}(?:,\d{2})+,\d{3}(?:\.\d{1,2})?$/.test(raw))) {
    return Number(raw.replaceAll(',', ''));
  }
  if (/^\d{1,3}(?:\.\d{3})+(?:,\d{1,2})?$/.test(raw)) {
    // A lone dot needs the euro currency cue to distinguish grouping from a fraction.
    if (prefix !== '€' && /^\d+\.\d{3}$/.test(raw)) return null;
    return Number(raw.replaceAll('.', '').replace(',', '.'));
  }
  if (/^\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?:[.,]\d{1,2})?$/.test(raw)) {
    return Number(raw.replace(/[ \u00a0\u202f]/g, '').replace(',', '.'));
  }
  return null;
}

export function readAmount(text: string) {
  const match = text.match(/(\d+(?:[., \u00a0\u202f]+\d+)*)(?:\s*(k|m|mn|b|bn|thousand|million|billion|l|lacs?|lakhs?|cr|crores?)\b)?/i);
  const unit = (match?.[2] || '').toLowerCase().replace(/s$/, '');
  const indianScale = ['l', 'lac', 'lakh', 'cr', 'crore'].includes(unit);
  const prefix = currencyPrefix(text, indianScale);
  // In free text, digits in punctuation or identifiers need a currency or unit
  // to count as a price. A standalone number is also a valid price.
  if (!match || (!prefix && !unit && !/(?:^|[\s:=])\d/.test(text))) {
    return { value: null, prefix, label: text, ambiguous: false };
  }
  const number = priceNumber(match[1], prefix, !!unit);
  const value = number === null ? null : number * (multipliers[unit] ?? 1);
  if (value === null || !Number.isFinite(value) || /\d.*\bor\b.*\d/i.test(text)) {
    return { value: null, prefix, label: text, ambiguous: true };
  }
  // Keep the original price and period. Show how a grouped euro price was read.
  let label = text;
  if (!prefix) label += '. The currency was not given.';
  if ((indianScale || (prefix === '€' && !unit)) && !/\d/.test(text.replace(match[0], ''))) {
    const amount = value.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(value) ? 0 : 2, maximumFractionDigits: 2 });
    if (indianScale || match[1] !== amount) label += ` (${prefix}${amount})`;
  }
  return { value, prefix, label, ambiguous: false };
}

export type AcvReading = ReturnType<typeof readAmount> & { issue: string };

/** Market sizing needs one annual amount. Never infer a contract period or exchange rate. */
export function readAcv(text: string): AcvReading {
  const t = text.trim();
  const amount = readAmount(t);
  const quoted = `"${t}"`;
  let issue = '';
  if (/per\s+month|a\s+month|monthly|\/\s*mo(?:nth)?\b|\bp\.?m\.?\b|\bmrr\b/i.test(t)) {
    issue = `Your deal size ${quoted} is a monthly amount, so it was not used. Give the amount a customer pays in a year.`;
  } else if (t && amount.value === null) {
    issue = `Your deal size ${quoted} was not read as an amount. Give one annual amount.`;
  } else if (amount.value !== null && amount.value <= 0) {
    issue = `Your deal size ${quoted} was not read as an amount above zero.`;
  }
  return { ...amount, value: issue ? null : amount.value, issue };
}
