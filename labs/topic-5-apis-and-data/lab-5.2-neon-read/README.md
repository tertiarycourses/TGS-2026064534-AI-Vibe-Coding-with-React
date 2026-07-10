# Lab 5.2 — Read Real Data From Neon

> **Topic 5** · ~50 min · Builds on Lab 5.1

### 📖 The build so far
By the end of the last lab, SkillForge could fetch from a public API but its catalogue was still a hardcoded array. **In this lab you add:** a real database — you provision a Neon Postgres project, load the courses table and read the catalogue live from it. By the end you'll have SkillForge rendering courses straight from Postgres.

## What you will build

You will stand up a **real backend**: a free Neon project running Postgres,
seeded with the six SkillForge courses. Then you will replace the hard-coded
`courses` array from Topics 1–4 with a live database read via a new `useCourses`
hook, and render loading skeletons and an error state around it.

## Concepts you will meet

| Concept | In one line |
|---|---|
| Neon Data API | A PostgREST API auto-generated over your Postgres tables — no server code from you. |
| `{ data, error }` | `@neondatabase/neon-js` **returns** query errors, it never throws — you must check `error` every time. |
| Two public URLs | The Data API URL and Auth URL are **public** endpoints, safe to ship in the bundle. |
| `DATABASE_URL` | The connection string carries the DB password and bypasses RLS — it must **never** touch client code. |
| GRANTs vs RLS | A GRANT says a role *may touch a table at all*; a policy says *which rows* — you need both. |
| Vite env at boot | Vite reads `.env.local` **once at startup** — change it and you must restart. |

## Before you start

Have the Lab 5.1 app running. This lab creates three files: `src/lib/neon.js`
(the client), `src/hooks/useCourses.js` (the read), and it replaces
`src/App.jsx`. It also depends on `neon/schema.sql`, which already exists in the
repo and which you will run inside the Neon Console.

> `@neondatabase/neon-js` is currently **beta** (0.6.x). The API surface used in
> this course is stable, but expect the occasional rough edge and pin the version
> if you build something long-lived on it.

> The `App.jsx` in this snapshot composes your Topic 4 components with these
> conventional props: `<SearchBar value onChange />`,
> `<CategoryFilter categories active onChange />`, `<CourseGrid courses />`, and
> `<Section id title>{children}</Section>`. If yours differ, adjust the two lines
> that pass those props.

---

## Step 1 — Create a free Neon project

1. Go to <https://neon.tech>, sign in, and click **New project**.
2. Give it a name (e.g. `skillforge`), pick a region near you, and create it.
   Provisioning takes a few seconds — Neon is serverless Postgres, so there is no
   instance to wait for.

Neon gives you a real Postgres database that your React app will talk to over
HTTPS. Two features turn that database into a browser-ready backend, and you
enable them in the next step.

## Step 2 — Enable Neon Auth, then the Data API

Order matters here.

1. In the project sidebar open **Auth** and click **Enable Neon Auth**. This is
   the login system you will wire up in Lab 5.4; enabling it now creates the
   `neon_auth` schema and the machinery that `auth.user_id()` reads from.
2. Then open **Data API** and click **Enable**. This is the piece that turns your
   tables into an HTTP API. Enabling it also creates the two Postgres roles the
   whole security model is built on:
   - **`anonymous`** — every request that arrives **without** a login token.
   - **`authenticated`** — every request that arrives **with** a valid Neon Auth
     token.

`anonymous` starts with **no privileges at all** — remember that, it is the
single most common Neon gotcha and Step 5 is where it bites.

## Step 3 — Add your dev origin to the allowed origins

Neon Auth enforces **CORS**. A browser request to your Auth URL from an origin
that is not on the allow-list fails the preflight check with *"No
'Access-Control-Allow-Origin' header"* — and nothing loads.

In the Neon Console, find the **allowed origins** / **trusted origins** setting
for Auth and add:

```
http://localhost:5173
```

