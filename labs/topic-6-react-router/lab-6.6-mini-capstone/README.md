# Lab 6.6 — Mini-Capstone: Add Course Reviews & Ratings

> **Topic 6** · ~60 min · Builds on Lab 6.5

### 📖 The build so far
By the end of the last lab, the full-stack SkillForge was live in production on Vercel + Neon, with a Postgres catalogue, enrollments and Neon Auth. **In this lab you add:** an entire feature of your own — course reviews and ratings, driven mostly by *you* vibe-prompting, with an RLS-secured `reviews` table, a `useReviews` hook, a star rating, a gated review form, a reviews list and a **derived** average — then a redeploy. By the end you'll have SkillForge showing real user reviews in production.

## The brief

Ship a **Course Reviews & Ratings** feature into the live SkillForge app. When you are done,
any visitor can read reviews on a course detail page and see its average star rating, and any
**signed-in** user can post exactly one review (1–5 stars + text), edit it, or delete it.
Concretely, you will build:

- **A `reviews` table on Neon** with Row-Level Security:
  - **public read** — anyone (even signed-out) may `SELECT` reviews, like the catalogue;
  - **owner-only writes** — only the signed-in owner may `INSERT`/`UPDATE`/`DELETE` their row;
  - **one review per user per course** — a `unique (user_id, course_id)` constraint;
  - **rating 1–5** enforced at the database with a `check (rating between 1 and 5)`.
- **A `useReviews(courseId)` custom hook** that loads a course's reviews, exposes the signed-in
  user's own review, and offers `submit`/`remove` — the same data-layer shape as `useEnrollments`.
- **A `StarRating` component** that is read-only when given only a `value`, and interactive
  (keyboard-accessible `<button>`s) when also given `onChange`.
- **A `ReviewForm`** that only signed-in users see — a controlled form seeded from any existing
  review so it does double duty for *write* and *edit*.
- **A `ReviewList`** that renders the reviews and shows a Delete button only on the owner's rows.
- **A DERIVED average rating** shown on the course detail page — computed from the reviews array
  at render, never stored on the course row.
- **A redeploy** so the feature is live in production, not just on your laptop.

A **model answer** lives in this lab's `src/` (and `schema-reviews.sql`). Build it yourself
first; only open those files to compare or when you are truly stuck.

## Why this is the real test

Every earlier lab handed you steps. This one does not. A reviews feature touches *everything*
the course taught — a table with RLS (Topic 5), a custom hook and derived state (Topic 4), a
controlled form with keys and conditional rendering (Topic 3), auth-gated UI and a course detail
route (Topic 6), and a production redeploy (Topic 2). Your job is the real vibe-coding loop:
**prompt, read what the AI wrote, correct it, run it.** The AI will happily write code that
*looks* right and quietly breaks RLS, forgets to check `error`, or stores an average that drifts.
Catching that is the skill this whole course has been building toward.

## 🎤 Starter vibe prompts

Use these as starting points — then read, run, and correct. They deliberately name the traps.

**1 — The schema (run in the Neon SQL editor):**

```text
Write Postgres DDL for a `reviews` table for my Neon app. Columns: id (identity PK),
user_id text NOT NULL DEFAULT auth.user_id(), course_id bigint NOT NULL referencing
courses(id) ON DELETE CASCADE, rating int NOT NULL CHECK (rating between 1 and 5),
body text NOT NULL CHECK (length between 1 and 2000), created_at timestamptz default now().
Add `unique (user_id, course_id)` so a user can review a course only once. Then: GRANT
select to anonymous+authenticated and insert/update/delete to authenticated; ENABLE ROW
LEVEL SECURITY; add policies — SELECT using (true) for everyone, and INSERT/UPDATE/DELETE
scoped with auth.user_id() = user_id. Security must be enforced by RLS, NOT by client code.
Never trust the client to send a correct user_id — it defaults from auth.user_id().
```

**2 — The `useReviews(courseId)` hook:**

```text
Write a React hook useReviews(courseId) using my neon client (same style as
useEnrollments). It loads reviews for that course ordered by created_at desc, exposes
loading and error, and a `myReview` = the current auth user's own review or null.
Provide submit({rating, body}) that UPDATES my existing review if I have one else INSERTS
a new one, and remove(id). IMPORTANT: check the `error` returned by every query — do not
assume success. Handle Postgres error code 23505 (unique_violation) by returning a friendly
"you already reviewed this course" message. NEVER send user_id in the insert — it defaults
from auth.user_id() on the server. Do not store an average; the page will derive it.
```

**3 — The UI components:**

