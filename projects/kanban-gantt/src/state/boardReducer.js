// The whole board is ONE value with two fields that always change together:
//
//   columns: which task ids live in each column, and in what order
//   tasks:   the task records themselves, keyed by id
//
// Keeping the ordering (columns) separate from the data (tasks) means a task
// can move between columns without ever copying its title/dates around — only
// an id moves. Everything the UI shows beyond this — per-column counts, the
// Gantt bars, the project start/end dates — is COMPUTED during render from
// `tasks`. None of it is stored here. Derived data in state is a second source
// of truth waiting to drift; we refuse to keep one.

export const initialBoard = {
  columns: {
    todo: ['t7', 't8'],
    doing: ['t3', 't4', 't5'],
    done: ['t1', 't2', 't6'],
  },
  tasks: {
    t1: { id: 't1', title: 'Auth service', start: '2026-06-24', end: '2026-07-02' },
    t2: { id: 't2', title: 'Database migration', start: '2026-06-28', end: '2026-07-05' },
    t3: { id: 't3', title: 'API rate limiting', start: '2026-07-01', end: '2026-07-09' },
    t4: { id: 't4', title: 'Onboarding flow', start: '2026-07-06', end: '2026-07-15' },
    t5: { id: 't5', title: 'Search indexing', start: '2026-07-08', end: '2026-07-18' },
    t6: { id: 't6', title: 'Landing page copy', start: '2026-06-30', end: '2026-07-04' },
    t7: { id: 't7', title: 'Design system audit', start: '2026-07-11', end: '2026-07-20' },
    t8: { id: 't8', title: 'Mobile nav polish', start: '2026-07-14', end: '2026-07-24' },
  },
}

// Find the column a task id currently lives in. A small helper, not stored
// state — the answer is always derivable from `columns`.
export const columnOf = (columns, id) =>
  Object.keys(columns).find((col) => columns[col].includes(id))

// insertAt returns a NEW array with `id` spliced in at `index`. `toSpliced`
// (ES2023) does this without mutating the original — unlike `splice`, which
// edits in place and would hand React back the same array reference it already
// has, so React would see "nothing changed" and skip the re-render.
const insertAt = (ids, index, id) => ids.toSpliced(index, 0, id)

let nextId = 100
const makeId = () => `t${nextId++}`

// boardReducer MUST be pure: same (state, action) in, same new state out, with
// NO mutation of `state` and NO side effects (no Date.now, no fetch, no
// console side effects that matter). React invokes reducers twice in
// StrictMode to catch impurity; a pure reducer gives the identical result both
// times, so the double call is invisible. The moment you write `state.x = ...`
// or `array.push(...)` here, StrictMode's second pass runs on already-mutated
// state and you get duplicated tasks, lost drags, or a render that never fires.
export function boardReducer(state, action) {
  switch (action.type) {
    // MOVE_TASK crosses columns. This is the update that touches TWO columns at
    // once: remove the id from `from`, add it to `to`. Both must be rebuilt as
    // new arrays, and `columns` itself must be a new object, or React compares
    // the old and new board by reference, sees the same object, and skips the
    // paint. Watch how nothing is mutated: `.filter` and `insertAt` both return
    // fresh arrays.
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
      // The mutation bug, spelled out so you never ship it:
      //
      //   const col = state.columns[to]
      //   col.push(taskId)          // mutates the array React is already holding
      //   return state              // same object reference in -> same out
      //
      // The data is "correct" if you log it, but the screen never updates,
      // because React re-renders on reference change and you changed nothing's
      // reference. This is the single most common React state bug.
    }

    // REORDER moves a task within ONE column. Remove it, then re-insert at the
    // drop position. Only that one column's array is rebuilt.
    case 'REORDER': {
      const { column, taskId, toIndex } = action
      const without = state.columns[column].filter((id) => id !== taskId)
      const clamped = Math.max(0, Math.min(toIndex, without.length))
      return {
        ...state,
        columns: {
          ...state.columns,
          [column]: insertAt(without, clamped, taskId),
        },
      }
    }

    // ADD_TASK creates a record AND files its id into a column — two fields
    // changing together, which is exactly the case `useReducer` is built for.
    case 'ADD_TASK': {
      const { title, start, end, column = 'todo' } = action
      const id = makeId()
      return {
        ...state,
        tasks: {
          ...state.tasks,
          [id]: { id, title, start, end },
        },
        columns: {
          ...state.columns,
          [column]: [...state.columns[column], id],
        },
      }
    }

    // EDIT_TASK patches one task record immutably. The column ordering is
    // untouched, so we reuse the same `columns` object — that is fine, because
    // it genuinely did not change.
    case 'EDIT_TASK': {
      const { taskId, patch } = action
      return {
        ...state,
        tasks: {
          ...state.tasks,
          [taskId]: { ...state.tasks[taskId], ...patch },
        },
      }
    }

    // DELETE_TASK removes the record and its id from whatever column holds it.
    case 'DELETE_TASK': {
      const { taskId } = action
      const col = columnOf(state.columns, taskId)
      const { [taskId]: _removed, ...rest } = state.tasks
      return {
        ...state,
        tasks: rest,
        columns: {
          ...state.columns,
          [col]: state.columns[col].filter((id) => id !== taskId),
        },
      }
    }

    default:
      return state
  }
}
