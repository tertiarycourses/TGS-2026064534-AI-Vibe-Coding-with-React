# Lab 3.4 — Events and Forms

> **Topic 3** · ~55 min · Builds on Lab 3.3

## What you will build

You will make the catalogue interactive: a search box that filters courses as you type,
and a row of category buttons (All, Frontend, Backend, AI, Quality) that filter by
category. You will introduce `useState` — just enough of it to get the job done — and
learn the rule that trips up almost every AI agent: the filtered list is **derived data**,
computed during render, and must **not** be stored in its own state.

## Concepts you will meet

| Concept | In one line |
|---|---|
| Synthetic events | React's cross-browser wrapper over native DOM events |
| `onClick` / `onChange` / `onSubmit` | Event handler props you attach in JSX |
| Passing arguments | Wrap in an arrow: `onClick={() => onSelect(cat)}` |
| `e.preventDefault()` | Stop a form's default full-page reload on submit |
| Controlled input | `value` + `onChange` make React the source of truth for an input |
| `useState` | The hook that gives a component a piece of remembered state |
| Derived state | Data you can compute from existing state — so you must NOT store it |

> **🔬 See it isolated —** [QuickNotes](../../../projects/notes-app/) is nothing but a controlled
> form and a list — the events-and-forms idea with the rest of SkillForge cleared away. It builds a
> whole note out of one state object and a single `handleChange`, exactly the one-object-form pattern
> in "Why it works" below. Read its form, then break it: type in a field after deleting the
> `...prev` spread and watch the other fields wipe. `cd projects/notes-app && npm install && npm run dev`

## Before you start

Continue from Lab 3.3. Copy this lab's snapshot over `src/`:

```bash
cp -R labs/topic-3-core-react-concepts/lab-3.4-events-and-forms/src/. skillforge/src/
```

This replaces `src/App.jsx` and `src/components/CourseGrid.jsx`, and adds
`src/components/SearchBar.jsx` and `src/components/CategoryFilter.jsx`. It uses the shared
`categories` array from `src/data/courses.js` (already exists). Run `npm run dev`.

---

## Step 1 — Give `App` two pieces of state

```jsx
const [query, setQuery] = useState('')
const [category, setCategory] = useState('All')
```

`useState('')` hands back the current value and a setter. Calling the setter
(`setQuery('react')`) tells React the value changed, and React re-renders `App`. This is
the same `useState` you previewed in Lab 3.1 — Topic 4 goes deep on how it actually works.
Here, treat it as: *a value React remembers between renders, plus a function to change it.*

## Step 2 — Derive the visible list during render

```jsx
const visible = courses.filter((course) => {
  const matchesCategory = category === 'All' || course.category === category
  const matchesQuery = course.title.toLowerCase().includes(query.trim().toLowerCase())
  return matchesCategory && matchesQuery
})
```

`visible` is a plain `const`, recomputed every render from `courses`, `query` and
`category`. It is **not** state. Then pass it down: `<CourseGrid courses={visible} />`.

## Step 3 — Build the controlled `SearchBar`

```jsx
export default function SearchBar({ value, onChange }) {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <input value={value} onChange={(e) => onChange(e.target.value)} />
    </form>
  )
}
```

`value={value}` binds the input to React state; `onChange` reports every keystroke up to
the parent. That pair is what makes the input **controlled**.

## Step 4 — Build `CategoryFilter` and wire the handlers

```jsx
{categories.map((category) => (
  <button key={category} onClick={() => onSelect(category)}>
    {category}
  </button>
))}
```

`onClick={() => onSelect(category)}` passes an argument by wrapping the call in an arrow.
In `App`, `onSelect` is `setCategory`, so clicking a button sets the category and the list
re-filters.

---

## 🎤 Vibe prompt

```text
Add search and category filtering to my React catalogue.

In src/App.jsx: add two useState hooks — query (''), and category ('All'). Import
{ courses, categories } from './data/courses'. Compute a derived array `visible` by
filtering courses where the category matches (or category === 'All') AND the lowercased
title includes the lowercased query. Render a <SearchBar value={query} onChange={setQuery} />
and a <CategoryFilter categories={categories} selected={category} onSelect={setCategory} />,
then <CourseGrid courses={visible} />.

Create src/components/SearchBar.jsx: a controlled <input> in a <form>. Props { value,
onChange }. The input has value={value} and onChange={(e) => onChange(e.target.value)}.
The form's onSubmit calls e.preventDefault().

Create src/components/CategoryFilter.jsx: props { categories, selected, onSelect }. Map the
categories to buttons; the selected one uses the primary style, the rest use className
"secondary"; onClick calls onSelect(category).

IMPORTANT: `visible` must be a plain const computed during render. Do NOT store the
filtered list in useState and do NOT sync it with useEffect.

No TypeScript, 2-space indent, single quotes, no semicolons, reuse existing CSS classes.
```

