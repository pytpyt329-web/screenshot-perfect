# Project memory

## Product intent & audience

- Vite + React web app; specific product purpose not yet stated by user.
- Project uses TypeScript (type-checking verified) and has a test suite (7 tests, all passing).

## Brand personality & voice

- No inferred brand context yet.

## Visual design & UX direction

- No inferred design context yet.

## Decisions, constraints & rationale

- Package manager: project uses **bun** (bun.lock present). `npm install` fails with a dependency-tree calculation bug; bun works. Prefer bun for installs.
- Root cause of past "No preview available" / "Working on it" preview loop: dependencies were not installed (vite not found by dev server), not an app code bug. Fix was reinstalling deps; no code changes needed.
- User prefers autonomous fixes: don't ask back, diagnose and resolve directly (also see `.bolt/prompt` if present).

## Open questions & assumptions

- Product features, target audience, and design direction not yet known.
- Assumed preview issue is resolved; awaiting user confirmation if it recurs (suggested refresh of the preview iframe).