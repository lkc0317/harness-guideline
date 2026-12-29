# Global Project Playbook (AGENTS.md)

> Version: `v2026.12` (2026年12月版)
> Keep this file under 60 lines: map, stage gates, model routing, and hard rules only.
> Load detailed procedures from `phases/` or `skills/project-lifecycle/SKILL.md` on demand.

## 1. Directory Map
- `phases/01-discovery.md`      : Scope, `/grill-me` questions, acceptance criteria
- `phases/02-design.md`         : Spec, architecture, risks, ticket breakdown
- `phases/03-implementation.md` : Minimal diff, single-responsibility edits
- `phases/04-verification.md`   : Tests, lint, visual/output evidence
- `phases/05-release.md`        : Dry-run, explicit approval, retro loop
- `skills/project-lifecycle/`   : On-demand `SKILL.md` wrapper for all projects
- `references/antigravity-exm7777-notes.md` : Workflow notes & hook examples

## 2. Stage Gates (All Project Types)
Do NOT jump to coding or bulk generation before the current gate passes:
1. **Discovery** -> Written goal, non-goals, constraints, and acceptance criteria.
2. **Design** -> Spec + independent tickets reviewed (fresh-eyes check for big tasks).
3. **Implementation** -> Small, reversible steps following the approved spec.
4. **Verification** -> Real command/visual evidence attached (never guess "looks good").
5. **Release** -> Explicit user confirmation before publishing, sending, pushing, or deleting.

## 3. Model & Effort Routing
- Planning / architecture / brainstorming : High reasoning (e.g. `Gemini 4 Neon (High)`)
- Daily coding / writing / execution      : Medium reasoning (e.g. `Gemini 4 Neon (Medium)`)
- Bulk file reads / tiny edits            : `Orchestrator` / faster worker model
- High-stakes plan review                 : Second-model fresh-eyes critique
- Independent parallel tickets            : Subagents / `/swarm` only after SOP is clear

## 4. Non-Negotiable Rules
1. Never auto-publish, auto-send external messages, push to remote, or start paid/long training jobs without explicit user confirmation.
2. Never fabricate verification results; report exact commands, checks, and failures.
3. Preserve existing files; quarantine/backup before destructive cleanup.
4. Keep edits minimal and scoped strictly to the active ticket.
5. Prefer deterministic checks (tests, lint, scripts, hooks) over prompt-only reminders.