```text
Build three components with my existing CSS tokens (.card, .row, .badge, buttons), 2-space
indent, single quotes, no semicolons, default exports:
- StarRating({value, onChange}): read-only stars when no onChange; when onChange is given,
  render real <button> stars (keyboard accessible), never divs with onClick.
- ReviewForm({existing, onSubmit}): a CONTROLLED form (rating + textarea) seeded from
  `existing` so it works for both write and edit; call e.preventDefault(); show any error
  the onSubmit returns; disable submit while saving or when body is empty.
- ReviewList({reviews, currentUserId, onDelete}): map with key={r.id}; show a Delete button
  ONLY on rows where r.user_id === currentUserId (UX only — RLS is the real guard).
```

**4 — Wire it into the course detail page:**

```text
In CourseDetailPage, call useReviews(course?.id). DERIVE the average rating and count from
the reviews array at render (do not store them); show them next to the title only when there
is at least one review — average must be null/hidden on zero reviews, never NaN. Show
<ReviewForm> ONLY when a user is signed in; otherwise show a "Sign in to write a review"
link. Render <ReviewList> below. After building, redeploy to Vercel and run the reviews
schema against the PRODUCTION Neon branch.
```

## 🔍 Grade your own work

Tick each box — the right-hand column names the concept it proves.

- [ ] Signed-**out** visitors can **read** reviews and see the average → *RLS public-read policy + GRANT to `anonymous`*
- [ ] Only signed-**in** users see the review form → *conditional rendering gated on auth (`user ? … : …`)*
- [ ] A user can post **only one** review per course; a second attempt is refused gracefully → *`unique` constraint + handling error `23505`*
- [ ] The form pre-fills when you already have a review and **updates** it → *controlled form seeded from `existing` (write/edit)*
- [ ] `rating` outside 1–5 is rejected even if the UI is bypassed → *`check` constraint at the database, not the form*
- [ ] The average changes the instant a review is added/removed and is **never `NaN`** on zero reviews → *derived state, computed at render*
- [ ] All data access goes through `useReviews(courseId)`, not inline queries → *custom hook / separation of concerns*
- [ ] Every mapped review has `key={r.id}` (not the array index) → *stable keys (Lab 3.3)*
- [ ] You never send `user_id` from the client anywhere → *trust the server default `auth.user_id()`, not the browser*
- [ ] A Delete button appears only on your own reviews, **and** deleting someone else's fails server-side → *RLS, not client checks, is the real guard*
- [ ] The feature works on the **live** Vercel URL, not just localhost → *the production redeploy + prod-branch schema*

## 🛠 Stretch goals

- **Sort & filter reviews** — add a control to sort by newest / highest / lowest rating (pure
  derived state over the same array).
- **Only enrolled users may review** — gate the form on an existing enrollment for that course,
  and add an RLS `with check` that verifies the enrollment server-side too.
- **Edit in place** — let the owner switch a review row into an inline edit form without leaving
  the page, reusing `ReviewForm`.
- **Rating breakdown** — show a small 5→1 star histogram derived from the reviews array.

## Common errors

| Error | Cause | Fix |
|---|---|---|
| `permission denied for table reviews` | Table created but never `GRANT`ed. | `grant select on reviews to anonymous, authenticated;` and `grant insert, update, delete … to authenticated;` |
| Reviews list is empty with **no error** | RLS is on but no `SELECT` policy exists, so every row is filtered out. | Add the `for select … using (true)` policy for `anonymous, authenticated`. |
| `duplicate key value violates unique constraint` / error code `23505` | User already reviewed this course. | Catch `23505` in `submit` and show "You have already reviewed this course" — or UPDATE the existing row instead of INSERT. |
| Average shows `NaN` or `null` on a course with no reviews | Divided by a count of `0`, or rendered the average unconditionally. | Derive `average = count ? sum/count : null` and only render it when `count > 0`. |
| Insert works locally but writes the wrong / no `user_id` | Client sent its own `user_id`, or the column has no default. | Never send `user_id`; give the column `default auth.user_id()` so Postgres stamps it from the JWT. |
| Anyone can delete anyone's review | You gated Delete only in the UI. | The `for delete … using (auth.user_id() = user_id)` policy is the real guard; the UI button is cosmetic. |
| Feature works locally but not on the live site | Redeploy skipped, or the schema never ran on the production branch. | Redeploy on Vercel **and** run `schema-reviews.sql` against the **production** Neon branch. |

---
### ✅ SkillForge after this lab
Learners can post star-rated reviews on any course and every detail page shows a derived average rating — live in production on Vercel + Neon.
