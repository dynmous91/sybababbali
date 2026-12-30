import { SITE_CONFIG } from "@/config/site";
import { MCP_CAPABILITIES, MCP_PROTOCOL_VERSIONS, MCP_SERVER_INFO } from "@/lib/agent/mcp";
import { absoluteUrl } from "@/lib/agent/site";
import { agentTools } from "@/lib/agent/tools";

export function GET() {
  const endpoint = absoluteUrl("/mcp");

  return Response.json(
    {
      // SEP-1649 fields, plus name and remotes for clients that expect a flat card
      $schema: "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
      name: MCP_SERVER_INFO.name,
      version: MCP_SERVER_INFO.version,
      protocolVersion: MCP_PROTOCOL_VERSIONS[0],
      serverInfo: MCP_SERVER_INFO,
      description: `Cars with driver, activities, tour routes, business details and WhatsApp links for ${SITE_CONFIG.name}. Read-only.`,
      documentationUrl: absoluteUrl("/llms.txt"),
      transport: { type: "streamable-http", endpoint },
      remotes: [{ type: "streamable-http", url: endpoint }],
      capabilities: MCP_CAPABILITIES,
      authentication: { required: false, schemes: [] },
      tools: agentTools,
    },
    {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "public, max-age=3600",
      },
    }
  );
}
