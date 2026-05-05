-- Run this in your Supabase SQL Editor to create the waitlist table

create table if not exists waitlist (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  apellido text,
  email text not null unique,
  telefono text,
  categorias text[] default '{}',
  created_at timestamptz default now()
);

-- Enable Row Level Security
alter table waitlist enable row level security;

-- Allow anonymous inserts (for the public form)
create policy "Allow public inserts" on waitlist
  for insert
  to anon
  with check (true);

-- Only authenticated users (admins) can read entries
create policy "Allow authenticated reads" on waitlist
  for select
  to authenticated
  using (true);
