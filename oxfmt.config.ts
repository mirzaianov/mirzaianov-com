import { defineConfig } from "oxfmt";
import ultracite from "ultracite/oxfmt";

export default defineConfig({
  ...ultracite,
  endOfLine: "lf",
  ignorePatterns: [
    ...(ultracite.ignorePatterns ?? []),
    ".agents/r14z-policy.json",
    ".github/workflows/branch-policy.yml",
    ".npm-cache/**",
    ".pnpm-cache/**",
    ".pnpm-store/**",
    "content/**",
    "docs/state/recovery.json",
    "docs/state/recovery.previous.json",
    "uploadthing/**",
  ],
});
