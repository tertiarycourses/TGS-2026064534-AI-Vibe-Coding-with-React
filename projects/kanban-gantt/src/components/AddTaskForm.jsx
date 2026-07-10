import { useState } from 'react'

// A tiny form: local field state with useState, then one ADD_TASK action. The
// form does not know or care how the board stores tasks — it just describes
// what the user wants to happen.
export default function AddTaskForm({ dispatch }) {
  const today = new Date().toISOString().slice(0, 10)
  const [title, setTitle] = useState('')
  const [start, setStart] = useState(today)
  const [end, setEnd] = useState(today)

  const submit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    // Guard the invariant the Gantt relies on: end is never before start.
    const safeEnd = end < start ? start : end
    dispatch({ type: 'ADD_TASK', title: title.trim(), start, end: safeEnd, column: 'todo' })
    setTitle('')
  }

  return (
    <form className="add-task card" onSubmit={submit}>
      <input
        aria-label="Task title"
        placeholder="New task title…"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <label className="field">
        <span className="muted">Start</span>
        <input type="date" value={start} onChange={(e) => setStart(e.target.value)} />
      </label>
      <label className="field">
        <span className="muted">End</span>
        <input type="date" value={end} onChange={(e) => setEnd(e.target.value)} />
      </label>
      <button type="submit">Add task</button>
    </form>
  )
}
