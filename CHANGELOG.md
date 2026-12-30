# Changelog

All notable updates to this cross-agent harness guideline are recorded here.
Versioning uses calendar versioning (`vYYYY.MM`, with optional patch `.1`, `.2`, ...).

## v2026.12.4 (2026-12-30)
- Fixed npm `bin` path (`"bin/cli.js"` instead of `"./bin/cli.js"`) so `npx harness-guideline` publishes cleanly with no stripped `bin` warning.

## v2026.12.3 (2026-12-30)
- Added existing-project migration rules from real-world testing:
  - Preserve custom `TODO.md` files and append/update a compact `## Handoff Note` at the bottom.
  - Do not overwrite large legacy `AGENTS.md` / `agents.md` (> 60 lines); queue slimming for Act 3 (`03-make-it-fast.md`).
- Clarified Act 2 UI verification: check/screenshot UI changes or explicitly note why visual verification was skipped.

## v2026.12.2 (2026-12-30)
- Made `skills/project-lifecycle/` **fully self-contained**: moved `phases/` and `templates/` inside `skills/project-lifecycle/` and removed duplicate root copies so `npx skills add` and manual installs work standalone.
- **De-personalized** `SKILL.md`, `AGENTS.md`, `global-rule.md`, and all 3 acts: removed hardcoded personal skill names, model names, and tool-specific slash commands so the playbook stays universal and tool-agnostic.
- Updated `README.md` and `README.zh-TW.md` with `npx skills add lkc0317/harness-guideline` installation instructions.
- Added MIT `LICENSE` (`Copyright (c) 2026 lkc0317`).

## v2026.12.1 (2026-12-30)
- Consolidated the 5 phase files into the **iterative 3-act loop**:
  - `phases/01-make-it-work.md` (align + minimal blueprint + vertical slice, inspired by `superpowers`)
  - `phases/02-make-it-right.md` (evidence-first QA + regression check + `unslop` + safe ship, inspired by `gstack` & `pstack`)
  - `phases/03-make-it-fast.md` (on-demand model down-routing, hooks, `/swarm`, automation & retro, inspired by `@EXM7777`)
- Kept **1 router skill** (`skills/project-lifecycle/SKILL.md`) pointing to the 3 pure Markdown acts to minimize global metadata overhead.
- Added `templates/global-rule.md` (~15 lines) with a small-task escape hatch.
- Added English project-init state triad templates (`templates/project-init/{GOAL,TODO,DONE}.md`) plus cross-tool handoff rules and 1-line `Notes:` decision/pitfall logging in `DONE.md`.
- Added bilingual READMEs: `README.md` (English first) and `README.zh-TW.md` (Traditional Chinese).

## v2026.12 (2026年12月版 · 2026-12-25)
- Initial cross-agent playbook for **Antigravity**, **dsh**, and **Cursor**.
- Added lean root entry `AGENTS.md` (< 60 lines), `.gitignore`, `SECURITY.md`, Cursor adapter `.cursor/rules/agent-ref.mdc`, and `@EXM7777` workflow notes.
