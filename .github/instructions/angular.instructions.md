---
applyTo: "**/*.component.ts,**/*.component.html"
---
# Angular Component Rules
- Generate standalone components with `changeDetection: ChangeDetectionStrategy.OnPush`.
- Use `inject()` in class fields, not constructor parameters.
- Reactive state: `signal<T>()`, derived state: `computed()`, side effects: `effect()`.
- Template: use `@if`/`@for` (never `*ngIf`/`*ngFor`).
- Forms: use reactive forms with `nonNullable` config.
- Every component must have a corresponding spec file.   