That is Vite's default dev origin. When you deploy in Topic 6 you will come back
and add your Vercel domain here too. Skip this and the app works right up until
the first auth call, then dies at the network layer with a CORS error that has
nothing to do with your React code.

## Step 4 — Run the schema

Open **SQL Editor → New query**, paste the entire contents of `neon/schema.sql`,
and click **Run**. This one script:

- creates the `courses` and `enrollments` tables,
- **GRANTs** `select` on `courses` to `anonymous` (this is the step with no
  Supabase equivalent — see *Why it works*),
- turns on Row Level Security and adds the policies,
- seeds the six courses.

The script uses `if not exists` / `on conflict do nothing`, so it is safe to
re-run. Verify by opening the **Tables** view: `courses` should have six rows.

## Step 5 — Copy the two URLs into `.env.local`

You need two values from the Console:

- **Data API URL** — under **Data API**, looks like
  `https://ep-xxx.<region>.aws.neon.tech/neondb/rest/v1`
- **Auth URL** — under **Auth**, looks like
  `https://ep-xxx.<region>.aws.neon.tech/neondb/auth`

From inside `skillforge/`:

```bash
cp .env.example .env.local
```

Open `.env.local` and paste your values:

```
VITE_NEON_DATA_API_URL=https://ep-xxx.us-east-1.aws.neon.tech/neondb/rest/v1
VITE_NEON_AUTH_URL=https://ep-xxx.us-east-1.aws.neon.tech/neondb/auth
```

Both are **public** endpoints and are meant to ship in the bundle. What must
**never** appear in a `VITE_` variable is your Neon **connection string**
(`DATABASE_URL`, the one with the password) — it bypasses RLS completely. More on
that below. `.env.local` is git-ignored either way.

## Step 6 — Restart the dev server (the classic gotcha)

**Stop `npm run dev` and start it again.** Vite reads environment variables
**once, at boot**. If you edit `.env.local` while the server is running, nothing
picks up the change and `neon.js` throws its "Missing Neon env vars" message.
Nine times out of ten, "it doesn't work" here is a server that wasn't restarted.

## Step 7 — Replace the local array with a live read

Copy this lab's files in:

```bash
cp -R labs/topic-5-apis-and-data/lab-5.2-neon-read/src/. skillforge/src/
```

That adds `src/lib/neon.js` and `src/hooks/useCourses.js`, and replaces
`src/App.jsx`. `useCourses.js` runs `neon.from('courses').select('*').order('id')`
and returns `{ courses, loading, error }` — the same shape your components
already expect. `App.jsx` now calls `useCourses()` instead of importing the local
array, and renders skeletons while loading and a red message on error.

Reload. The catalogue now comes from Postgres. Prove it: change a course title in
the Neon **Tables** editor (or with an `update` in the SQL Editor), reload the
app, and watch it change — no code edit.

## Step 8 — Remember Vercel needs the same vars

Your deployed site (Lab 2.2) has **no** `.env.local`. In the Vercel dashboard,
open your project → **Settings → Environment Variables** and add
`VITE_NEON_DATA_API_URL` and `VITE_NEON_AUTH_URL` with the same values, then
redeploy. (You will also add the Vercel domain to Neon's allowed origins in
Topic 6.) Forgetting the env vars is why "it works locally but the live site is
blank".

---

## 🎤 Vibe prompt

```text
In my Vite + React app (plain JSX, no TypeScript) I have src/lib/neon.js exporting
a `neon` client created with @neondatabase/neon-js. Create src/hooks/useCourses.js.
Export a hook `useCourses()` that returns { courses, loading, error }, loading true
to start. Inside a useEffect with an empty dependency array, call
`await neon.from('courses').select('*').order('id')`. Handle BOTH failure channels:
a query error arrives in the `error` field of { data, error } (neon-js does NOT
throw for those), while a network error rejects the promise. Wrap the call in
try/catch, re-throw `new Error(error.message)` when `error` is set, and clear
`loading` inside a `finally` block so the spinner always stops. Guard against
setting state after unmount with a local `active` flag cleared in the cleanup.
Then update src/App.jsx to use useCourses() instead of the local courses array,
showing six <div className="skeleton" /> while loading and a <p className="error">
if error is set. Do NOT use the DATABASE_URL / connection string anywhere in
client code. Use existing CSS classes only.
```

