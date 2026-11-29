# Shared task lifecycle

This is the shared execution contract for the personal agent-skills fork. The main session or an explicit command owns orchestration. Skills supply procedures; personas supply perspectives. This contract requires no global Lead, fixed model, hook, scheduler or mothersound-agents checkout.

## Resolve the task before acting

1. Read the consuming project's instructions and configuration, including `.agents/project.md` when present. Identify its requirements authority, delivery policy and verification commands. Project domain, persistence and native isolation rules stay local.
2. Identify the current task from the user, branch or `.agents/state/workflow-status.md`. The pointer is a recovery hint. Fetch/read the current authority before resuming; a stale, missing, completed or unrelated pointer never authorizes selecting unrelated backlog work. Without a resolved task, answer the explicit request and avoid ambient tracker writes.
3. **File authority:** read the approved spec/delta and its matching task plan. Usual paths are `SPEC.md`, `SPEC-<change>.md`, `docs/SPEC.md`, `spec/` and `tasks/plan.md`; a project may declare another locator. Do not overwrite another unfinished plan.
4. **Tracker authority:** fetch the active issue, parent, children/dependencies, latest comments/checkpoints, blockers, status and labels. For Linear projects use their configured workspace/team/project. The issue and accepted plan are sufficient: do not demand a duplicate SPEC file. Record the issue URL/identifier as the plan's source.
5. Reuse existing approval for unchanged scope. Resolve actual ambiguity or scope changes before dependent work; do not ask again simply because the session resumed or the entrypoint changed. Read-only questions do not initiate implementation or tracker transitions.
6. Inspect working-tree changes. Preserve unrelated work and stage exact task files only. An unrelated dirty file is not permission to stash, reset or absorb it; isolate your edits or pause only when they overlap or prevent safe delivery.

## Plan

Use `planning-and-task-breakdown` against the selected authority. Each slice needs an outcome, dependencies, acceptance criteria and proportionate verification. Persist in the project's chosen tracker or file location. Capture domain terms/glossary changes separately from architectural decisions/ADRs under project policy. Present new or changed scope for approval; an already approved plan can proceed.

## Build: default and auto

`/build` completes the next approved ready slice, then stops. `/build auto` (or `all`) continues the approved plan in dependency order without repeated routine approval. Auto does not authorize unrelated issues, publication, global installation or weaker verification.

For each slice:

1. Load exact requirements, local rules and relevant skills. Discover the stack before selecting tests or UI tools. Web work keeps browser verification; native work uses the native routing/profile and the project's own approved wrappers.
2. Implement in the main session for a small slice, or delegate a scoped Coder when useful. Give each delegate the full acceptance criteria, exact file/module ownership, project rules, resolved skill paths, verification commands and other workers' boundaries. Parallelize only independent work; workers do not spawn persona trees.
3. Apply incremental implementation and test-driven development where appropriate. Run the project's required checks for the affected slice. Documentation/configuration-only changes need focused integrity checks, not invented product tests. Existing required gates cannot be silently waived.
4. Obtain a **fresh independent Reviewer for every behavior-changing slice in both default and auto modes**. Pass the actual diff, requirements, project rules, paths and test evidence. Resolve blocking findings and re-review changed behavior. Main-session self-review does not satisfy independence.
5. Resolve roles by actual host capability. If a named Coder/Reviewer/QA persona is unavailable, use a fresh default agent with the explicit role contract and relevant skill. A declared profile name is not proof of availability. If independent delegation is unavailable, leave review pending and report it; do not self-approve or claim completion.
6. Perform project-defined QA, then follow the delivery policy below. Update the tracker/checklist only to the state supported by evidence. Local success, review, committed, pushed, PR opened, merged and released are distinct outcomes.
7. Write a concise checkpoint: accepted scope, completed work, exact checks/results/artifacts, review status, blockers and next ready slice. Update an existing local pointer when applicable. Use tracker/handoff notes; writing user memory or running curation requires its own authorization.

Continue auto only within approved dependencies. Stop dependent work for unresolved requirements, overlapping user changes, unavailable required review, persistent failed checks or an action outside authorization. Debug ordinary failures autonomously before asking for a decision. Report blocked/unavailable evidence plainly; elapsed time never supplies approval.

## QA and evidence

`/qa` is a compatibility entrypoint to `/test` plus the project's acceptance checks. Use `test-driven-development` for test changes and `debugging-and-error-recovery` for failures. Distinguish a test strategy/coverage report from actual execution.

Use project-native commands rather than a generic direct `xcodebuild` or formatter hook. For Swift packages/Xcode, report toolchain, target/scheme, destination, test selection, executed counts and result bundle/log paths when available. Exit zero alone does not prove tests ran. Zero tests, unexpected skips, incomplete/cancelled execution and missing artifacts do not satisfy a required gate. Keep XCTest/XCUIAutomation for native UI/performance tests. Automated checks do not prove VoiceOver, device, runtime performance or visual quality without the corresponding evidence. Preserve web browser routes for web changes.

## Review and delivery

`/review` runs `code-review-and-quality`; when satisfying the build gate it must run in a fresh independent context. `/ship` runs `shipping-and-launch` and specialist preflight. Preflight GO is a readiness report, not permission to publish or proof of publication.

Read the project's delivery policy before committing:

- **PR delivery:** scoped slice commits are allowed after their required checks/review. Stage only owned files. Push/open a PR when authorized, and report required CI for the exact published head. A queued, failed, skipped or stale-head check is not passing current CI. Do not merge or deploy without authorization.
- **Direct-main delivery:** run the entire declared validation before committing. Fetch/recheck upstream immediately before delivery; integrate movement and revalidate before publication. Keep one commit per issue/delivery unit. Auto's slice checkpoints do not override this boundary. Never force-push.
- **Unspecified delivery:** retain local changes and report readiness; do not infer remote publication from a build command. An explicit user request to commit, push or open a PR supplies that action's authorization.

Keep required failures visible. A documentation edit cannot waive a consumer's failing gate. No automatic hidden formatting, build/test Stop hook, trusted-hash transfer or permission/configuration rewrite is part of this lifecycle.

## Resume and retrospective compatibility

`/go` resolves the current task and next authorized stage using this contract; it does not choose unrelated backlog. Resume only the existing approved scope, or plan new scope if requested.

`/retro` records what happened, what evidence supports it and a small proposed workflow improvement. Edit only authorized shared/project instructions; separate observations from hypotheses. Do not write personal memory, activate schedulers, call paid models, run eval campaigns or change global configuration as a side effect. On-demand skill evals remain available in `evals/swift-benchmarks/on-demand.md` when explicitly needed.

## Boundaries of this contract

These are instructions agents follow, not a runtime state machine or proof of host compliance. Offline packaging checks establish resource/configuration integrity. A real task trial establishes observed behavior for that task only. Global cutover and legacy retirement remain separate, reversible adoption steps.
