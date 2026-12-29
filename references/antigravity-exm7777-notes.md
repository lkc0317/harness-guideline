# Antigravity Workflow Reference Notes (@EXM7777)

> Snapshot version: `v2026.12` (2026年12月版 · 2026-12-25)

Source:
- X post: `https://x.com/EXM7777/status/2135770336826146830`
- Video: *Master 95% of Google Antigravity In 17min* (`https://www.youtube.com/watch?v=kS_BTQhGmbM`)
- Companion guide: `https://guides.weeklyaiops.com/antigravity/`

## Core Takeaways
1. **Lean `AGENTS.md` (< 50–60 lines)**
   - Keep only 4 sections: folder map, verification commands, model/tool routing, and non-negotiable safety rules.
   - Dumping huge SOPs into `AGENTS.md` degrades recall, slows runs, and raises cost.
   - Move detailed step-by-step instructions into `.agents/skills/*/SKILL.md` (loaded on demand).

2. **Interview -> Spec -> Tickets -> Subagents**
   - Start with `/grill-me` (structured clarifying questions) before writing code.
   - Compile agreed answers into a spec, split into independent tickets, then delegate execution.

3. **Model & Effort Routing**
   - `Gemini 4 Neon (High)` for planning, architecture, and brainstorming.
   - `Gemini 4 Neon (Medium)` for 99% of daily coding, writing, and execution.
   - `Orchestrator (Neon)` to delegate lightweight file reads/edits to `Hydrogen` and save quota.
   - Use cross-model delegation where each model shines:
     - Fast low-cost batch scoring/filtering (e.g. `gemini-decision-1`, `\$0` output tokens).
     - UI/UX polish & visual taste (e.g. second model + dedicated UI skills).
     - Fresh-eyes plan review before heavy implementation.

4. **Deterministic Guardrails (`hooks.json`)**
   - Do not rely only on prompt reminders for safety-critical actions.
   - Enforce hard stops with `PreToolUse` (block forbidden commands via `exit 2`), `PostToolUse` (run guard/lint scripts after edits), and `Stop` hooks (final verification).

5. **Parallel Workers (`/swarm`) & Automations**
   - Only launch `/swarm` or scheduled automations *after* SOPs, acceptance criteria, and reference examples are dialed in.
   - Once the workflow is deterministic, smaller/faster models can handle repeated worker tickets.

6. **Visual & Real-Output Verification Loop**
   - Always inspect actual rendered outputs (e.g. desktop `1440px` + mobile `390px` screenshots, lint reports, fixed-seed samples) rather than trusting text-only completion claims.

7. **Client Choice**
   - Author prefers connecting T3 Code (`t3.codes`) via the official `agy` CLI (`Settings -> Providers -> Antigravity`) to stay ToS-compliant while getting a lighter interface.
