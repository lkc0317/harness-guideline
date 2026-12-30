# Act 2: Make It Right (`02-make-it-right.md`)

> Goal: Prove the slice actually works with real evidence, strip bloat (`unslop`), guard against regressions, and ship safely.
> Principle: Evidence-first QA + minimal clean diffs.

## Step 1 — Real Evidence Verification (No Proof, No Done)
Run the checks relevant to this project type and record exact commands and actual outcomes:
- **Software / Web / API**: typecheck, unit/integration tests, build, and visual check/screenshots for UI changes (or explicitly note why visual verification was skipped).
- **Apps / Games / Interactive Media**: engine lint/validation, critical path walkthrough, missing-asset check.
- **Data / ML / Pipelines**: dataset/input integrity check, dry-run config, fixed-seed or baseline comparison.
- **Media / Content**: visual/audio inspection against the brief before batching.
- **Research / Docs**: verify links, sources, quotes, and internal consistency.

## Step 2 — Regression Check (For Iterations)
When adding a feature to an existing project, re-run core checks/tests for **existing features** so the new slice did not break what already worked.

## Step 3 — `unslop` Cleanup Pass
Inspect your diff before finishing and remove:
- Speculative abstractions, unused helpers, dead code, or redundant wrappers.
- Unrelated formatting edits, leftover debug logs, or stray scratch files.

## Step 4 — Fresh-Eyes Critique (For High-Risk / Large Changes)
Ask a second model or clean context to review the diff/plan for blind spots, security leaks, or edge cases.

## Step 5 — Update State Triad, Handoff & Safe Release
- Append the verified slice to `DONE.md` with exact verification evidence and a 1-line `Notes:` entry (key decision or pitfall to avoid repeating).
- Move the completed slice out of `TODO.md`, promote the next slice (if ready), and fill in the short **Handoff Note** before switching tools or starting a new session.
- Summarize what changed, where outputs live, and any remaining warnings or skipped checks.
- Dry-run any external or irreversible action first.
- **Hard gate**: Wait for explicit user confirmation before publishing, deploying, sending external messages, pushing to remote, or deleting originals.

## Next Step
- Normal small feature? **Done** — pick the next slice and loop back to `phases/01-make-it-work.md`.
- Painful bottleneck, high cost, or repeated 3+ times? Enter **`phases/03-make-it-fast.md`**.
