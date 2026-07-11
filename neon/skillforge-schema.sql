-- SkillForge Academy — Neon database schema
-- Run this once in your Neon project: Console -> SQL Editor -> paste -> Run.
-- Used by Lab 5.2 (read), Lab 5.3 (CRUD), Lab 5.4 (auth + RLS) and Topic 6.
--
-- Prerequisites (Lab 5.2): in the Neon Console, enable **Neon Auth** and then the
-- **Data API** for this project. Enabling the Data API creates the two Postgres
-- roles this script grants to:
--
--   anonymous      -- every request that arrives WITHOUT a JWT
--   authenticated  -- every request that arrives WITH a valid Neon Auth JWT
--
-- `auth.user_id()` returns the JWT's `sub` claim as **text** (NULL when signed out).

-- ---------------------------------------------------------------------------
-- 1. courses — the public catalogue. Anyone may read it; nobody may write it
--    from the browser. Columns mirror src/data/courses.js exactly, so the
--    components you built in Topics 1-4 keep working unchanged.
-- ---------------------------------------------------------------------------
create table if not exists public.courses (
  id         bigint generated always as identity primary key,
  slug       text        not null unique,
  title      text        not null,
  category   text        not null,
  level      text        not null check (level in ('Beginner', 'Intermediate', 'Advanced')),
  price      numeric(8,2) not null check (price >= 0),
  hours      int         not null check (hours > 0),
  rating     numeric(2,1) not null default 0 check (rating between 0 and 5),
  seats      int         not null default 0 check (seats >= 0),
  summary    text        not null,
  emoji      text        not null default '📘',
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 2. enrollments — one row per (user, course).
--
--    `user_id` is TEXT, not uuid: auth.user_id() returns the JWT `sub` claim as
--    text. The default means the browser never sends a user id at all — Postgres
--    stamps it from the verified token, so it cannot be spoofed.
--
--    We deliberately do NOT add a foreign key to neon_auth.users_sync(id).
--    Neon Auth syncs users into that table *asynchronously* (usually <1s), so a
--    user who signs up and immediately enrolls could hit a foreign-key violation
--    against a row that has not landed yet.
-- ---------------------------------------------------------------------------
create table if not exists public.enrollments (
  id         bigint generated always as identity primary key,
  user_id    text        not null default auth.user_id(),
  course_id  bigint      not null references public.courses (id) on delete cascade,
  status     text        not null default 'active'
               check (status in ('active', 'completed', 'cancelled')),
  notes      text,
  created_at timestamptz not null default now(),
  unique (user_id, course_id)
);

-- Speeds up "show me my enrollments", the query the dashboard runs on every load.
create index if not exists enrollments_user_id_idx on public.enrollments (user_id);

-- ---------------------------------------------------------------------------
-- 3. GRANTs — the step that has no Supabase equivalent.
--
--    Neon's `anonymous` role starts with NO privileges at all. Row Level Security
--    can only ever *narrow* what a role may do; it can never widen it. So a table
--    with a perfect SELECT policy still returns nothing until you GRANT SELECT.
--    Forget this and every query fails with "permission denied for table".
-- ---------------------------------------------------------------------------
grant usage on schema public to anonymous, authenticated;

-- Signed-out visitors may only read.
grant select on public.courses to anonymous;

-- Signed-in users may read the catalogue and manage their own enrollments.
grant select on public.courses to authenticated;
grant select, insert, update, delete on public.enrollments to authenticated;

-- Identity columns manage their own sequences, but granting is harmless and keeps
-- you safe if you later switch a column to `serial`.
grant usage, select on all sequences in schema public to authenticated;

-- ---------------------------------------------------------------------------
-- 4. Row Level Security — the actual security boundary.
--
--    Once RLS is enabled, the default is DENY: if no policy matches, the row is
--    invisible. Privileges say "may this role touch this table at all"; policies
--    say "which rows".
-- ---------------------------------------------------------------------------
alter table public.courses enable row level security;
alter table public.enrollments enable row level security;

-- Public catalogue: readable by signed-out visitors and signed-in users alike.
drop policy if exists "courses are readable by everyone" on public.courses;
create policy "courses are readable by everyone"
  on public.courses for select
  to anonymous, authenticated
  using (true);

-- The four policies below are the whole security model for enrollments.
-- auth.user_id() is read from the signed JWT, so it cannot be forged from the
-- browser. This is why shipping the Data API URL publicly is safe.

drop policy if exists "users read their own enrollments" on public.enrollments;
create policy "users read their own enrollments"
  on public.enrollments for select
  to authenticated
  using ((select auth.user_id()) = user_id);

drop policy if exists "users create their own enrollments" on public.enrollments;
create policy "users create their own enrollments"
  on public.enrollments for insert
  to authenticated
  with check ((select auth.user_id()) = user_id);

drop policy if exists "users update their own enrollments" on public.enrollments;
create policy "users update their own enrollments"
  on public.enrollments for update
  to authenticated
  using ((select auth.user_id()) = user_id)
  with check ((select auth.user_id()) = user_id);

drop policy if exists "users delete their own enrollments" on public.enrollments;
create policy "users delete their own enrollments"
  on public.enrollments for delete
  to authenticated
  using ((select auth.user_id()) = user_id);

-- ---------------------------------------------------------------------------
-- 4b. reviews — the MINI-CAPSTONE table (Lab 6.6).
--
--     You add this table, and the feature that uses it, mostly on your own by
--     vibe-coding. It is deliberately the same shape as `enrollments` so the
--     RLS pattern you already understand carries straight over:
--       - ANYONE may READ reviews (they are public, like the catalogue).
--       - Only a SIGNED-IN user may write, and only their OWN rows.
--     `rating` is constrained to 1..5 so a bad value is rejected at the database,
--     not just in the form.
-- ---------------------------------------------------------------------------
create table if not exists public.reviews (
  id         bigint generated always as identity primary key,
  user_id    text        not null default auth.user_id(),
  course_id  bigint      not null references public.courses (id) on delete cascade,
  rating     int         not null check (rating between 1 and 5),
  body       text        not null check (length(body) between 1 and 2000),
  created_at timestamptz not null default now(),
  unique (user_id, course_id)   -- one review per user per course
);

create index if not exists reviews_course_id_idx on public.reviews (course_id);

grant select on public.reviews to anonymous, authenticated;
grant insert, update, delete on public.reviews to authenticated;

alter table public.reviews enable row level security;

drop policy if exists "reviews are readable by everyone" on public.reviews;
create policy "reviews are readable by everyone"
  on public.reviews for select
  to anonymous, authenticated
  using (true);

drop policy if exists "users write their own reviews" on public.reviews;
create policy "users write their own reviews"
  on public.reviews for insert
  to authenticated
  with check ((select auth.user_id()) = user_id);

drop policy if exists "users update their own reviews" on public.reviews;
create policy "users update their own reviews"
  on public.reviews for update
  to authenticated
  using ((select auth.user_id()) = user_id)
  with check ((select auth.user_id()) = user_id);

drop policy if exists "users delete their own reviews" on public.reviews;
create policy "users delete their own reviews"
  on public.reviews for delete
  to authenticated
  using ((select auth.user_id()) = user_id);

-- ---------------------------------------------------------------------------
-- 5. Seed the catalogue with the same six courses used in Topics 1-4.
--    `on conflict (slug) do nothing` makes this script safe to re-run.
-- ---------------------------------------------------------------------------
insert into public.courses (slug, title, category, level, price, hours, rating, seats, summary, emoji)
values
  ('react-fundamentals',       'React Fundamentals',       'Frontend', 'Beginner',     480, 16, 4.8, 12, 'Components, props and state — the three ideas the whole library is built on.', '⚛️'),
  ('mastering-react-hooks',    'Mastering React Hooks',    'Frontend', 'Intermediate', 620, 16, 4.9,  8, 'useState, useEffect, useRef, useContext, useReducer and hooks you write yourself.', '🪝'),
  ('full-stack-with-neon',     'Full Stack with Neon',     'Backend',  'Intermediate', 750, 24, 4.7, 15, 'Give your React app a real Postgres database, authentication and row-level security.', '🗄️'),
  ('vibe-coding-with-ai',      'Vibe Coding with AI',      'AI',       'Beginner',     390,  8, 5.0, 20, 'Ship real software by prompting, reading and correcting an AI coding agent.', '🤖'),
  ('react-router-in-depth',    'React Router In Depth',    'Frontend', 'Intermediate', 520, 12, 4.6, 10, 'Nested layouts, dynamic segments, search params and routes that guard themselves.', '🧭'),
  ('testing-react-apps',       'Testing React Apps',       'Quality',  'Advanced',     690, 16, 4.5,  6, 'Vitest and Testing Library: prove your components behave the way users expect.', '🧪')
on conflict (slug) do nothing;
