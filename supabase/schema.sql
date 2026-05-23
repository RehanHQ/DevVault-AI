create extension if not exists pgcrypto;

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id, name)
);

create table if not exists public.entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  title text not null,
  project_name text not null,
  description text not null,
  entry_type text not null check (entry_type in ('bug_report','fix_note','stack_trace','code_snippet','terminal_command','deployment_note')),
  severity text not null default 'medium' check (severity in ('low','medium','high','critical')),
  code_block text,
  fix_summary text,
  tags text[] not null default '{}',
  ai_summary text,
  ai_issue_type text,
  ai_suggestions text[] default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tags (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  created_at timestamptz not null default now(),
  unique(user_id, name)
);

create table if not exists public.ai_insights (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  insight_type text not null,
  title text not null,
  body text not null,
  metadata jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists public.debug_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  title text not null,
  raw_input text not null,
  probable_root_cause text,
  confidence_score numeric,
  debugging_steps text[] default '{}',
  possible_fixes text[] default '{}',
  related_entry_ids uuid[] default '{}',
  created_at timestamptz not null default now()
);

create index if not exists entries_user_created_idx on public.entries(user_id, created_at desc);
create index if not exists entries_user_severity_idx on public.entries(user_id, severity);
create index if not exists entries_tags_idx on public.entries using gin(tags);
create index if not exists debug_sessions_user_created_idx on public.debug_sessions(user_id, created_at desc);
create index if not exists ai_insights_user_created_idx on public.ai_insights(user_id, created_at desc);

alter table public.users enable row level security;
alter table public.projects enable row level security;
alter table public.entries enable row level security;
alter table public.tags enable row level security;
alter table public.ai_insights enable row level security;
alter table public.debug_sessions enable row level security;

create policy "Users can read own profile" on public.users for select using (auth.uid() = id);
create policy "Users can update own profile" on public.users for update using (auth.uid() = id);

create policy "Users manage own projects" on public.projects for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own entries" on public.entries for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own tags" on public.tags for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own insights" on public.ai_insights for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own debug sessions" on public.debug_sessions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.users (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'full_name',
    new.raw_user_meta_data ->> 'avatar_url'
  )
  on conflict (id) do update set
    email = excluded.email,
    full_name = excluded.full_name,
    avatar_url = excluded.avatar_url,
    updated_at = now();
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert or update on auth.users
for each row execute procedure public.handle_new_user();
