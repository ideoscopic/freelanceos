"""FreelanceOS agents — the Modal app.

Two entry points prove the Stage 0 loop:
  consume_jobs  — polls the `jobs` table, dispatches by kind (every 5 min)
  daily_brief   — queues a brief job each morning (the briefing agent's slot)

Deploy:  modal deploy agents/app.py
Try it:  modal run agents/app.py::daily_brief
Secret:  `freelanceos` with SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, OPENROUTER_API_KEY
"""

import modal

app = modal.App("freelanceos-agents")

image = (
    modal.Image.debian_slim(python_version="3.12")
    .pip_install("supabase>=2.0", "httpx>=0.27")
    .add_local_python_source("db", "gateway", "ui")
)

secrets = [modal.Secret.from_name("freelanceos")]


# --------------------------------------------------------------------------
# Job handlers, dispatched by `kind`. Each takes the job payload and the
# owner id, does its work, and writes proposed_actions — never side effects.
# --------------------------------------------------------------------------


def handle_brief_daily(db, owner: str, payload: dict) -> None:
    """Stage 0 stub of the briefing agent: proves the loop end to end.

    Later stages replace this with real synthesis (overdue invoices, waiting
    replies, calendar pressure) composed via gateway.chat + ui builders.
    """
    import ui

    db.table("proposed_actions").insert(
        {
            "owner": owner,
            "kind": "brief.daily",
            "title": "Morning brief",
            "summary": "Stage 0 stub — the loop works. Replace me with real synthesis.",
            "ui": ui.stack(
                ui.text("The pipeline is alive: a Modal agent wrote this row, "
                        "Realtime carried it here, and approving it exercises the airlock.", "muted"),
                ui.action_bar(
                    ui.action("approve", "Acknowledge", kind="approve", style="primary"),
                    ui.action("dismiss", "Dismiss", kind="dismiss"),
                ),
            ),
            "payload": {},
        }
    ).execute()


HANDLERS = {
    "brief.daily": handle_brief_daily,
}


# --------------------------------------------------------------------------
# Entry points
# --------------------------------------------------------------------------


@app.function(image=image, secrets=secrets, schedule=modal.Period(minutes=5))
def consume_jobs() -> None:
    """Pull queued jobs and run them. Polling is Stage 0 plumbing — a DB
    webhook → Modal web endpoint replaces the schedule later without touching
    handlers."""
    import db as db_module

    db = db_module.client()
    jobs = (
        db.table("jobs")
        .select("*")
        .eq("status", "queued")
        .order("created_at")
        .limit(10)
        .execute()
        .data
    )
    for job in jobs:
        handler = HANDLERS.get(job["kind"])
        if handler is None:
            db.table("jobs").update(
                {"status": "failed", "error": f"no handler for kind {job['kind']!r}"}
            ).eq("id", job["id"]).execute()
            continue
        db.table("jobs").update({"status": "running", "started_at": "now()"}).eq(
            "id", job["id"]
        ).execute()
        try:
            handler(db, job["owner"], job.get("payload") or {})
            db.table("jobs").update({"status": "done", "finished_at": "now()"}).eq(
                "id", job["id"]
            ).execute()
        except Exception as exc:  # noqa: BLE001 — job errors land in the row
            db.table("jobs").update(
                {"status": "failed", "error": str(exc), "finished_at": "now()"}
            ).eq("id", job["id"]).execute()


@app.function(image=image, secrets=secrets, schedule=modal.Cron("0 5 * * *"))
def daily_brief() -> None:
    """Queue the morning brief for every user (Stage 0: single user)."""
    import db as db_module

    db = db_module.client()
    # Stage 0: one owner — whoever owns any row. Multi-user iteration later.
    owners = db.table("clients").select("owner").limit(1).execute().data
    if not owners:
        return
    db.table("jobs").insert({"owner": owners[0]["owner"], "kind": "brief.daily", "payload": {}}).execute()
