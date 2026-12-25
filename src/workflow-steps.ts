import { readingGuide } from './reader-actions.ts';
import { plain, type Facts } from './workflow-evidence.ts';

type Output = Record<string, string | number | undefined>;
export function step(tool: string, title: string, fields: Output, action: string,
                     noteArgs: Facts = {}, extraNeeds: string[] = []) {
  const needs = Object.keys(fields).filter(k => fields[k] === undefined).map(words).concat(extraNeeds);
  const output = Object.fromEntries(Object.entries(fields).map(([key, value]) =>
    [key, value === undefined ? 'MISSING' : value]));
  // Use the same evidence limits on a pause as on a completed step.
  const note = readingGuide(tool, title, noteArgs).split('## Decisions by role')[0]
    .replace('## Reading the answer', '').trim();
  return { tool, title, output, needs, action: action.trim(), how_to_read: plain(note) };
}
export type Step = ReturnType<typeof step>;

const words = (key: string) => key.replaceAll('_', ' ');
export function render(steps: Step[], gaps: string[], questions: string[]) {
  const sections = [
    '## Proof gaps',
    ...(gaps.length ? gaps.map(g => 'MISSING. Check ' + g + '.') :
      ['Check the record and attribution with the evidence owner before using the result.']),
    '## Status quo questions', ...questions,
  ];
  for (const s of steps) {
    sections.push('## ' + s.title);
    for (const [key, value] of Object.entries(s.output)) {
      sections.push(words(key) + '  \n' + value);
    }
    if (s.needs.length) sections.push('Still needed. ' + s.needs.join(', ') + '.');
    sections.push(s.action, 'How to read this. ' + s.how_to_read);
  }
  return sections.join('\n\n');
}
