# Lab 6.4 — Capstone: Assemble SkillForge

> **Topic 6** · ~75 min · Builds on Lab 6.3 · The capstone

### 📖 The build so far
By the end of the last lab, every major SkillForge feature existed in isolation. **In this lab you add:** the assembly — you wire routing, auth, the Neon-backed catalogue, the cart and the dashboard into one coherent app and self-grade it against a rubric. By the end you'll have a complete, working SkillForge you have graded yourself.

## What you will build

Nothing new to *invent* — this is where you **assemble** the whole thing. This
lab's `src/` is the complete, self-contained SkillForge Academy application:
every component, page, layout, context and hook, wired into one routed,
authenticated, Neon-backed app. You will run it locally against your Neon
project, run a full smoke test, and then **grade your own app** against every
concept the course taught — pointing at the exact file where each one lives. The
next and final lab (6.5) takes this app all the way to a public production
deployment on Vercel.

## Concepts you will meet

| Concept | In one line |
|---|---|
| Production build | `npm run build` bundles the app into static files in `dist/`. |
| SPA deep-link rewrite | `vercel.json` serves `index.html` for every path so refresh doesn't 404. |
| Environment variables | The two Vite `VITE_NEON_*` vars must be set wherever the app runs. |
| End-to-end smoke test | Sign up → enroll → refresh → stay logged in → sign out. |
| Self-assessment | Mapping each concept to the file that demonstrates it. |

## Before you start

You need a completed Lab 6.3 app and a **Neon** project with the schema applied,
**Neon Auth** and the **Data API** enabled, and `http://localhost:5173` added to
Neon's allowed origins. This lab's `src/` is the **entire finished application** —
you can copy it whole over `skillforge/src/` (your `index.css`, `data/courses.js`
and `lib/neon.js` are already there and are not included here because they don't
change):

```bash
cp -R labs/topic-6-react-router/lab-6.4-capstone/src/. skillforge/src/
cp labs/topic-6-react-router/lab-6.4-capstone/vercel.json skillforge/vercel.json
```

---

## The finished file map

```
src/
  main.jsx                     BrowserRouter > ThemeProvider > AuthProvider > CartProvider > App
  App.jsx                      the <Routes> map
  layouts/RootLayout.jsx       Navbar + <Outlet/> + Footer
  context/    AuthContext.jsx  ThemeContext.jsx  CartContext.jsx
  hooks/      useCourses.js  useCourse.js  useEnrollments.js
              useDebounce.js  useLocalStorage.js  useFetch.js
  components/ Navbar Hero Footer Section SearchBar CategoryFilter
              CourseGrid CourseCard CartSummary Instructors
              EnrollButton EnrollmentList AuthForm ProtectedRoute
  pages/      HomePage CoursesPage CourseDetailPage AboutPage
              LoginPage DashboardPage NotFoundPage
              dashboard/MyCoursesPage  dashboard/ProfilePage
```

`index.css`, `data/courses.js` and `lib/neon.js` live in the app already and are
unchanged. (`data/courses.js` is effectively unused now that Neon is the source
of truth, except that `CategoryFilter` still imports the `categories` list from
it — that is fine.)

---

## Ship checklist

### Step 1 — Enable Neon Auth + the Data API, then apply the schema

In the Neon Console for your project:

1. **Auth** → enable **Neon Auth**. This is what issues the JWT your app carries.
2. **Data API** → enable it. Turning it on creates the two Postgres roles the
   schema grants to: `anonymous` (requests with no JWT) and `authenticated`
   (requests carrying a valid Neon Auth JWT).
3. **SQL Editor** → New query → paste `neon/schema.sql` and Run. It creates
   `courses` (seeded with the six courses) and `enrollments`, **grants**
   privileges to the two roles, and enables **Row Level Security** with per-user
   policies. It is safe to re-run.

The GRANTs are not optional. Neon's `anonymous` role starts with *no* privileges,
and RLS can only ever narrow what a role may do — never widen it. A perfect
SELECT policy still returns nothing until `grant select` has run.

### Step 2 — Allow-list your origin

