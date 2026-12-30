# Act 3: Make It Fast (`03-make-it-fast.md`)

> Goal: Speed up, lower cost, and automate **only after** the workflow is proven working and verified.
> Inspired by `@EXM7777`: lean routing, deterministic hooks, `/swarm` parallelism, and scheduled loops.

## Trigger (On-Demand Only)
Do **not** enter this act for every feature. Enter only when at least one is true:
- A manual workflow has repeated **3+ times**.
- Execution is noticeably slow or burning too much quota / compute / VRAM.
- Multiple independent tickets or assets can safely run in parallel.

## Optimization Levers (Pick Only What Pays Off)
1. **Model & Effort Down-Routing**
   - Planning / tricky architecture -> High reasoning (e.g. `Gemini 4 Neon (High)`).
   - Daily coding / execution -> Medium reasoning (e.g. `Gemini 4 Neon (Medium)`).
   - Bulk reads / mechanical edits / proven SOP tickets -> `Orchestrator` or lighter worker model.
   - Batch yes/no or rubric scoring -> low-cost classifier/decision API when available.
2. **Deterministic Guardrails (`hooks.json` / Scripts)**
   - Replace repeated prompt reminders with hard scripts (`lint`, `guard`, `PreToolUse` / `PostToolUse` / `Stop` hooks).
   - Block dangerous actions (e.g. live sends, accidental pushes, secret leaks) deterministically.
3. **Parallelism (`/swarm` / Subagents)**
   - Only launch parallel workers when SOPs and acceptance criteria are locked and tasks touch **non-overlapping** files/outputs.
4. **Scheduled Automation**
   - Turn recurring, proven sweeps into scheduled runs that output drafts/reports for human review (never auto-publish/send).

## Retro Loop
- Capture 1–3 reusable lessons into `phases/` or a dedicated domain `SKILL.md`.
- Keep `AGENTS.md` under **60 lines** — never dump growing SOPs into the root entry file.

## Guardrail
After optimizing or automating, re-run Act 2 (`02-make-it-right.md`) verification to prove speed did not break correctness.
