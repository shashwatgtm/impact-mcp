import { readFileSync } from 'node:fs';
import { BUILD_PROFILE } from '../../dist/build-profile.js';

const { profile, payload, buildHash } = BUILD_PROFILE;
const waveTools = ['impact_identify_champions', 'impact_map_alternatives', 'impact_anchor_market'];
const auditName = 'impact_full_audit';

// The live capture is slice/meta. 1fa45a1 selects the panels at build time.
export const profileOverrides = [
  ...(profile === 'current' || payload === 'full' ? [auditName] : []),
  ...(profile === 'wave' ? waveTools : []),
];

// b2526a5 and 33d7b08 pin slice/meta. For the other presentations, the full
// result hashes agree at 9d8fa514 and d4d05f75. c959255 adds the Audit reader,
// 13f5a81 and 04c7607 place display data in metadata or structured content.
const answers = JSON.parse(readFileSync(new URL('../fixtures/profile-answers.json', import.meta.url)));
export function expectedAnswerHash(tool, scenario, original) {
  if (!profileOverrides.includes(tool)) return original;
  if (profile === 'current') return answers.current[tool][scenario];
  if (tool === auditName) return answers.auditFull[tool][scenario];
  return answers[payload === 'full' ? 'waveFull' : 'waveMeta'][tool][scenario];
}

function applyProfile(tools) {
  const audit = tools.find(tool => tool.name === auditName);
  if (profile === 'current') {
    // 434fd43 only guides widget conversations. ae05f453 supplies the plain copy.
    const copy = JSON.parse(readFileSync(new URL('../fixtures/current-audit-copy.json', import.meta.url)));
    audit.description = copy.description;
    for (const [name, description] of Object.entries(copy.fields))
      audit.inputSchema.properties[name].description = description;
    delete audit.outputSchema;
    delete audit._meta;
    return;
  }

  // 7eb0d08 versions Audit independently of the build hash.
  audit._meta.ui.resourceUri = 'ui://helix/impact-full-audit/v2.html';
  audit._meta['openai/outputTemplate'] = audit._meta.ui.resourceUri;
  if (payload === 'full') {
    // 5c2930c and 04c7607 declare the full display alongside plainText.
    const fields = audit.outputSchema.properties;
    const summary = fields.positioningAudit.oneOf[0].properties;
    const text = { type: 'string' };
    summary.gaps.items = {
      type: 'object', required: ['label', 'detail', 'action'],
      properties: { label: text, detail: text, action: text }, additionalProperties: false,
    };
    Object.assign(summary, { label: text, nextAction: text, proof: text, qualification: text });
    Object.assign(fields, {
      tool: text, title: text, sections: { type: 'array', items: { type: 'object' } }, presentation: text,
    });
  }

  // c6a9023 uses the build hash in wave URIs. 04c7607 requires complete text.
  if (profile === 'wave') {
    for (const name of waveTools) {
      const tool = tools.find(t => t.name === name);
      const uri = `ui://helix-wave3-${buildHash}/${name}.html`;
      tool.outputSchema = {
        type: 'object',
        properties: { plainText: { type: 'string', description: 'The complete answer, identical to the text content.' } },
        required: ['plainText'],
      };
      tool._meta = { ui: { resourceUri: uri, visibility: ['model'] }, 'openai/outputTemplate': uri };
    }
  }
}

export const segmentToolName = 'impact_build_segment_message';

export function expectedHandoffInventory() {
  const { result } = JSON.parse(readFileSync(new URL('../../docs/live-tools-list-20261201.json', import.meta.url), 'utf8'));
  const segment = result.tools.find(tool => tool.name === segmentToolName);
  const { stage, choices } = segment.inputSchema.properties;

  applyProfile(result.tools);

  segment.description = 'Helps sellers build a message for one segment when their team skips the current message or buyers keep their current approach. Needs the product, segment, champion problem, alternatives, outcome, capability and proof. Returns proof gaps and current approach questions, maps for the seller to review, then a message and proof plan after a pause. Optional agreed workshop claim is the starting point. Without a real customer result, buyer lines are unproved hypotheses and the next step is discovery questions. When a choice or approval names a Helix result, use the matching result_ref in this chat. Carry the original brief and review receipt into the message call once the seller confirms the champion, target customer wording and alternative. Before calling another tool, show the seller the destination and the fields to share. Share only the approved fields and ask the seller for any other required input. Read-only for business data. It needs no sign-in and stores no inputs or outputs. Hosted usage metadata is recorded. Missing or invalid stage or brief fields return field-specific errors. Use this instead of impact_craft_message when you need a staged segment workshop with confirmed champion and alternative choices.';
  stage.description = 'Map first. After the seller confirms the champion, target customer wording and alternative in chat, call message with the same brief, its review receipt and the confirmed choices. Format is text using one of the listed labels. For example, "map".';
  choices.description = 'The champion, target customer wording and alternative confirmed by the seller after reviewing the maps. Format is a JSON object. For example, {"confirmed":true,"champion":"finance director","champion_segment":"manufacturers with 200 to 500 employees","alternative":"the current manual review process"}.';
  choices.properties.confirmed.description = 'True only after the seller confirms all three choices in chat. Format is true or false. For example, true.';
  choices.properties.champion.description = 'The champion role or person the seller chose. It remains a hypothesis until there is evidence of advocacy and access. Format is text. For example, "finance director".';
  choices.properties.champion_segment.description = 'The target customer wording the seller confirmed for this segment. Sent to the value tool word for word. Format is text. For example, "manufacturers with 200 to 500 employees".';
  choices.properties.alternative.description = 'The alternative the seller chose from the map. Sent to the message tool word for word. Format is text. For example, "the current manual review process".';
  return result;
}
