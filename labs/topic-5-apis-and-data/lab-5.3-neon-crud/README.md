# Lab 5.3 — Full CRUD Against `enrollments`

> **Topic 5** · ~55 min · Builds on Lab 5.2

### 📖 The build so far
By the end of the last lab, SkillForge read its catalogue from Neon but enrollments still lived in the browser. **In this lab you add:** full CRUD — enrollments are inserted, updated and deleted directly in Neon Postgres. By the end you'll have SkillForge storing every enrollment in the database.

## What you will build

The write side of the app. A `useEnrollments` hook exposing
`{ enrollments, loading, error, enroll, updateStatus, remove, reload }` — the four
CRUD verbs against the `enrollments` table — plus an `EnrollButton` on every
course and an `EnrollmentList` where a learner marks a course completed or
deletes it.

> **Expect this lab to fail on purpose.** There is no login yet, so `auth.user_id()`
> is `NULL`, the `authenticated` insert policy does not apply, and every insert is
> **rejected**. That failure is the whole point — it is what makes Lab 5.4 (auth)
> necessary. You will see the exact error and fix it in the next lab.

## Concepts you will meet

| Concept | In one line |
|---|---|
| The four verbs | `insert` / `select` / `update` / `delete` map to Create / Read / Update / Delete. |
| `.eq()` filters | Narrow a query to specific rows; an update/delete **without** one hits every row you can touch. |
| `.select()` after a write | Ask Postgres to hand the changed row back so you can update state without refetching. |
| `.single()` / `.maybeSingle()` | Return one object instead of an array — `single` errors on 0 rows, `maybeSingle` returns `null`. |
| Error code `23505` | Postgres `unique_violation` — here it means "already enrolled"; handle it gracefully. |
| Optimistic UI | Update local state first, roll back on error — instant feel vs. the safety of a refetch. |
| The `auth.user_id()` default | The browser never sends `user_id`; Postgres stamps it from the verified token, so it can't be spoofed. |

## Before you start

Have the Lab 5.2 app reading courses from Neon. Copy this lab in:

```bash
cp -R labs/topic-5-apis-and-data/lab-5.3-neon-crud/src/. skillforge/src/
```

This adds `src/hooks/useEnrollments.js`, `src/components/EnrollButton.jsx`,
`src/components/EnrollmentList.jsx`, and updates `src/App.jsx` (each course card
now has an Enroll button, plus a "My learning" section).

---

## Step 1 — Map the four verbs

Every table operation is one of four neon-js calls:

```js
neon.from('enrollments').insert({ ... })                     // Create
neon.from('enrollments').select('*')                         // Read
neon.from('enrollments').update({ status }).eq('id', id)     // Update
neon.from('enrollments').delete().eq('id', id)               // Delete
```

Read `useEnrollments.js` and find each one. Notice that update and delete both
end in `.eq('id', id)` — that filter is not optional cosmetics, as Step 3 shows.

## Step 2 — We never send `user_id`

Look closely at the `insert` — it sends `course_id`, `status` and `notes`, but
**not** `user_id`:

```js
neon.from('enrollments')
  .insert({ course_id: courseId, status: 'active', notes })
  .select('*, courses(*)')
  .single()
```

The `enrollments.user_id` column is declared `default auth.user_id()` in the
schema. So Postgres stamps the id itself, reading it out of your verified login
token on the server. The browser cannot enroll on someone else's behalf, because
it never gets to choose the `user_id` in the first place. (Right now there is no
token, so `auth.user_id()` is `NULL` — which is exactly why Step 6 fails.)

The `.select('*, courses(*)')` is a PostgREST **embed**: it returns the new
enrollment row *joined* to its course in one request, so the "My learning" card
can show the course title and emoji without a second query.

## Step 3 — `.select()` after a write, and `.single()`

After inserting, we chain `.select().single()`:

```js
const { data, error } = await neon
  .from('enrollments')
  .insert({ course_id: courseId, status: 'active', notes })
  .select('*, courses(*)')   // give me the row(s) I just created
  .single()                  // I expect exactly one, hand it back as an object
```

Without `.select()`, an insert returns no row and you'd have to refetch to show
it. `.single()` unwraps the one-element array into an object and **errors if the
count isn't exactly one**. Use `.maybeSingle()` instead when zero rows is a valid,
non-error outcome (e.g. "is this user already enrolled?" → maybe not).

## Step 4 — The missing-filter mistake

This is a real, expensive error that AI agents make:

```js
// ⛔ NO FILTER — updates EVERY enrollment RLS lets you touch
await neon.from('enrollments').update({ status: 'cancelled' })

// ✅ one row
await neon.from('enrollments').update({ status: 'cancelled' }).eq('id', id)
```

