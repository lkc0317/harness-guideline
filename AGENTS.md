# Global Project Playbook (AGENTS.md)

> Version: `v2026.12` (2026年12月版)
> Keep this file under 60 lines: map, 3-act loop, model routing, and hard rules only.
> Load detailed procedures from `phases/` or `skills/project-lifecycle/SKILL.md` on demand.

## 1. Directory Map
- `phases/01-make-it-work.md`   : Align, minimal blueprint, working vertical slice
- `phases/02-make-it-right.md`  : Real evidence, regression check, `unslop`, safe release
- `phases/03-make-it-fast.md`   : On-demand speed, cost routing, hooks, `/swarm`, retro
- `skills/project-lifecycle/`   : Single `SKILL.md` router pointing to the 3 acts
- `templates/global-rule.md`    : Ultra-lean always-on global rule (~15 lines)
- `templates/project-init/`     : `GOAL.md`, `TODO.md`, `DONE.md` starter triad
- `references/antigravity-exm7777-notes.md` : Workflow notes & hook examples

## 2. Iterative 3-Act Loop (Run Per Feature Slice)
- **Act 1 — Make it work**: Lock goal/non-goals/acceptance criteria -> build smallest working slice.
- **Act 2 — Make it right**: Verify with real evidence + regressions -> `unslop` diff -> explicit approval before ship.
- **Act 3 — Make it fast** *(on-demand)*: Only after proven/repeated ≥ 3x -> down-route models, add scripts/hooks, or parallelize.
- *Escape hatch*: Skip the 3-act loop for quick Q&A or small 1–2 file fixes.

## 3. Model & Effort Routing
- Planning / architecture / brainstorming : High reasoning (e.g. `Gemini 4 Neon (High)`)
- Daily coding / writing / execution      : Medium reasoning (e.g. `Gemini 4 Neon (Medium)`)
- Bulk reads / mechanical edits           : `Orchestrator` / faster worker model
- High-stakes review                      : Second-model fresh-eyes critique
- Independent parallel tickets            : Subagents / `/swarm` only in Act 3

## 4. Non-Negotiable Rules
1. Never auto-publish, auto-send external messages, push to remote, or start paid/long training jobs without explicit user confirmation.
2. Never fabricate verification results; report exact commands, checks, and failures.
3. Preserve existing files; quarantine/backup before destructive cleanup.
4. Keep edits minimal and scoped strictly to the active slice.
5. Prefer deterministic checks (tests, lint, scripts, hooks) over prompt-only reminders.
