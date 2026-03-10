# Synapse project docs

This folder is the **source of truth** for project vision, architecture, and design. It exists both for humans and for AI agents (and, later, will be the kind of content Synapse serves from other projects’ `/docs`).

---

## Vision

Synapse is an **agnostic MCP server** that turns a project’s `/docs` into a shared “brain” for AI agents:

- **Problem:** Agents often lack stable, up-to-date context about a project, which leads to hallucinations and misaligned behavior.
- **Solution:** Put project context in `/docs` (Markdown). Synapse exposes it as MCP resources so any MCP-capable client can feed that context to agents in a standard way.

**Principles:**

- **Agnostic:** No product-specific logic. Any repo with a `/docs` folder can use Synapse.
- **Convention over config:** Default: docs live in `/docs` at project root. Optional config later (e.g. custom path).
- **OSS:** MIT license; contributions welcome under CONTRIBUTING.md.

---

## Current phase

- **Done:** Repo setup (TypeScript, pnpm, MCP SDK), stub entrypoint, README, LICENSE, CONTRIBUTING, agent guardrails (AGENTS.md, .cursor/rules).
- **Next:** Implement MCP resources: list and read all `.md` under `/docs`, with URIs like `synapse://docs/<path>`.
- **Later:** Optional config (e.g. custom docs path), handoffs/orchestrator/guardian (see project discussions).

---

## Architecture (intended)

- **Transport:** stdio (client spawns the server process; cwd = project root).
- **Resources:** One resource per `.md` under `docs/`, or a single template `synapse://docs/{path}` that resolves to files. List = discovery of available docs; read = file content by URI.
- **No tools or prompts** in the first iteration; only resources.

---

## For agents

When working on Synapse, read this doc and the rest of `docs/` when relevant. It provides the “why” and “what” so your edits stay aligned with the project.
