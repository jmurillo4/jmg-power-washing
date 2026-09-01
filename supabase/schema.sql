-- Run this in the Supabase SQL editor for your project.

create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text,
  address text not null,
  service text not null,
  notes text,
  status text not null default 'new'
);

alter table public.quote_requests enable row level security;

-- Allow anyone (including the anonymous/public API key used by the
-- website's quote form) to INSERT a new request.
create policy "Public can submit quote requests"
  on public.quote_requests
  for insert
  to anon
  with check (true);

-- Only authenticated users (i.e. the admin, signed in via Supabase Auth)
-- can read the submitted requests.
create policy "Authenticated users can view quote requests"
  on public.quote_requests
  for select
  to authenticated
  using (true);

-- Only authenticated users can update status (e.g. marking as reviewed).
create policy "Authenticated users can update quote requests"
  on public.quote_requests
  for update
  to authenticated
  using (true);
