# Cross-Agent Project Playbook (`harness-guideline`)

**English** | [繁體中文](./README.zh-TW.md)

> **Version**: `v2026.12.4` (Dec 2026) · [npm](https://www.npmjs.com/package/harness-guideline) · [CHANGELOG.md](./CHANGELOG.md) · [SECURITY.md](./SECURITY.md) · [MIT License](./LICENSE)

A lean, **self-contained, tool-agnostic** 3-act workflow for coding and creative AI agents (Antigravity, Cursor, Codex, Claude Code, CLI agents).

> **Make it work → Make it right → (on-demand) Make it fast**

- **Self-contained skill package**: `skills/project-lifecycle/` bundles `SKILL.md`, all 3 phase playbooks, and starter templates (`GOAL.md`, `TODO.md`, `DONE.md`, `global-rule.md`) — works cleanly whether installed via `npx skills add` or copied manually.
- **Generic & unopinionated**: No hardcoded personal skills, frameworks, or model names — plug in your own domain skills during Act 2.
- **Iterative, not waterfall**: Run `01 -> 02` per feature slice (with regression checks); enter `03` only when a proven workflow is slow, costly, or repeats **3+ times**.

## Structure

```text
harness-guideline/
├── README.md                              # Overview & installation guide (English)
├── README.zh-TW.md                        # Overview & installation guide (繁體中文)
├── CHANGELOG.md                           # Version history (vYYYY.MM)
├── SECURITY.md                            # Security & prompt-injection checklist
├── LICENSE                                # MIT License
├── package.json                           # Zero-dependency npm package
├── bin/
│   └── cli.js                             # CLI (`init` / `install-skill`)
├── .gitignore                             # Prevent accidental secret/temp commits
├── AGENTS.md                              # Lean cross-agent entry (< 60 lines)
│
├── skills/
│   └── project-lifecycle/                 # Self-contained installable skill
│       ├── SKILL.md                       # Single router skill -> 3 acts
│       ├── phases/                        # Pure Markdown 3-act playbooks
│       │   ├── 01-make-it-work.md         # Align + minimal blueprint + vertical slice
│       │   ├── 02-make-it-right.md        # Evidence QA + regression + unslop + safe ship
│       │   └── 03-make-it-fast.md         # On-demand routing, hooks, parallelism, retro
│       └── templates/
│           ├── global-rule.md             # Always-on global rule (~15 lines)
│           └── project-init/              # Starter triad for every new project
│               ├── GOAL.md                # Objective, non-goals, acceptance criteria
│               ├── TODO.md                # Active slice, backlog & handoff note
│               └── DONE.md                # Verified log + 1-line decision/pitfall notes
│
├── references/
│   └── antigravity-exm7777-notes.md       # Optional workflow notes & hook examples
│
└── .cursor/
    └── rules/
        └── agent-ref.mdc                  # Cursor thin rule adapter
```

---

## Installation Guide

### Option A — Quick Start via npm (`npx`)
Initialize `GOAL.md`, `TODO.md`, and `DONE.md` in any project, or install the skill globally:

```bash
# Create GOAL.md, TODO.md, and DONE.md in the current project (skips existing files)
npx harness-guideline init

# Install project-lifecycle into ~/.agents/skills/
npx harness-guideline install-skill
```

*(On Windows PowerShell where `.ps1` scripts are restricted, use `npx.cmd` instead of `npx`.)*

### Option B — Quick Install via Skills CLI (`skills.sh`)
Because `skills/project-lifecycle/` is fully self-contained, you can also install it directly from GitHub:

```bash
npx skills add lkc0317/harness-guideline
```

### Option C — Manual Clone (Pin a Version Tag for Safety)

```bash
git clone --branch v2026.12.4 https://github.com/lkc0317/harness-guideline.git
cd harness-guideline
```

#### Antigravity (Global Skill + Optional Lean Global Rule)
**Windows (PowerShell):**
```powershell
# Recommended: Copy
Copy-Item -Recurse ".\skills\project-lifecycle" "$HOME\.agents\skills\project-lifecycle"

# Alternative: Junction (auto-syncs with your clone; review diffs before pulling)
New-Item -ItemType Junction -Path "$HOME\.agents\skills\project-lifecycle" -Target "$PWD\skills\project-lifecycle"
```

**macOS / Linux:**
```bash
cp -r ./skills/project-lifecycle ~/.agents/skills/project-lifecycle
# Or symlink:
ln -s "$(pwd)/skills/project-lifecycle" ~/.agents/skills/project-lifecycle
```

*(Optional)* To enforce the 3-act gate on new projects/features while keeping small Q&A fast, copy `skills/project-lifecycle/templates/global-rule.md` into your agent's global rules folder (e.g. `~/.gemini/config/rules/project-lifecycle-gate.md`).

#### Cursor
Copy `.cursor/rules/agent-ref.mdc` into your project's `.cursor/rules/` folder (and optionally paste `skills/project-lifecycle/templates/global-rule.md` into Cursor User Rules).

#### CLI / Other Agents
Point the agent at `AGENTS.md` or `skills/project-lifecycle/SKILL.md`, and read only the active file inside `skills/project-lifecycle/phases/`.

### Verify Installation
Open any project and ask:
- *"Start a new feature slice and read Act 1 (`01-make-it-work.md`) before making edits."*
- Confirm the agent reads only `01-make-it-work.md` and checks/creates `GOAL.md`, `TODO.md`, and `DONE.md`.

### Update Safely
```bash
git fetch --tags
git diff v2026.12.4..origin/main
git checkout <new-tag>
```

---

## Security & Public Repo Hygiene
- Never commit `.env`, API keys, tokens, private URLs, or personal local paths.
- Keep `AGENTS.md` under **60 lines** and move detailed playbooks into `skills/project-lifecycle/phases/` or domain skills.
- See [SECURITY.md](./SECURITY.md) for the full checklist.
