# TaskFlow

> Illustrates: `useReducer`, immutable nested updates, `key` as identity, `useRef` for drag state, and derived-not-mirrored data · maps to Topic 4 (React Hooks, Labs 4.1–4.4)

## Why this project exists

A Kanban board is the smallest realistic app where several pieces of state must change **together**: moving a card removes an id from one column and adds it to another, in one atomic step. That is exactly where `useState` starts to hurt and `useReducer` shines. On top of the same data it renders a Gantt timeline — every bar, count and date **computed during render**, never stored — so you can watch the difference between *state* and *derived data* with your own eyes. And it hosts the clearest demo in the whole course of why `key` is an identity, not a label: a switch labelled **"Use index as key (broken)"** that makes the bug happen live.

## Run it

```bash
cd projects/kanban-gantt
npm install
npm run dev
```

## The concepts, and where to look

| Concept | See it in | One line |
|---|---|---|
| `useReducer` with named actions | `src/state/boardReducer.js` | `MOVE_TASK`, `REORDER`, `ADD_TASK`, `EDIT_TASK`, `DELETE_TASK` — the only things that can happen to the board. |
| Immutable nested updates | `boardReducer.js` → `MOVE_TASK` | Touches two columns at once, all via spreads and `.filter`/`.toSpliced` — the mutation bug is written out in a comment so you can see what *not* to do. |
| `key` is identity, not a label | `src/components/Column.jsx` + `KeyModeToggle.jsx` | Flip the toggle, type a note into a card, reorder: `key={index}` moves the note to the wrong card, `key={task.id}` keeps it glued. |
| `useRef` for drag bookkeeping | `src/components/Board.jsx` | The dragged task id lives in a ref — it survives renders but must not cause one. |
| Derived, never mirrored | `src/components/GanttChart.jsx`, `Column.jsx` | Gantt bars, project start/end and per-column counts are all recomputed from `tasks` on every render. |
| Native HTML5 drag & drop | `Board.jsx`, `Column.jsx`, `TaskCard.jsx` | `draggable` + `onDragStart`/`onDragOver`/`onDrop`. No library. |
| Hand-rolled Gantt with CSS grid | `GanttChart.jsx` | One label column + one column per day; each bar is `gridColumn: ${offset+2} / span ${days}`. No chart library. |

## Walkthrough

### 1. One value, changed only through named actions

The board is a single object with two fields that always move together — the ordering (`columns`) and the data (`tasks`):

```js
export const initialBoard = {
  columns: {
    todo: ['t7', 't8'],
    doing: ['t3', 't4', 't5'],
    done: ['t1', 't2', 't6'],
  },
  tasks: {
    t1: { id: 't1', title: 'Auth service', start: '2026-06-24', end: '2026-07-02' },
    // …
  },
}
```

Only an **id** lives in a column, so moving a task between columns never copies its title or dates around. `App.jsx` wires it up with one line, and from then on the board can only change through a dispatched action:

```js
const [board, dispatch] = useReducer(boardReducer, initialBoard)
```

### 2. The two-column move, done immutably

Dragging a card to another column is the update that touches **two** columns at once. Both arrays and the `columns` object itself are rebuilt fresh — nothing is mutated:

```js
case 'MOVE_TASK': {
  const { taskId, from, to, toIndex } = action
  if (from === to) return state
  return {
    ...state,
    columns: {
      ...state.columns,
      [from]: state.columns[from].filter((id) => id !== taskId),
      [to]: insertAt(state.columns[to], toIndex, taskId),
    },
  }
}
```

Right below it in the file, the bug is spelled out on purpose:

```js
// const col = state.columns[to]
// col.push(taskId)   // mutates the array React already holds
// return state       // same reference in -> same out -> NO re-render
```

`col.push(...)` changes the data but not its reference, so React's `Object.is` comparison sees "nothing changed" and never repaints. The board is "correct" if you `console.log` it and dead on screen.

### 3. The dragged id lives in a ref

`Board.jsx` remembers which card is in flight:

```js
const draggedId = useRef(null)

const handleDragStart = (id) => {
  draggedId.current = id
}

const handleDrop = (toColumn, toIndex) => {
  const id = draggedId.current
  if (!id) return
  const from = columnOf(board.columns, id)
  if (from === toColumn) dispatch({ type: 'REORDER', column: toColumn, taskId: id, toIndex })
  else dispatch({ type: 'MOVE_TASK', taskId: id, from, to: toColumn, toIndex })
  draggedId.current = null
}
```

A ref, not state: writing it must not re-render (a mid-drag render would rebuild the cards and the browser would abort the native drag), yet the value must survive every render between `dragstart` and `drop`.

### 4. The Gantt is derived arithmetic on a CSS grid

