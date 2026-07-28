-- FreelanceOS core schema — Stage 0.
-- Postgres is the nervous system: agents consume `jobs`, write `proposed_actions`,
-- humans approve via the app, and only approved actions execute. Rooms are the
-- client-facing surface, reached by token through server routes (service role).

create extension if not exists vector;

-- ---------------------------------------------------------------------------
-- Domain tables
-- ---------------------------------------------------------------------------

create table clients (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references auth.users (id) on delete cascade,
  name text not null,
  email text,
  notes text,
  created_at timestamptz not null default now()
);

create table projects (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references auth.users (id) on delete cascade,
  client_id uuid references clients (id) on delete set null,
  name text not null,
  status text not null default 'active'
    check (status in ('lead', 'proposed', 'active', 'paused', 'done', 'lost')),
  -- structured scope of work the scope sentry diffs against (Stage 3)
  sow jsonb,
  created_at timestamptz not null default now()
);

-- Anything that entered the system: forwarded email, uploaded brief, contract,
-- voice memo transcript. `extracted` holds the intake agent's structured read.
create table documents (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references auth.users (id) on delete cascade,
  client_id uuid references clients (id) on delete set null,
  project_id uuid references projects (id) on delete set null,
  kind text not null default 'email'
    check (kind in ('email', 'brief', 'contract', 'transcript', 'file', 'other')),
  source text,               -- e.g. 'forwarded-email', 'upload', 'room'
  storage_path text,         -- Supabase Storage path for the original, if any
  raw text,                  -- raw text content when small enough to inline
  extracted jsonb,           -- structured extraction, each fact with provenance
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- The event bus: jobs in, proposed actions out
-- ---------------------------------------------------------------------------

-- Work queued for Modal agents. Agents poll for 'queued', flip to 'running',
-- finish as 'done'/'failed'. Everything an agent does starts as a row here.
create table jobs (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references auth.users (id) on delete cascade,
  kind text not null,        -- e.g. 'intake.extract', 'invoice.chase', 'brief.daily'
  payload jsonb not null default '{}',
  status text not null default 'queued'
    check (status in ('queued', 'running', 'done', 'failed')),
  result jsonb,
  error text,
  created_at timestamptz not null default now(),
  started_at timestamptz,
  finished_at timestamptz
);

-- The airlock. Agents propose; nothing outward-facing happens until a human
-- flips status to 'approved'. `ui` is a generated UI tree (see src/lib/ui),
-- `payload` is what executing the action means (e.g. email to send).
create table proposed_actions (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references auth.users (id) on delete cascade,
  job_id uuid references jobs (id) on delete set null,
  client_id uuid references clients (id) on delete set null,
  project_id uuid references projects (id) on delete set null,
  kind text not null,        -- e.g. 'invoice.send', 'email.reply', 'proposal.send'
  title text not null,
  summary text,
  ui jsonb,                  -- generated UI tree rendered in the Today queue
  payload jsonb not null default '{}',
  status text not null default 'proposed'
    check (status in ('proposed', 'approved', 'dismissed', 'executed', 'failed')),
  created_at timestamptz not null default now(),
  decided_at timestamptz,
  executed_at timestamptz
);

-- ---------------------------------------------------------------------------
-- Rooms: the persistent client-facing surface
-- ---------------------------------------------------------------------------

create table rooms (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references auth.users (id) on delete cascade,
  client_id uuid references clients (id) on delete cascade,
  project_id uuid references projects (id) on delete set null,
  token text not null unique default encode(gen_random_bytes(24), 'hex'),
  title text not null,
  -- current furnishing: a generated UI tree (client-safe subset enforced at render)
  ui jsonb,
  created_at timestamptz not null default now()
);

-- Everything the client does in a room: chip picked, question answered,
-- proposal accepted, page viewed. Feeds the case file and engagement signals.
create table room_events (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references rooms (id) on delete cascade,
  kind text not null,        -- e.g. 'view', 'choice', 'answer', 'accept'
  payload jsonb not null default '{}',
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Row level security: owners see their own rows. Rooms are reached by token
-- via server routes using the service role (which bypasses RLS) — room tokens
-- are capability URLs, never exposed to Supabase client-side queries.
-- ---------------------------------------------------------------------------

alter table clients enable row level security;
alter table projects enable row level security;
alter table documents enable row level security;
alter table jobs enable row level security;
alter table proposed_actions enable row level security;
alter table rooms enable row level security;
alter table room_events enable row level security;

create policy "owners all" on clients for all
  using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "owners all" on projects for all
  using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "owners all" on documents for all
  using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "owners all" on jobs for all
  using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "owners all" on proposed_actions for all
  using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "owners all" on rooms for all
  using (auth.uid() = owner) with check (auth.uid() = owner);
create policy "owners via room" on room_events for select
  using (exists (select 1 from rooms r where r.id = room_id and r.owner = auth.uid()));

-- ---------------------------------------------------------------------------
-- Realtime: the UI subscribes to the queue and to room activity.
-- ---------------------------------------------------------------------------

alter publication supabase_realtime add table proposed_actions;
alter publication supabase_realtime add table room_events;

create index proposed_actions_queue on proposed_actions (owner, status, created_at desc);
create index jobs_queue on jobs (status, created_at);
create index room_events_by_room on room_events (room_id, created_at desc);
