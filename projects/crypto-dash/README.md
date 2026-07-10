# Crypto Dash

> Illustrates: fetching remote data with `useEffect` — the loading / error / success / empty states, `response.ok`, `AbortController`, derived data, and a reusable `useFetch` hook · maps to Topic 5 (Lab 5.1)

## Why this project exists

Inside a big app, a data fetch is tangled up with routing, context, forms and a
dozen other things, so you never get to *see* the fetch by itself. This project
strips everything else away: one endpoint, one hook, and the handful of traps
that make remote reads deceptively hard — a `fetch` that resolves on a 404, a
race between two in-flight requests, and the temptation to store filtered/sorted
results in state. Get these right here and they are right everywhere.

## Run it

```bash
cd projects/crypto-dash
npm install
npm run dev
```

No API key and no `.env` are required — the app falls back to the public
CoinGecko URL. To point it elsewhere, copy `.env.example` to `.env` and edit
`VITE_API_URL`.

## The concepts, and where to look

| Concept | See it in | One line |
|---|---|---|
| Custom fetch hook | `src/hooks/useFetch.js` | `useFetch(url)` → `{ data, loading, error, refetch }` |
| `res.ok` check | `src/hooks/useFetch.js` | `fetch` resolves on a 404/500 — throw yourself |
| Inner async function | `src/hooks/useFetch.js` | the `useEffect` callback must not be `async` |
| `AbortController` | `src/hooks/useFetch.js` | cancel the stale request in the effect cleanup |
| Loading state | `src/components/Spinner.jsx` | skeleton cards via the shared `.skeleton` class |
| Error state | `src/components/ErrorPanel.jsx` | message + a Retry button wired to `refetch` |
| Empty state | `src/components/EmptyState.jsx` | success, but the filter matched nothing |
| Derived data | `src/App.jsx` | filter + sort computed in render, never in state |
| Refetch vs derive | `src/components/LimitSelector.jsx` vs `SearchBar.jsx` | limit refetches; search/sort do not |
| Public env var | `src/App.jsx`, `.env.example` | `VITE_`-prefixed vars ship to the browser |

## Walkthrough

### 1. One hook owns the three states

Every remote read is in exactly one of three states at any moment: **loading**,
**error**, or **success**. `useFetch` holds all three and hands them back:

```js
export function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)

  const refetch = useCallback(() => setReloadKey((k) => k + 1), [])
  // ...
  return { data, loading, error, refetch }
}
```

`refetch` just bumps a counter that sits in the effect's dependency array, so the
Retry button can re-run the exact same request without changing the URL.

### 2. `fetch` does not throw on a 404 — so you must

```js
const res = await fetch(url, { signal: controller.signal })
if (!res.ok) {
  throw new Error(`Request failed: ${res.status} ${res.statusText}`)
}
const json = await res.json()
```

