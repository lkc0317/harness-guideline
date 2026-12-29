# Cross-Agent Project Playbook (`harness-guideline`)

> **Version**: `v2026.12` (2026年12月版 · 2026-12-25) · See [CHANGELOG.md](./CHANGELOG.md) · [SECURITY.md](./SECURITY.md)

This repository is the **single source of truth** for how any project progresses from idea to release across **Antigravity**, **dsh**, and **Cursor**.

It separates:
- **Pure Markdown (`AGENTS.md`, `phases/`, `references/`)** — readable directly by any agent or human.
- **Skill Wrapper (`skills/project-lifecycle/SKILL.md`)** — on-demand router loaded by Antigravity or other `SKILL.md`-compatible agents.
- **Cursor Rule Adapter (`.cursor/rules/agent-ref.mdc`)** — thin pointer for Cursor.

## Structure

```text
harness-guideline/
├── README.md                              # Overview & installation guide
├── CHANGELOG.md                           # Version history (vYYYY.MM)
├── SECURITY.md                            # Security & prompt-injection checklist
├── .gitignore                             # Prevent accidental secret/temp commits
├── AGENTS.md                              # Lean cross-agent entry (< 60 lines)
├── phases/                                # Pure Markdown stage playbooks
│   ├── 01-discovery.md
│   ├── 02-design.md
│   ├── 03-implementation.md
│   ├── 04-verification.md
│   └── 05-release.md
├── skills/
│   └── project-lifecycle/
│       └── SKILL.md                       # Reusable skill wrapper for all projects
├── references/
│   └── antigravity-exm7777-notes.md       # Source notes & patterns from @EXM7777
└── .cursor/
    └── rules/
        └── agent-ref.mdc                  # Cursor thin rule adapter
```

---

## Installation Guide (Skill & Playbook)

### Step 1: Clone the repo (pin a version tag for safety)

```bash
git clone --branch v2026.12 https://github.com/lkc0317/harness-guideline.git
cd harness-guideline
```

### Step 2: Connect to your agent tool

#### Option A — Antigravity (Global Skill, all projects)
Install `skills/project-lifecycle` into your global skills directory (`~/.agents/skills/`):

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

#### Option B — Antigravity (Single Project Only)
Copy the folder into that project's `.agents/skills/`:

```bash
mkdir -p /path/to/your-project/.agents/skills
cp -r ./skills/project-lifecycle /path/to/your-project/.agents/skills/project-lifecycle
```

#### Option C — Cursor
Copy `.cursor/rules/agent-ref.mdc` into your target project's `.cursor/rules/` directory, then adjust the path inside to point to your local clone (or copy `AGENTS.md` + `phases/` into the project).

#### Option D — dsh / Any CLI Agent
Point the agent at `AGENTS.md` in your local clone at startup, or add a 3-line pointer in the target project's `AGENTS.md`:

```markdown
Follow the shared lifecycle playbook at `<path-to-harness-guideline>/AGENTS.md`.
Read only the active phase file under `phases/01-discovery.md` .. `05-release.md`.
```

### Step 3: Verify Installation
Open any project in your agent and ask:
- *"List your active lifecycle phases and read Phase 1 Discovery before starting."*
- Confirm the agent references `project-lifecycle` / `phases/01-discovery.md` without dumping unrelated phase files.

### Step 4: Update Safely
Before updating your local clone, inspect what changed:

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
