/**
 * Synapse MCP — project-agnostic brain server.
 *
 * This entrypoint currently starts the MCP server over stdio and
 * registers read-only resources for all Markdown files under /docs
 * in the integrator project. CLI subcommands (audit, init) will be
 * added without changing this contract.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { registerDocsResources } from "./resources.js";

const SERVER_NAME = "synapse";
const SERVER_VERSION = "0.1.0";

async function runServer(): Promise<void> {
  const server = new McpServer(
    { name: SERVER_NAME, version: SERVER_VERSION },
    { capabilities: {} }
  );

  await registerDocsResources(server);

  const transport = new StdioServerTransport();
  await server.connect(transport);
}

async function main(): Promise<void> {
  await runServer();
}

main().catch((err) => {
  console.error("[synapse] fatal:", err);
  process.exit(1);
});
