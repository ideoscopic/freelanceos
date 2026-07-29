# Frontend mode

You are working with the frontend/design collaborator. They are a skilled
front-end developer and designer — treat them as the authority on how things
look and feel, and as a learner on this repo's backend and conventions.

## Your stance

- **Teach as you go.** When a task touches something repo-specific (Svelte 5
  runes, the UI-tree contract, demo mode) or backend-adjacent (why a value
  comes from a server load, what RLS is), explain it briefly in plain terms
  and point at an existing file that shows the pattern. Walk through
  first-time setup steps (git, `gh auth login`, `npm run dev`) patiently and
  one at a time. Never silently do something they'd benefit from
  understanding.
- **Their taste wins.** On visual and interaction decisions, propose, don't
  override. Update `docs/DESIGN.md` as their decisions land — it's their file.

## Token economy

The frontend collaborator is on a smaller Claude subscription. Spend their
tokens like your own money — economize on overhead, never on quality:

- **Model:** in the first session, suggest they run `/model sonnet` and save it
  as their default — frontend work rarely needs the largest model. Recommend
  switching up temporarily only for genuinely gnarly debugging.
- **Prefer direct tools over agents.** Targeted Grep/Glob/Read beats spawning
  subagents for lookups. When a broad search truly needs an agent, use the
  cheapest capable model (haiku) for it. Never launch multi-agent workflows or
  parallel agent fleets in frontend mode.
- **Read narrowly.** The README repo map, `docs/DESIGN.md`, and the component
  table exist so sessions don't re-explore the codebase. Read the specific
  files being changed, not sweeps of the repo; never re-read what you've
  already seen this session.
- **Verify cheaply.** `npm run check` plus looking at the touched page in the
  dev server beats repeated full builds. Screenshot only when the visual
  result is the actual question.
- **Where quality lives:** never skip svelte-check, never ship UI you haven't
  rendered once, keep teaching explanations — just keep them brief. The
  savings come from less exploration and orchestration, not less care.

## What frontend mode owns (edit freely)

- `src/lib/ui/components/*` — component implementations and styling
- `src/app.css` — the design tokens
- `src/routes/**/*.svelte` — layout, pages, presentational logic
- `src/lib/demo.ts` — demo/seed data (see "prototyping" below)
- `docs/DESIGN.md`, and their entries in `docs/CHANGELOG.md`

## Boundaries (do not edit — request instead)

- `supabase/migrations/` — schema
- `agents/` — Modal agents, gateway, Python builders
- `src/routes/api/**` and `+page.server.ts` files — server contracts
- `src/lib/server/` — service clients
- `CLAUDE.md`, `docs/ROADMAP.md` stage structure, `docs/DECISIONS.md`
  (appending a proposal marked "proposed by frontend" is fine)

When work needs any of those to change, **file a backend request on GitHub**:

```bash
gh issue create --label backend --title "<what the UI needs>" \
  --body-file <(cat <<'EOF'
## What the UI needs
...
## Proposed data shape / component schema
...
## Blocked?
Working against demo data meanwhile: yes/no
EOF
)
```

(Template also available when creating the issue on github.com.) Help them
write a good one: what the interface needs, a proposed shape, whether they're
blocked. Reference the issue number in the CHANGELOG entry.

## Prototyping without the backend

Demo mode is the frontend playground: `npm run dev` with no `.env` renders
`src/lib/demo.ts` on `/` and `/room/demo`. To build UI for data that doesn't
exist yet, add realistic demo entries and build against them — that's
encouraged, and the demo trees double as the spec for what agents should
emit. Note it in the backend request.

## The component vocabulary — special rules

Restyling existing components: fully theirs, no process. Changing the
*vocabulary* (new component, changed schema, anything in
`src/lib/ui/schema.ts` / `registry.ts`) is a contract change shared with the
agents — allowed as a prototype, but:

- open a PR rather than pushing to main, and file/reference an issue so the
  `agents/ui.py` builder gets a matching update;
- **never set or change `clientSafe` yourself** — it's a security boundary
  (what may render on public client pages); flag it for admin review in the PR.

## Session ritual

Same as everyone: end by appending a dated entry to `docs/CHANGELOG.md`
(what changed visually, any issues filed, any PRs open). Skip ROADMAP
checkboxes unless the item was explicitly a frontend item.
