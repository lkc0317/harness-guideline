# Phase 4: Verification

Goal: Prove the output works with real evidence, not assumptions.

## Checks by Project Type
- **Software / Web**
  - Run typecheck, unit tests, and production build.
  - Inspect rendered UI visually (desktop & mobile screenshots when applicable).
- **Ren'Py / Visual Novel**
  - Run Ren'Py lint.
  - Verify critical branches/routes and check for missing images/audio assets.
- **AI / LoRA Pipeline**
  - Run `dataset-doctor` structural audit before training.
  - Dry-run config and verify repeats/buckets/step budget; compare fixed-seed checkpoints.
- **Image / Video / Media**
  - Inspect outputs visually/audibly against the brief before batch generation.
- **Research / Documentation**
  - Verify links, sources, exact quotes/facts, and internal consistency.

## Reporting Rule
- Record the exact commands/checks run and their actual outcomes.
- Clearly list any remaining warnings, skipped checks, or unverified assumptions.
- Never claim "all good" without evidence.

## Stage Gate
Only enter Phase 5 once critical checks pass (or remaining gaps are explicitly accepted by the user).
