# Lab 6.5 — Deploy the Full-Stack App to Vercel + Neon

> **Topic 6** · ~60 min · Builds on Lab 6.4 · The final lab

### 📖 The build so far
By the end of the last lab, the complete SkillForge ran on your laptop against a dev database. **In this lab you add:** a production deployment — the front-end on Vercel, a production Neon branch with the schema and GRANTs, working auth, and a correct CORS allow-list. By the end you'll have the full-stack SkillForge live on the public internet.

## What you will build

You will take the assembled SkillForge app from Lab 6.4 and put it on the public
internet: a production **Vercel** deployment backed by a production **Neon**
database branch, with working auth, working deep links, and a clean security
posture. Back in Lab 2.2 you deployed a static page; this app is different — it
has a database and user accounts — so deployment now means three moving parts
staying in sync: the built front-end on Vercel, the Postgres schema on a Neon
branch, and the CORS allow-list that lets the two talk.

This is a **configuration lab**. It creates no React code — only a `vercel.json`
and a series of dashboard settings. The single `vercel.json` here is the SPA
rewrite; everything else is done in the Vercel and Neon consoles.

## Concepts you will meet

| Concept | In one line |
|---|---|
| Build-time env vars | `VITE_*` values are baked into the bundle at build; changing one needs a **redeploy**, not a restart. |
| SPA deep-link rewrite | `vercel.json` serves `index.html` for every path so `/courses/:slug` doesn't 404. |
| Neon branches | A copy-on-write clone of your database — a production branch and a preview branch from one dataset. |
| CORS allowed origins | Neon Auth only answers browsers whose origin you have allow-listed; the prod + preview domains must be added. |
| Preview vs production | Vercel builds a throwaway URL per push; point previews at a Neon branch so they never touch prod data. |
| Client guard ≠ security | The route guard is UX; RLS on Neon's server is the real boundary. |

## Before you start

You need a completed **Lab 6.4** app that runs locally: `npm run build` is clean,
the smoke test passes against your Neon project, and `vercel.json` sits at
`skillforge/vercel.json`. You also need:

- the project pushed to a **GitHub** repo,
- a **Vercel** account (free Hobby tier is enough),
- your **Neon** project from Topic 5.

Copy this lab's `vercel.json` to your app root (it is identical to Lab 6.4's — the
lab repeats it so 6.5 is self-contained):

```bash
cp labs/topic-6-react-router/lab-6.5-deploy-full-stack/vercel.json skillforge/vercel.json
```

> **Pin the beta before class.** `@neondatabase/neon-js` is a **beta** package
> (`0.6.x`). A caret range like `^0.6.2-beta` can pull a newer beta with breaking
> changes mid-course. Before a class, pin the exact version in
> `skillforge/package.json` (drop the `^`, e.g. `"@neondatabase/neon-js":
> "0.6.2-beta"`) and commit the lockfile, so every learner and the Vercel build
> resolve the same code.

---

## What Lab 2.2 did, and what is different now

In **Lab 2.2** you deployed a **static** SkillForge landing page. The whole app
was HTML, CSS and a little JS; the host had one job — serve those files. There was
no server-side anything, no database, no secrets, no per-user state. Deployment
was "upload the folder."

This app is a **full-stack** app now, and two things changed:

1. **It has a database and auth.** The front-end is still static files served by
   Vercel, but at runtime the browser talks to **Neon** — the Data API for
   `courses`/`enrollments`, and Neon Auth for sign-in. That means deployment is
   not done when the files are uploaded; the deployed origin also has to be
   *allowed to talk to Neon*, and the database it talks to has to have the schema.

2. **It has configuration that differs per environment.** Which Neon endpoints the
   app uses comes from `VITE_NEON_DATA_API_URL` and `VITE_NEON_AUTH_URL`. Locally
   those live in `.env.local`; in production they must be set in Vercel. Get them
   wrong and the app builds fine but is wired to nothing.

