import { readFileSync } from 'node:fs';

export const segmentToolName = 'impact_build_segment_message';

export function expectedHandoffInventory() {
  const { result } = JSON.parse(readFileSync(new URL('../../docs/live-tools-list-20261201.json', import.meta.url), 'utf8'));
  const segment = result.tools.find(tool => tool.name === segmentToolName);
  const { stage, choices } = segment.inputSchema.properties;

  // Keep the live capture intact. Only the audit panel address and seller handoff copy differ.
  const audit = result.tools.find(tool => tool.name === 'impact_full_audit');
  audit._meta.ui.resourceUri = 'ui://helix/impact-full-audit/v1.html';
  audit._meta['openai/outputTemplate'] = audit._meta.ui.resourceUri;

  segment.description = 'Helps sellers build a message for one segment when their team skips the current message or buyers keep their current approach. Needs the product, segment, champion problem, alternatives, outcome, capability and proof. Returns proof gaps and current approach questions, maps for the seller to review, then a message and proof plan after a pause. Optional agreed workshop claim is the starting point. Without a real customer result, buyer lines are unproved hypotheses and the next step is discovery questions. When a choice or approval names a Helix result, use the matching result_ref in this chat. Carry the original brief and review receipt into the message call once the seller confirms the champion, target customer wording and alternative. Before calling another tool, show the seller the destination and the fields to share. Share only the approved fields and ask the seller for any other required input. Read-only for business data. It needs no sign-in and stores no inputs or outputs. Hosted usage metadata is recorded. Missing or invalid stage or brief fields return field-specific errors. Use this instead of impact_craft_message when you need a staged segment workshop with confirmed champion and alternative choices.';
  stage.description = 'Map first. After the seller confirms the champion, target customer wording and alternative in chat, call message with the same brief, its review receipt and the confirmed choices. Format is text using one of the listed labels. For example, "map".';
  choices.description = 'The champion, target customer wording and alternative confirmed by the seller after reviewing the maps. Format is a JSON object. For example, {"confirmed":true,"champion":"finance director","champion_segment":"manufacturers with 200 to 500 employees","alternative":"the current manual review process"}.';
  choices.properties.confirmed.description = 'True only after the seller confirms all three choices in chat. Format is true or false. For example, true.';
  choices.properties.champion.description = 'The champion role or person the seller chose. It remains a hypothesis until there is evidence of advocacy and access. Format is text. For example, "finance director".';
  choices.properties.champion_segment.description = 'The target customer wording the seller confirmed for this segment. Sent to the value tool word for word. Format is text. For example, "manufacturers with 200 to 500 employees".';
  choices.properties.alternative.description = 'The alternative the seller chose from the map. Sent to the message tool word for word. Format is text. For example, "the current manual review process".';
  return result;
}