## 🔍 Read what the AI wrote

- **The big one: did it store derived state?** Watch for the agent adding
  `const [visible, setVisible] = useState([])` plus a `useEffect(() => setVisible(...),
  [query, category])`. That is the anti-pattern this lab exists to kill. The filtered
  list must be a plain `const` computed in the render body — no extra state, no effect.
- **Is the input controlled?** It needs **both** `value={query}` and `onChange`. With only
  `onChange`, it is uncontrolled and React does not own the value. With `value` but no
  `onChange`, React locks the input read-only and warns in the console.
- **Did it call the handler instead of passing it?** `onClick={onSelect(category)}` runs
  `onSelect` *during render*, on every render — an infinite-loop / immediate-fire bug. It
  must be `onClick={() => onSelect(category)}` (a function React calls later, on click).
- **Is `e.preventDefault()` on the form submit?** Without it, pressing Enter in the search
  box submits the form and reloads the whole page, wiping your state.
- **Do the category buttons have a `key`?** They are produced by `.map()`, so each needs
  `key={category}` (the category strings are unique — a fine key here).

## 🧠 Why it works

**React events are declarative too.** Instead of `element.addEventListener('click', ...)`,
you attach a handler as a prop in JSX: `onClick={handleClick}`. React wires up a single
listener at the root and dispatches a **synthetic event** — a lightweight, cross-browser
wrapper around the native event with the same API (`e.target`, `e.preventDefault()`). You
almost never think about the wrapper; you just get consistent behaviour across browsers.
Two details matter. First, you pass the *function itself*, not its result:
`onChange={handleChange}` or `onChange={(e) => onChange(e.target.value)}`. Writing
`onChange={handleChange()}` calls it immediately during render — a classic bug. Second, to
pass an argument you wrap the call in an arrow function that captures it:
`onClick={() => onSelect(category)}`. (You may also see `onClick={onSelect.bind(null,
category)}`; the arrow wrapper is clearer and is what this course uses.)

**Controlled inputs put React in charge of form state.** An `<input>` can hold its own
value in the DOM (uncontrolled), or it can be told its value by React (controlled). You
make it controlled by giving it both `value={query}` and `onChange={(e) =>
setQuery(e.target.value)}`. Now the flow on each keystroke is: you type → `onChange` fires
→ `setQuery` updates state → `App` re-renders → the input receives its new `value` from
state. The DOM input never holds the truth on its own; React state does, and the input is
just a view of it. That is what "controlled" means and why the two attributes always travel
together. It is also what lets `App` *use* the query to filter — the value lives in state,
where the rest of the component can read it. On the `<form>`, `onSubmit={(e) =>
e.preventDefault()}` stops the browser's default behaviour of reloading the page when the
form is submitted (which would throw away all your React state).

**One state object for a whole form.** The search box needs a single `useState`, but a real form —
a sign-up, or the note editor in QuickNotes — has many fields, and one `useState` per field gets
noisy fast. The tidier pattern is a single object in state and one handler for every input:

```jsx
const [form, setForm] = useState({ title: '', category: 'Frontend', level: 'Beginner' })

function handleChange(e) {
  setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
}
```

Each input carries a `name` that matches a key in the object and shares the one handler:
`<input name="title" value={form.title} onChange={handleChange} />`. Two details make it work. The
`[e.target.name]` is a **computed property key** — the square brackets tell JavaScript "use the
*value* of `e.target.name` as the key," so a change on the `title` input writes to `form.title` and a
change on the `level` select writes to `form.level`, all through one function. And the `...prev`
spread is not optional: a state update *replaces* the object rather than merging into it, so without
copying the existing fields first you would wipe every field except the one that just changed. It is
the same immutable-update rule you will meet for arrays in Lab 4.1, here applied to an object. This
keeps a ten-field form down to one piece of state and one handler — and on submit, `form` is already
the shaped object you send off (or, in Topic 5, insert as a database row).

