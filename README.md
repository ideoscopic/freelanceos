# FreelanceOS

An agent with a UI, not an app with AI. Agents do the freelance admin —
intake, proposals, invoicing, chasing, scope defense — and you do the
judgment: everything outward-facing waits in an approval queue. The interface
is generated: agents compose typed UI trees over a hand-designed component
vocabulary. Clients interact through one persistent, login-free room link.

Read `docs/VISION.md` for the full thesis. **Stack:** SvelteKit (Vercel) ·
Supabase · Modal · OpenRouter.

## Quickstart — zero setup

```bash
npm install
npm run dev
```

No env needed: demo mode shows the Today queue at `/` and a client room at
`/room/demo` with seeded data. This is enough for all frontend/design work.

## Full setup (backend)

1. Create a Supabase project; run `supabase/migrations/*.sql` (CLI `db push`
   or SQL editor). Copy `.env.example` → `.env` and fill it.
2. Agents: see `agents/README.md` (Modal setup, secrets, deploy).
3. Deploy: push to Vercel (adapter-auto, zero config) with the same env vars.

## Working on this repo (humans + Claude Code)

This project is built session by session, by different people running Claude
Code (or working by hand). First time here, tell Claude Code your role — it
writes a gitignored `.mode` file (`admin` or `frontend`) and behaves
accordingly: frontend mode sticks to UI/design, prototypes against demo data,
and turns backend needs into GitHub issues (`backend` label); admin mode has
full access and triages those issues. Details: `docs/modes/`.

The shared memory is in the repo, not in anyone's head:

- `CLAUDE.md` — conventions + hard rules; Claude Code loads it automatically
- `docs/ROADMAP.md` — staged checklists; the current stage is the backlog
- `docs/CHANGELOG.md` — what previous sessions did; append yours
- `docs/DECISIONS.md` — why things are the way they are
- `docs/DESIGN.md` — design system + component vocabulary (frontend's home)
- `docs/ARCHITECTURE.md` — stack roles and data flow

Typical session: open Claude Code, say what you want to work on (or "continue
the roadmap"), and it will pick up from these files. Please end sessions with
ROADMAP/CHANGELOG updated — that's the handoff.

## Repo map

```
src/lib/ui/          generative UI: schema (zod), registry, renderer, components
src/lib/demo.ts      demo-mode seed data (doubles as reference agent output)
src/routes/(app)/    owner surfaces: Today / Work / Money
src/routes/room/     client-facing rooms (tokenized, clientSafe rendering)
src/routes/api/      airlock decisions + room event capture
supabase/migrations/ schema: jobs, proposed_actions (airlock), rooms, RLS
agents/              Modal app: job consumer, crons, OpenRouter gateway
docs/                vision, architecture, roadmap, design, decisions, log
```
