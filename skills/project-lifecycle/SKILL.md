---
name: project-lifecycle
version: "2026.12"
description: Universal 5-phase project lifecycle router for all project types (software, web, Ren'Py/visual novels, AI/LoRA pipelines, media, and research). Load when starting a new project, switching phases, drafting specs/tickets, checking stage gates, or working across Antigravity, dsh, and Cursor.
---

# Project Lifecycle Router (`v2026.12` · 2026年12月版)

Use this skill to keep **Antigravity**, **dsh**, and **Cursor** aligned on the same 5-phase workflow without bloating context.
Always read **only the active phase file** you need right now.

## Source Playbook Path
Locate your local clone of `harness-guideline` (e.g. `<path-to-harness-guideline>/`), or the copy bundled inside this repository:

- Lean entry & hard rules: `AGENTS.md`
- Phase playbooks: `phases/01-discovery.md` through `phases/05-release.md`
- Antigravity workflow notes: `references/antigravity-exm7777-notes.md`

## Phase Routing
1. **Unclear goal or brand-new project** -> Read `phases/01-discovery.md`
   - Run a concise `/grill-me`-style interview (3–5 high-leverage questions) until goal, non-goals, constraints, and acceptance criteria are explicit.
2. **Goal clear, need structure** -> Read `phases/02-design.md`
   - Produce a minimal spec, list risks/guardrails, and break work into independent verifiable tickets.
   - Recommend a fresh-eyes critique for large or risky plans.
3. **Spec approved, ready to execute** -> Read `phases/03-implementation.md`
   - Execute one ticket at a time (or parallel subagents/`/swarm` only when tickets do not overlap and SOPs are clear).
   - Keep diffs minimal and reversible.
4. **Work done, ready to verify** -> Read `phases/04-verification.md`
   - Run real checks and attach evidence (commands, test results, lint, screenshots, or audit reports).
   - Never claim completion without verification.
5. **Verified, ready to ship or close out** -> Read `phases/05-release.md`
   - Summarize changes and open risks, dry-run external actions, wait for explicit user approval before publishing/pushing/sending/deleting, and capture reusable lessons.

## Model & Effort Routing
- Planning / architecture / brainstorming : High reasoning (e.g. `Gemini 4 Neon (High)`)
- Daily coding / writing / execution      : Medium reasoning (e.g. `Gemini 4 Neon (Medium)`)
- Bulk file reads / tiny edits            : `Orchestrator` / fast worker model
- High-stakes plan review                 : Second-model fresh-eyes critique

## Domain Skill Delegation (Load Only When Relevant)
- Software / Web : Typecheck + tests + build + visual screenshot verification.
- Ren'Py / VN    : Pair with `renpy-development` and `visual-novel` skills.
- AI / LoRA      : Pair with `dataset-doctor`, `lora-trainer`, and `lora-pipeline`.
- Image / Video  : Pair with `kling-ai` / image-generation workflows; lock references and visually inspect before batching.
- Requirements   : Pair with `grilling` skill during Phase 1 Discovery.

## Non-Negotiable Safety Rules
1. Never auto-publish, auto-send external messages, push to remote, or launch paid/long training jobs without explicit user confirmation.
2. Never fabricate verification results.
3. Backup/quarantine before destructive cleanup.
4. Keep `AGENTS.md` lean (< 60 lines); store detailed playbooks in `phases/` or dedicated `SKILL.md` files.
