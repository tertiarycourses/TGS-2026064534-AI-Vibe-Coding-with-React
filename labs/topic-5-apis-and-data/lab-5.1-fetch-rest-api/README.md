# Lab 5.1 — Fetch From a Public REST API

> **Topic 5** · ~45 min · Builds on Lab 4.5 (custom hooks)

## What you will build

An **"Our instructors"** band on the SkillForge home page whose data is pulled
live from a public REST API — `https://jsonplaceholder.typicode.com/users` —
with no API key required. You will handle the three states every network read
has (loading, error, success), cancel stale requests with `AbortController`, and
extract the whole thing into a reusable `useFetch` hook.

## Concepts you will meet

| Concept | In one line |
|---|---|
| `fetch` + `async`/`await` | The browser's built-in way to make an HTTP request and wait for the reply. |
| The three states | Every remote read is **loading**, then either **error** or **success** — model all three. |
| `response.ok` | `fetch` does **not** reject on 404/500; you must check `res.ok` yourself. |
| Async `useEffect` | Why the effect callback itself must **not** be `async`, and the two correct patterns. |
| `AbortController` | Cancels an in-flight request in the effect **cleanup**, killing race conditions. |
| Custom hook (`useFetch`) | Extracting the loading/error/data machinery so every fetch reuses it (Lab 4.5). |

> **🔬 See it isolated —** [Crypto Dash](../../../projects/crypto-dash/) is a single live-data
> screen and nothing else: loading skeletons, an error panel with **Retry**, an empty state, the
> `response.ok` check, `AbortController`, and a `useFetch` hook — every idea in this lab with no
> catalogue around it. It calls the public CoinGecko API (no key needed). Throttle your network to
> see the skeletons, then break the URL to see the error branch:
> `cd projects/crypto-dash && npm install && npm run dev`

## Before you start

You should have the Topic 4 app running (`npm run dev` inside `skillforge/`).
Copy this lab's files into your app:

```bash
cp -R labs/topic-5-apis-and-data/lab-5.1-fetch-rest-api/src/. skillforge/src/
```

That adds `src/hooks/useFetch.js` and `src/components/Instructors.jsx`. Then wire
the new section into your page by adding one import and one line to
`src/App.jsx`:

```jsx
import Instructors from './components/Instructors'
// ...then, inside the returned JSX, drop <Instructors /> below your course grid:
<Instructors />
```

---

## Step 1 — Look at the API in your browser first

Open <https://jsonplaceholder.typicode.com/users?_limit=4> directly in a browser
tab. You get a JSON array of four fake users, each with `name`, `username`,
`email`, `company.name` and more. JSONPlaceholder is a free, no-key test API —
perfect for learning the mechanics without signing up for anything.

Knowing the exact **shape** of the data before you write code is half the battle:
it tells you what to render (`user.name`, `user.company.name`) and stops you
guessing.

## Step 2 — Understand why the effect can't be `async`

The obvious thing to write is wrong:

```jsx
// ⛔ Do NOT do this
useEffect(async () => {
  const res = await fetch(url)
  setData(await res.json())
}, [])
```

An `async` function **always returns a Promise**. But React expects the effect
callback to return either nothing or a **cleanup function**. Hand it a Promise
and React can't call it as cleanup — you lose the ability to cancel, and React
warns you. The two correct patterns are:

1. Define an `async` function *inside* the effect and call it, or
2. Use a `.then()` chain.

This lab uses pattern 1 (see `useFetch.js`).

## Step 3 — Model all three states

A remote read is never just "the data". It is a tiny state machine:

```
loading ──▶ success (data)
        └─▶ error
```

`useFetch` holds all three: `data`, `loading`, `error`. `Instructors.jsx` renders
one branch per state — skeletons while loading, a red message on error, the cards
on success. Miss the error branch and a failed request shows a blank space with
no explanation, which is exactly what half-written AI code does.

## Step 4 — Check `response.ok`

This trips up almost everyone:

