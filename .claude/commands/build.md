---
description: Implement approved tasks with independent review. Add auto to continue the approved plan.
disable-model-invocation: true
---

Invoke the agent-skills:incremental-implementation and agent-skills:test-driven-development skills.

Read the shared lifecycle contract at `references/task-lifecycle.md` in the installed agent-skills source (resolve the actual source path; do not read a same-named legacy workflow). Apply its authority, approval, review, evidence and delivery rules.

`$ARGUMENTS` selects the mode: `auto` or `all` continues the approved plan; empty/other arguments complete one approved ready slice. File-based projects use their matching spec/plan. Tracker-based projects fetch the current issue, parent/children and latest comments; no duplicate SPEC file is required.

Implement → project checks → fresh independent Reviewer → required QA → policy-defined commit/checkpoint. This review gate applies in both modes. Named roles are optional; a fresh default agent with the explicit Reviewer contract is a valid fallback. If independent review cannot run, report it pending.

Reuse unchanged-scope approval and preserve unrelated dirty files. Auto follows dependency order and stops at scope/authorization boundaries. PR policy permits scoped commits; direct-main policy requires full declared validation, upstream recheck/integration and revalidation, and one delivery-unit commit. Never force-push. Report incomplete/zero/skipped checks and distinguish local completion from publication.