## 🔍 Read what the AI wrote

- **Does it check `error`?** The give-away of AI Neon code is
  `const { data } = await neon...` — it destructures `data` and ignores `error`.
  A failed query then looks like an empty table with no clue why.
- **Is there a `finally`?** A query error resolves into `error`; a **network**
  error (bad URL, offline) *rejects*. Only a `catch` plus a `finally` handles both
  — without the `finally`, one typo in `.env.local` leaves the skeleton shimmering
  forever.
- **Does it use `data`, not the whole response?** `select()` resolves to
  `{ data, error }`, not the rows directly. `setCourses(response)` puts an object
  where an array should be.
- **Empty dependency array?** The read should run once. `useEffect(fn)` with no
  array re-runs every render and hammers your database.
- **Did it leak a secret?** If the generated code (or a "make it work" suggestion)
  ever puts your `DATABASE_URL` / connection string, or any non-`VITE_` secret, in
  the browser, stop — that is a security hole (see below).
- **Loading starts `true`.** If `loading` starts `false`, the UI briefly renders
  "no courses" before the first read resolves.

## 🧠 Why it works

**What the Neon Data API actually is.** You did not write a server. Neon gave you
a Postgres database and, when you enabled the Data API, generated a
**PostgREST**-compatible REST API in front of every table.
`neon.from('courses').select('*')` is a friendly wrapper that becomes an HTTPS
request to that API, which runs a SQL `SELECT` and returns JSON. You get a real
relational database with none of the backend plumbing. Because it is PostgREST,
the query builder speaks the same dialect you will use for the rest of the topic:
`.eq()`, `.order()`, `.single()`, `.insert()`, `.update()`, `.delete()`.

**A Neon call can fail in two different ways, and you must handle both.** This is
the defining habit to build.

1. A **query error** — a bad column name, a missing GRANT, a row blocked by Row
   Level Security. Here neon-js *resolves* to `{ data: null, error: {...} }`. It
   does **not** throw, so a bare `try/catch` never fires and you must write
   `if (error) …`. Skip that check and failures are invisible: the app just shows
   nothing.
2. A **network error** — a typo in `VITE_NEON_DATA_API_URL`, DNS failure, an
   offline laptop, a blocked CORS preflight. There is no HTTP response to hang an
   `error` field on, so the promise **rejects**, exactly as `fetch` does. Now the
   opposite bug bites: your `if (error)` line never runs, `setLoading(false)` never
   runs, and the UI sits on its loading skeleton **forever**.

One code path handles both. `await` inside a `try`; turn a query error into a
thrown one with `if (error) throw new Error(error.message)`; catch everything in
one place; and put `setLoading(false)` in a `finally` block so the spinner stops
no matter which way the call died:

```js
try {
  const { data, error } = await neon.from('courses').select('*').order('id')
  if (error) throw new Error(error.message)   // query error -> same channel
  setCourses(data)
  setError(null)
} catch (err) {                                // network error lands here too
  setError(err.message)
} finally {
  setLoading(false)                            // always runs
}
```

Most AI-generated Neon code handles channel 1 and forgets channel 2 — and channel
2 is exactly what your classmate hits when they mistype one character in
`.env.local`.

**Why shipping the two URLs is safe.** It feels wrong to put a URL to your
database in code anyone can read. But both the Data API URL and the Auth URL are
**public endpoints**. They only say "here is the door". What you are actually
allowed to do once you reach that door is decided entirely on the server by GRANTs
and Row Level Security. The one thing that must **never** leave the server is your
Neon **connection string** (`DATABASE_URL`): it carries the database password,
connects as a superuser-like role, and **bypasses RLS completely**. Put it in a
`VITE_` variable and Vite bakes it into the public bundle, handing every visitor
the keys to the whole database. The rule is simple: the browser gets the two
public URLs and nothing else.