In the Neon Console → Auth settings, add `http://localhost:5173` to the
**allowed / trusted origins**. Neon Auth enforces CORS: any origin that is not on
this list fails the preflight on `/auth/get-session`, and your app appears
**permanently signed out** even with correct credentials. (You will add your
Vercel domains here in Lab 6.5.)

### Step 3 — Set env vars locally

`skillforge/.env.local`:

```
VITE_NEON_DATA_API_URL=https://ep-YOUR-ENDPOINT.us-east-1.aws.neon.tech/neondb/rest/v1
VITE_NEON_AUTH_URL=https://ep-YOUR-ENDPOINT.us-east-1.aws.neon.tech/neondb/auth
```

Both URLs are **public endpoints**, safe to ship in the bundle — they are not
credentials. What must **never** appear in a `VITE_` variable (or anywhere the
browser can see) is your Neon connection string, `DATABASE_URL`: it carries the
database password and bypasses RLS completely. Restart `npm run dev` after
editing env.

### Step 4 — Build locally

```bash
npm run build     # bundles into dist/
npm run preview   # serves dist/ so you test the real production build
```

Fix any build error before deploying. A clean `build` is the gate.

### Step 5 — Smoke test locally

1. Load `/` — the catalogue renders (that's the `anonymous` GRANT + policy at
   work; you are signed out).
2. Open a course detail page.
3. Sign up with a real email (a display **name** is required — Neon Auth is built
   on Better Auth and `signUp.email` needs `{ email, password, name }`).
4. Sign in. The Navbar now shows **Dashboard** and **Sign out**.
5. Open a course, click **Enroll now**. It appears under `/dashboard/my-courses`.
6. On `/dashboard/my-courses`, **refresh**. You stay signed in and on the page.
7. Mark the enrollment complete, then remove it. Both persist across refresh.
8. Sign out. `/dashboard` now redirects to `/login`, and the catalogue on `/`
   still renders — but enrollments do not.

If all eight pass, your app is assembled and correct. **Lab 6.5 deploys it.**

---

## 📊 Grade your own app

For each concept, open the listed file and find it. If you can point at the line
and explain it in a sentence, tick it. This is your exit rubric.

| # | Concept | Point at it in… |
|---|---|---|
| 1 | Components | any file in `components/` (e.g. `Footer.jsx`) |
| 2 | Props | `CourseCard.jsx` (`{ course }`), `SearchBar.jsx` (`{ value, onChange }`) |
| 3 | `children` / composition | `Section.jsx` (renders `{children}`), `RootLayout.jsx` |
| 4 | Lists + stable keys | `CourseGrid.jsx` (`key={course.id}`), `Instructors.jsx` |
| 5 | Conditional rendering | `HomePage.jsx` (loading/error/data), `EnrollButton.jsx` (`already`) |
| 6 | Events | `SearchBar.jsx` (`onChange`), `Navbar.jsx` (`onClick`) |
| 7 | Controlled forms | `AuthForm.jsx` (email/password `value` + `onChange`) |
| 8 | `useState` | `CoursesPage.jsx` (`query`), `AuthForm.jsx` |
| 9 | `useEffect` + cleanup | `useDebounce.js` (`clearTimeout`), `useCourse.js` (`active` flag) |
| 10 | `useRef` | *see "Your turn" — add one; the app ships without a forced ref* |
| 11 | `useContext` | `AuthContext.jsx`, `ThemeContext.jsx`, `CartContext.jsx` + their `use*` hooks |
| 12 | `useReducer` | *see "Your turn" — refactor `CartContext` to a reducer* |
| 13 | Custom hooks | `useCourses.js`, `useCourse.js`, `useEnrollments.js`, `useLocalStorage.js` |
| 14 | Fetch + loading/error state | `useCourses.js`, and every page that renders its three states |
| 15 | Neon Data API CRUD | `useEnrollments.js` (`insert` / `update` / `delete` / `select`) |
| 16 | Auth + RLS | `AuthContext.jsx` + `lib/neon.js` (client) + `neon/schema.sql` (the real boundary) |
| 17 | Routing (SPA) | `main.jsx` (`BrowserRouter`), `App.jsx` (`Routes`), `RootLayout.jsx` (`Outlet`) |
| 18 | Dynamic params | `CourseDetailPage.jsx` (`useParams`), `App.jsx` (`courses/:slug`) |
| 19 | URL state | `CoursesPage.jsx` (`useSearchParams`) |
| 20 | Protected routes | `ProtectedRoute.jsx` (`loading` gate + `Navigate`), `App.jsx` nesting |
| 21 | Imperative navigation | `EnrollButton.jsx` / `CourseDetailPage.jsx` (`useNavigate`) |

