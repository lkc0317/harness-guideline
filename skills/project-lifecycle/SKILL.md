---
name: project-lifecycle
version: "2026.12.3"
description: Universal, tool-agnostic 3-act project lifecycle router (Make it work -> Make it right -> Make it fast). Load when starting a new project, adding a feature slice, verifying work, or optimizing a proven workflow across any coding or creative agent.
---

# Project Lifecycle Router (`v2026.12.3`)

A lightweight, **self-contained** skill routing to **3 pure Markdown playbooks** (`phases/`) and **starter templates** (`templates/`).
Works with any agent that supports Markdown guidelines or `SKILL.md` (e.g., Antigravity, Cursor, Codex, Claude Code, CLI agents).

## Iterative Feature-Slice Rule
The 3 acts are **not** a one-shot waterfall — run **`01 -> 02`** as a tight loop for **each new feature slice**, and enter **`03`** only when a proven workflow becomes slow, costly, or repetitive (3+ times).

*(Skip this skill for quick Q&A or tiny 1–2 file fixes.)*

## Bundled Files (Relative to This Skill Folder)
- Always-on rule template: `templates/global-rule.md`
- Project init triad templates: `templates/project-init/{GOAL,TODO,DONE}.md`
- Act playbooks:
  - `phases/01-make-it-work.md`
  - `phases/02-make-it-right.md`
  - `phases/03-make-it-fast.md`

## Project State Triad & Handoff
- **On project init**: Ensure `GOAL.md`, `TODO.md`, and `DONE.md` exist at the project root (copy from `templates/project-init/`; preserve any existing custom `TODO.md` and append a compact `## Handoff Note`).
- **On session resume / tool switch**: Read `GOAL.md`, `TODO.md`, and the latest ~5 entries of `DONE.md` first.
- **On slice completion**: Record verified results + a 1-line `Notes:` decision/pitfall in `DONE.md` and update `TODO.md` before handing off.

## Act Routing (Read Only the Active File)
1. **New project or new feature slice (`Make it work`)** -> Read `phases/01-make-it-work.md`
   - Align goal, non-goals, constraints, and acceptance criteria (run a brief clarifying interview if fuzzy).
   - Build the smallest verifiable vertical slice; avoid premature abstraction.
2. **Slice runs, ready to verify/ship (`Make it right`)** -> Read `phases/02-make-it-right.md`
   - Run real checks + regression checks for existing features (*no proof, no done*).
   - Run an `unslop` pass to remove speculative abstractions, dead code, and stray files.
   - Wait for explicit user approval before publishing, pushing, sending, or deleting.
3. **Proven bottleneck or repeated 3+ times (`Make it fast`)** -> Read `phases/03-make-it-fast.md`
   - Down-route models, add deterministic scripts/hooks, parallelize independent tasks, or schedule draft-only automations.
   - Re-run Act 2 verification after optimizing.

## Domain Extensions (Optional)
If your environment already has specialized skills or tools for the current project domain (e.g., testing, UI review, game engines, ML pipelines, or media generation), delegate domain-specific checks to them during Act 2 without duplicating their rules here.

## Non-Negotiable Safety Rules
1. Never auto-publish, auto-send external messages, push to remote, or launch paid/long jobs without explicit user confirmation.
2. Never fabricate verification results.
3. Backup/quarantine before destructive cleanup.
4. Keep root entry rules lean (< 60 lines); store detailed playbooks in `phases/` or dedicated skills.