PostgREST applies your change to **all rows the query matches**. An `update` or
`delete` with no `.eq()` (or other filter) matches everything you're permitted to
see. On a personal table RLS limits the blast radius to your own rows; on a shared
table an unfiltered `delete()` empties it. Always filter writes.

## Step 5 — Handle "already enrolled" (`23505`)

The table has `unique (user_id, course_id)` — you can't enroll in the same course
twice. Try it and Postgres returns error **code `23505`** (`unique_violation`).
The hook catches it and returns a friendly message instead of a raw error:

```js
if (error.code === '23505') {
  return { error: { message: 'You are already enrolled in this course.' } }
}
```

Reading `error.code` (not just `error.message`) lets you handle known situations
precisely.

## Step 6 — Optimistic UI vs refetch

`updateStatus` and `remove` update local state **before** the server confirms, so
the click feels instant, then roll back if the server rejects:

```js
const previous = enrollments
setEnrollments(prev => prev.map(e => e.id === id ? { ...e, status } : e)) // optimistic
const { error } = await neon.from('enrollments').update({ status }).eq('id', id)
if (error) setEnrollments(previous) // roll back
```

The trade-off: optimistic UI is snappy but you must snapshot the previous state
and restore it on failure, and your local guess can briefly disagree with the
server. The alternative — refetch after every write — is simpler and always
correct, but slower and chattier. `enroll` uses a middle path: it takes the row
back via `.select()` and appends it, no full refetch.

## Step 7 — Watch it fail (on purpose)

Click **Enroll** on any course. It fails. Open the console / the inline red
message and read it — it will be something like:

```
new row violates row-level security policy for table "enrollments"
```

There is no signed-in user, so no login token is attached, so `auth.user_id()`
returns `NULL`. The insert policy is `to authenticated with check
((select auth.user_id()) = user_id)` — it only applies to signed-in requests, and
a `NULL` id can never satisfy it. **This is correct and expected.** RLS is doing
its job: it will not let an unauthenticated browser write rows. Lab 5.4 adds
login, `auth.user_id()` becomes your real id, and this same button starts working.
Leave it failing for now.

---

## 🎤 Vibe prompt

```text
In my Vite + React app with a `neon` client (@neondatabase/neon-js) at
src/lib/neon.js, create a full CRUD layer for an `enrollments` table with columns
(id, user_id text default auth.user_id(), course_id bigint, status text, notes,
created_at) and a unique(user_id, course_id) constraint. RLS restricts rows to
auth.user_id() = user_id, and the browser must NEVER send user_id (the column
defaults to auth.user_id() on the server).

1. src/hooks/useEnrollments.js — export `useEnrollments()` returning
   { enrollments, loading, error, enroll, updateStatus, remove, reload }. Load with
   select('*, courses(*)').order('created_at', { ascending: false }). enroll(courseId,
   notes) inserts { course_id, status:'active', notes } WITHOUT user_id, chains
   .select('*, courses(*)').single(), and on error code 23505 returns a friendly
   "already enrolled" message; on success prepends the row to state. updateStatus(id,
   status) and remove(id) update/delete filtered by .eq('id', id), applying the
   change optimistically and rolling back on error. Every call must check the
   returned `error` (neon-js does NOT throw for query errors; a network error
   rejects — so use try/catch AND a finally that clears loading).

2. src/components/EnrollButton.jsx — prop { course }. Shows an "Enroll" button;
   while saving shows "Enrolling…"; on error shows the message; if already enrolled
   shows a disabled "✓ Enrolled".

3. src/components/EnrollmentList.jsx — props { enrollments, onUpdateStatus,
   onRemove }. Lists each enrollment with its embedded course title/emoji, a status
   badge, a "Mark complete" button and a "Remove" button.

Use existing CSS classes.
```

## 🔍 Read what the AI wrote

- **Do update/delete have `.eq()`?** The most dangerous omission in this lab.
  Scan for any `.update(` or `.delete(` that is not immediately filtered.
- **Does the insert avoid sending `user_id`?** The column defaults to
  `auth.user_id()` on the server. If the AI adds `user_id: someValue`, it is both
  unnecessary and — if the value is wrong — a row RLS will reject.
- **Is `error` checked after every call, with a `finally`?** As in Lab 5.2, neon-js
  returns query errors in `{ data, error }` and *rejects* on network errors. Every
  read needs a `catch` and a `finally`; every write needs an `if (error)`.
- **Is `23505` handled?** Without it, enrolling twice throws a scary raw Postgres
  message at the user instead of "already enrolled".
- **Optimistic rollback present?** If it updates local state but never restores it
  on error, a rejected write leaves the UI showing a change that didn't happen.

