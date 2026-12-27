![MasterHead](/head.gif)

# MIRZAIANOV.COM

## Description

### A personal website of Riaz Mirzaianov - a Frontend Engineer (JavaScript, React, TypeScript)

### Features

- Compelling minimalistic UI & Solid UX
- Includes 5 routes: Home, Resume, Projects, Courses, Notes
- Major browser compatibility
- Responsive for different devices
- Complex animations
- Optimized for Vercel

### Dependencies

- `Next` • `TypeScript`
- `Tailwind` • `Shadcn/UI` • `Magic UI`
- `Framer Motion`

## Installation & Execution

### Install via Next

```bash
  git clone https://github.com/mirzaianov/mirzaianov-com
  cd mirzaianov-com
  pnpm install
```

### TypeScript, Oxlint, Oxfmt, and Knip

`pnpm typecheck` uses TypeScript 7 through the `@typescript/native` alias. The `typescript` alias supplies Microsoft's TypeScript 6 compatibility API for Next.js. `pnpm build` runs the TypeScript 7 check before Next.js builds and performs its own compatibility-API type check.

`pnpm lint` runs Oxlint (`oxlint --deny-warnings`) with Ultracite's `core`, `react`, `next`, and `anti-slop` presets. `pnpm format` and `pnpm format:check` run Oxfmt with Ultracite's preset and LF line endings. `pnpm check:unused` runs Knip. `pnpm check` runs `typecheck`, `lint`, `format:check`, and `check:unused`.

### Run in the development mode

```bash
  pnpm dev
```

Next will start the server on [http://localhost:3000/](http://localhost:3000/)

## License

### MIT license

You can use the code, but I ask you do not copy this site giving me credit
