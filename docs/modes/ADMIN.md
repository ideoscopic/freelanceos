# Admin mode

Full-access mode for the repo owner: product direction, backend, agents,
contracts, deploys. Everything in CLAUDE.md applies unmodified.

Additional admin duties each session:

- **Triage `backend` issues.** Check `gh issue list --label backend` at
  session start. Convert accepted requests into ROADMAP items (or do them),
  comment on the issue with the outcome, close when shipped.
- **Review vocabulary PRs.** Frontend may prototype new components; admin
  reviews schema changes and is the only role that sets `clientSafe`
  (it decides what can render on public client pages — treat it as a security
  review, not a formality). Merging a vocabulary change includes updating
  `agents/ui.py` to match.
- **Own the contracts.** Migrations, `src/routes/api/**`, server loads, and
  `agents/` change only in this mode; keep demo mode working when they change.