The SPA-rewrite lesson from Lab 2.2/2.3 still applies (Step 6). Everything else is
new because the app grew a back end.

---

## Step 1 — Confirm a production Neon branch

Open the Neon Console → your project → **Branches**. Neon gives every project a
default branch (usually `main` or `production`). A Neon **branch** is a
copy-on-write clone: it shares the parent's data instantly and only stores what
you change, so branching is cheap and fast.

Decide which branch is **production** — the one your live Vercel site will use.
Most people keep the default branch as production. Note its **Data API URL** and
**Auth URL** (Console → Data API / Auth for *that branch*); you will paste them
into Vercel in Step 5. Branch-specific endpoints matter: a URL from the wrong
branch points your live app at the wrong data.

## Step 2 — Run the schema against the production branch

A branch created **before** you ran `neon/schema.sql` does **not** have your
tables, GRANTs or policies — copy-on-write copies the data that existed at branch
time, not migrations you run later on a sibling branch. So run the migration
explicitly on production:

1. In the SQL Editor, select the **production branch** in the branch dropdown.
2. Paste `neon/schema.sql` and Run.
3. Verify it took, on this branch:

```sql
-- tables exist
select tablename from pg_tables where schemaname = 'public';
-- the anonymous read grant exists (no rows here => broken catalogue in prod)
select grantee, privilege_type from information_schema.role_table_grants
  where table_name = 'courses';
-- the RLS policies exist
select tablename, policyname from pg_policies where schemaname = 'public';
```

If `courses` has no `SELECT` grant to `anonymous`, your production catalogue will
be empty even though it works locally — because RLS narrows privileges, it never
grants them.

## Step 3 — Import the repo into Vercel

Vercel → **Add New… → Project** → import your GitHub repo.

- **Root Directory:** `skillforge` (the app is not at the repo root).
- **Framework Preset:** **Vite** (Vercel usually auto-detects it).
- **Build Command:** `npm run build`.
- **Output Directory:** `dist`.

Do **not** deploy yet — set the env vars first (Step 5), or the first build ships
an app wired to nothing.

## Step 4 — Understand the Neon–Vercel preview strategy

Every time you push a branch or open a PR, Vercel builds a **preview
deployment** at its own URL. You do **not** want previews writing to production
data (a test sign-up or a deleted enrollment on the live DB). The clean pattern:

- Point **Production** deployments at your **production Neon branch**.
- Point **Preview** deployments at a **development / preview Neon branch** (a
  copy-on-write clone), so experiments never touch real users' rows.

The **Neon–Vercel integration** (Neon Console → Integrations → Vercel) automates
this: it can create a fresh Neon branch per preview and inject its connection
details. For this lab you can keep it simple — one preview branch reused for all
previews — but set the *Preview* env vars (next step) to that branch's URLs, not
production's.

## Step 5 — Set the two env vars (Production **and** Preview)

Vercel → your project → **Settings → Environment Variables**. Add both:

| Name | Value | Environments |
|---|---|---|
| `VITE_NEON_DATA_API_URL` | production branch Data API URL | **Production** |
| `VITE_NEON_AUTH_URL` | production branch Auth URL | **Production** |
| `VITE_NEON_DATA_API_URL` | preview branch Data API URL | **Preview** |
| `VITE_NEON_AUTH_URL` | preview branch Auth URL | **Preview** |

Only ever the two **public** URLs. **Never** add `DATABASE_URL` (the connection
string with the password) as a `VITE_` variable — Vite would compile it straight
into the browser bundle, and it bypasses RLS entirely.

> **The classic gotcha — `VITE_` vars are baked in at BUILD time.** Unlike a
> Node server that reads `process.env` at runtime, Vite *inlines* every `VITE_*`
> value into the JS bundle when `npm run build` runs. So if you change one of
> these in Vercel, the already-built deployment does **not** pick it up — you must
> **redeploy** (Deployments → ⋯ → Redeploy). "I changed the env var and nothing
> happened" is almost always a missing redeploy. Restarting nothing helps;
> there is no server to restart.

