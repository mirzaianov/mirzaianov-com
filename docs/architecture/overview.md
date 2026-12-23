# Architecture Overview

## Stack And Runtime

- Runtime: Node.js pinned in `.nvmrc`, package manager `pnpm` enforced via `scripts/ensure-pnpm.js`.
- Framework: Next.js App Router (`next`), React, TypeScript.
- Styling and UI: Tailwind CSS v4 (`@tailwindcss/postcss`), Radix UI primitives, shadcn-style components in `src/components/ui/`, animated components in `src/components/magicui/` powered by `motion`, icons from `lucide-react`.
- Hosting: Vercel (`vercel.json` enables deployments for `main` and `develop` only) with `@vercel/analytics`.

## Source Layout

- `src/app/`: App Router routes (`/`, `/resume`, `/projects`, `/courses`, `/notes`, `/notes/[slug]`), layouts, global CSS, and `not-found.tsx`.
- `src/components/`: shared UI (`ui/`), motion components (`magicui/`), navigation, cards, and MDX rendering (`mdx.tsx`).
- `src/data/`: structured static data for home, projects, courses, and note loading (`notes-data.ts`).
- `src/lib/`: shared utilities (`utils.ts`).
- `content/`: Markdown/MDX note sources parsed with `gray-matter`, `unified`, `remark-*`, `rehype-*`, `rehype-pretty-code`, and `shiki`.

## Type Checking, Linting, Formatting, And Unused Code

- `pnpm typecheck`: runs `next typegen && tsc --noEmit` using TypeScript 7 (`@typescript/native`).
- `pnpm build`: runs `pnpm typecheck` before `next build`, which uses the `typescript` alias (`@typescript/typescript6`) for compatibility-API checking and prerenders all routes statically.
- `pnpm lint`: Oxlint (`oxlint --deny-warnings`) with Ultracite `core`, `react`, `next`, and `anti-slop` presets in `oxlint.config.ts`.
- `pnpm format` / `pnpm format:check`: Oxfmt with Ultracite preset and `endOfLine: 'lf'` in `oxfmt.config.ts`.
- `pnpm check:unused`: Knip (zero-config Next.js/TypeScript unused code analysis).
- `pnpm check`: local aggregate running `typecheck`, `lint`, `format:check`, and `check:unused`.

## Environment And Security

- `.env.schema` declares runtime environment variables using Varlock and `@varlock/keepass-plugin`.
- `pnpm dev` runs `varlock run -- next dev -H 0.0.0.0 -p 3000`.
- `next.config.ts` sets Content-Security-Policy headers and reads `ALLOWED_DEV_ORIGINS` for LAN development.