`GanttChart.jsx` never stores a single pixel. It computes the day range from the tasks, then places each bar:

```js
const rangeStart = taskList.reduce((min, t) => (t.start < min ? t.start : min), taskList[0].start)
const totalDays = daysBetween(rangeStart, rangeEnd) + 1
// …
const offset = daysBetween(rangeStart, t.start)
const span = daysBetween(t.start, t.end) + 1
// gridColumn: `${offset + 2} / span ${span}`  (column 1 is the label column)
```

A month/day header, weekend stripes and a red **today** line are all placed the same way — grid items positioned by computed column numbers.

### 5. The key demo, in the UI

`Column.jsx` chooses the key from the live toggle:

```jsx
key={useIndexKey ? index : id}
```

Each `TaskCard` has an **uncontrolled** notes `<input>` whose text lives only in the DOM. Type into it, then drag to reorder. Watch the note follow the card (id key) or get left behind at the slot (index key).

## 🎤 Vibe prompt

> Build a React 19 + Vite project-management app called **TaskFlow** with a Kanban board and a Gantt timeline over the same tasks. Use **`useReducer`** with `initialBoard = { columns: { todo, doing, done }, tasks: {} }` and named actions `MOVE_TASK`, `REORDER`, `ADD_TASK`, `EDIT_TASK`, `DELETE_TASK`. Keep the reducer **pure** and do all nested updates **immutably** with spreads and `.filter`/`.toSpliced` — no mutation. Implement drag-and-drop with the **native HTML5 API only** (`draggable`, `onDragStart`, `onDragOver`, `onDrop`), holding the dragged task id in a **`useRef`** so it survives renders without causing one. Build the **Gantt by hand with CSS grid** — no chart library — placing each bar with `gridColumn: ${offset+1} / span ${days}`, plus a month/day header and a "today" line. Compute per-column counts, the Gantt bars and the project date range **during render** — never store them in state. Give each task card an uncontrolled notes input and add a **"Use index as key (broken)"** toggle that flips between `key={index}` and `key={task.id}` so I can demo the reorder bug live.

## 🔍 Read what the AI wrote

- **Does `MOVE_TASK` rebuild both columns *and* the `columns` object?** If it mutates `state.columns[to]` with `push`/`splice`, the screen won't update even though the data is right. Search the reducer for `.push(`, `.splice(`, `.sort(`, and `=` assignments into `state`.
- **Is the dragged id in a `useRef`, or did the AI reach for `useState`?** With `useState`, every pointer move re-renders and the drag stutters or aborts; the value is also stale within one gesture.
- **Are the Gantt bars and column counts stored anywhere?** Grep for a `useState` holding counts, bar widths or dates. If any exist, they're mirrored state that will drift — they should be recomputed in render.
- **What key does the list use?** `key={index}` on a reorderable list is a latent bug. Confirm the real render uses `key={task.id}` and that the "broken" mode is opt-in.
- **Does drop-on-a-card `stopPropagation`?** Otherwise both the card's and the column's `onDrop` fire and the task lands twice or in the wrong slot.
- **Is `end` guarded against being before `start`?** The Gantt's `span` goes to zero or negative otherwise. `AddTaskForm` clamps it.

## 🧠 The concept, properly explained

**What a reducer is, and when it beats `useState`.** A reducer is one pure function, `(state, action) => newState`. Instead of scattering `setThis` and `setThat` calls across your components, you dispatch a small description of *what happened* — `{ type: 'MOVE_TASK', taskId, from, to, toIndex }` — and a single function decides how the state responds. `useState` is perfect for independent values: a text field, an open/closed flag. It starts to hurt the moment several fields must change **in lockstep** and the logic for changing them lives in more than one place. Moving a card is the textbook case: it removes an id from one column *and* inserts it into another, and it must be all-or-nothing. With `useState` you'd juggle two `setColumns`-style calls and hope nothing renders in between; with `useReducer` the whole transition is one atomic return value, and the complete list of things that can ever happen to the board is the list of `case` labels in `boardReducer.js`. That is the real win: not fewer lines, but a *closed* set of transitions you can read in one place.

**Why reducers must be pure.** Pure means: given the same `(state, action)`, you always return the same new state, you never mutate the `state` you were handed, and you cause no side effects (no `Date.now()`, no `fetch`, no writing to variables outside the function). React leans on this hard. In development, `StrictMode` **calls your reducer twice** for every dispatch — deliberately — to smoke out impurity. A pure reducer returns the identical value both times, so the double call is invisible and harmless. An impure one does not: if you write `state.columns[to].push(id)`, the first call mutates the array, and the second call runs on the *already-mutated* state and pushes the id again — you get duplicated cards, vanished drags, or an update that silently no-ops. Purity is also what makes the immutable-update discipline non-negotiable here. React decides whether to re-render by comparing the new state to the old **by reference** (`Object.is`). If you mutate an array or object in place, its reference is unchanged, React concludes nothing happened, and your UI freezes while your data quietly changes underneath it. Every case in this reducer therefore returns brand-new objects and arrays via spreads, `.filter`, and `.toSpliced` — never `push`, `splice`, or a direct assignment.

