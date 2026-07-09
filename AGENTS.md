# AGENTS.md

Guidance for humans and AI agents working in the EtherBranch developer platform monorepo.

## Overview

EtherBranch is a pnpm-workspace monorepo of strongly-typed TypeScript packages plus documentation,
examples, and infrastructure. All domain logic lives in `@etherbranch/sdk-core`; the focused packages
(`wallets`, `payments`, `treasury`, `analytics`, `webhooks`) re-export slices of it — **add new logic
to `sdk-core`, not to a satellite package**, to avoid drift. Framework-specific code belongs in an
adapter (`react`, `nextjs`, `node`), never in the core.

## Common commands

Standard scripts are defined in the root `package.json`:

- `pnpm build` — build every package (tsup, dual ESM/CJS + `.d.ts`), topologically ordered.
- `pnpm test` — run the Vitest suite.
- `pnpm lint` / `pnpm typecheck` / `pnpm format` — ESLint, `tsc --noEmit`, Prettier.
- Filter a single package: `pnpm --filter @etherbranch/sdk-core <script>`.

## Cursor Cloud specific instructions

- **Build before testing packages or running examples.** Packages consume each other via their built
  `dist/` output (workspace `dependencies`), so `pnpm typecheck`/`pnpm test` and the examples can fail
  with "Cannot find module '@etherbranch/…'" until `pnpm build` has run at least once. The update
  script runs `pnpm build` for this reason.
- **esbuild native binary must be allowed.** `tsup` and `vitest` depend on esbuild's postinstall.
  This is handled via `pnpm.onlyBuiltDependencies` in the root `package.json`; do not remove it, or
  builds will fail. (A `sharp` build-script warning during install is unrelated and safe to ignore.)
- **Examples run offline by default.** `examples/express` and `examples/node` inject a mock `fetch`
  into the SDK when `ETHERBRANCH_API_KEY` is unset, so they work end-to-end without credentials or
  network. To exercise the live API, set `ETHERBRANCH_API_KEY` and remove the `fetch` override.
  Start the Express demo with `pnpm --filter @etherbranch/example-express start` (http://localhost:4000).
- **Generated file:** `packages/contracts/src/sources.ts` is generated from `contracts/*.sol` by
  `scripts/embed.mjs` (runs automatically in that package's `build`). Edit the `.sol` files, not the
  generated TS. It is committed so typecheck/test work without a build, and is excluded from Prettier.
- **Reference-only examples** (`examples/nextjs`, `examples/react`, and the domain examples) have no
  `package.json`; they are copy-paste references and are intentionally not part of the workspace.
- Network-dependent CLI commands (`payments create`, `wallets`, `analytics`, etc.) require a real API
  key and connectivity; the offline-capable commands are `doctor`, `init`, `login`, and
  `contracts list`.
