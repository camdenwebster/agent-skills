# Project setup and migration

This fork's native profile installs the 26 core skills, six pinned native specialists and six thin lifecycle entrypoints into **one project**. It exposes supporting references and persona documents as resources. It does not install named Codex roles or run models, hooks, builds or tests. Native resources remain opt-in; the root plugin exports the core catalog.

The helper uses [Codex repository skill discovery](https://developers.openai.com/codex/skills/) and [Claude project skills](https://code.claude.com/docs/en/skills). Codex explicitly supports symlinked skill folders. This setup targets local filesystem sessions; absolute links and rendered paths are not portable cloud artifacts. Restart or reload your host and inspect the available skills after setup. This packaging check does not prove live workflow compliance.

## Preview and install

Use Node.js 24 and Git. Keep a **dedicated, clean checkout at each reviewed revision**, outside the consuming project. Do not switch branches or pull in a checkout that an installation uses. Retain prior checkouts for rollback.

```bash
git clone https://github.com/camdenwebster/agent-skills.git /path/to/agent-skills-REVIEWED_COMMIT
git -C /path/to/agent-skills-REVIEWED_COMMIT checkout --detach REVIEWED_COMMIT
node /path/to/agent-skills-REVIEWED_COMMIT/scripts/setup-project.js \
  --source /path/to/agent-skills-REVIEWED_COMMIT --project /path/to/app
# Inspect the exact paths, origin and revision in the preview. Then apply:
node /path/to/agent-skills-REVIEWED_COMMIT/scripts/setup-project.js \
  --source /path/to/agent-skills-REVIEWED_COMMIT --project /path/to/app --apply
```

The default expected origin is `https://github.com/camdenwebster/agent-skills.git`. An intentionally different equivalent URL (for example SSH) requires `--expected-origin URL`. A different plugin with the same name or a cached upstream copy is not this source. The helper rejects dirty sources and invalid native resource digests/notices before mutation.

Core/native folders link to the source checkout; lifecycle wrappers are rendered with its absolute paths, and Claude discovery links to project canonical entries. The adapter is `.agents/agent-skills.md`. In your own `AGENTS.md` and `CLAUDE.md` (or shared instruction file), add:

> For engineering work, read `.agents/agent-skills.md` and use the installed lifecycle skills. Choose this pinned project profile for this project over similarly named legacy workflow skills. Project domain rules and approved verification commands remain authoritative.

Fill in the project authority, domain references, verification and delivery policy described in that adapter. A Linear project needs its issue/parent/comments, not a duplicate SPEC file. No existing project instructions are rewritten automatically.

Invoke Codex skills with `$build`, `$qa`, etc.; Claude project skills use `/build`, `/qa`, etc. Codex does not receive Claude slash-command transports from this profile.

Install into a project without competing copies of these skills. Existing unowned files, dangling links and redirected skill directories cause a refusal. For example, an existing `.claude/skills` directory symlink must be reconciled explicitly; the helper never replaces it. Inventory existing providers first. Claude personal skills can take precedence over project skills, while Codex may list multiple same-named skills. Inspect the actual selected path; do not assume the project copy wins. Do not run a live trial through an old competing global router.

Do not install `profiles/native/skills` with a generic recursive installer: those are source templates with placeholders. Use this helper to render them. Core-only workflow users should use the plugin or a complete checkout integration. A named per-skill copy omits the shared lifecycle and is insufficient for skills that require it.

## Ownership, update and restore

`.agent-skills-install/state.json` records project identity, exact source origin/revision, native-ledger digest, owned link targets, rendered bytes/modes and the previous transaction. It lives outside skill discovery; keep it local and available. Add `.agent-skills-install/` to your local excludes if installation receipts should not be committed. Do not edit receipts by hand.

Apply refuses unowned or edited destinations; it never overwrites arbitrary old configuration. No existing data is backed up because unowned destinations are never replaced. Prior **owned** contents are stored in the receipt outside discovery. Reapplying the same source is a no-op. To update, run the same preview/apply commands using a **new dedicated checkout**. Current owned content must still match the receipt.

```bash
# Preview the last apply/update reversal:
node /path/to/agent-skills-REVIEWED_COMMIT/scripts/setup-project.js --project /path/to/app --restore
# Restore exactly those project-owned paths:
node /path/to/agent-skills-REVIEWED_COMMIT/scripts/setup-project.js --project /path/to/app --restore --apply
```

Restore refuses later edits to an owned path, preserves unrelated files and can recover an interrupted apply with a mixture of old/new paths. Resolve and preserve intentional edits before restoring. Empty generated directories may remain. Repeated restore walks the recorded update history, then removes the first install's paths. Keep the receipt until recovery is complete.

**Restore restores project links, rendered bytes/modes and the prior receipt. It never checks out or restores the source repository itself.** Moving, deleting or modifying a source checkout can break or silently change linked resources. A receipt's recorded revision is evidence of setup, not an enforced immutable filesystem or continuous source attestation. Before a task, verify that the linked checkout is still clean at that revision; use the recorded path with `git status --short` and `git rev-parse HEAD`. Retaining dedicated source checkouts makes the recorded rollback meaningful.

## Legacy global installation

The replacement intentionally does not automatically migrate global instructions, hooks or config fragments. Read-only inventory is available:

```bash
node scripts/setup-project.js --inventory-home /path/to/home
```

This reports symlink paths/targets (including dangling legacy links) and config-file presence, without reading credentials or changing configuration. It is an inventory aid, not proof of all schedulers, aliases or running sessions.

After a successful user task trial, prepare a separate exact global-retirement manifest. Identify old-owned links/files and fragment hashes, back up outside discovery, preserve unrelated providers and external wiki callbacks even inside old marked blocks, and retain disabled state. Never carry trusted hashes to changed commands, re-enable the old Stop validator, overwrite memory scripts/data, activate curation, or run the old global installer as rollback. Unique/private specialists need their own authorized source or archive before retiring the old clone. Do not redistribute paid skill bodies.

Global cutover, MovingBox adoption and retiring the old repository are separate from publishing this fork. MovingBox retains its managed isolated native wrappers and required gates; none are waived by this setup. The first user-selected task is the live trial; [on-demand evals](../evals/swift-benchmarks/on-demand.md) remain available when a specific question needs measurement.