```js
const res = await fetch(url)
if (!res.ok) throw new Error(`Request failed with status ${res.status}`)
```

A `fetch` promise only **rejects** on a *network* failure (offline, DNS, CORS).
A 404 or 500 is a perfectly successful HTTP round-trip as far as `fetch` is
concerned — `res.ok` is `false`, but nothing throws. If you skip the `res.ok`
check, `res.json()` may parse an error page and you'll render garbage. Always
gate on `res.ok`.

## Step 5 — Cancel stale requests with `AbortController`

If `url` changed quickly (imagine a search box firing a request per keystroke),
several requests race and whichever *finishes last* wins — which may be an **old**
one. The fix ties straight back to Lab 4.2's cleanup:

```js
const controller = new AbortController()
fetch(url, { signal: controller.signal })
// ...
return () => controller.abort() // cleanup: cancel this request
```

When the effect re-runs (or the component unmounts), the cleanup aborts the
previous request. An aborted request throws `AbortError`, which we deliberately
ignore — it is not a real failure.

## Step 6 — Run it

Save and look at the page. You should see four skeleton blocks for a moment,
then four instructor cards. Open DevTools → Network, throttle to "Slow 3G", and
reload: now the skeletons are clearly visible. Then block the request (DevTools →
Network → right-click → Block request URL) and reload to see the error branch.

---

## 🎤 Vibe prompt

```text
In my Vite + React app (plain JSX, no TypeScript), create two files.

1. src/hooks/useFetch.js — a custom hook `useFetch(url)` that returns
   { data, loading, error }. Inside a useEffect keyed on [url]:
   - do NOT make the effect callback async; define an async function inside and
     call it
   - use fetch with an AbortController and pass its signal
   - check response.ok and throw on a non-ok status
   - set error only for real failures; ignore AbortError
   - abort the request in the effect cleanup function
   - only set loading false when the request was not aborted

2. src/components/Instructors.jsx — default export that calls
   useFetch('https://jsonplaceholder.typicode.com/users?_limit=4') and renders an
   "Our instructors" <section className="container">. While loading, render four
   <div className="skeleton" />. On error render <p className="error">. On success
   map the users to <article className="card"> showing name, @username, email and
   company.name. Use existing CSS classes only (container, grid, card, muted,
   error, skeleton). No new libraries.
```

## 🔍 Read what the AI wrote

- **Did it check `response.ok`?** If the code goes straight from `fetch` to
  `res.json()` with no `if (!res.ok)`, a 404 will render as success. This is the
  single most common omission.
- **Is there an error state at all?** Search the file for `error`. AI frequently
  ships `loading` + `data` and forgets the failure branch entirely.
- **Is the effect callback `async`?** `useEffect(async () => …)` is wrong — it
  returns a Promise, so the cleanup can't run. It must define an inner async
  function or use `.then`.
- **Is there a cleanup?** Look for `return () =>` inside the effect. No
  `AbortController` / abort means stale responses can overwrite fresh ones.
- **Does it swallow `AbortError`?** Cancelling on purpose should not flash a red
  error at the user. The catch must special-case `err.name === 'AbortError'`.
- **Dependency array:** `[url]` (or `[]` for a fixed URL). An empty deps array
  runs the effect once; a missing array runs it every render — an infinite loop
  of requests.

## 🧠 Why it works

**A component renders many times; a fetch should happen once.** Your component
function runs on every render. If you called `fetch` in the function body, you'd
fire a request on every keystroke and every state change. `useEffect(fn, [])`
exists precisely to run a *side effect* — something outside React's
render-the-UI job, like a network call — on a schedule you control. With an empty
dependency array it runs **once**, after the first render. Keyed on `[url]`, it
re-runs only when the URL changes.

**Why the callback can't be `async`.** React inspects what your effect returns.
Return nothing and there's no cleanup; return a function and React calls it
before the next run and on unmount. An `async` function *always* returns a
Promise, never a function, so React can't use it for cleanup — and you'd lose the
ability to cancel. The fix is mechanical: keep the effect callback synchronous
and put the `await` code in an inner `async function run() { … }` that you call.

