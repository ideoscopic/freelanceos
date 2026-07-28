# Architecture

## Stack roles

| Piece | Role |
|---|---|
| SvelteKit + Vercel | UI + thin server routes. Demo mode works with zero env. |
| Supabase | Source of truth **and** event bus: Postgres, Auth (pending), Realtime, Storage, pgvector. |
| Modal | Where agents live: crons, job consumers, long-running loops, PDF/transcription work. |
| OpenRouter | Model gateway with tiers (`fast` for extraction/classification, `frontier` for client-facing prose) — see `agents/gateway.py`. |

## Postgres is the nervous system

```
inbound (email / room events / uploads)
        │
        ▼
     jobs  ──── Modal consume_jobs polls, dispatches by kind ────┐
                                                                 ▼
                                                        agent handlers
                                                        (think via OpenRouter)
                                                                 │
                                                                 ▼
                                                        proposed_actions
                                                        (with generated ui tree)
        ┌─── Supabase Realtime ◄────────────────────────────────┘
        ▼
   Today queue ── human approves / dismisses / answers chips
        │
        ▼  status = 'approved'
   executor (Modal, Stage 1+) — the ONLY place side effects happen
```

- `jobs` — work for agents. Status: queued → running → done/failed.
- `proposed_actions` — the airlock. Status: proposed → approved/dismissed →
  executed/failed. `ui` holds the generated tree; `payload` holds what
  executing means; inline chip answers merge into `payload.answers`.
- `rooms` / `room_events` — client-facing surface and its sensor stream.
  Tokens are capability URLs; rooms are served by server routes with the
  service client, never by client-side Supabase queries.

Schema: `supabase/migrations/`. RLS is owner-based on all tables; the service
role (server routes, agents) bypasses it deliberately.

## The generative UI contract

- `src/lib/ui/schema.ts` — zod schemas for every node type. **Source of truth.**
- `src/lib/ui/registry.ts` — node type → Svelte component + `clientSafe` flag.
- `src/lib/ui/Render.svelte` — recursive renderer; validates with
  `parseUITree`, silently drops unknown nodes, and in `clientSafe` mode drops
  owner-only components. Interactions surface as `UIEvent` via `onuievent`.
- `agents/ui.py` — Python builders mirroring the schema.

Adding a component touches those four places plus a row in `docs/DESIGN.md`.
Trees are stored as jsonb (`proposed_actions.ui`, `rooms.ui`) and validated at
render, so a bad tree degrades to nothing instead of breaking the page.

## Environments

- **Demo mode** — no env vars: seeded data from `src/lib/demo.ts`, `/room/demo`
  works, API routes no-op. Zero-setup for frontend work.
- **Dev** — `.env` from `.env.example`, real Supabase project, migrations
  applied via `supabase db push` (or the SQL editor), Modal secrets set.
- **Prod** — Vercel (adapter-auto), Modal deploy, same Supabase project.

## Deliberate Stage 0 simplifications

- Single-user: server routes use the service role, no login. Supabase Auth
  must land before any multi-user deploy (ROADMAP).
- `consume_jobs` polls on a 5-minute schedule; a DB webhook → Modal web
  endpoint replaces polling later without touching handlers.
- No executor yet: approving an action records the decision; Stage 1 adds the
  execute step (send email etc.).
