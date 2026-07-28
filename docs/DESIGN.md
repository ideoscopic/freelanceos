# Design

*Owner: the frontend/design collaborator. This file is yours — the rest of
the repo treats it as the authority on how FreelanceOS looks and feels.*

## Principles

- **Calm.** The wow lives in what agents do, never in chrome. Monochrome, one
  accent, generous whitespace, text-first. Think Linear × Superhuman.
- **Tokens only.** Every component styles itself through the CSS variables in
  `src/app.css` (light + dark via `prefers-color-scheme`). Retheming the whole
  product = editing that one file. No hardcoded colors, no CSS framework
  (revisit via DECISIONS if you want one — D6).
- **Keyboard-first** on owner surfaces (j/k/⏎/x on Today). Rooms are
  client-facing: zero learning curve, no shortcuts required, beautiful on
  mobile.
- **Two audiences, one system.** Owner surfaces can be dense and terse; room
  surfaces must feel like a boutique studio made them. Same tokens, different
  warmth.

## The component vocabulary

The product's entire visual surface is this vocabulary — agents can only
compose what exists here (see `docs/ARCHITECTURE.md` → generative UI
contract). Redesigning a component upgrades every screen and every room at
once.

| Component | File (src/lib/ui/components/) | clientSafe | Status |
|---|---|---|---|
| stack | Stack.svelte | yes | starter — layout only |
| card | Card.svelte | yes | starter |
| text | TextBlock.svelte | yes | starter (title/body/label/muted) |
| key_value | KeyValue.svelte | yes | starter; provenance shown as hover dot |
| choice_chips | ChoiceChips.svelte | yes | starter; the "ambiguity becomes UI" primitive |
| action_bar | ActionBar.svelte | no | starter; approve/dismiss/custom |
| provenance_quote | ProvenanceQuote.svelte | no | starter |

Planned next (Stage 1–2): `invoice_summary`, `timeline`, `scope_map`,
`package_picker`, `cashflow_strip`, `needed_from_you`, `decision_card`,
`annotation_canvas`.

**Adding/changing a component** touches: `src/lib/ui/schema.ts` (zod),
the Svelte file, `src/lib/ui/registry.ts` (+ clientSafe call — treat it as a
security decision), `agents/ui.py` (builder), and a row here. Visual-only
restyles touch only the Svelte file and are entirely yours.

## Current tokens (starting point — evolve freely)

Accent `#5b5bd6` was a placeholder chosen by an agent, not a designer. The
type scale, radii, and dark palette are likewise first passes. `demo mode`
(`npm run dev`, no env; `/` and `/room/demo`) renders every starter component
with realistic content — use it as the living style guide.