> **10 (`useRef`) and 12 (`useReducer`)** are the two your shipped app doesn't
> force you to use. Do the matching "Your turn" tasks to close the rubric.

---

## 🎤 Vibe prompt

By now you can prompt for a *whole feature* and audit it. Try one:

```text
Add a "Recommended for you" strip to the SkillForge dashboard home
(/dashboard/my-courses), above the enrollment list. It should:
- read the user's enrollments (already available via useEnrollments),
- read all courses via useCourses,
- show up to 3 courses in categories the user is enrolled in but hasn't
  enrolled in yet, each as the existing <CourseCard/>,
- render nothing if there are no recommendations,
- reuse existing components and the .grid/.card classes; add no dependencies.
Then explain which existing files you reused and why.
```

Then **read the diff before you accept it**, using the checklist below.

## 🔍 Read what the AI wrote — the ship-day audit

Run this list over any feature an AI adds to a React + Neon app. These are the
bugs this course trained you to catch:

- **Keys:** lists use a stable id as `key`, never the array index.
- **Effects:** every `useEffect` that subscribes, fetches or sets a timer has a
  **cleanup**; none uses an effect to compute a value it could derive during
  render (derived state belongs in the render body, not in state).
- **Auth guard order:** any new guard checks `loading` (the `isPending` from
  `useSession()`) **before** `!user`.
- **Links vs anchors:** internal navigation is `<Link>`/`<NavLink>`, never `<a>`.
- **`.single()` vs `.maybeSingle()`:** a "fetch one row" that can legitimately
  find nothing uses `.maybeSingle()` and handles `null`.
- **Both failure modes:** every Data API call handles the resolved-with-`error`
  case **and** the rejected-promise (network) case — `try/catch` plus a `finally`
  that always clears `loading`.
- **`name` on sign-up:** `signUp.email` passes `{ email, password, name }` — Neon
  Auth (Better Auth) rejects a sign-up with no display name.
- **State mutation:** setState uses new arrays/objects (`[...prev, x]`), never
  `prev.push(x)`.
- **Secrets:** only the two public `VITE_NEON_*` URLs reach the client; the
  `DATABASE_URL` connection string never appears in `src/` or a `VITE_` var.
- **Loading / error / empty:** every data view renders all three, not just the
  happy path.

## 🧠 Why it works — the shape of the whole app

Read `main.jsx` top to bottom and you can see the architecture in one screen.
`BrowserRouter` connects the app to the address bar. Inside it, three context
providers make cross-cutting state — theme, auth, cart — available to any
component without prop-drilling. Inside those, `<App/>` is nothing but a
`<Routes>` map: URLs to components. `RootLayout` is the frame every page shares;
its `<Outlet/>` is where the current page mounts. Pages are thin — they call a
custom hook for data (`useCourses`, `useCourse`, `useEnrollments`), render
loading/error/empty/data, and delegate the pixels to presentational components.
The hooks are the only place that talks to Neon through the one `neon` client,
and Neon's RLS is the only thing that actually enforces who can read or write
what. Every idea in the course is one of those layers, and they compose: that
composability is the point of React.

## ✅ Check your work

- [ ] `npm run build` completes with no errors; `npm run preview` serves the app.
- [ ] Neon Auth and the Data API are enabled, `neon/schema.sql` has run, and
      `localhost:5173` is an allowed origin.
- [ ] Both `VITE_NEON_*` env vars are set in `.env.local`.
- [ ] The full smoke test (sign up → enroll → refresh → stay logged in → sign
      out, signed-out visitor still sees the catalogue) passes locally.
