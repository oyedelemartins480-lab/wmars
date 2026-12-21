create table if not exists public.partner_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  role text not null,
  name text not null,
  email text not null,
  building text not null,
  link text,
  how text,
  constraint partner_messages_len check (char_length(building) <= 4000 and char_length(name) <= 200)
);
-- Locked down: no policies means the public anon key can read and write nothing.
-- Only the server route (service role key) inserts rows.
alter table public.partner_messages enable row level security;

-- Newer Supabase projects don't auto-grant table access to the API roles.
-- Only the server (service_role) may insert; anon/authenticated get nothing.
grant usage on schema public to service_role;
grant insert on table public.partner_messages to service_role;
