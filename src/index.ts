/**
 * Synapse MCP — project-agnostic brain server.
 * Exposes /docs as MCP resources for AI agents.
 *
 * Entry point; full MCP server implementation to follow.
 */

const projectRoot = process.env.SYNAPSE_PROJECT_ROOT ?? process.cwd();
const docsDir = `${projectRoot}/docs`;

console.error(`[synapse] project root: ${projectRoot}`);
console.error(`[synapse] docs dir: ${docsDir}`);
// TODO: wire McpServer + StdioServerTransport, register resources from docs/
process.exit(0);
