import { useState } from 'react'
import TaskCard from './TaskCard'

export default function Column({
  columnKey,
  label,
  taskIds,
  tasks,
  dispatch,
  useIndexKey,
  onDragStart,
  onDrop,
}) {
  // Ephemeral UI state: is a card hovering over this column right now? This is
  // legitimate useState — it is not board data and nothing derives from it.
  const [isOver, setIsOver] = useState(false)

  // The per-column count is DERIVED, computed here from the ids we were handed.
  // It is never stored, so it can never disagree with the list below it.
  const count = taskIds.length

  return (
    <section
      className={`column${isOver ? ' is-over' : ''}`}
      onDragOver={(e) => {
        // Without preventDefault the browser refuses the drop entirely.
        e.preventDefault()
        setIsOver(true)
      }}
      onDragLeave={() => setIsOver(false)}
      onDrop={(e) => {
        e.preventDefault()
        setIsOver(false)
        // Dropped on the column body, not on a card: append to the end.
        onDrop(columnKey, taskIds.length)
      }}
    >
      <header className="column-head">
        <h2>{label}</h2>
        <span className="badge">{count}</span>
      </header>

      <div className="column-body">
        {taskIds.map((id, index) => (
          <TaskCard
            // THE demo. Flip `useIndexKey` in the toolbar and reorder a card
            // whose notes box has text in it:
            //   key={index}   -> key stays put as the array reorders, so React
            //                    reuses each DOM node in place and the typed
            //                    notes stick to the SLOT, not the task.
            //   key={id}      -> key follows the task, React moves the matching
            //                    DOM node, notes stay glued to the right card.
            key={useIndexKey ? index : id}
            task={tasks[id]}
            index={index}
            columnKey={columnKey}
            dispatch={dispatch}
            onDragStart={onDragStart}
            onDrop={onDrop}
          />
        ))}
        {count === 0 && <p className="muted empty">Drop tasks here</p>}
      </div>
    </section>
  )
}
