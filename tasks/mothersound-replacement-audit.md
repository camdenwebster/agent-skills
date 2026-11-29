# Capability audit: mothersound-agents replacement

Audited 2026-11-29. Planning only. [MOV-303](https://linear.app/mothersound/issue/MOV-303/audit-mothersound-agents-capabilities-and-plan-its-replacement-by) tracks this audit; [the migration plan](mothersound-replacement-plan.md) records the proposed sequence. No installation, retirement, PR closure, merge or new model-backed eval occurred.

## Scope and source authority

The goal is one shared engineering workflow source: the personal **agent-skills** fork replaces **mothersound-agents**. MovingBox continues to own its domain language, Linear scope, persistence constraints and native execution commands. Replacing the shared workflow does not require copying every optional tool into the public fork.

Sources inspected:

| Label | Snapshot | Meaning |
|---|---|---|
| M | mothersound-agents local `0aacc210082e25df13f2f23bf46f98ec61f9b49f` | Clean source checkout backing observed global links; private repository |
| M-main | mothersound-agents remote main `0b8d575d18c0c5f3a268faf2ffd6218e2909882b` | Remote tip observed; not treated as identical to the installed checkout |
| M-PR | mothersound-agents PR1 `4e3c6f363de293cbe337e5ac0a77a010e7b6682e` | Pending role-path/stack-verification/eval-evidence changes; unmerged |
| A | agent-skills fork `773065bf24e8d7f0f0b5132d039a918926c31b4a` | Current local source and PR1 head; unmerged native additions |
| B | MovingBox PR432 `345e73e453154df7e259859c60ce401defefd643` | Exact workflow/config/command blobs fetched from GitHub; pending consumer adapter |
| Host | Read-only filesystem/config inventory, 2026-11-29 | Presence/registration only, not proof a host loaded or executed it |

M source references below are repository-relative paths at M unless noted. No private skill bodies, personal memory records, transcripts, config contents or licensed text are reproduced here. No repository-wide permissive license was found in M; copied third-party material needs its own provenance/notice review. Public fork work should use licensed upstream snapshots or newly authored procedures, not a blanket copy of M.

## Inventory and observed installation

M's README says 26 required skills, but the inspected tree has **37 top-level vendored directories, 35 with a top-level SKILL.md**, plus six Codex phase skills. `to-prd` and `to-issues` have no top-level SKILL.md in this snapshot. Nested Testing copies are not additional distinct capabilities. There are four neutral role playbooks, seven Codex agent profiles, four Claude agent definitions and six phase commands for each host. Fixed model names in those profiles are configuration defaults, not a guarantee that this runtime exposes those roles/models.

A has **26 root catalog skills, five personas and ten Claude commands**, with ten root TOML command counterparts; other host mirrors also exist. Its six selected native snapshots live separately under `.agents/skills`; both plugin manifests point to the root `skills` catalog. Therefore A's native checkout installation does not establish native plugin-consumer availability. The current host catalog also exposes an agent-skills cache at version 0.6.18, while A's manifests declare 0.6.17; the name/version alone cannot establish that the personal fork is installed.

Observed references to M:

- Codex-side shared area: Lead instructions, workflow, retro, four playbooks, hook-directory link, 43 skill-link entries (37 vendored directory links plus six phase skills), six legacy command links and seven custom-agent profile links.
- Claude-side shared area: Lead instructions, workflow, retro, four playbooks, four agents, six commands and 42 skill-link entries. Five of the 42 are backup-named entries; these are not 42 unique supported skills. Some other backups/providers are outside this count and must remain user-owned.
- Codex config contains the marked old memory-hook block. Its old global Stop validator entry is **explicitly disabled in saved hook state**. Registration and source inspection do not prove execution. The session/compaction checkpoint callbacks still reference the old hook-directory link.
- Transcript-flush callbacks point into the separately owned memory/wiki tree rather than M. Removing the entire marked block would also remove those callbacks. Preserve them by ownership and purpose, not by a broad string deletion.
- No hook events were present in the inspected Claude settings file. No matching memory/mothersound launch-agent plist was found in the inspected user LaunchAgents directory. This does not establish absence of other schedulers or host-managed memory.
- No `agentfsm` executable was found on this shell's PATH; no `.agentfsm` directory was observed in the inspected MovingBox checkout. Neither observation proves that no other consumer uses it.

**Retirement means no active dependency on M, not deletion of its Git history, memory data, prototypes or rollback archives.** Archive backups outside skill-discovery paths; do not delete directories by prefix alone.

## Keep / replace / drop: shared capabilities

Keep means retain the behavior or asset, possibly externally. Replace means use or extend a named A capability; it does not claim that parity is implemented. Drop means retire the old implementation after the cutover gates, not erase it during this audit.

| Capability | Decision | Destination and boundary | Evidence |
|---|---|---|---|
| Portable phase/gate contract | Replace | Extend A `docs/agents.md` and `references/orchestration-patterns.md`; one command-owned workflow. Do not copy the entire old global Lead contract. | M `.agents/workflow.md`; A `AGENTS.md`, `docs/agents.md` |
| Ticket selection/resume (`go`) | Keep behavior, replace entry | Small tracker-selection adapter using project config, current issue/parent/children/comments and a non-authoritative recovery pointer. No unrelated backlog work. A lacks an equivalent current entry. | M `harness/codex/skills/go/SKILL.md`, `docs/agents/linear-workflow.md`; B workflow selection section |
| Specification and planning | Replace | A `spec-driven-development` and `planning-and-task-breakdown`, extended to accept a tracker locator as well as a file. Preserve external-tracker support already present in breakdown. | A planning skill Output Files/Task List Target; `.claude/commands/build.md:32-35` |
| Single slice / approved auto | Keep behavior, replace authority | A `incremental-implementation` + build entry; default one slice, auto only within approved scope. Reuse prior approval, preserve unrelated files, stop at the selected boundary. | M build skill; A build command; B workflow |
| Implementation delegation | Replace blanket rule | Command/main session owns orchestration. Scoped Coder delegation is available when useful; a global prohibition on main-session implementation is not required. Proposed policy, not yet adopted. | M Lead adapter; A `AGENTS.md` composition rules |
| Independent review | Keep and strengthen | A `code-review-and-quality` / `code-reviewer` with an explicit fresh-context completion gate for every behavior-changing slice in both default and approved-auto modes. Self-review alone does not satisfy it; unavailable delegation leaves the gate pending. | M build role loop; A current build command lacks that gate; B already states it |
| QA and test authoring | Keep, replace phase wrapper | A TDD + `test-engineer`, selected native Testing guidance, project runtime checks. QA authoring requires write capability; review stays read-only. Dedicated `qa` compatibility entry is a gap to resolve. | M QA role/skill; A persona; B verification section |
| Shipping and direct-main policy | Keep, replace wrapper | Extend A git/CI/shipping guidance with declared PR vs direct-main policy, authorized publication and exact-head check evidence. Keep preflight separate from pushing, merging or releasing. | M workflow Delivery/Ship; A ship command/preflight |
| Review fan-out and dependency order | Keep selectively | Preserve A command-owned report fan-out. Parallel mutable work only with disjoint ownership; ordered dependencies stay sequential. Personas do not spawn persona trees. | A orchestration references; M workflow Parallelism |
| Host role profiles | Keep role capability, replace bindings | A-sourced optional host adapters; resolve available role/model/tool capability rather than copying old fixed models. Default-agent fallback preserves review independence and reports limits. | M `harness/codex/agents/*.toml`, Claude definitions; M-PR role-path fix |
| Context/handoff/recovery | Replace | A `context-engineering` plus tracker checkpoints; local pointer is a hint, completed/stale issue is not resumed automatically. Missing pointer suppresses ambient tracker writes but not explicit user work. | M session hook/Linear guide; A context skill; B workflow |
| Retrospective | Keep, replace entry | On-demand review of outcome/evidence with proposed edits; apply only authorized changes. Project notes, shared process changes and user memory have distinct owners. | M `.agents/retro.md`, phase skill; A lacks retro entry |
| Automatic memory writing | Drop as default workflow requirement | Use authorized project checkpoints/handoffs. Any user-memory writes or automated curation need their own applicable authorization; do not make them unconditional phase exits. | M workflow/retro memory instructions |
| Transcript snapshots and existing wiki | Keep externally | Preserve existing data/scripts/flush registrations; no public corpus copy or script overwrite. Optional host bridge only when requested. M's bootstrap copies missing templates but overwrites scripts. | M `install.sh:134-142`, wiki flush/curate templates; host callback paths |
| Session/compaction tracker reminders | Keep purpose, replace optional hook | Thin A-owned callback if the chosen host needs it; do not require hooks for core workflow correctness. No duplicate global + project checkpoint spam. | M `hooks/session_context.rb`, `pre_compact_reminder.rb` |
| Global Stop auto-format/build | Drop old implementation | Explicit project-owned formatting and verification, preserving first failure and owned scope. Never revive old direct hosted tests, inferred schemes, shared DerivedData or arbitrary destination logic. | M `hooks/stop_workflow.rb`, `stop/format_swift.rb:9-25`, `stop/xcode_validate.rb:10-90`; B isolated-test policy |
| Nightly/model curation | Keep separately, inactive by default | Optional wiki automation; no migration prerequisite or automatic activation. Existing templates can invoke a paid model and commit wiki changes. No active launchd instance was verified. | M `templates/launchd/memory-curate.plist`, `curate*.sh` |
| Safe installer mechanics | Keep principle, replace implementation | Add a narrow manifest-driven migration/update/restore helper for owned artifacts. Native plugin discovery remains preferred for catalog skills; optional host-specific bridges are explicit. Do not reinstall all global skills or overwrite Lead/config files by default. | M `install.sh`; A plugin manifests/setup docs |
| Backups/idempotence | Keep and test | Before/after inventory, file kind/target/hash/mode, unrelated-config preservation and deterministic restore. Preserve disabled hook state; changed commands require fresh host trust, not reused trusted hashes. | M backup/link helpers + `tests/install-codex.mjs`; observed host state |
| Host hook compatibility | Replace claims with probes | Validate actual installed host schema and permissions at implementation time. Keep Codex/Claude packaging separate; filesystem presence is not a successful fresh-session load. | M adapters/templates; A Codex setup limitations |
| Selected native specialists | Keep | Six reviewed snapshots with notices/resources, scoped routing and project policy precedence. Decide an explicit native resource package/installer; current root plugin omits `.agents/skills`. | A `.agents/native-skills.json`, native routing, plugin manifests |
| Existing web catalog | Keep | Preserve published skill IDs, browser procedures, routing and tests while adding native branches. | A catalog; approved native plan |
| Swift eval framework | Keep | Existing optional Claude/Codex campaigns, frozen replay and on-demand runbook. No migration-wide leaderboard or new campaign needed now. | A `evals/swift-benchmarks`, runner/checker scripts |
| Integrity validators | Keep, adapt | Native source/hash/license and entrypoint checks remain; distinguish structural proof, agent behavior, native execution and delivery. | A validator; B `scripts/agents/validate_workflow.py` |
| AgentFSM local engine | Keep as separate prototype/archive | Real run storage, events, approval/hash staleness, command gates, exports and template behavior exist. Do not fold a second execution engine into the migration or delete its history. | M `apps/agentfsm-cli/src`, tests; see qualification below |
| AgentFSM live execution | Drop as a migration dependency | Default runner is fixture-based; Pi invoker and external ticket connector are unconfigured at normal CLI construction. Agent-skills does not currently replace its programmatic FSM, and the shared-workflow migration need not promise that. | M `runner/stage-runner-factory.ts:5-10`, `pi-runner.ts:200-204`, `intake/local-input.ts:116-122`, `cli/app.ts:34-37` |
| Broad legacy globals/duplicate routers | Drop after verified cutover | Remove only positively identified old-owned active links/blocks. Temporary aliases point to one A implementation, then expire. Preserve unrelated providers and external skills. | Host inventory; M install helpers |

## Every vendored directory is accounted for

These dispositions concern the default shared workflow. Optional capabilities cannot remain linked into a deleted clone: rehome from an authorized source, explicitly archive, or obtain a decision before removing their active path. No bulk third-party copying is proposed.

| M directory or group | Decision | Intended treatment |
|---|---|---|
| `codebase-design` | Keep | Already selected pinned native dependency; complements generic interface design. |
| `swift-concurrency` | Keep | Use the selected exact snapshot and its settings/ownership intake. |
| `ios-accessibility` | Keep | Use the selected specialist; manual/native evidence remains separate. |
| `swiftui-performance-audit` | Keep | Selected specialist on observed performance tasks. |
| `swift-testing-pro` | Replace | Selected `swift-testing-expert`; this is qualitative fit, not a measured winner. |
| `swiftui-specialist` | Replace default | Selected `swiftui-expert-skill`; first-party Apple resources stay external/versioned. |
| `swiftui-whats-new-27` | Keep external | SDK-specific first-party guidance, gated by actual compiler/target; no assumed MIT redistribution. |
| `swiftui-view-refactor` | Replace default | General view work uses selected SwiftUI guidance; retain any uniquely requested refactor procedure externally rather than silently imposing MV preferences. |
| `swift-api-design-guidelines-skill` | Keep capability | Ground a Swift reference under existing API/interface guidance in public Apple sources; validate provenance before copying old text. |
| `swift-architecture-skill` | Replace default | Generic interface/deep-module guidance plus project architecture. Optional framework-pattern reference remains external when needed. |
| `tdd` | Replace | A `test-driven-development`, with native runner selection and failure evidence. |
| `diagnosing-bugs` | Replace | A `debugging-and-error-recovery`; verify native scenarios before claiming parity. |
| `review-and-simplify-changes` | Replace | A `code-review-and-quality` + `code-simplification`; preserve independent review when required. |
| `handoff` | Replace | A `context-engineering` and project/Linear checkpoint contract. |
| `domain-modeling` | Keep behavior | Preserve active terminology/scenario clarification and glossary-vs-ADR boundaries through documentation/spec guidance; generic ADR writing alone is not full parity. Project glossary stays in the app. |
| `grilling`, `grill-with-docs` | Replace | A `interview-me` / `idea-refine`, retaining useful scenario/decision capture on demand. No second default interviewer. |
| `to-spec`, `to-tickets` | Replace | A spec/breakdown skills through the selected project tracker adapter. |
| `to-prd`, `to-issues` | Drop stale directories | No top-level SKILL.md in the audited snapshot. Keep short compatibility redirects only if an actual caller needs them. |
| `writing-great-skills` | Replace | A skill anatomy/contribution guidance plus the host skill-authoring capability; no dangling required meta-skill. |
| `test-xcode` | Replace | Project-approved native execution and evidence references. MovingBox's isolated wrappers override generic XcodeBuildMCP/direct-test recipes. |
| `app-intents` | Keep external specialist | Useful unique Siri/Shortcuts/Spotlight capability; audit source/provenance and install deliberately, outside default routing. |
| `exploratory-tester` | Keep external specialist | Charter/replay/upgrade evidence is not replaced by browser testing. Preserve approved project isolation/ownership rules; no new scheduler activation. |
| `using-tuist-generated-projects`, `migrating-to-tuist-generated-projects`, `debug-generated-project` | Keep external specialists | Only for Tuist consumers. Not mandatory for MovingBox or shared build steps. |
| `improve-codebase-architecture` | Keep optional specialist | Its visual report/interview behavior is not equivalent to generic review. Rehome only with provenance; not a default workflow dependency. |
| `prototype`, `teach`, `wayfinder` | Keep optional specialists | Distinct prototyping, learning and investigation behavior; retain deliberately or archive. Do not mislabel generic planning as complete parity. |
| `humanizer` | Keep external utility | Writing assistance is outside the core build flow; retain its own license and installation. |
| `pfw-testing`, `pfw-snapshot-testing`, `pfw-sqlite-data`, `pfw-structured-queries` | Keep privately/external | Inspected license limits redistribution and AI evaluation use. No skill bodies or licensee details enter public fork/evals. Preserve or reinstall only through an authorized private source; public library docs are separate. |

## Material gaps and conflicts

1. **Competing orchestration rules:** M's always-delegating Lead and A's command/user-owned flow cannot both govern the same task. Choose one command-owned contract, with optional implementation delegation and mandatory independent review for every completed behavior-changing slice, in default and auto modes. Personas remain scoped workers, not another router.
2. **A's auto build is file-first:** current `.claude/commands/build.md:32-36` insists on recognized SPEC paths, local source matching and a new approval checkpoint. Existing breakdown already supports an external task target, but the command still needs tracker/approval reconciliation. Its loop lacks a mandatory fresh Reviewer. B fixes these locally; extract its portable semantics rather than leaving two implementations.
3. **Reference drift inside A:** `references/orchestration-patterns.md:30-40` describes `/review`, `/test` and `/code-simplify` as persona wrappers, while current commands/docs say they run skills in main context. Repair this before adding automation promises. Controlled auto mode must also explicitly qualify the current recommendation against automating sequential lifecycles.
4. **Installation is not equivalent:** A's plugin distributes root catalog skills, not custom Codex role profiles, old go/qa/retro helpers, native project assets, memory or schedules. File links and metadata do not prove host availability; the named Architect role was unavailable during this audit and a default-role fallback was used.
5. **Dangerous old verification defaults:** the old Stop source checks for an Xcode formatter even before testing whether Swift changed; its native path can infer scheme/destination and run direct hosted tests on any changed-file turn. The global old Stop entry is disabled in the observed config; preserve that state and remove the obsolete implementation at cutover, not its current disabled status.
6. **Memory ownership crosses the marked hook block:** some callbacks refer to independent wiki scripts. M's bootstrap can overwrite scripts, and its curation can invoke models/commit. Preserve data and registrations selectively; never run the old installer against the real home merely to perform migration.
7. **License/provenance is incomplete:** absence of a root license in the old private repo is not a grant to publish all vendored assets. Keep private paid resources and first-party SDK exports external.

## Verification performed and limits

Read source/entrypoints, pending PR blobs, relevant license/metadata, Git/PR status and installed link/config registrations. `npm run agentfsm:test` completed **37 tests in four suites**, all passed, zero skipped/cancelled, exercising local/fixture/injected behavior. This does not qualify live Pi, a real tracker connector, or end-to-end app delivery. The old handoff's early placeholder description is stale relative to current routed commands; current code and tests take precedence. No `agentfsm` live invocation, real hook, installer, scheduler, app build or model-backed eval was launched by the audit.

PR state checked on 2026-11-29: A PR1, M PR1, MovingBox PR432 and domain PR430 remain open. PR432's workflow/Smoke/snapshot checks pass at the observed head; the existing mutation-runner gate still fails. The complete native adaptation backlog and this replacement plan are separate from those results. This report cannot prove future host discovery, user authorization or agent compliance.