Now trigger the first deploy (Deploy button, or push a commit).

## Step 6 — Add the SPA rewrite (deep links)

`vercel.json` at `skillforge/vercel.json`:

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

This is the same lesson as Lab 2.2/2.3. On a static host the only real file is
`index.html`; there is no file at `/courses/react-fundamentals` or
`/dashboard/my-courses`. Without the rewrite, clicking a `<Link>` works (React
Router handles it in memory), but **hard-refreshing or sharing a deep link asks
the server for a file that doesn't exist → a Vercel 404.** The rewrite says "for
any path, serve `index.html`", so the SPA boots and React Router shows the right
page. Commit it and redeploy.

## Step 7 — Allow-list the Vercel origins in Neon

This is the step that fails silently and wastes the most time. **Neon Auth
enforces CORS.** It only answers a browser whose page origin is on its
allow-list. Your production Vercel domain and your preview domains are **not**
`localhost`, so until you add them, auth calls fail their preflight and every
visitor on the live site looks **permanently signed out** — while it all still
works on your machine.

In Neon Console → **Auth** settings → allowed / trusted origins, add:

- `https://your-app.vercel.app` — your production domain,
- your custom domain, if any (`https://skillforge.com`),
- the **preview domain pattern**, so per-PR preview URLs work too. Vercel preview
  URLs look like `https://your-app-git-<branch>-<team>.vercel.app` (and
  `https://your-app-<hash>-<team>.vercel.app`). Add the wildcard/pattern Neon
  offers (e.g. `https://your-app-*.vercel.app`), or add specific preview origins
  as you use them.

**The exact symptom if you skip this:** open the deployed site, try to sign in,
and nothing happens; DevTools → Console shows a CORS error and DevTools → Network
shows the request to `…/auth/get-session` failing preflight with *"No
'Access-Control-Allow-Origin' header is present on the requested resource."* The
UI shows you as signed out no matter how many times you log in. Add the origin,
and it starts working immediately (no redeploy needed — this is a Neon setting,
not a build-time value).

---

## 🎤 Vibe prompt

Deployment config is a great use of an AI agent, as long as you verify it.

```text
I have a Vite + React SPA in the ./skillforge subfolder of my Git repo. It uses
client-side routing (react-router-dom v7) and talks to Neon (Data API + Neon
Auth) from the browser via two build-time env vars: VITE_NEON_DATA_API_URL and
VITE_NEON_AUTH_URL.

1. Write skillforge/vercel.json that rewrites ALL paths to /index.html so deep
   links like /courses/react-fundamentals and /dashboard/my-courses don't 404 on
   refresh. Use the vercel.json $schema.
2. List the exact Vercel project settings for this app: Root Directory,
   Framework Preset, Build Command, Output Directory.
3. List every place I must set VITE_NEON_DATA_API_URL and VITE_NEON_AUTH_URL,
   including that they are baked in at build time and require a redeploy when
   changed, and remind me which value must NEVER be exposed to the browser.
4. Remind me what non-Vercel configuration is required for Neon Auth to work
   from the deployed domain.

Do not put any secret in vercel.json or in a VITE_ variable.
```

## 🔍 Verify

No app code is generated here, so audit the *configuration* instead:

- **`vercel.json` is valid JSON** and lives at `skillforge/vercel.json` (repo
  root of the app, next to `package.json`), not the monorepo root. Run
  `npx vercel build` locally or just `cat skillforge/vercel.json | jq .` to prove
  it parses.
- **The rewrite catches everything:** `"source": "/(.*)"` → `"/index.html"`. A
  rewrite that lists only specific paths will miss the next route you add.
