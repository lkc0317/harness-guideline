# Cross-Agent Project Playbook (`harness-guideline`)

**English** | [繁體中文](./README.zh-TW.md)

> **Version**: `v2026.12` (Dec 2026) · See [CHANGELOG.md](./CHANGELOG.md) · [SECURITY.md](./SECURITY.md)

A lean, **single-source-of-truth** workflow for **Antigravity**, **dsh**, and **Cursor** — built around an **iterative 3-act loop**:

> **Make it work → Make it right → (on-demand) Make it fast**

Instead of loading 60+ heavy engineering skills globally, this repo uses:
- **1 ultra-lean global rule** (`templates/global-rule.md`, ~16 lines) with a small-task escape hatch.
- **1 router skill** (`skills/project-lifecycle/SKILL.md`) so global skill metadata stays tiny.
- **3 pure Markdown playbooks** (`phases/`) readable by any agent or human — read only the active act.

## Iterative Loop (Not a Waterfall)
- Run **`01-make-it-work` → `02-make-it-right`** as a tight loop for **each new project or feature slice** (with regression checks for existing features).
- Enter **`03-make-it-fast`** only when a proven workflow becomes slow, costly, or repeats **3+ times**.

## Structure

```text
harness-guideline/
├── README.md                              # Overview & installation guide (English)
├── README.zh-TW.md                        # Overview & installation guide (繁體中文)
├── CHANGELOG.md                           # Version history (vYYYY.MM)
├── SECURITY.md                            # Security & prompt-injection checklist
├── .gitignore                             # Prevent accidental secret/temp commits
├── AGENTS.md                              # Lean cross-agent entry (< 60 lines)
│
├── templates/
│   ├── global-rule.md                     # Always-on global rule (~15 lines)
│   └── project-init/                      # Starter triad for every new project
│       ├── GOAL.md                        # Objective, non-goals, acceptance criteria
│       ├── TODO.md                        # Active slice, backlog & handoff note
│       └── DONE.md                        # Verified log + 1-line decision/pitfall notes
│
├── skills/
│   └── project-lifecycle/
│       └── SKILL.md                       # Single router skill -> 3 acts
│
├── phases/                                # Pure Markdown 3-act playbooks
│   ├── 01-make-it-work.md                 # Align + minimal blueprint + vertical slice
│   ├── 02-make-it-right.md                # Evidence QA + regression + unslop + safe ship
│   └── 03-make-it-fast.md                 # On-demand routing, hooks, /swarm, retro
│
├── references/
│   └── antigravity-exm7777-notes.md       # Source notes & hook patterns
│
└── .cursor/
    └── rules/
        └── agent-ref.mdc                  # Cursor thin rule adapter
```

---

## Installation Guide

### Step 1: Clone the repo (pin a version tag for safety)

```bash
git clone --branch v2026.12 https://github.com/lkc0317/harness-guideline.git
cd harness-guideline
```

### Step 2: Connect to your agent tool

#### Option A — Antigravity (Global Skill + Lean Global Rule)
1. Install `skills/project-lifecycle` into `~/.agents/skills/`:

**Windows (PowerShell):**
```powershell
# Recommended for stability: Copy
Copy-Item -Recurse ".\skills\project-lifecycle" "$HOME\.agents\skills\project-lifecycle"

# Alternative: Junction (auto-syncs with your local clone; review updates before pulling)
New-Item -ItemType Junction -Path "$HOME\.agents\skills\project-lifecycle" -Target "$PWD\skills\project-lifecycle"
```

**macOS / Linux:**
```bash
# Copy
cp -r ./skills/project-lifecycle ~/.agents/skills/project-lifecycle

# Or Symlink
ln -s "$(pwd)/skills/project-lifecycle" ~/.agents/skills/project-lifecycle
```

2. *(Optional — enforce on every new project/feature)* Copy `templates/global-rule.md` into `~/.gemini/config/rules/project-lifecycle-gate.md`.

#### Option B — Antigravity (Single Project Only)
```bash
mkdir -p /path/to/your-project/.agents/skills
cp -r ./skills/project-lifecycle /path/to/your-project/.agents/skills/project-lifecycle
```

#### Option C — Cursor
Copy `.cursor/rules/agent-ref.mdc` into your target project's `.cursor/rules/` folder (and optionally paste `templates/global-rule.md` into Cursor User Rules).

#### Option D — dsh / Any CLI Agent
Point the agent at `AGENTS.md` in your local clone at startup, or add a 2-line pointer in the target project's `AGENTS.md`:

```markdown
Follow the shared 3-act playbook at `<path-to-harness-guideline>/AGENTS.md`.
Read only the active act under `phases/01-make-it-work.md` .. `03-make-it-fast.md`.
```

### Step 3: Verify Installation
Open any project and ask:
- *"Start a new feature slice and read Act 1 (`01-make-it-work.md`) before coding."*
- Confirm the agent reads only `01-make-it-work.md` without dumping the other acts.

### Step 4: Update Safely
```bash
git fetch --tags
git diff v2026.12..origin/main
git checkout <new-tag>
```

---

## Security & Public Repo Hygiene
- Never commit `.env`, API keys, tokens, private URLs, or personal local paths.
- Keep `AGENTS.md` under **60 lines** and move detailed playbooks into `phases/`, domain skills, or `references/`.
- See [SECURITY.md](./SECURITY.md) for the full checklist.
