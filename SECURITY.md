# Security Policy

## Scope
`harness-guideline` contains **Markdown guidelines, agent playbooks, and prompt templates**. It does not execute remote code, collect telemetry, or store credentials.

## Prompt-Injection & Supply-Chain Safety
When installing skills or rules from any public repository (including this one):
1. **Pin a release tag** (e.g. `v2026.12`) instead of blindly pulling mutable `main` in sensitive projects.
2. **Review changes before updating** (`git fetch && git diff HEAD..origin/main`).
3. **Never put secrets, API keys, private URLs, or personal paths** inside `AGENTS.md`, `SKILL.md`, `phases/`, or `.cursor/rules/`.
4. **Keep safety rules deterministic** — use local hooks/scripts/tests rather than relying solely on prompt instructions.

## Reporting Issues
If you spot leaked sensitive data, unsafe command examples, or prompt-injection risks in this repository, please open a GitHub issue or contact the repository owner privately before posting exploitable details publicly.
