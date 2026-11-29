# Keep / replace / drop migration plan

Date: 2026-11-29. Status: **implementation approved on 2026-11-29; global cutover remains deferred**. Implementation is tracked in MOV-304 and ends in a PR to the personal fork. Source: the user's decision that agent-skills replaces mothersound-agents, and the [capability audit](mothersound-replacement-audit.md). Planning is tracked in [MOV-303](https://linear.app/mothersound/issue/MOV-303/audit-mothersound-agents-capabilities-and-plan-its-replacement-by), under MOV-250. Linear remains the task/status authority. The existing native adaptation plan and its unfinished issues are retained.

## Recommended end state

The personal agent-skills fork is the only shared engineering-workflow source. Keep its 26 catalog identities and web behavior. Extend existing skills, commands and personas with a small, coherent task/verification/delivery contract rather than installing a second always-on Lead or moving the entire old repository.

```mermaid
flowchart TD
    A[Personal agent-skills fork] --> B[Existing core skills and command-owned workflow]
    A --> C[Opt-in native resources and supported host adapters]
    B --> D[MovingBox project adapter]
    C --> D
    D --> E[Linear scope and checkpoints]
    D --> F[Domain rules and approved native verification]
    G[Private or optional specialists and memory data] -. remain external .-> D
    H[Old mothersound workflow and global router] -. retired after verified cutover .-> A
```

### Keep

- Project requirements, domain glossary/ADRs, SQLiteData/CloudKit policy and current isolated verification in MovingBox.
- Selected six native specialists, notices/pins/resources, existing catalog quality gates and on-demand eval tooling.
- Independent review, accepted-scope continuity, source-aware handoff, delivery boundaries and recovery behavior.
- Existing memory/wiki data and useful unique specialists as separately owned dependencies. Archive AgentFSM and its run data/prototype rather than treating it as a necessary shared runtime.

### Replace

- Old phase commands, role wiring and global workflow references with A-owned entrypoints that share one implementation.
- The file-only build-auto authority with a project-selected requirements locator: file or tracker. Reuse unchanged-scope approval already given.
- The old installer with an ownership-aware setup/migration adapter. Default to native plugin discovery for catalog skills and explicit project-local native resources; do not reinstall all global assets.
- Unconditional Stop formatting/building with explicit project-owned verification. Preserve useful optional checkpoint callbacks without making hooks a prerequisite for correctness.

### Drop after cutover

- Competing old global Lead/router instructions, phase mirrors and active links into M.
- Stale empty skill directories and backup-named discovery entries when positively identified as owned migration artifacts.
- Automatic user-memory writes, unrequested curation/model calls, fixed model defaults as universal workflow policy, and the assumption that role metadata proves runtime availability.
- AgentFSM/Pi as a migration prerequisite, private paid content in the public fork, and copied native defaults that override project isolation.

The full per-capability and 37-directory disposition is in the audit. “Keep externally” does not mean leaving a live link into a clone we intend to retire: rehome it from an authorized source or retain an archive until its owner decides otherwise.

## Approved decisions

1. **Commands/main session own orchestration.** Implementation may stay in the main context for a small slice or use a scoped Coder when useful. Every completed behavior-changing slice in default or auto mode requires a fresh independent Reviewer. If that review cannot run, report it pending; do not self-approve. Personas remain workers, not a second router tree.
2. **One requirements authority per project.** MovingBox uses Linear; file-based consumers retain their current supported spec/plan path. A recovery pointer never overrides the user, current issue state or approval. Neither absent nor stale state authorizes unrelated backlog work.
3. **Native support is an explicit project profile.** Reuse the ledger of six selected snapshots and import resources through a narrow A-owned setup adapter. Keep core plugin IDs stable and avoid co-loading competing old/new routes. A native profile must actually expose all required resources, not merely point at `.agents/skills` in the maintainer checkout. Do not assume a host supports a new manifest field.
4. **No mandatory global memory or scheduler layer.** Preserve current user-owned scripts/data and approved automation. Add optional adapters only for a demonstrated consumer. Never copy private records or paid documents into the public fork.
5. **Retirement follows evidence.** A clean install/rollback rehearsal, actual fresh-session path resolution and one bounded workflow canary come before removal of old active references. This audit changes neither main nor global installation; future execution must stay within the scope actually authorized.

## Ordered work packages

These are implementation slices. MOV-304 owns the shared replacement; existing MOV-250 work remains authoritative for the wider native backlog. Do not bulk-complete or duplicate the current native backlog. If a slice grows beyond a focused change, split its contract, adapter and qualification work before implementation.

### 1. Reconcile the shared execution contract

