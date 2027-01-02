"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SEGMENT_STEP = void 0;
exports.attachSegmentMessage = attachSegmentMessage;
const segment_message_ts_1 = require("./segment-message.js");
// The brief has already been classified. Its derived inputs carry evidence
// into the individual tools and cannot introduce another user request.
exports.SEGMENT_STEP = Symbol('segment step');
function attachSegmentMessage(server, words) {
    const h = server._requestHandlers;
    const list = h.get('tools/list'), call = h.get('tools/call');
    h.set('tools/list', async (r, e) => { const result = await list(r, e); return { ...result, tools: [...result.tools, segment_message_ts_1.segmentMessageDefinition] }; });
    h.set('tools/call', async (r, e) => r.params?.name === segment_message_ts_1.SEGMENT_MESSAGE_TOOL ? (0, segment_message_ts_1.runSegmentMessage)(r.params.arguments, (name, args) => call({ ...r, params: { name, arguments: args } }, { ...e, [exports.SEGMENT_STEP]: true }), words) : call(r, e));
}
//# sourceMappingURL=segment-message-registration.js.map