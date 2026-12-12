// Buyer fault fix (25 Nov 2026), built on branch commit b103283 ("Allocate company counts to individual IMPACT market
// segments"). Company counts are given to segments only from the buyer's own words:
// - "Segment: 900; Other segment: 300" gives each named segment its count (as before);
// - "1,400 companies across both segments, split equally" gives each of the N segments 1,400 / N, when it divides into
//   whole companies; "700 each" gives every segment 700;
// - one bare number ("1,800") is the count for the recommended segment, as the input description says;
// - anything else (a total with an uneven split such as "60/40", a total in a sentence) is not read, and the answer says
//   so. A total is never used as one segment's count.
// The deal size is read only when it is one annual amount in US dollars: the sizing is printed in US dollars and no
// exchange rate or contract length is assumed, so a rupee, euro or pound amount, or a monthly amount, is named as not used.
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

export type AcvReading = { value: number | null; issue: string };

/** One annual amount in US dollars, or a plain reason why the deal size was not used. Ranges are refused earlier. */
export function readAcv(text: string): AcvReading {
  const t = text.trim();
  if (!t) return { value: null, issue: '' };
  const quoted = `"${t}"`;
  if (/₹|\brs\.?\s*\d|\binr\b|rupee|€|\beur\b|euro|£|\bgbp\b|pound|\baed\b|dirham|\bsgd\b|\blakhs?\b|\blacs?\b|\bcrores?\b|\d\s*cr\b|\d\s*l\b/i.test(t)) {
    return { value: null, issue: `Your deal size ${quoted} was not used: the sizing is worked out in US dollars and the tool assumes no exchange rate. Give one annual amount in US dollars (for example "$50,000"), or multiply the counts below by your own deal size.` };
  }
  if (/per\s+month|a\s+month|monthly|\/\s*mo(?:nth)?\b|\bp\.?m\.?\b|\bmrr\b/i.test(t)) {
    return { value: null, issue: `Your deal size ${quoted} is a monthly amount, so it was not used: the sizing needs the annual contract value. Give the amount a customer pays in a year (for example "$48,000").` };
  }
  const m = t.replace(/,/g, '').match(/(\d+(?:\.\d+)?)\s*(k|m|mn|b|bn|thousand|million|billion)?\b/i);
  if (!m) return { value: null, issue: `Your deal size ${quoted} was not read as an amount. Give one annual amount in US dollars (for example "$50,000").` };
  const unit = (m[2] || '').toLowerCase();
  const mult = unit === 'k' || unit === 'thousand' ? 1e3 : unit === 'm' || unit === 'mn' || unit === 'million' ? 1e6 : unit === 'b' || unit === 'bn' || unit === 'billion' ? 1e9 : 1;
  const v = Math.round(parseFloat(m[1]) * mult);
  return v > 0 ? { value: v, issue: '' } : { value: null, issue: `Your deal size ${quoted} was not read as an amount above zero.` };
}
