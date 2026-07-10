# Lab 4.4 — Global state with `useContext` + `useReducer`

> **Topic 4** · ~55 min · Builds on Lab 4.3 (refs, focus, scroll)

## What you will build

You will lift the two pieces of truly *global* state — the theme and the cart — out
of prop chains and into React **Context**, so any component can read them directly.
A dark/light toggle in the `Navbar` themes the whole app (and remembers your
choice). The cart moves out of `App` and into a `useReducer` with named actions
`ADD`, `REMOVE`, `CLEAR`. When you are done, `CourseCard` and `CartSummary` reach
into the cart by themselves and `App` stops passing cart props around entirely.

## Concepts you will meet

| Concept | In one line |
|---|---|
| Prop drilling | Passing a prop through components that don't use it, just to reach a deep child. |
| Context | A channel: `createContext` → `<Provider value>` → `useContext` reads it anywhere below. |
| Custom hook guard | Wrap `useContext` in a `useX()` that throws if used outside its Provider. |
| `useReducer` | State via a pure `(state, action) => newState` function you `dispatch` actions to. |
| Reducer purity | A reducer must not mutate or cause side effects — same inputs, same new state. |
| `useMemo` on provider value | Memoise the value object so consumers don't re-render needlessly. |

> **🔬 See it isolated —** two apps show the two halves of this lab on their own.
> [ShopKart](../../../projects/shopping-cart/) is built to make **prop drilling** visible first —
> follow `addToCart` down through `ProductList` → `ProductCard` → `AddToCartButton`, where two of the
> three components only pass it along — then watch `useCart()` delete the whole chain.
> [TaskFlow](../../../projects/kanban-gantt/) drives its board through a single **`useReducer`** with
> named actions, the pattern from Step 2. Run either and trace one value end to end:
> `cd projects/shopping-cart && npm install && npm run dev`

## Before you start

You need your finished Lab 4.3 app. This lab adds a `context/` folder and rewires
`main.jsx`, so copy carefully:

```bash
cp -r labs/topic-4-react-hooks/lab-4.4-usecontext-usereducer/src/. skillforge/src/
npm run dev
```

Files changed/added: `main.jsx`, `App.jsx`, `Navbar.jsx`, `CourseCard.jsx`,
`CourseGrid.jsx`, `CartSummary.jsx`, and the new `context/ThemeContext.jsx` +
`context/CartContext.jsx`. `SearchBar`, `Countdown` and `RenderCounter` are
unchanged.

> **Why `CourseGrid` changed too.** In Labs 4.1–4.3 the grid carried
> `cart`/`onEnroll`/`onRemove` props just to hand them to each card — textbook prop
> drilling. Now the card reads the cart itself, so the grid sheds those props. That
> deletion *is* the lesson; the lab includes the updated grid so it stays runnable.

---

## Step 1 — A theme Context

Open `context/ThemeContext.jsx`. Three moving parts: `createContext`, a
`ThemeProvider` that holds the `theme` state and themes the page in an effect, and
a `useTheme()` hook to read it:

```jsx
const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('skillforge-theme') || 'light')
  useEffect(() => {
    document.documentElement.dataset.theme = theme   // index.css reads this
    localStorage.setItem('skillforge-theme', theme)
  }, [theme])
  const value = useMemo(() => ({ theme, toggleTheme: () => setTheme(t => t === 'dark' ? 'light' : 'dark') }), [theme])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside a ThemeProvider')
  return ctx
}
```

The `data-theme` attribute flips the CSS variables already defined in `index.css`
(`:root[data-theme='dark']`).

## Step 2 — A cart Context backed by a reducer

Open `context/CartContext.jsx`. The cart's logic is a **pure reducer**:

```jsx
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD':    return state.includes(action.id) ? state : [...state, action.id]
    case 'REMOVE': return state.filter((id) => id !== action.id)
    case 'CLEAR':  return []
    default:       throw new Error(`Unknown cart action: ${action.type}`)
  }
}
```

`CartProvider` runs it with `useReducer` and exposes friendly `add` / `remove` /
`clear` methods plus the `cart` array through `useCart()`.

## Step 3 — Wrap the app in both Providers

Open `main.jsx`. The Providers must sit *above* everything that reads them:

```jsx
<StrictMode>
  <ThemeProvider>
    <CartProvider>
      <App />
    </CartProvider>
  </ThemeProvider>
</StrictMode>
```

## Step 4 — Consume the contexts

