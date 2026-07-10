# QuickNotes

> Illustrates: controlled inputs, one-object form state, `onSubmit` + `preventDefault`, lists & keys, conditional rendering, `useEffect` + cleanup, and two custom hooks · maps to Topic 3 (core React) and Topic 4 (hooks) — Labs 3.4, 4.2, 4.5

## Why this project exists

Forms are where beginners first fight React. In a big app the fight is hidden
behind styling, routing and data-fetching, so you never see clearly *why* React
insists on owning every keystroke. QuickNotes strips everything else away: a
form, a list, a search box, and two hooks you wrote by hand. Every idea in this
project — controlled inputs, the one-object handler, `preventDefault`, keys,
empty states, `useEffect` cleanup — is visible with nothing else in the way.

## Run it

```bash
cd projects/notes-app
npm install
npm run dev
```

Add a note, refresh the page — it is still there. That persistence is the
`useLocalStorage` hook. Type in the search box and watch the list wait a beat
before filtering — that pause is `useDebounce`.

## The concepts, and where to look

| Concept | See it in | One line |
|---|---|---|
| Controlled inputs | `src/components/TextInput.jsx`, `SearchBar.jsx` | `value` + `onChange` make React the single source of truth |
| One state object for a form | `src/components/NoteForm.jsx` | `{ title, body, tag }` updated by one generic handler |
| Computed-key handler | `NoteForm.jsx` → `handleChange` | `setForm(f => ({ ...f, [e.target.name]: e.target.value }))` |
| `onSubmit` + `preventDefault` | `NoteForm.jsx` → `handleSubmit` | stop the browser's native page-reloading submit |
| Lists & keys | `src/components/NoteList.jsx` | `notes.map(...)` with a stable `key={note.id}` |
| Conditional rendering | `NoteList.jsx`, `App.jsx` | empty state, "no results" state, collapsible form |
| The `0 &&` footgun | `App.jsx` → the count badge | `notes.length > 0 && …`, never `notes.length && …` |
| Derived state, done right | `App.jsx` → `filteredNotes` | computed during render, not stored in state |
| `useEffect` + cleanup | `src/hooks/useDebounce.js` | `clearTimeout` cancels the pending timer |
| Custom hook, persistence | `src/hooks/useLocalStorage.js` | state that survives a refresh |
| Prop drilling | `App → NoteList → NoteCard` | `onDelete` / `onEdit` passed two levels down |

## Walkthrough

### 1. A controlled input

`TextInput` renders a plain `<input>`, but it owns no state. React does:

```jsx
<input
  type='text'
  name={name}
  value={value}       // React decides what is shown
  onChange={onChange} // every keystroke reports back up
/>
```

`value` comes from React state and `onChange` writes back to it. The browser is
no longer allowed to hold its own idea of the field's contents — React is the
single source of truth. Delete the `onChange` and React warns you the field is
read-only: you literally cannot type, because nothing is updating the state that
`value` is pinned to.

### 2. One state object, one handler

A form with three fields does *not* need three `useState` calls. It needs one
object and one handler:

```jsx
const [form, setForm] = useState({ title: '', body: '', tag: '' })

const handleChange = (e) => {
  setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
}
```

Every input carries a `name` (`"title"`, `"body"`, `"tag"`). The handler reads
`e.target.name`, and the **computed key** `[e.target.name]` writes the new value
to exactly that property while `...f` copies the rest unchanged. Add a fourth
field tomorrow and this function does not change at all.

### 3. Submitting without a reload

```jsx
const handleSubmit = (e) => {
  e.preventDefault()
  const title = form.title.trim()
  if (!title) return
  onSave({ title, body: form.body.trim(), tag: form.tag.trim() || 'General' })
}
```

`e.preventDefault()` cancels the browser's native form submission (a full-page
GET/POST navigation). Remove that one line and hitting Enter reloads the page
and wipes every note you have in memory. With it cancelled, we handle the data
in JavaScript instead and lift it up to `App` through `onSave`.

### 4. The list, the keys, and the empty states

`App` computes `filteredNotes` and hands them to `NoteList`, which either maps
them to cards or shows the right empty message:

```jsx
if (totalCount === 0)  return <EmptyState title='No notes yet' … />
if (notes.length === 0) return <EmptyState title='No matches' … />
return (
  <ul className='grid note-grid'>
    {notes.map((note) => (
      <NoteCard key={note.id} note={note} onEdit={onEdit} onDelete={onDelete} />
    ))}
  </ul>
)
```

The `key` must be stable and unique (`note.id`, never the array index). Notice
the two *different* empty states: "no notes at all" is a genuinely different
situation from "you have notes but none match the filter", and lying to the user
about which one they are in is a bad experience.

### 5. Persistence and debounce — two custom hooks

`useLocalStorage` is `useState` that writes itself to the browser on every
change and reads itself back on the first render:

