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
