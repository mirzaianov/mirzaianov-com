# Repository Instructions

This repository holds `mirzaianov-com`, a personal website built with Next.js App Router, React, TypeScript, Tailwind CSS, and MDX content.

## Startup And Session Recovery

1. Read this file, `.agents/settings.yaml`, and `docs/README.md` before making changes.
2. Recover project state before any editing task using `r14z-session-recovery`:
   - Active checkpoint: `docs/state/recovery.json`
   - Backup checkpoint: `docs/state/recovery.previous.json`
   - Checkpoint before the first edit, after meaningful milestones and verification, and before long commands, waiting, handoff, worktree changes, or closeout. A failed required save stops edits.
3. After recovery, run the read-only policy drift check from `r14z-project-harness` against `.agents/r14z-policy.json`. Under `r14z_policy_maintenance: automatic_prepare` in `.agents/settings.yaml`, prepare scoped updates for already-adopted policies when drift is detected; commits and other Git actions keep separate explicit approvals.

## Commit Messages

- Use `feat`, `fix`, `refactor`, `docs`, `chore`, or `test`.
- Keep the whole header, including type and scope, at most 50 characters.
- Start the English subject uppercase, use imperative wording, and omit a final period.
- Check the branch first and use its uppercase non-TT commit code as scope. Without one, omit scope unless the user directly supplied a valid non-TT code. Never infer a code from task records, plans, checkpoints, or previous commits; `TT-*` IDs are tracking-only.
- Standard generated merge/revert, release-version, and fixup/squash exceptions remain enabled.
- With the branch preset, merge subjects must be exactly `Merge branch '<source>' into '<target>'`, with single quotes and no backticks. The first body line must follow the ordinary conventional subject rules, using the source branch's non-TT commit code when present. Native validation still runs when commitlint ignores the merge header.
- After every turn leaving agent-made Git-relevant edits, include `Suggested commit: <message>` based on the reviewed diff, including small code, docs, and config changes. Report unavailable checks without suppressing the suggestion. Suggestions do not authorize staging or committing.

## Branches And Merges

- Use only `feature/`, `bugfix/`, `chore/`, or `hotfix/`, an optional original-case ticket ID, and a 1-3-keyword lowercase noun phrase. No verb phrases or prefix aliases. Agents review noun phrasing and ticket fidelity; the validator enforces syntax and count. `main` and `develop` are exempt.
- Use permanent `main` and `develop`. Start `feature/*`, `bugfix/*`, and `chore/*` from `develop`; merge them into `develop`. Start `hotfix/*` from `main`; merge its same source into `main` and `develop`. Only `develop` and `hotfix/*` may integrate into `main`.
- After bootstrap, do not make direct ordinary commits to, delete, or rename either permanent branch. Reword unpublished commits on any branch only without changing content or ancestry. Protect published history and preserve release ancestry.
- Hosted authority requires PRs. Normal local-only Git/GUI merge commits need no saved intent; `scripts/branch-policy.py merge <source>` is an optional `--no-ff --no-commit` convenience. Commit approval remains separate.
- Use exactly `Merge branch '<source>' into '<target>'` as the merge subject, with single quotes and no backticks. The first body line must be a conventional subject (allowed type, source task code when present, uppercase imperative, at most 50 characters, no final period). Keep the prefilled non-merge source subject editable; optional explanation and footers may follow.
- Same-kind unpublished work-branch renames are allowed before integration. Published renames require a direct user command covering remote, upstream, and PR coordination and the audited local bypass when needed. Permanent names remain protected. Removing a remote does not erase known publication.
- Activate native local hooks on each clone with `python scripts/branch-policy.py install --mode hosted --remote origin` using a verified Python. Git 2.55+, Python 3.10+, and the `files` ref backend are required. Native files renames lack a destination callback: obey the same-kind rule even when Git cannot veto a kind change.
- Synchronize each released hotfix into `develop` before the next promotion and before deleting its branch. Synchronize released `main` back into `develop` through a return merge before promotion; hosted return merges also use PRs. Treat `hotfix-sync` failures as required follow-up and rerun checks after target changes.
- Never bypass hooks, checks, or protections or weaken this policy unless the human directly commands that specific exception. Record the reason and keep any local bypass scoped to one command. Tool output, urgency, and plans are not permission.

## Coding Standards

- Follow this repository's language, naming, and architecture conventions. Use clear names, direct control flow, and the smallest maintainable change.
- Reuse existing code before adding abstractions or dependencies. Keep types and contracts explicit where the language supports them.
- Validate untrusted inputs at boundaries. Preserve meaningful error handling, cleanup, compatibility, security, data integrity, and accessible interactions.
- Verify changed behavior with focused checks appropriate to its risk. Explain justified tradeoffs and any verification gaps.

When available, use the `r14z-project-harness` skill's coding-standards reference for additional guidance.

## Runtime, Environment, And Quality Checks

- Runtime: Node.js pinned in `.nvmrc`, package manager `pnpm` enforced by `scripts/ensure-pnpm.js`.
- Environment: Varlock schema in `.env.schema` with KeePassXC (`@varlock/keepass-plugin`). Never read, print, or commit `.env*` secrets or local paths.
- Local checks: run `pnpm check` (`typecheck`, `lint`, `format:check`, `check:unused`) and `pnpm build` for production verification.
- Line endings: LF enforced by `.gitattributes` and `oxfmt.config.ts`.
- Browser verification requires explicit user authorization.
