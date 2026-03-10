import fs from "node:fs/promises";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

const DOCS_MIME_TYPE = "text/markdown";

function getProjectRoot(): string {
  return process.env.SYNAPSE_PROJECT_ROOT ?? process.cwd();
}

function getDocsDir(projectRoot: string): string {
  return path.join(projectRoot, "docs");
}

async function* walkDir(dir: string, baseDir: string): AsyncGenerator<string> {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      yield* walkDir(fullPath, baseDir);
    } else if (entry.isFile()) {
      const rel = path.relative(baseDir, fullPath);
      yield rel;
    }
  }
}

export async function registerDocsResources(server: McpServer): Promise<void> {
  const projectRoot = getProjectRoot();
  const docsDir = getDocsDir(projectRoot);

  let stats;
  try {
    stats = await fs.stat(docsDir);
  } catch {
    // No docs directory in the integrator project; nothing to register.
    return;
  }

  if (!stats.isDirectory()) {
    return;
  }

  for await (const relPath of walkDir(docsDir, docsDir)) {
    if (!relPath.toLowerCase().endsWith(".md")) continue;

    const normalizedRel = relPath.split(path.sep).join("/");
    const uri = `synapse://docs/${normalizedRel}`;

    server.registerResource(
      `docs-${normalizedRel.replace(/[^a-zA-Z0-9_.-]/g, "_")}`,
      uri,
      {
        title: normalizedRel,
        description: `Documentation file at /docs/${normalizedRel}`,
        mimeType: DOCS_MIME_TYPE,
      },
      async (resourceUri) => {
        // Recompute the file path from the URI to avoid storing extra state.
        const resourcePath = resourceUri.pathname.replace(/^\/+/, "");
        const filePath = path.join(docsDir, resourcePath);

        try {
          const text = await fs.readFile(filePath, "utf8");
          return {
            contents: [
              {
                uri: resourceUri.href,
                text,
              },
            ],
          };
        } catch (err) {
          const error = err as NodeJS.ErrnoException;
          if (error.code === "ENOENT") {
            throw new Error(
              `Synapse resource not found for URI ${resourceUri.href}`
            );
          }

          throw new Error(
            `Synapse failed to read resource ${resourceUri.href}: ${error.message}`
          );
        }
      }
    );
  }
}

