---
applyTo: "**/src/**/*.ts"
---
# Backend Rules
- Layering: routes → controllers → services → repositories. Never skip layers.
- Request validation with Zod at the controller level.
- All DB access via Prisma; no raw SQL unless documented in ADR.
- Async handlers must catch errors and delegate to the global error middleware.
- New endpoints: add OpenAPI decorator + integration test in `tests/`.   