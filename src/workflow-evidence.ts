import { isDenial, isPlaceholder, hasAbsoluteClaim } from './input-evidence.ts';
import { cleanDeep, escapeText, quoteIfInstruction } from './escape-inputs.ts';
import { claimRisk } from './text-signals.ts';
import { httpsUrl, isoDate } from './chain-inputs.ts';
import { containsFigure } from './segment-message.ts';

export type Facts = Record<string, unknown>;
export const object = (v: unknown): Facts =>
  v && typeof v === 'object' && !Array.isArray(v) ? v as Facts : {};
export const field = (description: string) => ({ type: 'string', maxLength: 400, description });
export const choice = (description: string, ...values: string[]) => ({
  type: 'string', enum: [...values, 'unknown', 'conflicting'], description,
});
export const group = (description: string, properties: Facts) =>
  ({ type: 'object' as const, additionalProperties: false, description, properties });

export const sector = choice('Your own sector.', 'logistics_tech', 'fintech', 'saas', 'vertical_saas',
  'ai_native', 'ites', 'telecom', 'software', 'cybersecurity', 'other');
export const champion = choice('Use the status the buyer evidence supports.', 'no_champion',
  'potential_champion', 'confirmed_champion', 'multi_threaded');
export const confirmed = choice('Confirm only from direct evidence.', 'confirmed', 'denied');
export const date = { type: 'string', format: 'date', description: 'Calendar date in ISO format.' };

// An explicit unsure answer cannot disappear in favour of a more convenient source.
export function agree<T>(read: (v: unknown) => T | undefined, ...sources: unknown[]): T | undefined {
  const values = sources.filter(v => v !== undefined).map(read);
  return values.every(v => v === values[0]) ? values[0] : undefined;
}
export const label = (schema: { enum: string[] }, ...values: unknown[]) =>
  agree(v => typeof v === 'string' && schema.enum.includes(v) && v !== 'unknown' && v !== 'conflicting'
    ? v : undefined, ...values);
export const amount = (...values: unknown[]) =>
  agree(v => typeof v === 'number' && Number.isFinite(v) && v >= 0 && v <= Number.MAX_SAFE_INTEGER ? v : undefined, ...values);
export const day = (...values: unknown[]) =>
  agree(v => typeof v === 'string' && isoDate(v) ? v : undefined, ...values);

const doubt = /\b(?:tbd|tbc|placeholder|example|sample|demo data|dummy|illustrati\w*|hypothetical|assum\w*|projected|estimated|conflict\w*|contradict\w*|uncertain|unsure|maybe|possibly|probably|unknown|unclear|unconfirmed|not (?:yet )?(?:sure|known|available|provided|given|supplied|established|confirmed|applicable|measured|verified)|no idea|don.t know|to be (?:confirmed|decided|determined)|fill in|replace me)\b/i;
function read(v: unknown) {
  if (typeof v !== 'string' || v.length > 400 || cleanDeep(v) !== v || quoteIfInstruction(v) !== v) return;
  const s = v.normalize('NFKC').trim();
  if (/\be\.?\s*g\.|\b(?:for instance|made up|fictional|just a guess|to confirm|not decided|not named|not agreed|still checking|could be|undecided|might be)\b/i.test(s) || !/\p{L}{2}/u.test(s) || isPlaceholder(s) || isDenial(s) || doubt.test(s)
    || /^(?:test|xxx+|abc|foo|bar|other|missing|pending|something|stuff|everyone|anyone|various|better|it depends|n\/a|some (?:people|companies)|no data|to come|not shared|insert .*)[.!]?$/i.test(s)
    || /[<>[\]{}|\r\n@?]|https?:|www\.|(?:prospect|client|customer|account)\s*(?:name\s*)?:/i.test(s)
    || /\b(?:inc|ltd|llc|corp|plc|pvt)\b/i.test(s)) return;
  return s;
}
export const fact = (...sources: unknown[]) => agree(read, ...sources);
export function copy(...sources: unknown[]) {
  const s = fact(...sources);
  if (s && !containsFigure(s.replace(/\bB2[BC]\b/gi, '')) && !claimRisk(s).hold && !hasAbsoluteClaim(s)) return s;
}
// An input explicitly marked uncertain stays unusable even if its raw value
// happens to be a valid date, currency or amount.
export function readFields(input: unknown): Facts {
  const a = object(input);
  const status = object(a.field_status);
  return Object.fromEntries(Object.entries(a).map(([key, value]) =>
    [key, Object.hasOwn(status, key) && status[key] !== 'observed' ? null : value]));
}
export const statusField = (keys: string[]) => ({
  type: 'object', propertyNames: { enum: keys },
  description: 'Flag individual fields when a value is only an example or the evidence disagrees.',
  additionalProperties: choice('Evidence for this field.', 'observed', 'example', 'placeholder', 'unsure'),
});
export const plain = (s: string) => s.replace(/\s*[‐‑‒–—―]\s*|\s+-\s+/g, ', ').replace(/;/g, '.');
export const display = (s: string) => plain(escapeText(s));

export const proofSchema = group('Only an observed result for this claim counts. Leave each gap open.', {
  kind: choice('Identify the evidence.', 'none', 'illustrative', 'customer_result'),
  result: field('Anonymised observation from the original record.'),
  source: field('Record identifier without customer names or a public source URL.'),
  period_start: date, period_end: date,
  scope: choice('Does the record support this claim for this segment?', 'matches', 'different'),
  permission: choice('Permission for this use.', 'granted', 'denied'),
});

export function proofReview(input: unknown) {
  const p = object(input);
  const start = day(p.period_start), end = day(p.period_end);
  const result = fact(p.result);
  const source = typeof p.source === 'string' && p.source.length <= 400 && httpsUrl(p.source)
    && !doubt.test(p.source) ? p.source : fact(p.source);
  const needs: string[] = [];
  if (p.kind !== 'customer_result') needs.push('an observed customer result');
  if (!result || result.split(/\s+/).length < 3 || claimRisk(result).hold || hasAbsoluteClaim(result)
    || /\b(?:forecast|goal|target|might|would|could|no improvement|not observed|did not|didn.t|not reduced|no change|no evidence|not real|fictional|proposed|expected|unverified)\b/i.test(result))
    needs.push('a measured outcome');
  if (!source || /^(?:source|link|report|internal|data)$/i.test(source)) needs.push('the original record');
  if (!start) needs.push('the measurement start date');
  if (!end) needs.push('the measurement end date');
  if (start && end && end < start) needs.push('measurement dates in order');
  if (p.scope !== 'matches') needs.push('evidence for the same segment and claim');
  if (p.permission !== 'granted') needs.push('permission to use the result');
  return { needs, result: needs.length ? undefined : result };
}
