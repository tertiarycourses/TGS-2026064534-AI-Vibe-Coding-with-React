# Lab 6.2 — Dynamic Routes

> **Topic 6** · ~50 min · Builds on Lab 6.1

### 📖 The build so far
By the end of the last lab, SkillForge had static Home, Courses and About routes. **In this lab you add:** dynamic routing — a course detail page at `/courses/:slug`, a real 404 route, and filters that live in the URL. By the end you'll have deep-linkable SkillForge course pages.

## What you will build

A **course detail page** at `/courses/:slug` that loads one course from Neon
by its slug, plus a real **404 page** for any URL that matches nothing. Each
course card becomes a link into its detail page. You will also move the Courses
page's search and category filter **into the URL** (`/courses?category=Frontend&q=hooks`)
so a filtered view is shareable, bookmarkable, and survives a refresh.

## Concepts you will meet

| Concept | In one line |
|---|---|
| Dynamic segment `:slug` | A route path with a variable part that matches any value. |
| `useParams()` | Reads the variable part of the URL inside the page component. |
| `useNavigate()` | Navigate imperatively from code (after an action), e.g. a Back button. |
| Catch-all route `path="*"` | Matches anything no other route caught — your 404. |
| `useSearchParams()` | Read and write the `?query=string` part of the URL like state. |
| `.maybeSingle()` | Neon Data API query that returns `null` (not an error) when nothing matches. |
| URL state vs component state | Filters in the URL are shareable and back-button friendly. |

## Before you start

You need your Lab 6.1 app (multi-page, with `RootLayout` and `pages/`). Copy this
lab's snapshot over it:

```bash
cp -R labs/topic-6-react-router/lab-6.2-dynamic-routes/src/. skillforge/src/
```

This adds `pages/CourseDetailPage.jsx`, `pages/NotFoundPage.jsx` and
`hooks/useCourse.js`; it rewrites `App.jsx` (two new routes), `CourseCard.jsx`
(now a link) and `CoursesPage.jsx` (URL-driven filters).

---

## Step 1 — Add the dynamic and catch-all routes

In `src/App.jsx`, inside the layout route, add:

```jsx
<Route path="courses/:slug" element={<CourseDetailPage />} />
<Route path="*" element={<NotFoundPage />} />
```

`:slug` is a **dynamic segment** — it matches `react-fundamentals`,
`testing-react-apps`, anything. `*` is the fallback for unmatched URLs.

## Step 2 — Make the card a link

Open `src/components/CourseCard.jsx`. The whole card is now a
`<Link to={`/courses/${course.slug}`}>`. Clicking a card navigates to its detail
page — client-side, no reload.

## Step 3 — Write the one-course hook

`src/hooks/useCourse.js` fetches a single row:
`neon.from('courses').select('*').eq('slug', slug).maybeSingle()`.
`.maybeSingle()` gives you `data = null` when the slug doesn't exist, instead of
throwing — that is how you tell "loading" apart from "genuinely not found".

## Step 4 — Build the detail page

`src/pages/CourseDetailPage.jsx` reads `const { slug } = useParams()`, calls
`useCourse(slug)`, and renders four states: loading, error, **not found**
(`course === null` → a 404 message) and the course itself. The Back button uses
`useNavigate()`: `onClick={() => navigate(-1)}` goes back one entry in history.

## Step 5 — Move filters into the URL

In `src/pages/CoursesPage.jsx` the category and search are now read from
`useSearchParams()` instead of `useState`. Changing a filter calls
`setSearchParams(...)`, which updates the address bar. Reload the page — your
filter is still applied. Copy the URL to another tab — same view.

---

## 🎤 Vibe prompt

```text
In my react-router-dom v7 SkillForge app, add dynamic course pages.

1. Create src/hooks/useCourse.js exporting useCourse(slug): fetch one row with
   neon.from('courses').select('*').eq('slug', slug).maybeSingle(); return
   { course, loading, error }. Guard against setState after unmount.
2. Create src/pages/CourseDetailPage.jsx at conceptually /courses/:slug. Read
   slug with useParams(), call useCourse(slug), and render loading, error,
   not-found (course is null -> a friendly 404 with a link back to /courses),
   and the loaded course. Add a "Back" button using useNavigate() that calls
   navigate(-1).
3. Create src/pages/NotFoundPage.jsx.
4. In src/App.jsx add <Route path="courses/:slug" .../> and a catch-all
   <Route path="*" element={<NotFoundPage/>} />.
5. Make src/components/CourseCard.jsx wrap its content in
   <Link to={`/courses/${course.slug}`}>.
6. Change src/pages/CoursesPage.jsx so category + search live in the URL via
   useSearchParams (e.g. ?category=Frontend&q=hooks) instead of useState.

Default exports for components; named export for the hook. No new dependencies.
```

## 🔍 Read what the AI wrote

