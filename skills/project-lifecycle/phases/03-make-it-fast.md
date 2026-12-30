# Act 3: Make It Fast (`03-make-it-fast.md`)

> Goal: Speed up, lower cost, and automate **only after** the workflow is proven working and verified.

## Trigger (On-Demand Only)
Do **not** enter this act for every feature. Enter only when at least one is true:
- A manual workflow has repeated **3+ times**.
- Execution is noticeably slow or burning too much quota / compute.
- Multiple independent tickets or assets can safely run in parallel.

## Optimization Levers (Pick Only What Pays Off)
1. **Model & Effort Down-Routing**
   - Planning / tricky architecture -> High-reasoning model.
   - Daily coding / execution -> Medium-reasoning model.
   - Bulk reads / mechanical edits / proven SOP tickets -> Faster worker or orchestrator model.
   - Batch yes/no or rubric scoring -> Low-cost classifier API when available.
2. **Deterministic Guardrails (Hooks / Scripts)**
   - Replace repeated prompt reminders with hard scripts (lint, guard scripts, pre/post tool hooks).
   - Block dangerous actions (e.g., live sends, accidental pushes, secret leaks) deterministically.
3. **Parallelism (Subagents / Workers)**
   - Launch parallel workers only when SOPs and acceptance criteria are locked and tasks touch **non-overlapping** files/outputs.
4. **Scheduled Automation**
   - Turn recurring, proven sweeps into scheduled runs that output drafts/reports for human review (never auto-publish/send).

## Retro Loop
- Capture 1–3 reusable lessons into the relevant playbook or domain skill.
- Keep root entry files (`AGENTS.md`) under **60 lines** — never dump growing SOPs into the root file.

## Guardrail
After optimizing or automating, re-run Act 2 (`phases/02-make-it-right.md`) verification to prove speed did not break correctness.
