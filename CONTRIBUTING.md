# Contributing to Synapse

Thank you for contributing. This document defines **guardrails** so humans and AI agents can work coherently on the project.

---

## Why these rules matter (agentic development)

Synapse is built to give AI agents **stable context** via `/docs` and MCP. This repo practices what it preaches: clear conventions and rules reduce drift, avoid conflicting edits, and make every change traceable. **Follow these guidelines** whether you are a human or an agent.

---

## Commit messages: Conventional Commits

**Always** use [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <short description>

[optional body]

[optional footer]
```

### Types

| Type     | Use for |
|----------|--------|
| `feat`   | New feature or capability |
| `fix`    | Bug fix |
| `docs`   | Documentation only (README, CONTRIBUTING, comments) |
| `chore`  | Tooling, config, deps, no code/docs change |
| `refactor` | Code change that is neither fix nor feat |
| `test`   | Adding or updating tests |
| `ci`     | CI/CD or workflow changes |

### Scope (optional)

Use when it helps: `feat(mcp): add resources from docs/`, `fix(server): handle missing docs dir`.

### Examples

```bash
# Good
feat(mcp): expose /docs as MCP resources
fix(server): resolve docs path on Windows
docs: add CONTRIBUTING and agent guardrails
chore(deps): bump @modelcontextprotocol/sdk to 1.x

# Bad
Updated stuff
fix
WIP
```

### Rules

- **One logical change per commit.** Do not mix unrelated edits.
- **Subject line:** imperative, lowercase after the colon, no period, ~50 chars.
- **Body (optional):** explain *why* when it’s not obvious from the diff.

---

## Branches and pull requests

- **`main`** is the default branch. Keep it buildable and shippable.
- Work in a **branch** for non-trivial changes: `feat/docs-resources`, `fix/windows-paths`.
- **Open a PR** into `main`. Use the PR template; link related issues.
- **One PR = one concern.** Split large work into smaller PRs when possible.
- **Review:** at least one approval (or maintainer merge) before merge. We may use squash or merge commits; follow the repo default.

---

## Code and tooling

- **Package manager:** **pnpm** only. Use `pnpm install`, `pnpm run build`, etc. Lockfile is `pnpm-lock.yaml`.
- **TypeScript:** Strict mode. Follow `tsconfig.json`. No `any` without a short comment justifying it.
- **Style:** Consistent formatting (run the project formatter/linter if we add one). Prefer clear names and small functions.
- **No product-specific logic:** Synapse stays **project-agnostic**. Do not hardcode product names, domains, or app-specific rules in the core server.

---

## For AI agents

- **Read context first:** Before editing, read `AGENTS.md`, relevant `.cursor/rules`, and any `docs/` that apply. This reduces hallucinations and keeps behavior aligned with the project.
- **Small, focused commits:** Prefer several conventional commits over one large “WIP” or “updates” commit.
- **Ask when ambiguous:** If the user’s request is unclear or could break guardrails (e.g. adding product-specific logic), ask instead of guessing.
- **Do not remove guardrails** (this file, `AGENTS.md`, `.cursor/rules`) unless the maintainer explicitly requests it.

---

## Summary checklist

- [ ] Commits use Conventional Commits (`feat:`, `fix:`, `docs:`, etc.).
- [ ] One logical change per commit.
- [ ] PRs target `main`, use the template, and are reasonably scoped.
- [ ] Code uses pnpm and respects TypeScript strict mode; no product-specific logic in core.
- [ ] Agents: read `AGENTS.md` and rules before making changes; ask when unclear.
