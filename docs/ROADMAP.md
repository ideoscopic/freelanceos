# Roadmap

Work happens in stages; each ships something usable. The current stage's
unchecked boxes are the session backlog. Tick them as they land; add items
freely, move items only with a CHANGELOG note.

## Stage 0 — The spine  ← CURRENT

- [x] SvelteKit skeleton (Svelte 5, TS), design tokens, app shell (Today/Work/Money)
- [x] Generative UI contract: schema, registry (clientSafe), renderer, 7 starter components
- [x] Core schema migration: clients, projects, documents, jobs, proposed_actions, rooms, room_events, RLS, realtime
- [x] Today queue rendering proposed_actions with approve/dismiss/answers API + keyboard nav
- [x] Room route by token with clientSafe rendering + event capture
- [x] Modal agents package: job consumer, daily-brief stub, OpenRouter gateway, ui builders
- [x] Demo mode: full flow visible with zero backend setup
- [ ] Create Supabase project, apply migration, fill `.env` — verify Today runs against real rows
- [ ] Deploy Modal app + secrets — verify daily_brief → consume_jobs → Today end to end
- [ ] Supabase Auth (magic link), replace service-role reads in owner routes with user-scoped client
- [ ] Realtime subscription on Today (new proposals appear without refresh)
- [ ] Vercel deploy
- [ ] First real executor: approving an action with kind `demo.*` marks it executed (plumbing for Stage 1)

## Stage 1 — The money loop

- [ ] Invoices table + Money screen (list, status, totals)
- [ ] Invoice PDF generation (Modal)
- [ ] Outbound email provider decision executed (see DECISIONS D7) + send executor
- [ ] Chaser agent: overdue detection cron, tone-ladder drafts as proposed_actions
- [ ] Stripe payment links on invoices
- [ ] Time/deliverable capture (minimal — enough to draft an invoice from)

## Stage 2 — Intake + Rooms v1

- [ ] Inbound email (forwarding address → webhook → documents + jobs)
- [ ] Intake agent: extraction with provenance into case files
- [ ] Case file view (owner side): generated tree per document
- [ ] Rooms CRUD + furnishing: adaptive interview generated from missing facts
- [ ] Room answers → case file → follow-up proposals
- [ ] Living proposal v1 in rooms (packages, accept → proposed next steps)
- [ ] Engagement signals surfaced (viewed, dwell) → chaser awareness

## Stage 3 — Proposals + scope defense

- [ ] Proposal writer priced from history (pgvector memory of rates/outcomes)
- [ ] Win/loss tracking feeding pricing
- [ ] Scope sentry: diff client asks vs SOW, draft change orders
- [ ] Decision cards in rooms + decision log
- [ ] Review rounds counted against contract

## Stage 4 — Intelligence

- [ ] Briefing agent composes Today (generated, not fixed)
- [ ] Weekly CFO: margins, effective rate per client, rate-raise drafts
- [ ] Room agent Q&A with autonomy dial
- [ ] Client asset chasing ("needed from you" ladder)

## Parallel / later

- [ ] Gmail + Calendar OAuth (ambient mode, replaces forwarding)
- [ ] Contract clause review against standard terms
- [ ] Interactive throwaway prototypes in rooms (Modal codegen)
- [ ] Multi-user / teams
