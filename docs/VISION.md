# Vision

**FreelanceOS is an agent with a UI, not an app with AI.** Freelance tools
make you do data entry and give you arithmetic back. We invert it: agents do
the admin — intake, proposals, invoicing, chasing, scope defense — and the
human does judgment. You never enter data; you approve outcomes.

## The three load-bearing ideas

### 1. The airlock

Everything agents want to do in the outside world (send an invoice, reply to
a client, publish a proposal) becomes a **proposed action** in a queue. The
human approves, edits, or dismisses; only approved actions execute. The
airlock is the safety model, the trust-building mechanism, and the core UX —
the home screen ("Today") is just this queue, keyboard-driven (j/k/⏎/x).

### 2. Generative UI over a fixed vocabulary

Agents don't fill templates and don't write HTML. They compose bespoke
interfaces per situation — a brief becomes an interactive scope map, a
contract a clause-by-clause review, an overdue invoice a drafted nudge with
provenance — by emitting **typed UI trees** over a hand-designed component
vocabulary (~20 components eventually). Composition is generated; the design
system is not. That's how the product is infinitely adaptive yet always calm,
minimal, coherent. Ambiguity becomes UI: agents never ask questions in chat
when choice chips can do it in one tap. Every extracted fact carries
provenance back to its source sentence.

The endgame: the whole app renders this way — even Today is composed each
morning by the briefing agent.

### 3. Rooms — the client-facing half

Each client gets **one persistent tokenized link** (no account, no login).
The agent furnishes the room per moment: an adaptive interview when the brief
is thin, creative directions to react to, a living proposal with toggleable
packages, decision cards (building a timestamped decision log), review rounds
counted against contracted revisions, a standing "needed from you" list the
agent politely chases. Everything the client does is a structured event
feeding the case file. White-labeled to the freelancer's brand — a solo
freelancer presents like an agency. The room's agent can answer client
questions within an owner-controlled autonomy dial; everything it says is
logged.

## The agent crew (target)

- **Briefing** — composes Today each morning
- **Intake** — extracts structure from anything forwarded (email address per
  user: forward a brief, contract, or angry email; it becomes a case file)
- **Proposal writer** — priced from your history and win/loss record
- **Invoice chaser** — escalating tone ladder until paid
- **Scope sentry** — diffs client asks against the SOW; drafts change orders
- **Weekly CFO** — margins, effective hourly rate per client, rate-raise drafts

## Design philosophy

Calm software. Monochrome, one accent, text-first, keyboard-first, three
fixed surfaces (Today / Work / Money) plus rooms. The wow is in what the
agents do, never in chrome.