Likely scope: A `docs/agents.md`, `references/orchestration-patterns.md`, native routing, plus one small shared lifecycle reference if needed.

Acceptance:
- Single-slice, approved-auto, independent review, role fallback, project authority and authorization boundaries have one consistent definition.
- Resolve always-delegate vs main-session work, stale persona-wrapper examples, and the current recommendation against automatic sequential lifecycles; preserve explicit manual lifecycle usage.
- Every audit capability has an owner and disposition, including optional/private tools and memory. Review provenance before importing any M text.

Verification: source cross-reference/entrypoint review; table-driven contract examples for ordinary work, readonly questions, resumed approval, blocked review and explicit publication. These establish contract consistency, not live agent compliance. Gate: approve this contract before changing entrypoint behavior. Rollback: revert documentation; no runtime cutover yet.

### 2. Extend the existing workflow entrypoints

Depends on 1. Likely scope: existing build/spec/plan/test/review/ship commands and core skills; thin missing `go`/`qa`/`retro` compatibility entrypoints only if the catalog gap review justifies them.

Acceptance:
- File and tracker requirements resolve through the same contract; tracker consumers need no duplicate SPEC file. Build auto uses approved dependency order, exact scope, project-defined commit boundaries and a fresh Reviewer before completion.
- Preserve project-defined test/QA and PR vs direct-main policy, exact published-head CI evidence, failure/skip/zero/incomplete distinctions and existing authorization. PR mode can retain scoped slice commits. Direct-main mode must run the entire declared validation before committing, recheck/integrate upstream movement and revalidate, retain one issue/delivery-unit commit, and never force-push. Per-task auto commits cannot override that policy. A launch preflight is not publication.
- Old convenience names redirect to A-owned logic during a declared compatibility period; aliases add no independent router or duplicated procedure.

Verification: deterministic routing/command-body fixtures covering file/Linear mode, absent/stale/completed pointers, changed approved scope, unrelated dirty files, unavailable role, zero/incomplete evidence, CI failure and unapproved publish. Preserve web cases and host command parity. Gate: no host installation until these are green. Rollback: entrypoint/profile pin back to the recorded prior revision.

### 3. Package native resources and host adapters

Depends on 1; entrypoint selection depends on 2. Reuse A's current resource ledger and plugin setup, with an explicit opt-in native project profile. Possible new paths such as `profiles/` or an adapter script are proposals, not existing capabilities.

Acceptance:
- A clean Claude and Codex setup can resolve the same canonical task contracts, selected six skill bodies, references, notices and exact origin/revision. Verify fork origin, not just the shared plugin name or cached version.
- Role contracts are host-neutral; host/model/tool binding is resolved and optional. Existing five Claude personas must not be advertised as seven working Codex roles. A supported default-agent fallback preserves independent context.
- Retain stable catalog IDs; unrelated host providers and user profile choices are not overwritten. Private/first-party/optional specialists are deliberately rehomed or left outside the default install.

Verification: isolated-home/resource/discovery fixtures, missing helper/reference/license controls, duplicate-name/fork-vs-upstream resolution and unavailable-role cases. Check current official host schemas during implementation rather than copying old flags. Related existing work: MOV-274 resource packaging and MOV-269–272 host entrypoint propagation. Gate: no real-home switch yet. Rollback: profile/resource revision and installation manifest restore.

### 4. Rehearse owned installation, recovery and rollback

Depends on 2–3. Keep this helper narrower than a general workflow runtime or the old all-global installer.

Acceptance:
- Inventory old-owned links, regular files, hashes/modes, config fragments and enabled/disabled state; dry-run states exact changes. Backups live outside discovery. Do not delete unrelated backups or copy trusted hashes to changed commands.
- Preserve external wiki flush callbacks even when they are inside a marked old block. No overwrite of wiki scripts/data, curation activation, model calls, hidden formatting or direct native execution. Optional session/compaction reminders behave correctly with no active ticket.
- Repeated install/update is idempotent; interrupted application and explicit rollback restore previous owned configuration while preserving unrelated edits and user restrictions. Removing an old clone cannot break retained specialists or recovery.

Verification: disposable-home tests for existing files, dangling links, spaces, disabled hooks, third-party hooks, partial updates and restore; compare before/after inventory byte-for-byte where unchanged. An unsupported host stops before mutation. Gate: reviewed change manifest and applicable authorization before any real installation; reuse authorization already supplied for that exact change. Rollback: the tested restore path, never an indiscriminate old `install.sh` rerun.

### 5. Convert MovingBox to a thin consumer and qualify the flow

Depends on 2–4. Rescope PR432: retain its six-resource integrity work and current native policy; move portable orchestration into A. Keep only project configuration, domain/ADR references, selected profile/version and native commands in MovingBox.

