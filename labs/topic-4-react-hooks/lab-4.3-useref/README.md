# Lab 4.3 — Escape hatches with `useRef`

> **Topic 4** · ~40 min · Builds on Lab 4.2 (persistent cart + countdown)

### 📖 The build so far
By the end of the last lab, SkillForge had a persistent cart and a countdown. **In this lab you add:** direct DOM access with `useRef` — the search box focuses on mount, a keyboard shortcut jumps to it, and an Enroll click scrolls the catalogue into view. By the end you'll have SkillForge responding with focus and scroll like a polished app.

## What you will build

You will add the small touches that make an app feel finished, all powered by one
hook doing two very different jobs. **Job one — reach into the DOM:** the search
box focuses itself when the page loads and whenever you press `/`, and a "Browse
courses ↓" button smooth-scrolls the grid into view. **Job two — remember a value
without re-rendering:** a little badge that shows how many times a component has
rendered, updating without ever *causing* a render itself.

## Concepts you will meet

| Concept | In one line |
|---|---|
| `useRef` | Returns a stable `{ current }` box that persists for the component's whole life. |
| Ref vs. state | Changing `ref.current` does **not** re-render; calling a state setter **does**. |
| DOM ref | Put `ref` on a JSX element and React fills `ref.current` with the real DOM node. |
| Imperative escape hatch | Refs let you call browser methods directly: `.focus()`, `.scrollIntoView()`. |
| `ref` as a prop (React 19) | Function components now receive `ref` like any prop — no `forwardRef` needed. |

## Before you start

You need your finished Lab 4.2 app. Copy this lab's files:

```bash
cp -r labs/topic-4-react-hooks/lab-4.3-useref/src/. skillforge/src/
npm run dev
```

This overwrites `App.jsx`, `SearchBar.jsx`, `CourseGrid.jsx` and adds a new
`RenderCounter.jsx`. `CourseCard`, `CartSummary` and `Countdown` are unchanged.

---

## Step 1 — A ref to the search input

In `App.jsx`, create a ref and hand it to `SearchBar`:

```jsx
const searchRef = useRef(null)
// ...
<SearchBar ref={searchRef} value={search} onChange={setSearch} />
```

`useRef(null)` gives you a box: `{ current: null }`. When React renders the
`<input>`, it sets `searchRef.current` to the actual DOM element.

## Step 2 — Focus on mount, and on `/`

Two effects in `App`:

```jsx
useEffect(() => {
  searchRef.current?.focus()   // element exists by the time effects run
}, [])

useEffect(() => {
  function onKeyDown(event) {
    if (event.key === '/' && document.activeElement !== searchRef.current) {
      event.preventDefault()
      searchRef.current?.focus()
    }
  }
  window.addEventListener('keydown', onKeyDown)
  return () => window.removeEventListener('keydown', onKeyDown)   // cleanup!
}, [])
```

Reload: the cursor is already in the search box. Click elsewhere, press `/`: focus
snaps back. Note the cleanup — the same discipline you learned in Lab 4.2, here for
an event listener.

## Step 3 — `SearchBar` accepts `ref` as a normal prop

Open `SearchBar.jsx`. In React 19 you simply destructure `ref` from props and put
it on the input:

```jsx
export default function SearchBar({ value, onChange, ref }) {
  return <input ref={ref} type="search" /* … */ />
}
```

No `forwardRef`. This is new and most tutorials still show the old wrapper — see
**Why it works**.

## Step 4 — Scroll the grid into view

`CourseGrid` also takes `ref` and puts it on a wrapper div that is always
rendered. In `App`, a button calls the browser's scroll method imperatively:

```jsx
function scrollToCourses() {
  gridRef.current?.scrollIntoView({ behavior: 'smooth' })
}
```

## Step 5 — A ref that is *not* a DOM node

Open `RenderCounter.jsx`. Here `useRef` holds a plain number, not an element:

```jsx
const renders = useRef(0)
renders.current += 1   // survives renders, but bumping it does NOT re-render
```

The "re-render" button uses `useState` to force renders so you can watch the count
climb — proving the difference between the two hooks.

---

## 🎤 Vibe prompt

