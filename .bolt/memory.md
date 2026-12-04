# Project memory

## Product intent & audience

- Vite + React web app (TypeScript, SSR-style with server functions/data fetching); specific product purpose not yet stated by user.
- Project has a test suite (7 tests, all passing).

## Brand personality & voice

- No inferred brand context yet.

## Visual design & UX direction

- No inferred design context yet.

## Decisions, constraints & rationale

- Package manager: **bun** (bun.lock present). `npm install` fails with a dependency-tree bug; bun works. Prefer bun for installs.
- Recurring "No preview available" root cause: dependencies not installed (dev server can't find vite), not app code bugs. Fix = reinstall deps; no code changes needed.
- "No Start context found" SSR error in terminal referenced stale line numbers → traced to old code state before deps reinstall; verified via production build + wrangler run (HTTP 200, full content). Treat stale terminal errors as possibly outdated.
- Added resilience: server-side data-fetch failure during SSR no longer crashes the whole page — app falls back to client-side refetch.
- User prefers autonomous fixes: diagnose and resolve directly without asking back (see `.bolt/prompt` if present).
- Preview fix verification: run production build + render test rather than trusting dev-server terminal output alone.

## Open questions & assumptions

- Product features, target audience, and design direction not yet known.
- SSR failure may recur at other server-function call sites; only the project-query loader path was hardened so far.
- Awaiting user confirmation that preview is restored after refresh.