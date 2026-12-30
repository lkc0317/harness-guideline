# Act 1: Make It Work (`01-make-it-work.md`)

> Goal: Align fast, scope small, and prove one working vertical slice end-to-end.
> Inspired by `superpowers`: align before building, no speculative engineering.

## When to Enter
- Starting a brand-new project (`v0.1` core loop).
- Starting a **new feature slice / iteration** on an existing project.

*(For quick Q&A or 1–2 file fixes, skip this playbook and just solve it directly.)*

## Step 0 — Project State Triad (`GOAL.md` / `TODO.md` / `DONE.md`)
- **Brand-new project**: Create `GOAL.md`, `TODO.md`, and `DONE.md` at the project root using `templates/project-init/`.
- **Existing project / new session**: Read `GOAL.md`, `TODO.md`, and the latest ~5 entries of `DONE.md` first so you know what is already verified, what is next, and which pitfalls to avoid.

## Step 1 — Align (1-minute Discovery)
Lock these 4 bullets before writing code or generating assets:
- [ ] **Goal**: One sentence describing the slice that must work.
- [ ] **Non-goals**: What is explicitly deferred to later iterations.
- [ ] **Constraints**: Deadline, budget, VRAM, target stack/engine, tools (`Antigravity` / `dsh` / `Cursor`).
- [ ] **Acceptance Criteria**: Concrete check that proves this slice works.

If any bullet is fuzzy, run a short **`/grill-me`-style interview** (3–5 high-leverage questions max).

## Step 2 — Minimal Blueprint
- List only the files, modules, or assets this slice actually touches.
- Note 1–2 key risks or data/safety guardrails (do not design future phases).
- Split into small, independent tickets if the slice has more than 1 logical step.

## Step 3 — Vertical Slice Execution
- **One slice at a time**: Build the smallest end-to-end path that actually runs.
- **No premature abstraction**: Reuse existing code; do not add extra options, wrappers, or speculative flexibility.
- **Minimal blast radius**: Never silently overwrite user assets, credentials, or unrelated files.
- **Re-scope trigger**: If the slice turns out much larger than planned, stop and split it before continuing.

## Gate to Act 2
Once the slice runs end-to-end, immediately move to **`phases/02-make-it-right.md`**.
Do **not** claim completion or jump straight to optimization.
