# Project Documentation Index

This folder holds canonical project support documents for `mirzaianov-com`.

## Layout

- `state/recovery.json` and `state/recovery.previous.json`: tracked session checkpoints managed by `r14z-session-recovery`.
- `product/scope.md`: product scope, routes, and boundaries.
- `product/roadmap.md`: current direction and near-term priorities.
- `architecture/overview.md`: runtime, rendering, content pipeline, and quality tooling architecture.

## Maintenance Rules

- Keep operational workflow rules in root `AGENTS.md` and `.agents/settings.yaml`.
- Keep policy drift metadata in `.agents/r14z-policy.json`.
- Update topical docs when shipped structure, tooling, or boundaries change.
- Add `decisions/` only when recording durable architectural decisions (ADRs).
