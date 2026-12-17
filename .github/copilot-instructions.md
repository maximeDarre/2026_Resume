# Project Overview
Web app for managing X. Angular 22 (standalone, signals) + Node.js 24 (TypeScript strict).

# Tech Stack
- Frontend: Angular 22, standalone components, signals, OnPush
- Backend: Node.js 24, TypeScript strict
- Database: PostgreSQL via Prisma ORM
- Validation: Zod
- Testing: Vitest (backend), Angular Testing Library (frontend)

# Commands
- `npm run dev` — start both frontend and backend
- `npm run build` — compile TypeScript
- `npm test` — run full test suite
- `npm run lint` — ESLint + Prettier

# Coding Guidelines
- TypeScript strict mode. No `any`.
- Angular: use `inject()` for DI, `signal`/`computed`/`effect` for state.
- Angular: apply `ChangeDetectionStrategy.OnPush` to all new components.
- Angular: use `@if`, `@for`, `@switch` control flow syntax in templates.
- Backend: routes → controllers → services → repositories.
- Backend: all new endpoints must include OpenAPI docs.
- Use `async/await` — no raw Promises or callbacks.
- Error responses follow RFC 9457 (Problem Details).

# Architecture Rules
- Frontend never calls external APIs directly; all AI/3rd-party calls go through the backend.
- Never put API keys or secrets in frontend code.
- Feature modules are lazy-loaded routes; never eager-load feature code.   