- [ ] You can point at the file for all 21 rubric rows (after the two "Your turn"
      tasks, all 21 without asterisks).

## 🛠 Your turn — close the rubric

1. **`useRef` (row 10):** on `CoursesPage`, autofocus the search box on mount
   with a `ref` and `ref.current.focus()` in an effect. One ref, one effect,
   real payoff.
2. **`useReducer` (row 12):** refactor `CartContext` from three `useState`-style
   setters to a single `useReducer` with `ADD` / `REMOVE` / `CLEAR` actions. The
   public API (`addItem`, `removeItem`, `clear`) stays identical, so no other
   file changes — a clean demonstration of why hooks encapsulate.

## The vibe-coding retrospective

You started this course typing prompts and hoping. You finish it able to *read
the output* — which changes how you should prompt.

**How to prompt for a whole feature now.** Give the agent the four things it
can't infer: the **files it may reuse** (name them), the **data source** ("via
the existing `useEnrollments` hook"), the **states to handle** ("loading, error,
empty, data"), and the **constraints** ("no new dependencies; use `.grid`/`.card`;
default exports"). Then ask it to *explain what it reused and why* — that
explanation is your fastest audit. A vague prompt gets you a plausible-looking
feature with an index key, a missing cleanup, and a `.single()` that crashes on
empty. A specific prompt plus a read-through gets you code you'd sign your name to.

**The bugs this course taught you to catch in AI-generated React + Neon** — keep
this list; it's the difference between "the AI did it" and "I shipped it":

1. Array index used as a list `key`.
2. `useEffect` with no cleanup (subscriptions, timers, fetches on unmount).
3. `useEffect` used to compute derived state that should be plain render logic.
4. Auth guard that redirects before `loading` (`isPending`) resolves — logs users
   out on refresh.
5. `<a href>` for internal navigation instead of `<Link>` (full reload, lost state).
6. `.single()` where `.maybeSingle()` was needed (crash instead of a 404).
7. Mutating state in place (`push`, `splice`, direct assignment).
8. **Missing GRANT** — the table has a perfect RLS policy but no `grant select`,
   so every query fails "permission denied for table".
9. **Forgetting RLS is deny-by-default** — enabling RLS with no matching policy
   makes every row invisible; you must write the policy *and* the grant.
10. **CORS origins not allow-listed** in Neon — auth silently fails and the user
    looks permanently signed out.
11. **Only handling `{ data, error }`** and forgetting the promise can *reject* on
    a network error — no `try/catch`, no `finally`, so `loading` sticks forever.
12. **Omitting `name` on `signUp.email`** — Better Auth rejects the sign-up.
13. `DATABASE_URL` (the connection string) shipped to the client in a `VITE_` var,
    bypassing RLS entirely.
14. Data views with no loading / error / empty states.
15. Missing the SPA rewrite, so deep links 404 in production (fixed in Lab 6.5).

You can build the feature *and* you can prove it's right. That's vibe coding done
properly. **Now go to Lab 6.5 and ship it.**

## Common errors

| Error | Cause | Fix |
|---|---|---|
| Blank catalogue, `permission denied for table "courses"` | GRANTs never ran. | Run `neon/schema.sql` fully; confirm `grant select on public.courses to anonymous`. |
| App shows "signed out" even after signing in | Origin not allow-listed; CORS preflight on `/auth/get-session` fails. | Add `http://localhost:5173` to Neon → Auth allowed origins. |
| `Missing Neon env vars` thrown on load | No `.env.local`, or dev server not restarted. | Create `.env.local` with both `VITE_NEON_*` URLs, restart `npm run dev`. |
| Sign-up fails / rejected | `signUp.email` called without `name`. | Pass `{ email, password, name }`. |
| Enrollments never load for a signed-in user | Schema/RLS/GRANT not applied on this branch. | Re-run `neon/schema.sql`; verify the `authenticated` grants and policies exist. |
| Refresh on `/dashboard` logs you out | `ProtectedRoute` lost its `loading` gate. | Restore `if (loading) return …` before the `!user` check. |

---
### ✅ SkillForge after this lab
The full SkillForge app is assembled end-to-end and measured against a self-grading rubric.
