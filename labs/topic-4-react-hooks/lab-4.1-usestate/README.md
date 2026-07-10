# Lab 4.1 — State with `useState`

> **Topic 4** · ~45 min · Builds on Topic 3 (your componentised SkillForge catalogue)

### 📖 The build so far
By the end of the last lab, SkillForge had a searchable, filterable catalogue. **In this lab you add:** an enrollment cart — `useState` in `App` tracks which courses are enrolled, and each card gets an Enroll / Remove button. By the end you'll have a working in-memory cart at the top of SkillForge.

## What you will build

You will make SkillForge *interactive* for the first time. Each course card gets
an **Enroll** button; clicking it drops the course into a cart, and the button
flips to **Remove from cart**. A `CartSummary` panel above the grid shows how many
courses are in the cart and the running total price. Nothing is saved yet (that is
Lab 4.2) — this lab is entirely about state that lives in memory while the page is
open.

## Concepts you will meet

| Concept | In one line |
|---|---|
| Hook | A function starting with `use` that lets a component "remember" things and tap into React features. |
| `useState` | Returns `[value, setter]`; calling the setter re-renders the component with the new value. |
| Rules of Hooks | Call hooks only at the top level of a component, in the same order every render. |
| State is a snapshot | Inside one render, a state variable is a fixed value, not a live changing one. |
| Updater form | `setX(prev => …)` reads the latest state — the safe way to update from the previous value. |
| Immutable update | Replace arrays/objects with new ones (`[...]`, `filter`, `map`); never mutate in place. |
| Lifting state up | Put shared state in the closest common parent, pass it down as props. |

## Before you start

You need the finished Topic 3 app in `skillforge/`, where `App.jsx` already owns
`search` and `category` state and renders `<CourseGrid courses={visible} />`. Work
inside `skillforge/`:

```bash
cd skillforge
npm run dev
```

Copy this lab's four files over your app (from the repo root):

```bash
cp -r labs/topic-4-react-hooks/lab-4.1-usestate/src/. skillforge/src/
```

That overwrites `App.jsx`, `CourseCard.jsx`, `CourseGrid.jsx` and adds a new
`CartSummary.jsx`. Your Topic 3 `Navbar`, `Hero`, `Footer`, `Section`,
`SearchBar` and `CategoryFilter` are untouched.

---

## Step 1 — Give `App` a cart

Open `src/App.jsx`. Alongside the existing `search` and `category` state, add a
third piece of state — an array of the course ids currently in the cart:

```jsx
const [cart, setCart] = useState([])
```

This is the single most important decision in the lab, and it is a *design*
decision, not a syntax one: the cart lives in `App`, not in `CourseCard`. `App`
is the closest component that sits above **both** the cards (which add/remove) and
the `CartSummary` (which displays). That is "lifting state up" — more on why in
**Why it works**.

## Step 2 — Write immutable add / remove

Still in `App`, add two functions:

```jsx
function enroll(id) {
  setCart((prev) => (prev.includes(id) ? prev : [...prev, id]))
}

function remove(id) {
  setCart((prev) => prev.filter((courseId) => courseId !== id))
}
```

Notice what you do **not** do: `cart.push(id)`. Mutating the existing array would
not tell React anything changed, so the screen would not update. Instead you build
a **new** array with the spread `[...prev, id]` (add) or `filter` (remove).

## Step 3 — Pass the cart down and report clicks up

`App` hands the data down through `CourseGrid` to each `CourseCard`:

```jsx
<CourseGrid courses={visible} cart={cart} onEnroll={enroll} onRemove={remove} />
```

`CourseCard` does not own any cart state. It receives `enrolled` (a boolean) and
two callbacks, and calls them on click. Data flows **down** as props; events flow
**up** as function calls. This one-way loop is the whole mental model of React.

## Step 4 — Show the cart total

`CartSummary` takes `cart` and the full `courses` list and computes the count and
total **during render** — no extra state:

```jsx
const enrolled = courses.filter((course) => cart.includes(course.id))
const total = enrolled.reduce((sum, course) => sum + course.price, 0)
```

