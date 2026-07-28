# agents/

The Modal side of FreelanceOS: background agents that consume `jobs`, think
with OpenRouter, and write `proposed_actions` — never side effects. The airlock
rule for this package: **nothing here sends email, messages a client, or
mutates a room without an approved proposed_action row behind it.**

## Layout

- `app.py` — the Modal app: `consume_jobs` poller + `daily_brief` cron
- `gateway.py` — OpenRouter, tier-based (`fast` / `frontier`)
- `db.py` — Supabase service-role client
- `ui.py` — builders for generative UI trees (mirror of `src/lib/ui/schema.ts`)

## Setup

```bash
cd agents
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
modal setup                       # once, authenticates your machine
modal secret create freelanceos \
  SUPABASE_URL=... \
  SUPABASE_SERVICE_ROLE_KEY=... \
  OPENROUTER_API_KEY=...
```

## Run

```bash
modal run app.py::daily_brief     # queue a brief job now
modal run app.py::consume_jobs    # process the queue once
modal deploy app.py               # deploy with schedules live
```