**Now the lesson this whole lab is built around: derived state must not be stored.**
`visible` is *entirely determined* by three things you already have — the full `courses`
array and the two state values `query` and `category`. Anything you can compute from
existing state or props is **derived data**, and the rule is: *if you can calculate it
during render, calculate it during render.* So `visible` is a plain `const`:

```jsx
const visible = courses.filter(/* uses query + category */)
```

It is recomputed on every render, which means it is *always* correct and *always* in sync,
because it is never stored anywhere that could go stale. Compare that to what AI agents
reach for constantly — a second copy in state that they try to keep updated with an effect:

```jsx
// ❌ The anti-pattern. Do not do this.
const [visible, setVisible] = useState(courses)
useEffect(() => {
  setVisible(courses.filter(/* ... */))
}, [query, category])
```

This is worse in every way. It creates a *second source of truth* that can disagree with
the first. It renders once with a **stale** list before the effect runs and re-renders it
(a visible flicker). It adds a dependency array you must maintain perfectly or it silently
desyncs. And it doubles the renders. The plain `const` has none of these problems — it
cannot be stale because it does not persist. Learn to spot this: whenever an agent pairs a
`useState` with a `useEffect` whose only job is to `setState` from other state or props,
it has almost certainly created derived state that should just be a variable. Reserve state
for genuine *inputs* the user changes (`query`, `category`); compute everything downstream.

Notice how cleanly this composes with the earlier labs. `App` owns two small bits of state
and passes data *down* (`courses={visible}`) and event handlers *down* (`onChange`,
`onSelect`); the children send changes *up* by calling those handlers. Data down, events
up — the exact one-way-data-flow shape from Lab 3.2, now with interactivity added.

## ✅ Check your work

- [ ] Typing in the search box filters the cards live; clearing it restores all six.
- [ ] Clicking a category button filters to that category; **All** shows everything.
- [ ] Search and category work **together** (e.g. "react" + Frontend narrows further).
- [ ] Searching for nonsense (e.g. "zzz") shows the empty-state card from Lab 3.3.
- [ ] Pressing Enter in the search box does **not** reload the page.
- [ ] `App.jsx` computes `visible` as a plain `const` — there is **no** `useState` holding
      the filtered list and **no** `useEffect` in the file.
- [ ] The selected category button looks visually different from the others.

## 🛠 Your turn

1. Add a live result count next to the section title: `{visible.length} of
   {courses.length} courses`. It is derived data too — just render `visible.length`, do
   not store it.
2. Make search match the summary as well as the title (`course.summary` too). One line
   in the filter; no new state.
3. Add a "Clear filters" button that calls both `setQuery('')` and `setCategory('All')`.
   Show it only when a filter is active (`(query || category !== 'All') && <button/>`).
4. Sort the visible list by rating with a toggle. Sorting is also derived — chain
   `.filter(...).sort(...)` in the render body; do not add a state array.

## Common errors

| Error | Cause | Fix |
|---|---|---|
| The list flickers or shows stale results | Stored `visible` in `useState` and synced it with `useEffect` | Delete the state + effect; make `visible` a plain `const` computed in render |
| `Warning: You provided a 'value' prop ... without an 'onChange' handler` | Controlled `value` but no `onChange` | Add `onChange={(e) => onChange(e.target.value)}` |
| Typing does nothing / input feels frozen | `value` is bound but `onChange` does not update the state it reads from | Ensure `onChange` calls the setter that feeds `value` |
| The page reloads when you press Enter | Missing `e.preventDefault()` on the form's `onSubmit` | Add `onSubmit={(e) => e.preventDefault()}` |
| Handler fires immediately / infinite loop | Wrote `onClick={onSelect(category)}` (called it) | Wrap it: `onClick={() => onSelect(category)}` |
| `Too many re-renders` | Called a setter directly in the render body (not inside a handler) | Only call setters from event handlers or effects, never during render |
| Category buttons warn about missing `key` | `.map()` without a key | Add `key={category}` to each button |
| Typing in one field of an object-form clears the others | Set state without spreading the previous object | `setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))` |
| Every input writes to the same field | Used a fixed key (`{ name: e.target.value }`) instead of a computed one | Use square brackets: `{ [e.target.name]: e.target.value }` |