**GRANTs vs RLS — the step with no Supabase equivalent.** Neon's `anonymous` role
starts with **zero privileges**. There are two independent gates in front of every
row:

- A **GRANT** answers *"may this role touch this table at all?"* —
  `grant select on public.courses to anonymous;`
- A **policy** answers *"which rows may it see?"* —
  `create policy ... for select to anonymous using (true);`

RLS can only ever *narrow* what a GRANT allows; it can never widen it. So a table
with a flawless SELECT policy still returns **`permission denied for table
courses`** until you also `GRANT SELECT`. And a table with a GRANT but RLS enabled
and no matching policy returns an **empty result with no error** — every row is
invisible. You need both, and `neon/schema.sql` sets both up. This is *why* the
signed-out catalogue read works: `courses` has `GRANT SELECT ... TO anonymous`
**and** a policy of `using (true)`.

**The env-at-boot rule.** Vite inlines `import.meta.env.VITE_*` values when it
starts. They are a snapshot, not a live binding. Editing `.env.local` after the
server is running changes the file but not the running process — hence the
mandatory restart, and hence the separate step to set the same vars in Vercel.

## ✅ Check your work

- [ ] Neon Auth **and** the Data API are enabled; `http://localhost:5173` is in
      the allowed origins.
- [ ] Running `neon/schema.sql` created six rows in the `courses` table.
- [ ] `.env.local` exists with both `VITE_NEON_*` URLs; the dev server was
      **restarted** afterwards.
- [ ] The catalogue renders from Neon; editing a title in the Tables editor and
      reloading shows the change.
- [ ] Loading shows skeletons; a broken URL or offline network shows the error
      message rather than a blank page.
- [ ] `useCourses.js` checks `error` from the `{ data, error }` result and clears
      `loading` in a `finally`.
- [ ] You can explain why the two URLs are safe to ship but `DATABASE_URL` is not.

## 🛠 Your turn

1. Add `.limit(3)` or `.eq('category', 'Frontend')` to the query and watch the
   catalogue change. The Data API is PostgREST, so the
   [PostgREST filter operators](https://postgrest.org/en/stable/references/api/tables_views.html)
   all work.
2. In the SQL Editor, revoke the read and watch it break, then restore it:
   `revoke select on public.courses from anonymous;` — reload and confirm you now
   get `permission denied for table courses` (a **GRANT** failure, not a policy
   one), then re-run `neon/schema.sql`.

## Common errors

| Error | Cause | Fix |
|---|---|---|
| `Missing Neon env vars` thrown at startup | `.env.local` missing, mis-named, or the server wasn't restarted. | Create `.env.local` with both `VITE_NEON_*` URLs and **restart** `npm run dev`. |
| `permission denied for table courses` | RLS/policy is fine but the role has no **GRANT**. | Run `neon/schema.sql` so `grant select on public.courses to anonymous` executes. |
| Catalogue is empty, no error shown | RLS is on but no policy matches (deny by default), or the schema wasn't run. | Confirm the `using (true)` SELECT policy exists and six rows are in the Tables view. |
| CORS preflight failure in the console | Your dev origin isn't allow-listed in Neon. | Add `http://localhost:5173` to Neon's allowed origins. |
| Works locally, live site blank | Vercel doesn't have the env vars. | Add both `VITE_NEON_*` vars in Vercel → Settings → Environment Variables, then redeploy. |
| `courses.map is not a function` | You stored the whole response instead of `data`. | Destructure `const { data, error } = await …` and set `data` (the array). |

---
### ✅ SkillForge after this lab
The SkillForge catalogue reads live from a Neon Postgres database instead of a local array.
