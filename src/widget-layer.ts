import { widgetTextSchema } from "./widget-text-schema.ts";
import { composeResources } from "./resource-handlers.ts";
import { WIDGET_ORIGIN } from "./widget-origin.ts";
import { widgetOutputSchema } from "./widget-output-schema.ts";
import { BUILD_PROFILE } from './build-profile.ts';
import { auditSummary } from "./audit-summary.ts";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import {
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
  McpError,
  ErrorCode,
} from "@modelcontextprotocol/sdk/types.js";
import { widgetPayload } from "./widget-model.ts";
import { WIDGET_HTML } from "./widget-document.ts";
import { WIDGETS } from "./widget-registry.ts";
import { LEGACY_PANEL_ADDRESSES } from "./legacy-panel-addresses.ts";

// Public identifiers from the reviewed 3185852f builds. Distributing new HTML
// must not change tools/list or resources/list. Older wave IDs remain aliases.
const waveIds = {
  meta: { local: "b4a62b462ade", domain: "96b9fd6a43b2" },
  full: { local: "f6fe342d9393", domain: "7a70196fade7" },
};
const waveId = () => waveIds[BUILD_PROFILE.payload][BUILD_PROFILE.domainEnabled ? "domain" : "local"];
const uri = (name: string) => name === "impact_full_audit"
  ? "ui://helix/impact-full-audit/v2.html"
  : `ui://helix-wave3-${waveId()}/${name}.html`;

export function attachWidgets(server: Server): void {
  const selected = BUILD_PROFILE.profile === "wave" ? WIDGETS : Object.fromEntries(Object.entries(WIDGETS).filter(([name]) => name === "impact_full_audit"));
  if (!Object.keys(selected).length) return;
  // Wave3 builds served ui://helix-wave3-<12 hex build hash>/<tool>.html with a hash computed per deploy, so any
  // well formed address for a tool that has a panel today draws that tool's current view. Never listed.
  const wave3Address = new RegExp(`^ui://helix-wave3-[0-9a-f]{12}/(${Object.keys(selected).map(name => name.replace(/[^a-z0-9_]/g, "\\$&")).join("|")})\\.html$`);
  server.registerCapabilities({ resources: {} });
  const register = server.setRequestHandler.bind(server);
  server.setRequestHandler = ((schema: any, handler: any) =>
    register(schema, async (request: any, extra: any) => {
      const result = await handler(request, extra);
      if (request.method === "tools/list")
        return {
          ...result,
          tools: result.tools.map((t: any) =>
            Object.prototype.hasOwnProperty.call(selected, t.name)
              ? {
                  ...t,
                  outputSchema: t.name === "impact_full_audit" ? widgetOutputSchema(BUILD_PROFILE.payload) : widgetTextSchema(t.outputSchema),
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
              : t,
          ),
        };
      if (
        request.method === "tools/call" &&
        !result.isError &&
        Object.prototype.hasOwnProperty.call(selected, request.params.name)
      ) {
        const text = result.content
          ?.filter((c: any) => c.type === "text")
          .map((c: any) => c.text)
          .join("\n");
        if (typeof text === "string") {
          const display: any = { ...result.structuredContent, ...widgetPayload(request.params.name, WIDGETS[request.params.name], text) };
          const facts: any = { plainText: text };
          const summary = request.params.name === 'impact_full_audit' ? auditSummary(text) : null;
          if (summary) display.positioningAudit = summary;
          if (summary?.kind === 'positioning-audit') facts.positioningAudit = { kind: summary.kind, draft: summary.draft, gaps: (summary.gaps ?? []).map(gap => gap.label) };
          else if (summary) facts.positioningAudit = summary;

          if (BUILD_PROFILE.payload === 'full') return { ...result, structuredContent: display };
          // Rich display data stays in the component; every host also gets the full text.
          const { structuredContent, ...plain } = result;
          return { ...plain, structuredContent: facts, _meta: { ...result._meta, ...display } };
        }
      }
      return result;
    })) as typeof server.setRequestHandler;
  const listWidgets = async () => ({
    resources: Object.entries(selected).map(([name, title]) => ({
      uri: uri(name),
      name: title + " result",
      mimeType: "text/html;profile=mcp-app",
      description: name === "tam_sam_som_calculator" ? "Market sizing result; recalculate when the host enables tool calls." : "Result view with the complete source text.",
    })),
  });
  const readWidget = async (request: any) => {
    const entry = Object.entries(selected).find(
      ([name]) => uri(name) === request.params.uri ||
        LEGACY_PANEL_ADDRESSES.some(alias => alias.tool === name && alias.uri === request.params.uri) ||
        (typeof request.params.uri === "string" && wave3Address.exec(request.params.uri)?.[1] === name),
    );
    if (!entry)
      throw new McpError(ErrorCode.InvalidParams, "Unknown result resource");
    return {
      contents: [
        {
          uri: request.params.uri,
          mimeType: "text/html;profile=mcp-app",
          text: WIDGET_HTML,
          _meta: {
            ui: {
              prefersBorder: true,
              ...(BUILD_PROFILE.domainEnabled && WIDGET_ORIGIN ? {domain: WIDGET_ORIGIN} : {}),
              csp: { connectDomains: [], resourceDomains: [] },
            },
            "openai/widgetDescription":
              entry[1] + " result with source text and table views.",
            "openai/widgetPrefersBorder": true,
            ...(entry[0] !== "impact_full_audit" && BUILD_PROFILE.domainEnabled && WIDGET_ORIGIN ? {"openai/widgetDomain": WIDGET_ORIGIN} : {}),
            "openai/widgetCSP": { connect_domains: [], resource_domains: [] },
            "openai/ui": { availableDisplayModes: ["inline", "fullscreen"] },
          },
        },
      ],
    };
  };
  composeResources(server, listWidgets, readWidget);
}
