"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.attachWidgets = attachWidgets;
const widget_text_schema_ts_1 = require("./widget-text-schema.js");
const resource_handlers_ts_1 = require("./resource-handlers.js");
const widget_origin_ts_1 = require("./widget-origin.js");
const widget_output_schema_ts_1 = require("./widget-output-schema.js");
const build_profile_ts_1 = require("./build-profile.js");
const audit_summary_ts_1 = require("./audit-summary.js");
const types_js_1 = require("@modelcontextprotocol/sdk/types.js");
const widget_model_ts_1 = require("./widget-model.js");
const widget_document_ts_1 = require("./widget-document.js");
const widget_registry_ts_1 = require("./widget-registry.js");
const legacy_panel_addresses_ts_1 = require("./legacy-panel-addresses.js");
// Public identifiers from the reviewed 3185852f builds. Distributing new HTML
// must not change tools/list or resources/list. Older wave IDs remain aliases.
const waveIds = {
    meta: { local: "b4a62b462ade", domain: "96b9fd6a43b2" },
    full: { local: "f6fe342d9393", domain: "7a70196fade7" },
};
const waveId = () => waveIds[build_profile_ts_1.BUILD_PROFILE.payload][build_profile_ts_1.BUILD_PROFILE.domainEnabled ? "domain" : "local"];
const uri = (name) => name === "impact_full_audit"
    ? "ui://helix/impact-full-audit/v2.html"
    : `ui://helix-wave3-${waveId()}/${name}.html`;
function attachWidgets(server) {
    const selected = build_profile_ts_1.BUILD_PROFILE.profile === "wave" ? widget_registry_ts_1.WIDGETS : Object.fromEntries(Object.entries(widget_registry_ts_1.WIDGETS).filter(([name]) => name === "impact_full_audit"));
    if (!Object.keys(selected).length)
        return;
    // Wave3 builds served ui://helix-wave3-<12 hex build hash>/<tool>.html with a hash computed per deploy, so any
    // well formed address for a tool that has a panel today draws that tool's current view. Never listed.
    const wave3Address = new RegExp(`^ui://helix-wave3-[0-9a-f]{12}/(${Object.keys(selected).map(name => name.replace(/[^a-z0-9_]/g, "\\$&")).join("|")})\\.html$`);
    server.registerCapabilities({ resources: {} });
    const register = server.setRequestHandler.bind(server);
    server.setRequestHandler = ((schema, handler) => register(schema, async (request, extra) => {
        const result = await handler(request, extra);
        if (request.method === "tools/list")
            return {
                ...result,
                tools: result.tools.map((t) => Object.prototype.hasOwnProperty.call(selected, t.name)
                    ? {
                        ...t,
                        outputSchema: t.name === "impact_full_audit" ? (0, widget_output_schema_ts_1.widgetOutputSchema)(build_profile_ts_1.BUILD_PROFILE.payload) : (0, widget_text_schema_ts_1.widgetTextSchema)(t.outputSchema),
                        _meta: {
                            ...t._meta,
                            ui: {
                                ...t._meta?.ui,
                                resourceUri: uri(t.name),
                                visibility: ["model"],
                            },
                            "openai/outputTemplate": uri(t.name),
                        },
                    }
                    : t),
            };
        if (request.method === "tools/call" &&
            !result.isError &&
            Object.prototype.hasOwnProperty.call(selected, request.params.name)) {
            const text = result.content
                ?.filter((c) => c.type === "text")
                .map((c) => c.text)
                .join("\n");
            if (typeof text === "string") {
                const display = { ...result.structuredContent, ...(0, widget_model_ts_1.widgetPayload)(request.params.name, widget_registry_ts_1.WIDGETS[request.params.name], text) };
                const facts = { plainText: text };
                const summary = request.params.name === 'impact_full_audit' ? (0, audit_summary_ts_1.auditSummary)(text) : null;
                if (summary)
                    display.positioningAudit = summary;
                if (summary?.kind === 'positioning-audit')
                    facts.positioningAudit = { kind: summary.kind, draft: summary.draft, gaps: (summary.gaps ?? []).map(gap => gap.label) };
                else if (summary)
                    facts.positioningAudit = summary;
                if (build_profile_ts_1.BUILD_PROFILE.payload === 'full')
                    return { ...result, structuredContent: display };
                // Rich display data stays in the component; every host also gets the full text.
                const { structuredContent, ...plain } = result;
                return { ...plain, structuredContent: facts, _meta: { ...result._meta, ...display } };
            }
        }
        return result;
    }));
    const listWidgets = async () => ({
        resources: Object.entries(selected).map(([name, title]) => ({
            uri: uri(name),
            name: title + " result",
            mimeType: "text/html;profile=mcp-app",
            description: name === "tam_sam_som_calculator" ? "Market sizing result; recalculate when the host enables tool calls." : "Result view with the complete source text.",
        })),
    });
    const readWidget = async (request) => {
        const entry = Object.entries(selected).find(([name]) => uri(name) === request.params.uri ||
            legacy_panel_addresses_ts_1.LEGACY_PANEL_ADDRESSES.some(alias => alias.tool === name && alias.uri === request.params.uri) ||
            (typeof request.params.uri === "string" && wave3Address.exec(request.params.uri)?.[1] === name));
        if (!entry)
            throw new types_js_1.McpError(types_js_1.ErrorCode.InvalidParams, "Unknown result resource");
        return {
            contents: [
                {
                    uri: request.params.uri,
                    mimeType: "text/html;profile=mcp-app",
                    text: widget_document_ts_1.WIDGET_HTML,
                    _meta: {
                        ui: {
                            prefersBorder: true,
                            ...(build_profile_ts_1.BUILD_PROFILE.domainEnabled && widget_origin_ts_1.WIDGET_ORIGIN ? { domain: widget_origin_ts_1.WIDGET_ORIGIN } : {}),
                            csp: { connectDomains: [], resourceDomains: [] },
                        },
                        "openai/widgetDescription": entry[1] + " result with source text and table views.",
                        "openai/widgetPrefersBorder": true,
                        ...(entry[0] !== "impact_full_audit" && build_profile_ts_1.BUILD_PROFILE.domainEnabled && widget_origin_ts_1.WIDGET_ORIGIN ? { "openai/widgetDomain": widget_origin_ts_1.WIDGET_ORIGIN } : {}),
                        "openai/widgetCSP": { connect_domains: [], resource_domains: [] },
                        "openai/ui": { availableDisplayModes: ["inline", "fullscreen"] },
                    },
                },
            ],
        };
    };
    (0, resource_handlers_ts_1.composeResources)(server, listWidgets, readWidget);
}
//# sourceMappingURL=widget-layer.js.map