**Why `key` is an identity, not a label — walk through the reorder.** When React renders a list, each child gets a `key`, and React uses that key to match *this* render's children against the *previous* render's children so it can reuse DOM nodes and their internal state instead of rebuilding everything. The key is the answer to "which item from last time is this?" — it is an **identity**, not a display label or a position. Now watch what happens with the app's toggle. Say a column holds `[A, B, C]` and you've typed "call the vendor" into A's uncontrolled notes box (that text lives in the DOM node, not in React state). You drag A below B, so the new order is `[B, A, C]`.

- With **`key={task.id}`**, the keys are `[a, b, c]` before and `[b, a, c]` after. React matches by id: it finds node `a` again, sees it moved, and *moves the same DOM node* — the one with "call the vendor" still in its input. The note stays glued to A, exactly as you'd expect.
- With **`key={index}`**, the keys are `[0, 1, 2]` before and `[0, 1, 2]` after — because the *positions* didn't change, only the data at them did. React matches key `0` to key `0` and concludes "position 0 is the same element as before; only its props changed." It keeps the DOM node that's physically at slot 0 (the one holding "call the vendor") and just feeds it B's title. Result: B is now wearing A's note. The typed text stayed with the **slot**, not the task. Flip the toggle in the app and reproduce this in ten seconds — it's the fastest way to make "keys are identity" stop being abstract.

The lesson: use a stable id that belongs to the data (`task.id`). Reach for `key={index}` only when the list is static — never reordered, filtered, or inserted into the middle.

**Why `useRef`, not `useState`, holds the dragged id.** During a drag you need a value that (a) persists across the many renders happening between `dragstart` and `drop`, and (b) does **not** itself trigger a render when it changes. Those are the exact two properties of a ref: `ref.current` is a stable mutable box React hands you on every render, and writing to it is invisible to React's render cycle. `useState` fails both requirements for this job. It re-renders on every write, and a re-render mid-drag rebuilds the task cards — which can make the browser abort the native drag gesture entirely. Worse, state updates are batched and only visible on the *next* render, so within a single drag the value you read back would be stale. The rule of thumb: if a value is shown on screen, it belongs in state; if it's bookkeeping that survives renders but should never *cause* one — a timer id, a previous value, a DOM node, the id of the thing currently being dragged — it belongs in a ref.

## 🛠 Your turn

1. **Add a `DUPLICATE_TASK` action.** It should create a new task with a fresh id, the same dates, `title + ' (copy)'`, and insert its id right after the original in the same column. Keep the reducer pure — no mutation.
2. **Colour Gantt bars by whether they're overdue.** A task in `todo`/`doing` whose `end` is before today is late. Compute this in render (never store it) and give those bars a red outline. Nothing new goes into state.
3. **Constrain drops.** Prevent dragging a card directly from `todo` to `done` (must pass through `doing`). Do it in `handleDrop` before you dispatch — the reducer stays a pure function of its action.

## Common errors

| Error | Cause | Fix |
|---|---|---|
| Drag "works" but the board never updates on screen | A case mutated state (`col.push(id)`, `arr.splice(...)`, `state.x = …`) so the reference didn't change | Return new objects/arrays via `...spread`, `.filter`, `.toSpliced`; never mutate `state` |
| Cards duplicate or the drag lands twice | Both the card's and the column's `onDrop` fired | Call `e.stopPropagation()` in the card's `onDrop` |
| `onDrop` never fires | Missing `e.preventDefault()` in `onDragOver` | The default action forbids dropping; `preventDefault` in `onDragOver` (and `onDrop`) enables it |
| Typed notes jump to the wrong card after reorder | `key={index}` on a reorderable list | Use `key={task.id}` — this is the toggle's whole point |
| Tasks duplicate only in dev, on the first action | Impure reducer + StrictMode's double invoke | Make the reducer pure: no mutation, no side effects |
| Gantt bar is missing or one day too short | Timezone parse (`new Date('2026-07-01')` is UTC midnight) or off-by-one span | Parse as local (`'2026-07-01T00:00:00'`); `span = daysBetween(start, end) + 1` |
| `useRef` value is always `null` at drop | You put the dragged id in `useState` and read it stale within the same gesture | Store it in a ref; state is batched and re-renders mid-drag |
