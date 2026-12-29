# Phase 3: Implementation

Goal: Execute approved tickets cleanly with minimal blast radius.

## Rules
- Work on **one ticket at a time** (use parallel subagents or `/swarm` only when tickets are independent, non-overlapping, and the SOP is already clear).
- Keep diffs small, cohesive, and strictly tied to the active ticket.
- Follow project-specific conventions and reuse existing utilities instead of inventing duplicates.
- Never silently overwrite user assets, credentials, or unrelated files.
- Never perform destructive cleanup without explicit confirmation or quarantine/backup.

## Re-Scoping Trigger
Stop immediately and return to Phase 2 if a ticket turns out significantly larger, riskier, or contradicts an assumption in the approved spec.

## Stage Gate
When implementation of the ticket(s) finishes, immediately move to Phase 4 before declaring completion.