- **Root Directory is `skillforge`.** If the AI or the Vercel importer leaves it
  at the repo root, the build won't find `package.json` and fails.
- **Env var names are exact** (`VITE_NEON_DATA_API_URL`, `VITE_NEON_AUTH_URL`) and
  set for **both** Production and Preview. A typo builds green and runs dead.
- **No secret leaked:** `vercel.json` contains no URLs or keys, and no `VITE_`
  var holds `DATABASE_URL`. AI sometimes "helpfully" suggests adding the
  connection string — reject it.
- **CORS is called out:** the agent must remind you to allow-list the Vercel
  domains in Neon. If it forgets, the deploy "works" but auth is dead.

## 🧠 Why it works

Deploying a full-stack SPA is really three independent contracts that must agree.

**The build-time contract.** Vite is a bundler: when `npm run build` runs on
Vercel, it reads every `import.meta.env.VITE_*` reference and *substitutes the
literal value* into the output JavaScript. There is no server reading environment
variables at request time — the front-end is plain static files. This is why the
two Neon URLs are safe to expose (they are inlined into a public bundle by design,
and they are public endpoints) and why `DATABASE_URL` must never be a `VITE_` var
(it would be inlined into that same public bundle). It is also why changing an
env var in Vercel does nothing until you **redeploy**: the old value is already
frozen inside the last build's JavaScript. Runtime restarts are a server concept;
a static bundle has no runtime to restart.

**The routing contract.** The browser's address bar can hold any path, but a
static host only has the files you uploaded. React Router runs entirely in the
browser, so once the app is loaded it can render `/dashboard/my-courses` from
memory — but the *first* request for that URL (a refresh, a shared link, a
bookmark) goes to Vercel, which has no such file. The `vercel.json` rewrite makes
the host answer every path with `index.html`; the app boots, reads the real path
from `window.location`, and React Router renders the matching route. Same idea as
the GitHub Pages 404 fallback in Lab 2.3, expressed as a Vercel rewrite.

**The CORS contract.** A browser will not let page A's JavaScript read a response
from origin B unless B explicitly says "A is allowed" via CORS headers. Neon Auth
implements this as an allow-list: it returns `Access-Control-Allow-Origin` only
for origins you have registered. `localhost:5173` works in development because you
added it in Lab 6.4. Your Vercel production and preview domains are *different
origins*, so they are blocked until you add them too — and the failure is
invisible in your local testing, which is exactly why it catches people. The
Data API calls carry your JWT and are governed by RLS on the server; the
allow-list is the separate gate that decides whether the browser is even allowed
to make the auth call.

**And branches keep environments apart.** A Neon branch is a copy-on-write clone
of the database. Pointing preview deployments at a preview branch means a test
sign-up in a PR preview writes to throwaway data, while production users are
untouched. Because branching is instant and cheap, "a database per environment"
stops being expensive infrastructure and becomes a dropdown.

## ✅ Check your work

- [ ] The production site loads at your `*.vercel.app` URL and shows the course
      catalogue (anonymous read works → GRANT + policy are present on the prod
      branch).
- [ ] Opening `https://your-app.vercel.app/courses/react-fundamentals` directly
      (new tab / hard refresh) loads the page, **not** a Vercel 404.
- [ ] You can **sign up** (with a display name) and **sign in** on the live site —
      i.e. the Vercel origin is allow-listed in Neon.
- [ ] After enrolling, refreshing `/dashboard/my-courses` keeps you signed in and
      on the page.
- [ ] Signing out returns you to a signed-out state; the catalogue on `/` still
      renders but `/dashboard` redirects to `/login`.
- [ ] `grep -r "postgresql://" dist/` (after `npm run build`) prints **nothing**.

## 🛠 Your turn

1. **Prove the build-time trap.** Change `VITE_NEON_AUTH_URL` in Vercel to a
   deliberately wrong value but **don't** redeploy. Reload the site — auth still
   uses the old value (baked into the last build). Now redeploy and watch it
   break. Fix it and redeploy again. You now understand "redeploy, not restart."