```text
In my React 19 + Vite SkillForge app, use useRef for four things.
1) In App.jsx create searchRef and pass it to SearchBar as a `ref` prop. In
   React 19 do NOT use forwardRef — SearchBar takes ref as a normal prop and puts
   it on its <input>.
2) Focus the search input on mount via an effect with [] deps.
3) Add a global "/" keyboard shortcut that focuses the search input, in an effect
   that adds a window keydown listener and REMOVES it in cleanup. Ignore "/" if the
   input is already focused, and preventDefault so "/" isn't typed.
4) Create gridRef, pass it to CourseGrid (again ref as a normal prop, on a wrapper
   div that always renders), and a "Browse courses" button that calls
   gridRef.current.scrollIntoView({ behavior: 'smooth' }).
Also add RenderCounter.jsx: a component using useRef to count how many times it has
rendered and display the count, with a button that forces a re-render via useState.
```

## 🔍 Read what the AI wrote

- **`forwardRef` in 2024-era code.** The biggest tell that the AI is working from
  old training data: it wraps `SearchBar` in `forwardRef((props, ref) => …)`. In
  React 19 that is unnecessary — `ref` is a plain prop. The code still *works*, but
  it is legacy noise; the modern form is `function SearchBar({ ref }) {…}`.
- **Did it clean up the listener?** The `/` shortcut adds a `window` event
  listener. The effect **must** return `() => window.removeEventListener(...)`, or
  every StrictMode double-mount and every hot reload leaves another listener
  attached.
- **Reading a ref too early.** If the agent reads `searchRef.current.focus()` in
  the render body, `current` is still `null` (the DOM does not exist yet) and it
  crashes. Focus belongs in an effect, which runs *after* the DOM is committed.
- **Ref where state was needed.** If it stored the *search text* in a ref to "avoid
  re-renders," that is wrong — typing must update the screen, which needs state.
  Refs are for values the UI does **not** render.
- **Optional chaining.** Good generated code writes `searchRef.current?.focus()`.
  The `?.` guards the brief window where `current` could be `null`.

## 🧠 Why it works

`useRef` returns a single, stable object: `{ current: someValue }`. "Stable" means
React hands you the *exact same object* on every render for the life of the
component — it never gets a new identity the way a fresh `{}` literal would. You
read and write the value through `.current`. And here is the defining property:
**mutating `.current` does not trigger a re-render.** That is the opposite of state,
and it is the entire reason the hook exists. The contrast is worth a table:

| | `useState` | `useRef` |
|---|---|---|
| Read | `value` | `ref.current` |
| Change | `setValue(next)` | `ref.current = next` |
| Causes a re-render? | **Yes** | **No** |
| Value seen in render | The snapshot for *this* render | Always the latest `.current` |
| Use it for | Anything the UI displays | Anything the UI does *not* display |

That single difference splits refs into their two jobs. **Job one is DOM access.**
When you pass a ref to a JSX element — `<input ref={searchRef} />` — React sets
`searchRef.current` to the real DOM node after it mounts. Now you can call the
imperative browser methods React deliberately hides from you: `.focus()`,
`.scrollIntoView()`, `.play()` on a `<video>`, `.getBoundingClientRect()` to
measure. React is *declarative* — you describe what the UI should look like and let
it update the DOM. But focus, scroll, media playback and measurement have no
declarative equivalent; they are imperative actions. Refs are the sanctioned
**escape hatch** from React's declarative world into the imperative DOM. Use them
for exactly those cases, and no more.

Two rules keep DOM refs safe. First, **read and write refs in effects or event
handlers, never during render.** During render the DOM does not exist yet
(`current` is `null`) and, more subtly, React considers reading/writing refs
mid-render a violation of render purity. Focus-on-mount lives in a `useEffect([])`
precisely because effects run *after* the DOM is committed, when `current` points
at a real element. Second, guard with `?.` — there are brief moments (before mount,
after unmount) where `current` is `null`.

**Job two is a mutable box that survives renders without causing one.** The
`RenderCounter` keeps a count in `renders.current` and bumps it each render; because
writing a ref does not re-render, this is a pure side-observation — it counts
renders without perturbing them. (Incrementing a ref *during* render like this is
the one widely-accepted exception to the "no refs during render" rule, and only
because it is a diagnostic the UI logic does not depend on — never do it for real
data.) The same "survives renders, causes none" property is why the interval id in
Lab 4.2's countdown could just as well be held in a ref: you need to remember the
timer id between renders so you can clear it, but the id is not something the UI
displays, so it has no business being state.