- **`.single()` vs `.maybeSingle()`.** AI very often reaches for `.single()`,
  which **throws** when zero rows match — so a mistyped slug becomes a scary
  error instead of a clean 404. You want `.maybeSingle()`, which returns `null`.
- **Does the detail page distinguish "loading" from "not found"?** While the
  fetch is in flight, `course` is also null. If the code renders "404" during
  loading it will flash the 404 on every visit. Check the order:
  `loading` first, then `error`, then `!course`, then the course.
- **Is the effect keyed on `slug`?** `useCourse` must refetch when the slug
  changes. If the AI leaves the dependency array `[]`, navigating from one course
  to another shows stale data. It should be `[slug]`.
- **Back button: `navigate(-1)` vs `navigate('/courses')`.** `-1` returns the
  user to wherever they actually came from (Home, search results, a share link).
  A hardcoded path is often wrong. Prefer `-1` for a Back button.
- **Did filters end up in the URL or back in `useState`?** AI defaults to
  `useState`. Verify `CoursesPage` reads `searchParams.get('category')` and calls
  `setSearchParams`, and that reloading the page keeps the filter.

## 🧠 Why it works

A **dynamic segment** is a slot. `path="courses/:slug"` matches `/courses/`
followed by anything, and captures that anything under the name `slug`. Inside
the matched component, `useParams()` returns an object of those captures:
`const { slug } = useParams()`. One route definition serves all six courses (and
any you add later) because the component reads the slug at runtime and fetches
the matching row. That is the whole point of dynamic routing: you describe the
*shape* of the URL once, not one route per record.

There are two ways to change the URL, and choosing correctly is a real skill.
`<Link>` is for **navigation the user initiates** — they see a thing and click
it. `useNavigate()` returns a `navigate` function for **navigation your code
initiates in response to something else**: an action finished, a guard failed, a
form submitted. The Back button is imperative because "go back" is a behaviour,
not a destination you can hardcode — so `navigate(-1)` walks the history stack.
Later, `EnrollButton` uses the same hook to send a signed-out user to `/login`.
Rule of thumb: if it renders as a clickable thing, use `<Link>`; if it happens
as a *consequence*, use `navigate()`.

`.maybeSingle()` is the database half of a good 404. `.select()` normally returns
an array; `.single()` demands exactly one row and errors otherwise;
`.maybeSingle()` returns the one row **or `null`** and never errors on "no
match". That distinction is what lets the detail page tell three different
situations apart — still loading, a real database error, and "this slug simply
doesn't exist" — and render a genuine 404 for the last one instead of a spinner
that never stops or a red error box. The catch-all `<Route path="*">` handles the
other kind of not-found: a URL that matched no route at all, like `/pricing`.

Finally, **why put filters in the URL instead of `useState`?** Because the URL is
shared state that outlives the component. When the category lives in `useState`,
it exists only in memory: reload and it resets, copy the link and your friend
sees the unfiltered page, hit Back and nothing happens. When it lives in the URL
via `useSearchParams`, the filtered view becomes a *place* — bookmarkable,
shareable, and the browser's Back button steps through your filter changes for
free. `useSearchParams` feels like `useState` (a value and a setter) but the
"state" is the query string, so the browser and the user can see and manipulate
it. Component state is for things nobody else needs to know (a dropdown's
open/closed); URL state is for anything worth sharing or restoring.

## ✅ Check your work

- [ ] Clicking a course card opens `/courses/<slug>` with that course's details.
- [ ] Visiting `/courses/does-not-exist` shows your "Course not found" 404, not a
      crash or an endless spinner.
- [ ] Visiting `/totally/made/up` shows the catch-all `NotFoundPage`.
- [ ] The Back button returns you to the exact page you came from.
- [ ] Filtering on `/courses` updates the URL to `?category=...&q=...`.
- [ ] Reloading a filtered `/courses` URL keeps the filter; the link works in a
      fresh tab.

## 🛠 Your turn

1. Add "Prev / Next course" links on the detail page that navigate to the
   neighbouring course by slug. (Hint: you'll need the full list; `useCourses`
   plus the current index.)
2. Add a `?sort=price` search param to `CoursesPage` and a little sort control
   that writes it. Confirm sorting is now shareable via the URL too.

## Common errors

| Error | Cause | Fix |
|---|---|---|
| Error box on a bad slug instead of a 404 | Used `.single()`, which throws on zero rows. | Use `.maybeSingle()` and render a 404 when `course` is `null`. |
| 404 flashes on every valid course for a moment | Rendered "not found" while still loading. | Check `loading` before `!course`. |
| Detail page shows the previous course after navigating | Effect dependency array is `[]`. | Depend on `[slug]` so it refetches. |
| `Cannot read properties of null (reading 'title')` | Rendered the course before the null/loading guards. | Return early for loading / error / not-found first. |
| Filter resets on refresh | Filters kept in `useState`. | Read/write them with `useSearchParams`. |

---
### ✅ SkillForge after this lab
Every course has its own `/courses/:slug` page, filters live in the URL, and unknown paths hit a real 404.