**The two shapes, and where `loading` belongs.** Pattern 1 — an inner `async` function — reads
top-to-bottom and is what `useFetch` uses. Pattern 2 is a promise chain, worth recognising because a
lot of AI-generated code emits it:

```jsx
useEffect(() => {
  fetch(url)
    .then((res) => {
      if (!res.ok) throw new Error(`Request failed: ${res.status}`)
      return res.json()
    })
    .then(setData)
    .catch(setError)
    .finally(() => setLoading(false))   // runs on BOTH success and failure
}, [url])
```

Whichever shape you use, the `finally` is the detail worth stealing. Clearing `loading` belongs
there — or in a `finally { }` block with `async/await` — because it must run whether the request
succeeded *or* threw. The common AI bug is calling `setLoading(false)` only inside the `try` (or the
success `.then`): then a failed request leaves the spinner turning forever, hidden underneath the
error. One `finally`, and loading always ends, on every path.

**Three states, always.** The mental trap is thinking of a fetch as "get the
data". In reality there is a window where you have *no* data yet (loading) and a
branch where you'll *never* get it (error). A robust component renders something
sensible in all three: a skeleton, a message, the content. This isn't polish —
it's correctness. A UI that assumes success renders `undefined.map(...)` and
crashes the moment the network hiccups.

**`response.ok` and the nature of `fetch`.** `fetch` models "did the HTTP
conversation happen", not "did the server like your request". Getting a 404 back
*is* a completed conversation, so the promise resolves. Only a broken connection
rejects. That's why you must inspect `res.ok` (true for 200–299) and throw
yourself for the error branch to fire.

**Race conditions and cleanup.** Networks don't answer in the order you ask.
Fire request A then request B and B might return first, or A might return *after*
B and clobber the newer data. `AbortController` lets the cleanup cancel the
outgoing request the instant its effect is torn down, so only the latest request
can set state. It is the exact same discipline as clearing a timer in Lab 4.2 —
a side effect you start, you must be able to stop.

## ✅ Check your work

- [ ] The page shows four skeleton blocks, then four instructor cards.
- [ ] Throttling the network in DevTools makes the skeleton phase visible.
- [ ] Blocking the request URL shows the red "Could not load instructors" message,
      not a blank space or a crash.
- [ ] `useFetch.js` defines an inner async function — the effect callback itself
      is **not** `async`.
- [ ] The effect returns `() => controller.abort()`.
- [ ] There are no React warnings about async effects or state updates after
      unmount in the console.

## 🛠 Your turn

1. Add a **retry** button that re-runs the fetch on click. (Hint: `useFetch`
   could take a `key` you bump, or expose a `refetch` function.)
2. Point `useFetch` at a deliberately broken URL (change `users` to `userz`) and
   confirm the error branch renders the status code, then fix it.

## Common errors

| Error | Cause | Fix |
|---|---|---|
| `Warning: useEffect must not return anything besides a function` | You made the effect callback `async`. | Define an inner `async function` and call it; keep the callback synchronous. |
| Page crashes: `Cannot read properties of undefined (reading 'map')` | You rendered `data.map` before data arrived (no loading guard). | Render only when `data` exists, or start `data` as `null` and guard with `{data && …}`. |
| A 404 shows blank content, no error | You skipped the `res.ok` check, so the error branch never fired. | Add `if (!res.ok) throw new Error(...)` before `res.json()`. |
| Console: `The user aborted a request` shown as an error | You treated `AbortError` as a real failure. | In the `catch`, ignore it: `if (err.name !== 'AbortError') setError(err)`. |
| Requests fire forever / app freezes | Missing dependency array, so the effect runs every render. | Add `[]` (or `[url]`) as the second argument to `useEffect`. |
| The spinner never disappears after an error | `setLoading(false)` runs only on success (inside `try` / the success `.then`). | Clear loading in a `finally` block / `.finally()` so it runs on failure too. |
