# Global Harness Rule (Copy to Antigravity / Cursor / dsh)

> Keep this global rule ultra-lean (~18 lines). Detailed steps live in `project-lifecycle` and `phases/`.

1. **New Project / Feature Slice Gate**:
   When starting a new project, adding a significant feature slice, or doing multi-step work,
   you MUST load the `project-lifecycle` skill and run its **3-act loop**:
   `01 Make it work -> 02 Make it right -> (on-demand) 03 Make it fast`.
   - **Iteration rule**: Run `01 -> 02` per feature slice (with regression checks). Enter `03` only for bottlenecks or workflows repeated 3+ times.
   - **Escape hatch**: Skip the loop for quick Q&A or small 1–2 file fixes.

2. **Non-Negotiable Safety Rules (Always On)**:
   - Never publish, send external messages, push to remote, or start paid/long training jobs without explicit user confirmation.
   - Never fabricate verification results; report exact commands and actual outcomes.
   - Backup/quarantine before destructive cleanup; keep diffs minimal and scoped.