Here is that idea as runnable code — a start/stop timer, the canonical `useRef` example:

```jsx
const [seconds, setSeconds] = useState(0)   // displayed  → state
const timerRef = useRef(null)               // interval id → ref

function start() {
  if (timerRef.current) return              // already running
  timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000)
}
function stop() {
  clearInterval(timerRef.current)
  timerRef.current = null
}
```

Notice the split. The *displayed* number is `useState`, because changing it must re-render the
screen. The *interval id* is `useRef`, because you only need to remember it long enough to clear it
later — the UI never shows it. Why not a plain `let timerId` variable? Because a function component
re-runs top to bottom on every render, so a local variable is re-created (and reset to `null`) each
time — the next render would lose the id and you could never stop the timer. A ref is the notebook
React does not erase between renders; a plain variable is a whiteboard wiped on every re-render. That
"persists across renders, but writing it causes none" pairing is exactly what a timer id — or a
previous value, or any cross-render bookkeeping — needs.

Finally, **`ref` as a prop in React 19.** For years, a function component could not
receive a `ref` — `ref` was a reserved word that React intercepted, so to forward a
ref to a child's DOM node you had to wrap the child in `forwardRef((props, ref) =>
…)`. React 19 removed that special-casing: `ref` is now an ordinary prop on
function components. You write `function SearchBar({ value, onChange, ref })` and
pass it straight through to `<input ref={ref}>`. We call this out loudly because
the vast majority of AI-generated code and online tutorials predate the change and
still reach for `forwardRef`. It is not *wrong* — `forwardRef` still works — but it
is obsolete ceremony, and recognising it is a good example of reading generated
code against the current version of the framework rather than accepting it blindly.

## ✅ Check your work

- [ ] On page load, the cursor is already in the search box.
- [ ] Clicking away and pressing `/` returns focus to search (and does not type `/`).
- [ ] "Browse courses ↓" smooth-scrolls the grid into view.
- [ ] The render badge increments when you click its "re-render" button.
- [ ] `SearchBar` uses `ref` as a plain prop — there is no `forwardRef` in the file.
- [ ] The `/`-shortcut effect returns a cleanup that removes the listener.

## 🛠 Your turn

1. Make the `Escape` key **blur** the search box and clear the query. (Hint: add
   another branch to the keydown handler and call `searchRef.current?.blur()`.)
2. Add a `previousCount` ref to `CartSummary` that remembers the cart count from
   the *last* render, and show "▲ added" or "▼ removed" based on whether the count
   went up or down. This is a value you want to remember across renders but never
   render directly — a perfect ref.

## Common errors

| Error | Cause | Fix |
|---|---|---|
| `Cannot read properties of null (reading 'focus')` | You read `ref.current` during render or before mount. | Do it in a `useEffect`, and guard with `?.`. |
| Typing `/` inserts a slash into the box | You forgot `event.preventDefault()` in the shortcut. | Call `preventDefault()` before focusing. |
| Focus jumps to search while you are typing | The shortcut fires even when the input is focused. | Skip it when `document.activeElement === searchRef.current`. |
| Multiple `/` shortcuts firing / listener leak | The keydown effect has no cleanup. | `return () => window.removeEventListener('keydown', onKeyDown)`. |
| Search box does not update as you type | You stored the query in a ref instead of state. | The query is displayed, so it must be `useState`; keep refs for the DOM node. |
| `forwardRef is not defined` | Half-migrated code mixes the old wrapper with a `ref` prop. | Delete `forwardRef`; take `ref` as a normal prop (React 19). |
| A timer can't be stopped / `clearInterval` does nothing | The interval id was kept in a plain variable, reset to `null` on every render. | Store the id in a `useRef` so it survives re-renders; clear `timerRef.current`. |

---
### ✅ SkillForge after this lab
`useRef` gives SkillForge focus-on-mount search, a keyboard shortcut and scroll-to-grid behaviour.
