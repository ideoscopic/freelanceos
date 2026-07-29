# FreelanceOS

An agent with a UI, not an app with AI. Agents (Modal) do freelance admin in
the background; every outward-facing effect waits in an approval queue (the
**airlock**); the interface is **generated** — agents emit typed UI trees over
a fixed component vocabulary, never HTML. Clients interact through tokenized
**rooms**. Full thesis: `docs/VISION.md`. Stack and data flow:
`docs/ARCHITECTURE.md`.

## Mode — resolve this FIRST, before any work

Different collaborators run Claude Code against this repo in different roles.
The role lives in `.mode` in the repo root (gitignored, one word):

- `admin` → follow `docs/modes/ADMIN.md` (full access — schema, agents, contracts)
- `frontend` → follow `docs/modes/FRONTEND.md` (UI/design scope; backend needs
  become GitHub issues; teach repo patterns as you go)

If `.mode` is missing, ask the user which role they're in, write the file, and
continue in that mode. Never edit outside your mode's boundaries — frontend
mode requests backend changes via `gh issue create --label backend`.

## Session workflow (read this, then work)

This repo is built session by session, possibly by different people with
fresh Claude Code contexts. The docs are the shared memory:

1. **Start**: read `docs/ROADMAP.md` — the current stage's unchecked boxes are
   the work. `docs/CHANGELOG.md` tells you what the last sessions did.
2. **Work**: pick up an unchecked item (or what the user asks for). Check
   `docs/DECISIONS.md` before re-deciding anything architectural.
3. **End every session**: tick finished boxes in ROADMAP, append a dated entry
   to CHANGELOG (what changed, what's next), and record any new decision in
   DECISIONS. Uncommitted decisions or half-done work must be written down —
   the next session starts from these files, not from your context.

## Hard rules

- **Agents never emit HTML.** All generated UI is a tree validated by
  `src/lib/ui/schema.ts` over the component registry (`src/lib/ui/registry.ts`).
  New component = schema + Svelte component + registry entry + builder in
  `agents/ui.py` + row in `docs/DESIGN.md`.
- **The airlock is law.** Nothing in `agents/` sends email, messages a client,
  or mutates a room directly — agents write `proposed_actions`; execution
  happens only after human approval.
- **clientSafe is a security boundary.** Components allowed on public room
  pages are flagged in the registry; the renderer drops the rest. Never mark a
  component clientSafe casually.
- **Design tokens only.** Components style themselves exclusively through the
  CSS variables in `src/app.css`. No hardcoded colors, no CSS frameworks
  without a DECISIONS entry.

## Conventions

- Svelte 5 runes syntax only (`$props()`, `$state()`, `$derived()`,
  `onclick=`); no legacy stores/`export let`.
- SvelteKit server routes use the service-role client
  (`src/lib/server/supabase.ts`); it returns `null` without env → keep demo
  mode working (`src/lib/demo.ts`) so `npm run dev` needs no backend.
- DB schema changes are new files in `supabase/migrations/`, never edits to
  applied migrations.
- Python (agents/) follows the existing minimal style; job handlers are pure
  "payload in, proposed_actions out".

## Commands

- `npm run dev` — app at localhost:5173, demo mode without env
- `npm run check` — svelte-check; run before ending a session
- `npm run build` — production build
- `modal run agents/app.py::daily_brief` — exercise the agent loop (see
  `agents/README.md`)

## People

- Repo owner (`admin` mode): product direction, backend, agents, contract
  reviews, `backend` issue triage.
- Frontend/design collaborator (`frontend` mode): owns `docs/DESIGN.md`,
  `src/app.css`, and the component vocabulary's look. Vocabulary *changes*
  (schema/registry) go through PRs with admin review — `clientSafe` is
  admin-only.
