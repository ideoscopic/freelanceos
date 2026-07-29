# Decisions

Append-only log. Before re-deciding anything here, read the why; to reverse a
decision, add a new entry that supersedes the old one.

---

**D1 — Generative UI is typed trees over a fixed vocabulary, never raw HTML/CSS from models.**
*2026-07-28.* Safety (models can only speak in components we built), design
coherence (composition generated, design system not), and client-safety
enforcement (registry flag). This is the product's core bet.

**D2 — Postgres (Supabase) is the event bus; agents poll/get webhooks, no separate queue infra.**
*2026-07-28.* One source of truth, auditable airlock, Realtime for free.
Revisit only if job volume outgrows it.

**D3 — The airlock is mandatory: agents write proposed_actions; side effects happen only post-approval, in executors.**
*2026-07-28.* Trust and safety over autonomy. Autonomy dials come later, per
action kind, opt-in.

**D4 — Rooms: one persistent capability-URL per client, no client accounts.**
*2026-07-28.* Zero-friction for clients; single-purpose pages live inside the
room. Served server-side by token; tokens never in client-side queries.

**D5 — Own invoice PDFs + Stripe payment links, not Stripe Invoicing.**
*2026-07-28, leaning.* We own the artifact and the brand. Validate in Stage 1.

**D6 — No CSS framework; hand-rolled tokens in src/app.css.**
*2026-07-28.* Tiny vocabulary of hand-designed components doesn't need
Tailwind; tokens keep retheming one-file. Design collaborator may supersede.

**D7 — Email provider: leaning Postmark (inbound parsing is core to Stage 2); Resend acceptable for outbound-only Stage 1.**
*2026-07-28, open.* Decide when Stage 1 send executor lands; avoid two
providers if one does both well.

**D8 — OpenRouter model tiers (`fast`/`frontier`) in agents/gateway.py; agents reference tiers, never model ids.**
*2026-07-28.* Model churn stays a one-file change. Verify ids against
openrouter.ai/models at deploy time.

**D9 — Stage 0 is single-user behind service-role server routes; Supabase Auth before any multi-user deploy.**
*2026-07-28.* Ship the loop first. RLS policies already written, so auth is
additive, not a migration.

**D10 — Collaborator roles via a gitignored `.mode` file + docs/modes/.**
*2026-07-28.* Claude Code sessions resolve their role first: `admin` (full
access) or `frontend` (UI scope; backend needs become GitHub issues labeled
`backend`; vocabulary changes via PR; `clientSafe` admin-only). Boundaries are
convention enforced by CLAUDE.md, not tooling — revisit with permission rules
in `.claude/settings.local.json` if drift happens.
