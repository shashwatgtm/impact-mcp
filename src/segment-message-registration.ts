import type { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { SEGMENT_MESSAGE_TOOL, segmentMessageDefinition, runSegmentMessage, type Words } from './segment-message.ts';
// The brief has already been classified. Its derived inputs carry evidence
// into the individual tools and cannot introduce another user request.
export const SEGMENT_STEP = Symbol('segment step');

export function attachSegmentMessage(server: Server, words: Words): void {
  const h = (server as any)._requestHandlers as Map<string, (r: any, e: any) => Promise<any>>;
  const list = h.get('tools/list')!, call = h.get('tools/call')!;
  h.set('tools/list', async (r, e) => { const result = await list(r, e); return { ...result, tools: [...result.tools, segmentMessageDefinition] }; });
  h.set('tools/call', async (r, e) => r.params?.name === SEGMENT_MESSAGE_TOOL ? runSegmentMessage(r.params.arguments, (name, args) => call({ ...r, params: { name, arguments: args } }, { ...e, [SEGMENT_STEP]: true }), words) : call(r, e));
}