Enroll in a couple of courses and watch the summary update live.

---

## 🎤 Vibe prompt

Paste this into Claude Code / Cursor with your Topic 3 project open:

```text
In my React 19 + Vite app (plain JS, no TypeScript), add an enrollment cart to
SkillForge. The cart state must live in App.jsx as an array of course ids managed
with useState. Requirements:
- App has enroll(id) and remove(id). Both use the updater form
  setCart(prev => ...) and update immutably (spread / filter). Never mutate the
  array. enroll must not add a duplicate id.
- CourseCard receives { course, enrolled, onEnroll, onRemove } and shows an
  "Enroll" button, or a "Remove from cart" button when enrolled. It holds NO
  state of its own.
- CourseGrid passes cart data through to each CourseCard and computes
  enrolled={cart.includes(course.id)}.
- A new CartSummary component receives { cart, courses, onRemove } and derives
  the count and total price DURING render (no useState, no useEffect).
Use the existing .card / .row / .badge / .muted CSS classes. Keep search and
category filtering exactly as they are.
```

## 🔍 Read what the AI wrote

Before you trust the generated code, check these — they are the exact places AI
agents slip:

- **Did it mutate?** Search the diff for `.push(`, `.splice(`, or `cart[i] =`.
  Any of those mutate state in place and the UI will not re-render. The fix is
  always a new array (`[...prev, id]`, `filter`, `map`).
- **Updater vs. bare value.** Did it write `setCart([...cart, id])` or
  `setCart(prev => [...prev, id])`? The bare `cart` version reads a *snapshot*
  and breaks if the setter is ever called twice in a row. Prefer the `prev =>`
  form.
- **Where did the state land?** If the agent put `useState` inside `CourseCard`,
  each card gets its own private cart and the summary can never see them. State
  must be lifted to `App`. This is the most common structural mistake.
- **Duplicate guard.** Does `enroll` prevent adding the same id twice? Without the
  `includes` check, double-clicking enrolls a course twice and the total is wrong.
- **Derived, not stored.** Did it add `useState` for the total and a handler to
  keep it in sync? It should not — the total is derived during render. Extra state
  here is a bug waiting to go stale.

## 🧠 Why it works

A **hook** is a function React gives you whose name starts with `use`. It lets a
plain function component do things a plain function cannot: remember a value
between renders, run code after the screen paints, reach into the DOM. `useState`
is the first and most important one.

When you call `const [cart, setCart] = useState([])`, React does two things. It
hands back the *current* value of this piece of state (on the very first render,
the `[]` you passed as the initial value). And it hands back a *setter* — a
function that, when called, tells React "this state changed; render this component
again." That re-render is the entire point: your UI is a function of your state,
so to change the UI you change the state and let React re-run your component.

Here is the idea that trips up almost everyone: **state is a snapshot, not a live
variable.** Within a single render, `cart` is a frozen value — a photograph taken
at the top of the function. Calling `setCart(...)` does *not* change the `cart`
variable you are currently looking at; it schedules a *new* render where `cart`
will have a new value. This is why the updater form matters. If you write
`setCart([...cart, id])` twice in a row, both calls read the same snapshot of
`cart` and the second overwrites the first — you lose one. But `setCart(prev =>
[...prev, id])` asks React "give me the *latest* value and let me compute from
it," so stacked updates compose correctly. Reach for `prev =>` whenever the next
state depends on the previous state.

The second non-negotiable rule is **immutability**. React decides whether to
re-render by comparing the *reference* of the new state to the old one. If you do
`cart.push(id)`, the array's contents change but it is the *same array object* —
same reference — so React sees no change and skips the re-render. Your click
appears to do nothing. Building a new array (`[...prev, id]`, `prev.filter(...)`,
`prev.map(...)`) gives React a new reference, so it knows to update. Treat every
piece of state as read-only and always replace it.

