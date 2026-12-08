<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project

WorkBot, an enterprise workflow platform, built for Plank's AI FDE course.
One repository for the whole course: each day adds to it, there are no
per-day folders, and the commit history is what the course verifies, so keep
commits small and messages honest.

Stack: Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict),
Tailwind CSS v4, shadcn/ui (`base-nova` preset, Base UI, lucide icons).

## Commands

pnpm is required — the version is pinned in `package.json` (`packageManager`).

| Task             | Command          |
| ---------------- | ---------------- |
| Install          | `pnpm install`   |
| Dev server       | `pnpm dev`       |
| Lint             | `pnpm lint`      |
| Format           | `pnpm format`    |
| Typecheck        | `pnpm typecheck` |
| Production build | `pnpm build`     |
| Serve the build  | `pnpm start`     |
| All checks       | `pnpm check`     |

`pnpm check` runs lint, `prettier --check`, `tsc --noEmit` and `next build`,
and is what CI runs on pushes to `main` and on pull requests. Run it before
committing.

There is no test runner yet. Do not add a `pnpm test` script without also
adding the runner and wiring it into `pnpm check`.

## Layout

- `src/app/` — routes, layouts, `globals.css`. Route-local components stay
  beside the route that uses them.
- `src/components/ui/` — shadcn/ui primitives. Generated; add them with
  `pnpm dlx shadcn@latest add <name>` rather than by hand, and keep edits to
  them minimal.
- `src/components/` — shared app components, used by more than one route.
- `src/lib/` — framework-agnostic helpers (`utils.ts` holds `cn`).
- `public/` — static assets served at the root.

Import through the `@/*` alias, not relative paths that climb out of a
directory. Aliases are declared in `components.json`.

## Conventions

**Server Components are the default.** Add `"use client"` only when a
component needs browser interactivity — state, effects, event handlers,
browser APIs. Keep the directive on the smallest component that needs it and
pass data down from the server rather than making a parent a Client
Component.

**Environment variables are read in one place.** `src/lib/config.ts` is the
single source of truth: it is the only module that touches `process.env`,
validates the variables when first imported so bad configuration fails at
startup, and exports the typed `config` object everything else imports. Add
new variables by extending it — never read `process.env` elsewhere. The
deployment environment comes from `VERCEL_ENV` and the commit from
`VERCEL_GIT_COMMIT_SHA`, both with local-development fallbacks.
