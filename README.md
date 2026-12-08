# template-nextjs

Opinionated Next.js starter with a feature-driven architecture (vertical slices), typed environment validation, a normalized HTTP client, TanStack Query SSR hydration, and a full testing/quality toolchain. Use it as the base for any new Next.js project.

## Stack

| Area          | Choice                                              |
| ------------- | --------------------------------------------------- |
| Framework     | Next.js (App Router, Server Components first)       |
| Language      | TypeScript (strict)                                 |
| Styling       | Tailwind CSS v4 (CSS-first config in `globals.css`) |
| Server state  | TanStack Query (SSR prefetch + hydration)           |
| UI state      | Zustand                                             |
| Forms         | React Hook Form + zod (schema shared with server)   |
| HTTP          | Native `fetch` wrapper (`src/lib/api-client.ts`)    |
| Env           | zod-validated (`src/lib/env.ts`, fails fast)        |
| Unit tests    | Vitest + Testing Library + MSW                      |
| E2E tests     | Playwright (against the production build)           |
| Quality gates | ESLint, Prettier, husky + lint-staged, commitlint   |

## Prerequisites

- Node.js 24 (see `.nvmrc`)
- npm 11+

## Setup

```bash
npm ci
cp .env.example .env.local   # then adjust the values
npm run dev
```

Required environment variables (validated at startup by `src/lib/env.ts`):

| Variable              | Description                            | Example                 |
| --------------------- | -------------------------------------- | ----------------------- |
| `NEXT_PUBLIC_API_URL` | Absolute base URL of the backend API   | `http://localhost:4000` |
| `NEXT_PUBLIC_APP_ENV` | `development`, `staging`, `production` | `development`           |

## Commands

| Command                | Description                                |
| ---------------------- | ------------------------------------------ |
| `npm run dev`          | Start the dev server                       |
| `npm run build`        | Production build                           |
| `npm run start`        | Serve the production build                 |
| `npm run lint`         | ESLint                                     |
| `npm run typecheck`    | TypeScript `--noEmit` check                |
| `npm run format`       | Format the repo with Prettier              |
| `npm run format:check` | Verify formatting (CI)                     |
| `npm run test`         | Unit/component tests (Vitest, single run)  |
| `npm run test:watch`   | Vitest in watch mode                       |
| `npm run test:e2e`     | Playwright e2e (builds and serves the app) |

Run a single test file while iterating: `npx vitest run src/lib/utils.test.ts`.

First time running e2e locally: `npx playwright install chromium`.

## Project structure

```
src/
├── app/            App Router: routing, layouts, providers, error boundaries
├── components/
│   ├── ui/         Atomic, purely presentational components (no state)
│   └── shared/     Cross-cutting structures (Navbar, Sidebar)
├── features/       Self-contained business-domain modules (vertical slices)
├── hooks/          Global, independent custom hooks
├── store/          Global Zustand stores
├── lib/            Infrastructure: env, HTTP client, query client, utils
├── test/           Vitest setup and MSW server/handlers
└── types/          Shared global interfaces
e2e/                Playwright specs
```

Architecture rules (feature isolation, server-first components, env/HTTP/state conventions) live in [AGENTS.md](AGENTS.md).

## Starting a new project from this template

1. Update `name` in `package.json`, the title in `src/app/layout.tsx`, and this README.
2. Delete the example feature when you no longer need it as reference: `src/features/feedback/`, `src/app/feedback/`, and `e2e/feedback.spec.ts`.
3. The home page (`src/app/page.tsx` + `welcome-*`) is a hydration demo — replace it with your real landing page (and update `e2e/home.spec.ts`).
4. Point `NEXT_PUBLIC_API_URL` at your real API and extend the schema in `src/lib/env.ts` as new variables appear.

## Git hooks

Installed automatically by `npm ci` (husky `prepare` script):

- **pre-commit**: `lint-staged` (ESLint `--fix` + Prettier on staged files)
- **commit-msg**: `commitlint` (Conventional Commits: `feat|fix|refactor|test|chore(scope): message`)

## CI

`.github/workflows/ci.yml` runs on every push/PR to `main`: lint + typecheck + format check, unit tests, production build, and Playwright e2e.
