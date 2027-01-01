<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project context

**curso-tabnews-ia** — web app for a TabNews-related course.

## Stack

- **Framework:** Next.js (App Router) + React
- **Language:** TypeScript (strict)
- **Styling:** plain CSS (`app/globals.css`); no CSS framework unless one is added later
- **Lint:** ESLint with `eslint-config-next` (core-web-vitals + TypeScript)
- **Package manager:** npm
- **Path alias:** `@/*` → project root

Prefer App Router conventions (`app/`), Server Components by default, and the minimum code needed for the feature.

Do not use Superpowers workflows in this repo (no brainstorming gates, design specs under `docs/superpowers`, or formal implementation plans). Implement directly from the request.

## GitHub Flow

Follow GitHub Flow for every change.

- Start from an updated `main`.
- Create a branch from that `main`, commit the work, and open a pull request.
- Merge through the pull request. Do not push directly to `main`.
- After the merge, delete the local branch and the remote branch.

## Tests

Every route needs an end-to-end test that hits the real server and the real database. Do not mock the server, the database client, or query results, and do not substitute an in-memory database.

- Put the test in `tests/` and run it with `npm test`. That script builds the app, starts `next start`, and Vitest calls that process with `fetch` through `BASE_URL`. Do not import the route and call it in-process.
- The database is the Postgres instance in `DATABASE_URL`. When the route reads or writes it, the test must exercise that behavior through the running server and assert on the real result.
- A route that does not touch the database still needs an end-to-end test against the real server. Ship the test in the same change as the route.
