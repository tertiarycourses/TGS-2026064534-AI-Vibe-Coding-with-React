export default function TaskCard({ task, index, columnKey, dispatch, onDragStart, onDrop }) {
  return (
    <article
      className="task-card"
      draggable
      onDragStart={(e) => {
        // dataTransfer must carry something for Firefox to start the drag; the
        // id of record lives in the Board's ref, not here.
        e.dataTransfer.effectAllowed = 'move'
        e.dataTransfer.setData('text/plain', task.id)
        onDragStart(task.id)
      }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        // Stop the column's own onDrop from also firing: a drop on THIS card
        // means "insert before me", at my index.
        e.stopPropagation()
        e.preventDefault()
        onDrop(columnKey, index)
      }}
    >
      <div className="task-title">{task.title}</div>
      <div className="task-dates muted">
        {task.start} → {task.end}
      </div>

      {/* Uncontrolled input: its text lives in the DOM node, not in React
          state or the reducer. That is what makes the key demo visible — the
          text can only stay with a card if React keeps the same DOM node tied
          to that card across a reorder, which is precisely what the `key`
          decides. Type here, then reorder under each key mode. */}
      <input className="task-notes" type="text" placeholder="Private notes (not saved)…" />

      <div className="task-actions">
        <button
          className="secondary small"
          onClick={() => {
            const next = prompt('Rename task', task.title)
            if (next != null && next.trim()) {
              dispatch({ type: 'EDIT_TASK', taskId: task.id, patch: { title: next.trim() } })
            }
          }}
        >
          Rename
        </button>
        <button
          className="secondary small danger-text"
          onClick={() => dispatch({ type: 'DELETE_TASK', taskId: task.id })}
        >
          Delete
        </button>
      </div>
    </article>
  )
}