```js
const [value, setValue] = useState(() => {
  const stored = localStorage.getItem(key)
  return stored !== null ? JSON.parse(stored) : initialValue
})

useEffect(() => {
  localStorage.setItem(key, JSON.stringify(value))
}, [key, value])
```

`useDebounce` returns a value that only catches up once you stop changing it:

```js
useEffect(() => {
  const timer = setTimeout(() => setDebounced(value), delay)
  return () => clearTimeout(timer)
}, [value, delay])
```

The returned `clearTimeout` is the entire point — see the deep-dive below.

## 🎤 Vibe prompt

> Build a React 19 + Vite note-taking app called QuickNotes, plain CSS only, no
> libraries. A note is `{ id, title, body, tag, createdAt }`. Requirements:
> create / edit / delete notes; a collapsible "New note" form; a search box that
> filters title + body; tag-filter chips.
>
> Make every input **controlled** (`value` + `onChange`). Hold the whole form in
> **one state object** `{ title, body, tag }` and update it with **one** handler
> using the input's `name` and a computed key. Handle submit with
> `onSubmit` + `e.preventDefault()`.
>
> Persist notes with a custom `useLocalStorage(key, initial)` hook (lazy
> initialiser reads storage once; a `useEffect` writes on change). Debounce the
> search with a custom `useDebounce(value, 300)` hook whose effect returns
> `clearTimeout`. Seed 4 example notes only when storage is empty.
>
> Compute the filtered list **during render** from the notes array — do NOT mirror
> it into its own `useState`/`useEffect`. Show a note-count badge with
> `notes.length > 0 && …`, never `notes.length && …`. Give me a "no notes" empty
> state and a separate "no matches" state. Pass `onDelete` down `App → NoteList →
> NoteCard` by props (no Context).

## 🔍 Read what the AI wrote

When an AI generates a form like this, check these specific things:

- **Is every input controlled?** A stray `<input>` with `defaultValue` (or with
  `value` but no `onChange`) is uncontrolled and will not validate or clear.
- **Is `e.preventDefault()` actually in the submit handler?** If the page flashes
  or reloads on submit, it is missing. Its absence is silent until you test.
- **Is `filteredNotes` computed during render, or stored in state?** If you see a
  `useState` for the filtered list plus a `useEffect` that recomputes it, that is
  the derived-state anti-pattern below — reject it.
- **Are keys stable?** `key={index}` or `key={Math.random()}` are both bugs.
  Editing or reordering will attach state to the wrong card.
- **Does the count badge use `> 0`?** `{notes.length && …}` renders a literal `0`
  when the list is empty.
- **Does `useLocalStorage` use a lazy initialiser?** Reading `localStorage`
  inline (not inside `useState(() => …)`) re-reads on every render, and a naive
  "load in a second `useEffect`" ordering overwrites storage with the initial
  value on refresh.

## 🧠 The concept, properly explained

**What "controlled" actually means, and why React insists on it.** A controlled
input is one whose displayed value is driven entirely by React state through the
`value` prop, with every edit routed back through `onChange`. The browser's own
DOM value is overwritten by React on every render. This feels like extra work —
why not let the `<input>` just remember its own text? Because React's entire
model is that the UI is a *function of state*: given the state, the screen is
determined. An input that quietly holds text the state does not know about
breaks that guarantee. Once React owns the value you get things that are
otherwise painful: validate or transform as the user types, disable submit until
a field is filled, clear the form by setting state back to empty, or show the
same value in two places at once. That is why React nags you — a `value` without
an `onChange` is a field React is told to control but given no way to update, so
it makes it read-only rather than silently diverge.

**How the computed-key handler works, and why it scales.** `[e.target.name]`
inside an object literal is JavaScript's *computed property name*: the thing in
the brackets is evaluated, and its result becomes the key. So when the title
input (`name="title"`) fires, `{ ...f, [e.target.name]: e.target.value }` becomes
`{ ...f, title: 'whatever you typed' }`. The `...f` spread copies every other
field unchanged, so we produce a brand-new object (React needs a new reference to
re-render) that differs only in the one field that changed. This scales because
the handler names no field explicitly — it works for `title`, `body`, `tag`, or a
field you add next month, as long as the input's `name` matches the state key.
One handler, any number of fields.

**What `e.preventDefault()` prevents.** A `<form>` has a native, pre-React
behaviour: submitting it makes the browser serialise the fields and navigate —
an HTTP GET or POST to the form's `action` (the current URL if unset). That
navigation is a full page load. In a single-page React app a full page load
tears down the whole component tree and re-runs your JavaScript from scratch, so
all in-memory state — your notes — is gone. `e.preventDefault()` cancels that
native navigation so the submit stays in JavaScript, where we read the form
state and update React ourselves.

