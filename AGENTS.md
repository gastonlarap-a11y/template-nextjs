<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Architecture

Feature-driven architecture with vertical slices. All app code lives under `src/`, imported via the `@/*` alias (`@/* → ./src/*`).

```
src/
├── app/            App Router: routing, layouts, providers, error boundaries
├── components/
│   ├── ui/         Atomic, purely presentational components (no state)
│   └── shared/     Cross-cutting structures (Navbar, Sidebar)
├── features/       Self-contained business-domain modules
├── hooks/          Global, independent custom hooks
├── store/          Global Zustand stores (e.g. useUIStore.ts)
├── lib/            Infrastructure & integrations (env, HTTP client, query client, utils)
└── types/          Shared global interfaces
```

## Rules

- **Feature isolation**: a feature MUST NOT import internals of another feature. Cross-feature reuse goes through a shared layer (`lib`, `components`, `hooks`, `store`) or a feature's public `index.ts` barrel. Never deep-import `@/features/<other>/...`.
- **Server-first**: components are Server Components by default. Add `"use client"` only at the smallest interactive boundary.
- **Configuration**: read environment variables only through `@/lib/env` (Zod-validated, fails fast). Never touch `process.env` directly elsewhere.
- **HTTP**: use `apiClient` from `@/lib/api-client`; surface failures as `AppError`.
- **Server state** lives in TanStack Query; **global UI state** lives in Zustand. Do not duplicate server data into Zustand.
- **Forms**: React Hook Form + zod via `zodResolver`; the schema is shared with the server action, which re-validates and returns a typed `{ ok } | { ok: false; error }`. Reference slice: `src/features/feedback/`.

## Commands

- Dev: `npm run dev` · Build: `npm run build`
- Test: `npm run test` · Single test: `npx vitest run <file>` · E2E: `npm run test:e2e`
- Lint: `npm run lint` · Typecheck: `npm run typecheck` · Format: `npm run format`

## Engineering standards

- Every feature ships with its tests (Vitest + Testing Library + MSW; async Server Components are covered by Playwright e2e, not Vitest).
- Run lint + typecheck + test before declaring work done, and report their real results.
- Handle errors explicitly at boundaries; no speculative abstractions.

## Config maintenance

If a documented command fails, a stated convention contradicts the code, or the user corrects the same thing twice: propose the exact AGENTS.md/rules edit in that session. New repeated procedure → add a `.claude/skills/` entry. After structural changes, re-run `/setup-project audit`.
