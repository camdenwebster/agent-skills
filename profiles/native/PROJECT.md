# Native project adapter

For this project, choose the pinned project profile over similarly named legacy workflow skills when selecting an entrypoint. Confirm its actual source path in the host selector; host precedence is not changed by this file. Use the installed `build`, `plan`, `qa`, `ship`, `go` and `retro` skills as thin entrypoints into the fork's shared lifecycle. Their rendered paths identify the selected checkout. The core engineering catalog and six native specialists are available through the project's skill directories. Load native specialists only when relevant; keep web workflows for web tasks.

Invoke these as skills in Codex (for example `$build`) and as project skills in Claude (for example `/build`); this profile does not transport Claude slash commands into Codex.

The consuming project's instructions remain authoritative for its domain, persistence, toolchain and verification commands. In `.agents/project.md`, record:

- Requirements authority: file paths **or** tracker workspace/team, issue and parent lookup.
- Verification: the project's actual build/test wrappers, test-count and artifact requirements, required manual checks and unavailable-check reporting.
- Delivery: PR or direct-main policy, required gates, branch/commit boundaries and authorized publication actions.
- Domain: glossary, ADR and architectural constraints.

Read `.agents/state/workflow-status.md` as a recovery hint, then refresh the actual task and latest user instructions. Do not select unrelated backlog from a missing or completed pointer. Reuse approval for unchanged scope. Every behavior change requires fresh independent review before being reported complete; absent delegation leaves review pending.

This adapter installs no global router, hooks, memory writers, model defaults or named-agent profiles. The main session owns orchestration, may delegate a scoped Coder, and uses an available default agent with an explicit role when a named agent is absent.
