# Session log

Newest first. Every working session appends: date, who/what context, what
changed, what's next. This file + ROADMAP is how a fresh session catches up.

---

## 2026-07-28 — Collaborator modes (same session, part 2)

Added role-scoped Claude Code behavior for the public-repo workflow (owner +
frontend collaborator pushing to the same repo):

- `.mode` file (gitignored) resolved at session start via CLAUDE.md; this
  machine set to `admin`
- `docs/modes/FRONTEND.md` — UI/design scope, teach-as-you-go stance, demo-data
  prototyping, `gh issue create --label backend` for backend needs, vocabulary
  changes via PR, clientSafe admin-only
- `docs/modes/ADMIN.md` — full access + `backend` issue triage + vocabulary
  review duties
- `.github/ISSUE_TEMPLATE/backend-request.md`; DECISIONS D10; README updated
- Frontend mode: token-economy rules (collaborator is on a smaller
  subscription — suggest `/model sonnet`, direct tools over subagents, narrow
  reads, cheap verification; quality bars unchanged)

**Next:** unchanged — Stage 0 unchecked boxes in ROADMAP.md.

---

## 2026-07-28 — Stage 0 scaffold (initial session)

Scaffolded the entire spine from scratch after the vision conversation
(captured in docs/VISION.md):

- SvelteKit (Svelte 5, TS) + tokens in `src/app.css`, shell with Today/Work/Money
- Generative UI contract: `src/lib/ui/` (zod schema, registry with clientSafe,
  recursive renderer, 7 starter components)
- Supabase migration `20260728000001_core.sql`: full core schema + RLS + realtime
- Today queue with keyboard nav, approve/dismiss/answer API routes
- Rooms: `/room/[token]` server-rendered, clientSafe, event capture endpoint
- Modal package `agents/`: consume_jobs poller, daily_brief stub, OpenRouter
  gateway (tiers), ui.py builders
- Demo mode throughout — `npm run dev` with zero env shows seeded Today queue
  and `/room/demo`
- Docs layer: CLAUDE.md, VISION, ARCHITECTURE, ROADMAP, DESIGN, DECISIONS

**Next (in order):** create Supabase project + apply migration + `.env`;
deploy Modal + secrets; then auth, realtime on Today, Vercel deploy — see
Stage 0 unchecked boxes in ROADMAP.md. Frontend collaborator can start
immediately in demo mode (see docs/DESIGN.md).
