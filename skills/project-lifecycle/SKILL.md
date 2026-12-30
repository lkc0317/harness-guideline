---
name: project-lifecycle
version: "2026.12"
description: Universal 3-act project lifecycle router (Make it work -> Make it right -> Make it fast) for all project types (software, web, Ren'Py/visual novels, AI/LoRA pipelines, media, and research). Load when starting a new project, adding a feature slice, verifying work, or optimizing a proven workflow across Antigravity, dsh, and Cursor.
---

# Project Lifecycle Router (`v2026.12` · 2026年12月版)

One lightweight skill routing to **3 pure Markdown playbooks** (`phases/`).
This keeps global skill metadata minimal while supporting **Antigravity**, **dsh**, and **Cursor** from a single source of truth.

## Iterative Feature-Slice Rule
The 3 acts are **not** a one-shot waterfall — run **`01 -> 02`** as a tight loop for **each new feature slice**, and enter **`03`** only when a proven workflow becomes slow, costly, or repetitive (≥ 3 times).

## Project State Triad & Handoff
- **On project init**: Ensure `GOAL.md`, `TODO.md`, and `DONE.md` exist at the project root (copy from `templates/project-init/`).
- **On session resume / tool switch**: Read `GOAL.md`, `TODO.md`, and the latest ~5 entries of `DONE.md` first.
- **On slice completion**: Record verified results + a 1-line `Notes:` decision/pitfall in `DONE.md` and update `TODO.md` before handing off.

*(Skip this skill for quick Q&A or tiny 1–2 file fixes.)*

## Source Playbook Path
Locate your local clone of `harness-guideline` (e.g. `<path-to-harness-guideline>/`), or the copy bundled in the current repo:
- Lean entry & hard rules: `AGENTS.md`
- Always-on global rule template: `templates/global-rule.md`
- Project init triad templates: `templates/project-init/{GOAL,TODO,DONE}.md`
- Act playbooks: `phases/01-make-it-work.md`, `phases/02-make-it-right.md`, `phases/03-make-it-fast.md`
- Reference notes: `references/antigravity-exm7777-notes.md`

## Act Routing (Read Only the Active File)
1. **New project or new feature slice (`Make it work`)** -> Read `phases/01-make-it-work.md`
   - Align goal, non-goals, constraints, and acceptance criteria (`/grill-me` if fuzzy).
   - Build the smallest verifiable vertical slice; forbid premature abstraction.
2. **Slice runs, ready to verify/ship (`Make it right`)** -> Read `phases/02-make-it-right.md`
   - Run real checks + regression checks for existing features (*no proof, no done*).
   - Run an `unslop` pass to remove speculative abstractions, dead code, and stray files.
   - Wait for explicit user approval before publishing, pushing, sending, or deleting.
3. **Proven bottleneck or repeated ≥ 3x (`Make it fast`)** -> Read `phases/03-make-it-fast.md`
   - Down-route models, add deterministic scripts/`hooks.json`, parallelize with `/swarm`, or schedule draft-only automations.
   - Re-run Act 2 verification after optimizing.

## Domain Skill Delegation (Load Only When Relevant)
- Requirements interview : Pair with `grilling` during Act 1.
- Software / Web         : Typecheck, tests, build, and visual screenshots in Act 2.
- Ren'Py / VN            : Pair with `renpy-development` and `visual-novel`.
- AI / LoRA              : Pair with `dataset-doctor`, `lora-trainer`, and `lora-pipeline`.
- Image / Video          : Pair with `kling-ai` / image-generation workflows; inspect before batching.

## Non-Negotiable Safety Rules
1. Never auto-publish, auto-send external messages, push to remote, or launch paid/long training jobs without explicit user confirmation.
2. Never fabricate verification results.
3. Backup/quarantine before destructive cleanup.
4. Keep `AGENTS.md` lean (< 60 lines); store details in `phases/` or dedicated `SKILL.md` files.