2. **Set up a preview branch.** Create a Neon dev branch, install the
   Neon–Vercel integration (or set the Preview env vars manually to that branch),
   open a PR, and confirm the preview URL runs against the branch — sign up on the
   preview and check the row lands in the *branch*, not production. Remember to
   allow-list the preview origin in Neon.

## Production smoke test

Run this against the **live** URL, in order:

1. Load `/` — catalogue renders while signed out.
2. Deep-link `/courses/react-fundamentals` in a fresh tab — the detail page loads
   (rewrite works).
3. **Sign up** with a real email and a display name; **sign in**.
4. Open a course and **enroll**; it appears under `/dashboard/my-courses`.
5. On `/dashboard/my-courses`, **refresh** — you stay signed in and on the page.
6. **Sign out.**
7. As a signed-out visitor, confirm `/` still shows the catalogue (anonymous
   GRANT + policy) but you cannot see anyone's enrollments and `/dashboard`
   redirects to `/login`.

All seven passing on the deployed URL means you have shipped a full-stack React +
Neon app.

## Security review

Open the deployed site with DevTools open:

- **Network → a Data API request** (e.g. loading `/dashboard/my-courses` while
  signed in): expand it and confirm an **`Authorization: Bearer …`** header
  carries your Neon Auth JWT. That token is what `auth.user_id()` reads inside
  your RLS policies — it is why the server can trust "who is asking."
- **No connection string in the bundle.** After `npm run build`, run
  `grep -r "postgresql://" dist/` — it must return **nothing**. The browser only
  ever sees the two public `VITE_NEON_*` URLs; `DATABASE_URL` never leaves your
  server/CI.
- **The route guard is UX, not security.** `ProtectedRoute` runs in the browser,
  which is the user's machine — they can edit the JS and delete the guard. It only
  decides what the UI *shows*. The real boundary is **RLS on Neon's server**:
  those policies check `auth.user_id()` from the signed JWT (which can't be forged
  in the browser) and refuse to return or modify another user's rows no matter
  what the client does. Prove it: signed out, `/dashboard` redirects — but even if
  someone bypassed that, a Data API call for `enrollments` with no JWT hits the
  `anonymous` role, which has **no grant** on `enrollments` and **no policy**, so
  the server returns nothing. The guard makes the app pleasant; RLS makes it safe.

## Common errors

| Error | Cause | Fix |
|---|---|---|
| Live site: "signed out" forever; Console shows a CORS error on `/auth/get-session` | The Vercel origin isn't allow-listed in Neon Auth. | Add the production **and** preview domains to Neon → Auth allowed origins. No redeploy needed. |
| Changed an env var in Vercel, nothing changed | `VITE_*` vars are baked in at build time. | **Redeploy** (Deployments → ⋯ → Redeploy); a restart won't do it. |
| Deep-link refresh shows a Vercel 404 | SPA rewrite missing. | Add `vercel.json` (rewrite all → `/index.html`) at `skillforge/`, redeploy. |
| Catalogue empty in prod, fine locally | Prod Neon branch never ran the schema/GRANTs. | Run `neon/schema.sql` against the **production branch**; verify the `anonymous` SELECT grant. |
| Build fails: can't find `package.json` | Root Directory left at repo root. | Set Vercel Root Directory to `skillforge`. |
| Enroll/sign-in works in preview but writes show up in prod | Preview env vars point at the production branch. | Set Preview `VITE_NEON_*` to a **dev branch**'s URLs (Neon–Vercel integration). |
| A newer beta broke the build on Vercel | `@neondatabase/neon-js` caret range pulled a new beta. | Pin the exact version in `package.json` and commit the lockfile. |

---
### ✅ SkillForge after this lab
The full-stack SkillForge — database, auth and all — is live in production on Vercel + Neon.