**Why a custom hook shares logic but never state.** A custom hook is just a
function that calls other hooks. Calling `useDebounce(search, 300)` does not
connect you to some shared debounce — it runs `useState` and `useEffect` *in your
component's own slot*. If two different components each call `useDebounce`, each
gets its own independent `debounced` state and its own timer; they do not see or
affect each other. Hooks share the *recipe*, not the *bowl*. This is the single
most important mental correction for beginners: `useState` inside a custom hook
is still per-call state, exactly as if you had written it inline. (If you
genuinely want two components to share one value, that is what lifting state up —
or Context — is for, not a custom hook.)

**The cleanup function in `useDebounce`, tied to how React runs effects.** An
effect can return a function; React calls it as *cleanup*. The timing is the
part people miss: cleanup runs **before the effect runs again**, and once more
when the component unmounts. In `useDebounce`, the effect depends on `value`, so
every keystroke changes `value`, which schedules the effect to run again — and
just before it does, React runs the previous cleanup, `clearTimeout(timer)`,
cancelling the countdown that was about to fire. Keystroke after keystroke, each
new timer replaces the one before it, and only when you *pause* for the full
delay does a timer survive long enough to call `setDebounced`. Delete the
`return () => clearTimeout(timer)` and you schedule one timer per keystroke with
nothing cancelling them, so `debounced` fires for every character — the debounce
does nothing. The cleanup is not tidy-up bookkeeping here; it *is* the algorithm.

### The derived-state anti-pattern (do NOT ship this)

`filteredNotes` is *derived* from `notes`, `debouncedSearch` and `activeTag`. The
tempting-but-wrong instinct is to give it its own state and keep it in sync with
an effect:

```jsx
// ❌ WRONG — derived state mirrored into useState + useEffect.
const [filteredNotes, setFilteredNotes] = useState(notes)

useEffect(() => {
  setFilteredNotes(
    notes.filter((n) => n.title.includes(query) || n.body.includes(query)),
  )
}, [notes, query])
```

This is buggy, not just verbose. The effect runs *after* render, so on the render
where `notes` or `query` just changed, the screen paints the **stale**
`filteredNotes` for one frame before the effect fires a second render with the
corrected list. You now hold the same information in two places and pray they
agree; forget one dependency and they silently drift. You also do two renders
where one would do.

The fix is to not store it at all. Compute it during render, every render,
straight from the source:

```jsx
// ✅ RIGHT — derived value, computed during render. Always current, one render.
const query = debouncedSearch.trim().toLowerCase()
const filteredNotes = notes.filter((note) => {
  const matchesTag = activeTag === 'All' || note.tag === activeTag
  const matchesText =
    query === '' ||
    note.title.toLowerCase().includes(query) ||
    note.body.toLowerCase().includes(query)
  return matchesTag && matchesText
})
```

Rule of thumb: **if you can compute it from existing state or props, do — never
store it.** State is for things the user changes; everything downstream of that
is a calculation. (`App.jsx` ships the right version.)

## 🛠 Your turn

1. **Edited-at timestamp.** Store an `updatedAt` when a note is saved and show a
   relative time ("edited 3 min ago") on each card. Keep it derived — do not run
   an interval that writes it into state.
2. **Sort control.** Add a small dropdown to sort by newest, oldest, or title.
   Notice it is another derived transformation layered on `filteredNotes` — no
   new state beyond the chosen sort key.
3. **Pull the drilling into Context.** Once you have met `useContext` (Topic 4.4
   / the shopping-cart project), replace the `onDelete`/`onEdit` props threaded
   through `NoteList` with a context so `NoteCard` reads them directly. Compare
   the two versions and decide, honestly, whether two levels was worth a Context.

## Common errors

| Error | Cause | Fix |
|---|---|---|
| Console: *"You provided a `value` prop without an `onChange`"* and you cannot type | Controlled input missing its `onChange` | Add `onChange`, or use `defaultValue` if you truly want it uncontrolled |
| The page reloads / flashes when you submit | `e.preventDefault()` missing in the submit handler | Call it as the first line of `handleSubmit` |
| A literal `0` appears where the badge should be hidden | `{notes.length && <…>}` — `0 &&` evaluates to `0`, which React renders | Use `{notes.length > 0 && <…>}` |
| Typing one letter replaces the whole field / other fields vanish | Handler wrote a fresh object without spreading, e.g. `setForm({ [name]: value })` | Spread first: `setForm(f => ({ ...f, [name]: value }))` |
| Notes vanish on refresh even though you save to localStorage | Loading with a second `useEffect` overwrites storage with the initial state before it reads | Read storage in a **lazy initialiser**: `useState(() => …)` |
| Search fires on every keystroke, no pause | `useDebounce` effect has no `clearTimeout` cleanup | `return () => clearTimeout(timer)` from the effect |
| Editing one note shows another note's text | `key={index}` (or missing key) reused the wrong DOM node | Use a stable unique key: `key={note.id}` |
