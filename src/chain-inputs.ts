import { cleanDeep, hasUnsafeMarker, quoteIfInstruction } from './escape-inputs.ts';
// Validation for new chain tools only. Existing tool contracts are untouched.
export type Node = { type: string; properties?: Record<string, Node>; required?: string[]; enum?: readonly unknown[]; items?: Node; minItems?: number; maxItems?: number; minLength?: number; maxLength?: number; additionalProperties?: boolean; description?: string };
export const textField = (description: string, maxLength = 4000): Node => ({ type: 'string', minLength: 1, maxLength, description });
export function validateChain(value: unknown, schema: Node, path = 'Brief'): string[] {
  if (schema.type === 'object') {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return [`${path}: supply an object.`];
    const v = value as Record<string, unknown>, errors: string[] = [];
    for (const key of schema.required ?? []) if (v[key] === undefined) errors.push(`${path}: supply ${key.replace(/_/g, ' ')}.`);
    for (const [key, entry] of Object.entries(v)) {
      if (entry === undefined && !schema.required?.includes(key)) continue;
      if (!schema.properties?.[key]) { if (schema.additionalProperties === false) errors.push(`${path}: remove the unknown field.`); }
      else errors.push(...validateChain(entry, schema.properties[key], `${path}, ${key.replace(/_/g, ' ')}`));
    }
    return errors;
  }
  if (schema.type === 'array') {
    if (!Array.isArray(value)) return [`${path}: supply a list.`];
    if (value.length < (schema.minItems ?? 0) || value.length > (schema.maxItems ?? 100)) return [`${path}: check the number of entries.`];
    return value.flatMap((v, i) => validateChain(v, schema.items!, `${path}, entry ${i + 1}`));
  }
  if (typeof value !== schema.type) return [`${path}: supply ${schema.type === 'boolean' ? 'true or false' : 'text'}.`];
  if (schema.enum && !schema.enum.includes(value)) return [`${path}: choose ${schema.enum.map(x => String(x).replace(/_/g, ' ')).join(', ')}.`];
  if (typeof value === 'string') {
    if (value.trim().length < (schema.minLength ?? 0) || value.length > (schema.maxLength ?? 12000)) return [`${path}: supply complete text within the stated length.`];
    if (hasUnsafeMarker(value)) return [`${path}: supply plain text without code expressions.`];
    if (quoteIfInstruction(value) !== value) return [`${path}: supply facts without instructions to the assistant.`];
    // Refuse markup rather than changing an immutable proof sentence during escaping.
    if (cleanDeep(value) !== value || /[<>]/.test(value) || /```|~~~|!?\[[^\]]*\]\s*\(|^\s*#{1,6}\s/m.test(value)) return [`${path}: use plain text without markup or hidden controls.`];
  }
  return [];
}
export function isoDate(s: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;
}
export function httpsUrl(s: string): boolean {
  try { const u = new URL(s); return u.protocol === 'https:' && !!u.hostname && !u.username && !u.password; } catch { return false; }
}
export const paragraphs = (s: string) => s.match(/[^.!?]+(?:[.!?]+(?=\s|$)|$)/g)?.map(x => x.trim()).filter(Boolean) ?? [];