- `Navbar` calls `useTheme()` and renders a toggle button.
- `CourseCard` calls `useCart()`, reads `enrolled = cart.includes(course.id)`, and
  calls `add` / `remove`.
- `CartSummary` calls `useCart()` for the list, total and a "Clear cart" button.
- `App` now only reads `const { cart } = useCart()` for the tab-title count, and
  passes **no** cart props to `CourseGrid`.

Toggle the theme, enroll in courses, clear the cart — all with zero prop drilling.

---

## 🎤 Vibe prompt

```text
In my React 19 + Vite SkillForge app, introduce global state with Context.
1) context/ThemeContext.jsx: export ThemeProvider and a useTheme() hook.
   ThemeProvider holds theme ('light'|'dark') in state, lazily initialised from
   localStorage['skillforge-theme']. An effect sets
   document.documentElement.dataset.theme = theme and persists it. Expose { theme,
   toggleTheme } and wrap the value in useMemo([theme]). useTheme must throw if
   called outside the provider.
2) context/CartContext.jsx: export CartProvider and useCart(). Manage the cart
   (array of ids) with useReducer and a PURE reducer handling ADD, REMOVE, CLEAR
   (default: throw). Expose { cart, add, remove, clear } via useMemo([cart]).
   useCart must throw outside the provider.
3) Wrap <App/> in <ThemeProvider><CartProvider> in main.jsx.
4) Navbar: a theme toggle button via useTheme. CourseCard and CartSummary: read
   the cart via useCart instead of props. App reads only { cart } for the tab
   title and passes no cart props to CourseGrid; update CourseGrid to drop them.
```

## 🔍 Read what the AI wrote

- **Is the value memoised?** The Provider's `value` should be a `useMemo`. If the
  agent wrote `value={{ cart, add, remove }}` inline, a brand-new object is created
  every render, so *every* consumer re-renders every time — the classic Context
  performance trap.
- **Is there a guard hook?** Check for the `if (!ctx) throw …` inside `useCart` /
  `useTheme`. Without it, forgetting the Provider gives a cryptic "cannot read
  property of null" far from the real mistake.
- **Is the reducer pure?** It must **return new state** and never mutate — no
  `state.push(...)`, no `state[id] = …`, no `console.log`/`fetch` inside. A `default`
  case that throws on unknown actions is a good sign.
- **Did it over-reach for Context?** Context is for *global* concerns (theme, cart,
  auth). If the agent moved `search` or `category` into Context too, push back —
  those are local to `App` and belong in `useState`. Context is not a state
  manager; it is dependency injection.
- **Provider placement.** The Providers must wrap `<App/>` in `main.jsx`. A
  Provider rendered *inside* App, below a consumer, means that consumer reads
  `null` and the guard throws.

## 🧠 Why it works

By Lab 4.3 the cart had to travel `App → CourseGrid → CourseCard`, and the grid
carried `cart`, `onEnroll` and `onRemove` props it never used itself — it just
passed them along. That is **prop drilling**: threading data through
intermediaries purely to reach a deep descendant. It is verbose, and it couples
every layer in between to data it does not care about. A theme toggle in the
`Navbar` would be even worse — the theme would have to be drilled down and back up
through half the tree.

**Context** solves exactly this. Think of it as a channel that runs vertically
through your component tree. You open the channel with `createContext()`. You
broadcast a value onto it by wrapping part of the tree in
`<SomeContext.Provider value={…}>`. And *any* component inside that Provider —
however deep — tunes into the channel with `useContext(SomeContext)` and reads the
value directly, with no props in between. The intermediate components (`CourseGrid`)
neither know nor care that the data exists. That is why the grid could shed its
cart props entirely: the cards now tune into the cart channel themselves.

It is worth being precise about what Context *is not*. Context is not a state
manager and it does not, by itself, hold or update state — notice that our
`ThemeProvider` still uses plain `useState` and `CartProvider` still uses
`useReducer` to *hold* the data. Context only **distributes** whatever value you
put on it. The accurate phrase is **dependency injection**: it delivers a
dependency (the current theme, the cart API) to the components that need it,
without those components having to receive it hand-to-hand. Reach for it for a
small number of genuinely app-wide concerns — theme, current user, cart. Do *not*
sweep every piece of state into Context; `search` and `category` are local to
`App` and belong in `useState` right there. There is a performance reason on top of the tidiness one:
**every** component reading a context re-renders whenever that context's value changes. Put a
fast-changing value on a context — the live contents of a text input, a mouse position, an animation
frame — and you force *every* consumer to re-render on every keystroke or frame, however little of
the value they actually use. Keep high-frequency values in local state next to where they are used,
and reserve context for things that change occasionally: the theme, the signed-in user, the cart.