If you skip the `res.ok` check, a `429 Too Many Requests` from CoinGecko sails
straight past your `catch`, `res.json()` blows up on the error body (or hands you
an object that isn't an array), and your `.map` throws somewhere far away with a
confusing message. Checking `res.ok` turns an HTTP error into a clean error state.

### 3. The callback is not `async`; the work inside it is

```js
useEffect(() => {
  const controller = new AbortController()

  const run = async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(url, { signal: controller.signal })
      if (!res.ok) throw new Error(`Request failed: ${res.status}`)
      setData(await res.json())
    } catch (err) {
      if (err.name === 'AbortError') return
      setError(err.message)
    } finally {
      if (!controller.signal.aborted) setLoading(false)
    }
  }

  run()
  return () => controller.abort()
}, [url, reloadKey])
```

### 4. The controls: one refetches, two derive

`LimitSelector` feeds `limit` into the URL, and the URL is the effect's
dependency — so changing the limit **refetches**. `SearchBar` and `SortSelector`
only reshape data already in memory, so they **do not** refetch:

```js
const visibleCoins = coins
  .filter((coin) => matches(coin, search))
  .slice()             // copy first — sort() mutates in place
  .sort(compareBy(sortBy))
```

## 🎤 Vibe prompt

> Build a React 19 + Vite cryptocurrency dashboard called Crypto Dash. Fetch
> `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=<limit>&page=1&sparkline=false`.
> Put the fetch in a custom hook `useFetch(url)` returning `{ data, loading, error, refetch }`.
> Requirements, and do not cut these corners: (1) render all four states —
> loading skeletons, an error panel with a Retry button, the data grid, and an
> empty state when the search matches nothing; (2) check `res.ok` and throw,
> because `fetch` does not reject on a 404 or 500; (3) do NOT make the `useEffect`
> callback `async` — use an inner async function; (4) use an `AbortController`
> and abort in the cleanup, and swallow `AbortError`; (5) search and sort are
> derived in render and must NOT be stored in `useState`; changing the limit
> refetches, search and sort do not; (6) read the base URL from
> `import.meta.env.VITE_API_URL` with a fallback, and ship `.env.example`.
> Colour the 24h change green/red. No TypeScript, no UI library, no axios.

## 🔍 Read what the AI wrote

- **Is the `useEffect` callback `async`?** If it is `useEffect(async () => …)`,
  reject it — it returns a Promise where React expects a cleanup function, and
  your abort logic can never run.
- **Is there a `res.ok` check before `res.json()`?** Without it, a rate-limit
  429 is treated as success and fails later with a misleading error.
- **Does the cleanup abort the request?** Look for `return () => controller.abort()`.
  Missing it reintroduces the race condition below.
- **Is `AbortError` swallowed?** An aborted request lands in `catch`; if the code
  does `setError(err.message)` unconditionally, a normal cancel flashes a fake
  error on screen.
- **Are filtered/sorted coins in `useState`?** They should be plain `const`s
  computed in render. If the AI added `const [filtered, setFiltered] = useState`
  and a second effect to keep it in sync, that is the bug this project warns about.
- **Does `.sort()` run on a copy?** `coins.slice().sort(...)` — sorting the state
  array directly mutates it and can desync React's rendering.

## 🧠 The concept, properly explained

**The three-states model is the mental model for all remote data.** The moment
your app depends on a server, a single boolean "have the data / don't" is not
enough. At any instant the request is *loading* (in flight, no answer yet),
*errored* (it came back wrong, or the network died), or *succeeded* (you have
data). Your UI must have a branch for each, and they are mutually exclusive —
exactly one renders at a time. This project renders all three, plus a fourth the
naive version forgets: **empty**. Empty is not an error and not loading — the
request *succeeded*, there just happens to be nothing to show (here, because the
search filter matched no coin). Skip it and a working filter looks like a frozen
or broken app. Every serious data library (TanStack Query, SWR, Router loaders)
is, at heart, a nicer way to manage these same states; learning them by hand
first is why this lab exists.

**Why `fetch` resolves on a 404.** This surprises nearly everyone. `fetch`
returns a Promise that **rejects only when the request never completed** — DNS
failed, the connection dropped, the browser blocked it. If the server *answered*,
the Promise **resolves**, no matter what the answer was. A `404 Not Found`, a
`500 Internal Server Error`, a `429 Too Many Requests` — those are all successful
round trips at the HTTP level: a request went out, a response came back. From
`fetch`'s point of view nothing went wrong; the *content* of the response says it
did. That is why you must inspect `res.ok` (true only for 200–299) and `throw`
yourself. Otherwise the error status slips past your `catch`, and you try to
`.map` over an error object instead of an array.

**The race condition, and how `AbortController` fixes it.** Change the limit from
10 to 100 and immediately back to 10. Two requests are now in flight. Nothing
guarantees they come back in order — the network can deliver them however it
likes. Without cancellation you can get this:

```
t0  user picks 100  → request A (100 coins) fires
t1  user picks 10   → request B (10 coins)  fires
t2  request B returns → setData(10 coins)   ✅ correct, matches the UI
t3  request A returns → setData(100 coins)  ❌ STALE — overwrites the correct data
```

The UI now shows 100 coins while the selector says 10. The screen and the state
disagree. `AbortController` fixes this at the source: each run creates a
`controller`, passes `controller.signal` to `fetch`, and the effect's **cleanup**
calls `controller.abort()`. React runs that cleanup *before* starting the next
effect, so when request B begins, request A is aborted — request A's `fetch`
rejects with an `AbortError` and never reaches `setData`. We swallow `AbortError`
in the `catch` (`if (err.name === 'AbortError') return`) because it does not mean
"failed", it means "replaced by a newer request". A stale response can no longer
win.

**Why filtering and sorting are derived, and must not be mirrored into state.**
The search text, the sort order, and the coin list are the *inputs*; the visible
list is a pure *function* of them: `visibleCoins = sort(filter(coins))`. Anything
you can compute from existing state or props is **derived data**, and derived
data belongs in the render body as a plain `const`, never in its own `useState`.
If you store `filteredCoins` in state, you now own a second copy that has to be
kept in sync by hand — every time `coins`, `search`, or `sortBy` changes you must
remember to recompute and `set` it, usually via an extra `useEffect`. Forget one
path and the two drift apart: the list shows results for a search you already
cleared. It is also a wasted render — `setState` schedules an update to produce a
value you could have computed for free during the render you were already doing.
The rule: **only truly independent facts go in state** (the raw server data, the
current search text, the chosen limit). Everything downstream is recomputed.

## 🛠 Your turn

- **Debounce the search.** It is instant today because filtering is local. Make
  `SearchBar` wait ~300ms after the last keystroke before updating `search` — you
  will need `useEffect` + `setTimeout` and a cleanup that clears the timer. (Note
  that this changes *when* the derived value recomputes, not *where* it lives.)
- **Add a manual "Refresh" button.** The hook already returns `refetch` — surface
  a button in the header that re-pulls prices, and disable it while `loading`.
- **Add auto-refresh.** Poll every 60 seconds with `setInterval` in an effect.
  Think about the cleanup, and about not stacking requests if one is still in
  flight.

## Common errors

| Error | Cause | Fix |
|---|---|---|
| `coins.map is not a function` | A non-array (e.g. a 429/404 error body) reached `setData` | Check `res.ok` and `throw` before `res.json()`; the hook already does this |
| Data flashes then reverts to stale after fast control changes | Two requests raced; the slower, older one resolved last | Abort the in-flight request in the effect cleanup (`AbortController`) |
| A brief error flashes when you change the limit quickly | The aborted request's `AbortError` was written to `error` state | Swallow it: `if (err.name === 'AbortError') return` |
| `useEffect must not return a Promise` / cleanup never runs | The `useEffect` callback was made `async` | Keep the callback sync; put `await` in an inner `async` function you call |
| `Request failed: 429 Too Many Requests` | CoinGecko's free tier rate-limited you (a few calls per minute) | Wait a minute, then click **Retry**; the error panel is the expected UI here |
| Filter shows results for a search you already cleared | Filtered list was mirrored into `useState` and drifted | Delete that state; compute `visibleCoins` in render from `coins` + `search` |
| `import.meta.env.VITE_API_URL` is `undefined` | Var not prefixed `VITE_`, or the dev server wasn't restarted after editing `.env` | Prefix it `VITE_`; restart `npm run dev` (env is read at startup) |

### A note on `VITE_` and secrets

`VITE_API_URL` is read via `import.meta.env` and **compiled straight into the
JavaScript bundle the browser downloads** — open DevTools and you can read it.
Any `VITE_`-prefixed variable is therefore **public**. That is perfectly fine for
a public API *base URL* like CoinGecko's, which is why this project uses it. It is
never OK for a secret: an API key, a database password, a private token. Vite
deliberately refuses to expose variables *without* the `VITE_` prefix to the
client for exactly this reason. If a real key must stay secret, it belongs on a
server or serverless proxy that the browser calls — never in a `VITE_` var. This
is the same Topic 2 / Topic 5 security rule: anything shipped to the browser is
public, so treat it that way.
