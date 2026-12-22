-- Esquema base ASTRUM para Supabase
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text not null,
  role text not null default 'student' check (role in ('student', 'participant', 'director')),
  house text check (house in ('Phoenix', 'Hipocampus', 'Unicornius', 'Vipera')),
  course text check (course in ('1°', '2°', '3°', '4°', '5°', '6°')),
  division text check (division in ('A', 'B', 'C', 'D')),
  birthday date,
  wand_wood text default '',
  wand_core text default '',
  companion text default '',
  avatar_url text default '',
  points integer not null default 0,
  xp integer not null default 0,
  streaks_json jsonb not null default '{}'::jsonb,
  badges_json jsonb not null default '{}'::jsonb,
  cycle_archive_json jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.audit_log (
  id bigserial primary key,
  actor_id uuid references public.profiles(id) on delete set null,
  target_user_id uuid references public.profiles(id) on delete set null,
  target_house text,
  delta_points integer not null,
  reason text not null,
  created_at timestamptz not null default now()
);
