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
