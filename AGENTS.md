# Guide for AI agents

This file gives **AI agents** the context they need to work on Synapse without hallucinating or breaking conventions.

---

## What Synapse is

- **MCP server** (Model Context Protocol) that is **project-agnostic**.
- **Purpose:** Expose a project’s `/docs` folder as MCP **resources** so AI clients (e.g. Cursor, Claude Desktop) get stable, up-to-date context. That “brain” reduces hallucinations and keeps agents aligned with the project’s vision and rules.
- **Current phase:** Early. Repo has TS + MCP SDK setup and a stub entrypoint. Next step: implement listing and reading of `.md` files under `/docs` as resources (URIs like `synapse://docs/...`).

---

## Tech stack

- **Runtime:** Node.js ≥ 18
- **Language:** TypeScript (strict, ESM)
- **Package manager:** **pnpm** (lockfile: `pnpm-lock.yaml`)
- **MCP:** `@modelcontextprotocol/sdk`, transport stdio for local use
- **Convention:** Project root = `process.cwd()` or `SYNAPSE_PROJECT_ROOT`; docs = `{root}/docs`

---

## Where to look before editing

1. **AGENTS.md** (this file) — purpose and stack.
2. **docs/** — vision, architecture, design (see `docs/README.md`).
3. **.cursor/rules/** — commit format, TypeScript, agentic workflow.
4. **CONTRIBUTING.md** — commit conventions, PR process, code standards.

---

## Guardrails (do not break)

- **Conventional Commits** for every commit (`feat:`, `fix:`, `docs:`, etc.). See CONTRIBUTING.md and `.cursor/rules/commits.mdc`.
- **One logical change per commit.** No “WIP” or “misc updates” dumps.
- **Project-agnostic core.** No product-specific logic (no hardcoded app names, domains, or business rules) in the main server.
- **pnpm only.** Do not introduce npm or yarn lockfiles or scripts that assume npm/yarn.
- **Strict TypeScript.** No `any` without justification; respect tsconfig.

If the user asks for something that conflicts with these (e.g. remove CONTRIBUTING or add product-specific logic to core), ask for confirmation before doing it.

---

## Commands

- Install: `pnpm install`
- Build: `pnpm run build`
- Run (after build): `pnpm start`
- Dev (run TS directly): `pnpm run dev`
