-- Split the Bill: run this whole file once in Supabase > SQL Editor.

-- Each saved split. user_id links it to the account that saved it.
create table if not exists public.splits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  subtotal numeric(10, 2) not null check (subtotal >= 0),
  tax numeric(10, 2) not null check (tax >= 0),
  tip_percent numeric(5, 2) not null check (tip_percent >= 0),
  round_up boolean not null default false,
  people text[] not null check (cardinality(people) >= 1),
  total numeric(10, 2) not null check (total >= 0),
  share numeric(10, 2) not null check (share >= 0),
  created_at timestamptz not null default now()
);

create index if not exists splits_user_created on public.splits (user_id, created_at desc);

-- Logged-in users may use the table; the policies below limit them to their own rows.
grant select, insert, delete on public.splits to authenticated;

-- Row Level Security: each user can only see, add and delete their own splits.
alter table public.splits enable row level security;

drop policy if exists "Read own splits" on public.splits;
create policy "Read own splits" on public.splits
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Add own splits" on public.splits;
create policy "Add own splits" on public.splits
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Delete own splits" on public.splits;
create policy "Delete own splits" on public.splits
  for delete to authenticated using ((select auth.uid()) = user_id);