Two patterns make Context pleasant to use. The first is the **custom-hook guard**.
Instead of exporting the raw context and having every component call
`useContext(CartContext)`, you export a `useCart()` hook that calls
`useContext` for them and *throws a clear error* if the value is `null` — which
only happens when a component is rendered outside the Provider. This turns a
confusing, far-away "cannot read properties of null" into an immediate, honest
"useCart must be used inside a CartProvider." The second is a **performance
caveat**: every component that reads a context re-renders whenever the Provider's
`value` changes *by reference*. If you write `value={{ cart, add }}` inline, you
mint a fresh object every render, so all consumers re-render every time the
Provider's parent renders — even when nothing they use actually changed. Wrapping
the value in `useMemo([cart])` (or `[theme]`) keeps the same object identity until
the underlying data really changes, so consumers only re-render when they must.

Now, **`useReducer`**, and when to prefer it over `useState`. `useReducer` manages
state through a **pure function** — `reducer(state, action) => newState` — that you
never call yourself; instead you `dispatch(action)` and React runs the reducer for
you. For a single boolean or string, `useState` is simpler and you should keep it.
Reach for `useReducer` when: several fields **change together** as a unit; the next
state **depends on the previous** state in non-trivial ways; or you have a set of
distinct operations you want to **name and test**. Our cart hits all three — `ADD`,
`REMOVE` and `CLEAR` are named operations, each computes the next array from the
previous one, and the logic is now one pure function you could unit-test with zero
React involved: `cartReducer(['a'], { type: 'ADD', id: 'b' })` must return
`['a', 'b']`. That testability is the quiet superpower of reducers.

The reducer's one ironclad rule is **purity**. Given the same state and action it
must always return the same new state, it must not mutate the state it was handed
(build a new array with `filter`/spread, exactly as in Lab 4.1), and it must not
perform side effects — no logging, no storage writes, no network calls inside the
reducer. Side effects live in effects; the reducer only computes. Keep it pure and
your state transitions become predictable, replayable, and trivial to reason about.

## ✅ Check your work

- [ ] The `Navbar` toggle switches the whole app between light and dark.
- [ ] The theme choice survives a page refresh (it is in `localStorage`).
- [ ] Enroll / remove works from the cards and the summary with no props threaded
      through `CourseGrid`.
- [ ] "Clear cart" empties the cart in one click (the `CLEAR` action).
- [ ] `useCart()` / `useTheme()` throw a clear error if you temporarily render a
      consumer outside its Provider.
- [ ] Both Providers wrap `<App/>` in `main.jsx`.

## 🛠 Your turn

1. Add a `TOGGLE` action to the cart reducer that adds a course if absent and
   removes it if present, then have `CourseCard` dispatch that single action
   instead of choosing between `add` and `remove`.
2. Add a `system` option to the theme (follow the OS setting via
   `window.matchMedia('(prefers-color-scheme: dark)')`). Notice this is real logic
   that would bloat the toggle — a hint that the theme, too, might deserve a reducer.

## Common errors

| Error | Cause | Fix |
|---|---|---|
| "useCart must be used inside a CartProvider" | A consumer renders outside the Provider, or the Provider is nested below it. | Move `<CartProvider>` up so it wraps `<App/>` in `main.jsx`. |
| Every component re-renders on any change | The Provider's `value` is an inline object, new every render. | Wrap it in `useMemo([...deps])`. |
| `Cannot read properties of null (reading 'cart')` | No guard in the hook and the Provider is missing. | Add the `if (!ctx) throw` guard; add the Provider. |
| The cart "resets" unexpectedly | The reducer mutated state (`state.push`) instead of returning new state. | Return a new array from every case; never mutate. |
| Theme toggles but the page doesn't change | The effect didn't set `document.documentElement.dataset.theme`, or the CSS var block is missing. | Set the attribute in the effect; confirm `:root[data-theme='dark']` in `index.css`. |
| "Unknown cart action" thrown | A typo'd `action.type`, or a component dispatches a string, not `{ type }`. | Dispatch `{ type: 'ADD', id }`; match the case strings exactly. |