Acceptance:
- New entrypoints/delegated prompts resolve to A and the selected project profile, with no old shared workflow/playbook dependency. MovingBox retains its approved managed/isolated wrappers and required coverage; a draft harness or architecture document is not refactor approval.
- Fresh sessions resolve the intended source and can resume an approved issue, preserve unrelated work, run an independent review and report failures honestly. No attempt claims Done on a required failing gate.
- The original dirty checkout is preserved; trial adoption runs in an isolated clean checkout/branch. Domain PR430 stays independent.

Verification: offline consumer integrity and negative controls, then one explicitly budgeted canary per supported host in a disposable headless Swift fixture (one implementation attempt + one independent review per host, at most three native test commands per task, no LLM grader or repeated matrix). Scope/fixture acceptance are fixed before execution; a failed/incomplete canary stops cutover, not an automatic retry campaign. This qualifies the basic workflow, not SwiftUI/VoiceOver/device/performance behavior. Native app changes still require the app's actual isolated gates. Existing PR432 Smoke/snapshot success is separate from a fresh agent workflow trial.

Gate: canary evidence and the reviewed real-install manifest meet the approved migration contract; pause for a user decision only if the evidence or proposed change falls outside that authorization. MovingBox main adoption still requires its PR delivery policy: the existing mutation-runner failure must remain visible and be resolved through its own approved work; this plan does not waive it or build that runner. Rollback: restore the consumer/profile pin and owned prior configuration; preserve source and artifacts.

### 6. Cut over, supersede and retire the old shared source

Depends on 5 and the consumer's delivery prerequisites.

Acceptance:
- Shared replacement changes are reviewed/published at recorded revisions, required consumer checks are satisfied, and the intended host/project entrypoints have been observed in a fresh session.
- Remove only recorded old-owned active references. Independent specialists, memory scripts/data and archives remain usable from their intended owners; no old global Lead/router competes with the new flow.
- Re-scan installed links/config/aliases and update usage/update/rollback docs. Mark the retired repository read-only/archive if desired; do not delete history or caches to prove migration.

Verification: final reference inventory, fresh-session resolution, selected scoped task/recovery evidence and restore check. Close the superseded shared PR only after its useful changes exist in the verified replacement. Do not claim an alias removal or Git merge changed a running session; restart/reload as required by the verified host behavior.

## Existing PRs and backlog

| Item | Planned treatment |
|---|---|
| agent-skills PR1 | Retain useful native research, resources and on-demand eval work. Add replacement contract/implementation in reviewable follow-ups; current PR1 alone is not a replacement. Keep upstream inbound-only. |
| mothersound-agents PR1 | Hold unmerged while role-path, stack-verification and eval-evidence fixes are moved into A-owned contracts. Close as superseded with replacement commit/evidence links after qualification; no closure during this audit. |
| MovingBox PR432 / MOV-281 | Reuse its useful changes and simplify it into the consumer adapter. It remains draft; current required mutation failure is a separate delivery dependency, not permission to weaken gates. |
| Domain/docs PR430 / MOV-248 | Keep independent. No refactor pilot or harness implementation follows from this migration. |
| Existing MOV-251–275 native adaptation issues | Reconcile overlapping procedure/guard/resource/host tasks rather than recreate or silently mark them done. They include work beyond replacing the shared workflow. |
| Private/optional specialists and AgentFSM | Preserve authorized sources/history separately. No import into public default catalog merely to empty the old repository. |

## Stop and rollback rules

Stop if source identity/provenance is ambiguous, a needed capability has no verified replacement/retention path, host discovery selects the wrong copy, independent review is unavailable, required artifacts/tests are incomplete, permissions/trust change unexpectedly, or unrelated user configuration would be overwritten. An environment/setup failure is not a skill failure. Keep old source/config snapshots available until the new installation and restore path are accepted. Never revive the disabled old Stop validator as a fallback.

## Approved implementation boundary

The user approved the recommended answers and delegated implementation through a personal-fork PR. Upfront verification is deliberately limited to focused offline packaging, configuration, ownership/rollback and resource checks. Live host/model/native canaries above are deferred to the user’s next task; they remain prerequisites for declaring full adoption or retiring the old source. No actual global installation, MovingBox app changes, PR closure, merge or source retirement occurs in MOV-304.

No further design decision is required for this PR. The main choices are command-owned orchestration with optional Coder delegation, an explicit native project profile, and keeping optional tools/memory outside the shared core. Review the retained optional specialist list during future cutover inventory and choose a real task before trial adoption. Those adoption choices do not block the implementation PR. No purchase, model change, broad eval campaign or scheduler work is required to approve this plan.