The same "replace, never mutate" rule covers **objects**, not just arrays. When a piece of state is
an object — say a `{ title, level }` filter — you never assign to a field (`filter.level =
'Beginner'`); you spread a fresh object with the one field changed: `setFilter(prev => ({ ...prev,
level: 'Beginner' }))`. A mutated object keeps the same reference, so React skips the render, exactly
as a `push` does. And there is a name for *why* the updater form is not merely a nicety here:
**batching**. Inside a single event handler React groups your setter calls and applies them together
before one re-render, so two calls that each read the plain `cart` snapshot collapse into a single
change — the classic "I added twice but only one landed" bug. Passing `prev =>` hands each call the
result of the previous one, so stacked updates in the same tick actually compose.

Finally, **the Rules of Hooks**, and *why* they exist. You must call hooks only at
the top level of a component — never inside an `if`, a loop, or a nested function —
and only from React components or other hooks. The reason is delightfully simple:
React does not know the *names* of your hooks. It tracks them purely by **call
order**. The first `useState` in a component is "state slot 1," the second is
"slot 2," and so on, every render. If you hid a `useState` behind an `if` that is
sometimes false, the slots would shift and React would hand `cart`'s value to the
wrong variable. Calling hooks unconditionally, in the same order every time, is
what keeps that bookkeeping correct.

**Lifting state up** ties it together. The cart is needed in two places: the cards
change it, the summary displays it. Sibling components cannot pass data to each
other directly, so the state moves *up* to their nearest common parent — `App` —
which then passes the data down as props and the change-handlers down as
callbacks. Data flows down, events flow up. When you feel the urge to "share"
state between two components, the answer is almost always: move it to the parent
they both live under. (When that parent gets *too* far from the components that
need it, you reach for Context — Lab 4.4.)

### Lazy initial state (preview)

`useState([])` runs the initial value on every render but only *uses* it the first
time — cheap for `[]`. When the initial value is *expensive* to compute, pass a
function instead: `useState(() => expensiveThing())`. React calls it only on the
first render. You will use this for real in Lab 4.2 to read the saved cart out of
`localStorage` exactly once.

## ✅ Check your work

- [ ] Clicking **Enroll** adds the course and the button becomes **Remove from cart**.
- [ ] The `CartSummary` count and total update immediately on every add/remove.
- [ ] Double-clicking **Enroll** does **not** add the course twice.
- [ ] Removing from either the card or the summary updates both places at once.
- [ ] Searching / filtering still works and does not disturb the cart.
- [ ] There is no `useState` inside `CourseCard` or `CartSummary`.

## 🛠 Your turn

1. Add a **seat count** guard: a course with `seats === 0` should show a disabled
   "Full" button instead of "Enroll". (Hint: derive it during render from
   `course.seats`.)
2. Add a **"Clear cart"** button to `CartSummary` that empties the cart in one
   click. Decide where the handler lives and how the button reaches it — this is
   the lifting-state-up decision again.

## Common errors

| Error | Cause | Fix |
|---|---|---|
| Clicking Enroll does nothing | You mutated state (`cart.push(id)`) so the reference never changed. | Build a new array: `setCart(prev => [...prev, id])`. |
| Course enrolls twice on fast clicks | Missing duplicate guard, or you used `setCart([...cart, id])` reading a stale snapshot. | Use the updater form and the `prev.includes(id)` check. |
| "Rendered more hooks than during the previous render" | A `useState` is inside an `if`/loop/early return. | Move every hook to the top level, called unconditionally. |
| The summary shows a stale total | You stored the total in its own `useState`. | Delete that state; derive `total` during render from `cart` + `courses`. |
| Each card has its own separate cart | `useState` was placed inside `CourseCard`. | Lift the cart to `App`; pass `enrolled` and callbacks down as props. |
| Changing a field on an object in state does nothing | Mutated the object in place (`obj.x = …`) — same reference. | Spread a new object: `setObj(prev => ({ ...prev, x }))`. |

---
### ✅ SkillForge after this lab
SkillForge tracks enrolled courses in `App` state, with Enroll and Remove buttons on every card.