## 🧠 Why it works

**CRUD is four calls.** Almost everything an app does to data is Create, Read,
Update or Delete, and neon-js gives you exactly one method per verb: `insert`,
`select`, `update`, `delete`. Once you see that mapping, a data layer stops being
mysterious — it's four small functions, each one query.

**Filters decide the blast radius.** PostgREST doesn't operate on "the row you
meant"; it operates on "every row the query matches". `select()` with no filter
reads everything; that's usually fine. But `update()` and `delete()` with no
filter *write* to everything, and there's no undo. `.eq('id', id)` narrows the
match to one row. Treat an unfiltered write as a bug every single time. RLS is a
backstop — it caps the damage to rows you own — but you should never rely on it to
save you from a missing `WHERE`.

**Getting the row back.** A bare `insert` or `update` returns no data, so your UI
wouldn't know the new row's id or server-filled defaults (`created_at`, and the
stamped `user_id`). Chaining `.select()` asks Postgres to return the affected rows;
`.single()` says "there's exactly one, give me the object". This lets you update
local state from the authoritative server copy without a second round-trip. Reach
for `.maybeSingle()` when "no row" is a legitimate answer rather than an error.

**The `user_id` default is the security hinge.** Because `user_id` defaults to
`auth.user_id()`, the browser has no say in whose row it creates — Postgres stamps
the id from the verified token. This is why the client code never sends a user id
and never filters reads by one: the RLS policy `auth.user_id() = user_id` removes
every foreign row *before* it is sent, so `select('*, courses(*)')` with no
`.eq('user_id', …)` still returns only your enrollments. Server-side identity, not
client-side filtering, is what keeps users apart.

**Optimistic UI, honestly.** Users perceive an app as fast when it reacts the
instant they click. Optimistic updates deliver that by changing local state
immediately and only talking to the server in the background. The price is
correctness work: you must snapshot the previous state and roll back if the server
says no, because for a moment your UI is *predicting* the outcome rather than
reporting it. The simpler, slower alternative is to `await` the write and then
refetch — always correct, never out of sync, but every action has a visible pause.
Knowing which to reach for is an engineering judgement, not a default.

**Why it fails right now.** The `enrollments` insert policy admits a row only when
`(select auth.user_id()) = user_id`, and it applies only `to authenticated`.
`auth.user_id()` reads the user id out of the request's login token. With nobody
logged in there is no token, so `auth.user_id()` is `NULL`, so no row you send can
satisfy the policy, so every insert is refused. This is not a bug in your code —
it's the security model working exactly as designed, and it's the precise gap Lab
5.4 fills.

## ✅ Check your work

- [ ] `useEnrollments.js` has `insert`, `select`, `update`, `delete`, and both the
      update and delete are filtered with `.eq('id', id)`.
- [ ] The `insert` does **not** send `user_id`.
- [ ] Every Neon call checks the returned `error`; the read has a `finally`.
- [ ] Clicking **Enroll** while signed out shows the RLS rejection message (this is
      the expected, deliberate failure).
- [ ] `23505` is handled as a friendly "already enrolled" message.
- [ ] You can explain the difference between optimistic UI and refetch-after-write.

## 🛠 Your turn

1. The read already uses the embed `select('*, courses(*)')`. Narrow it to just
   the fields the card needs — `select('*, courses(title, emoji)')` — and read
   `enrollment.courses.title`. This is a foreign-key join done in one request.
2. Add a `notes` textarea to `EnrollButton` and pass its value to
   `enroll(courseId, notes)`. Confirm the note is stored (you'll be able to see it
   after Lab 5.4).

## Common errors

| Error | Cause | Fix |
|---|---|---|
| `new row violates row-level security policy for table "enrollments"` on insert | No login token, so `auth.user_id()` is `NULL` (**expected in this lab**). | Nothing yet — Lab 5.4 adds login and this resolves. |
| `permission denied for table enrollments` | The `authenticated` role has no GRANT, or the schema wasn't fully run. | Re-run `neon/schema.sql` so the `grant ... on public.enrollments to authenticated` executes. |
| An update changed **every** row | `update()`/`delete()` with no `.eq()` filter. | Always filter writes: `.eq('id', id)`. |
| Enrolling twice throws a raw Postgres error | You didn't handle `23505` (unique violation). | Catch `error.code === '23505'` and return a friendly message. |
| `JSON object requested, multiple (or no) rows returned` | `.single()` when the result wasn't exactly one row. | Use `.maybeSingle()` when zero rows is valid, or fix the filter. |

---
### ✅ SkillForge after this lab
Enrollments are created, updated and deleted in Neon — SkillForge’s cart is now database-backed.
