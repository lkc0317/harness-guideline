# Global Project Playbook (AGENTS.md)

> Version: `v2026.12.3` (Dec 2026)
> Keep this file under 60 lines: map, 3-act loop, model routing, and hard rules only.
> Load detailed procedures from `skills/project-lifecycle/` on demand.

## 1. Directory Map
- `skills/project-lifecycle/SKILL.md`                    : Self-contained router skill
- `skills/project-lifecycle/phases/01-make-it-work.md`   : Align, minimal blueprint, vertical slice
- `skills/project-lifecycle/phases/02-make-it-right.md`  : Evidence QA, regression check, `unslop`, safe ship
- `skills/project-lifecycle/phases/03-make-it-fast.md`   : On-demand speed, routing, hooks, parallelism, retro
- `skills/project-lifecycle/templates/global-rule.md`    : Ultra-lean always-on global rule (~15 lines)
- `skills/project-lifecycle/templates/project-init/`     : `GOAL.md`, `TODO.md`, `DONE.md` starter triad
- `references/antigravity-exm7777-notes.md`              : Optional workflow notes & hook examples

## 2. Iterative 3-Act Loop (Run Per Feature Slice)
- **Act 1 — Make it work**: Lock goal/non-goals/acceptance criteria -> build smallest working slice.
- **Act 2 — Make it right**: Verify with real evidence + regressions -> `unslop` diff -> explicit approval before ship.
- **Act 3 — Make it fast** *(on-demand)*: Only after proven/repeated 3+ times -> down-route models, add scripts/hooks, or parallelize.
- *Escape hatch*: Skip the 3-act loop for quick Q&A or small 1–2 file fixes.

## 3. Model & Effort Routing
- Planning / architecture / brainstorming : High-reasoning model
- Daily coding / writing / execution      : Medium-reasoning model
- Bulk reads / mechanical edits           : Faster worker or orchestrator model
- High-stakes review                      : Second-model fresh-eyes critique
- Independent parallel tickets            : Parallel subagents only in Act 3

## 4. Non-Negotiable Rules
1. Never auto-publish, auto-send external messages, push to remote, or start paid/long jobs without explicit user confirmation.
2. Never fabricate verification results; report exact commands, checks, and failures.
3. Preserve existing files; quarantine/backup before destructive cleanup.
4. Keep edits minimal and scoped strictly to the active slice.
5. Prefer deterministic checks (tests, lint, scripts, hooks) over prompt-only reminders.
