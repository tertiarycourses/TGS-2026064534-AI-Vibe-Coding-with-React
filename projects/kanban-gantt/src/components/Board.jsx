import { useRef } from 'react'
import Column from './Column'
import { columnOf } from '../state/boardReducer'

const COLUMNS = [
  { key: 'todo', label: 'To Do' },
  { key: 'doing', label: 'In Progress' },
  { key: 'done', label: 'Done' },
]

export default function Board({ board, dispatch, useIndexKey }) {
  // useRef, not useState, holds the id of the card being dragged. This value
  // changes many times per second while the pointer moves, it must survive
  // across the renders that happen between dragstart and drop, and it must NOT
  // itself trigger a render — a re-render mid-drag would rebuild the cards and
  // the browser would abort the native drag. A ref is exactly "a box whose
  // .current I can read and write without React watching". useState would be
  // wrong twice over: it would re-render on every write, and its value would be
  // stale inside the same drag gesture.
  const draggedId = useRef(null)

  const handleDragStart = (id) => {
    draggedId.current = id
  }

  // Called by a Column (drop on empty space -> append) or a TaskCard (drop on a
  // card -> insert before it). We decide MOVE_TASK vs REORDER here by comparing
  // where the task came from with where it landed.
  const handleDrop = (toColumn, toIndex) => {
    const id = draggedId.current
    if (!id) return
    const from = columnOf(board.columns, id)
    if (from === toColumn) {
      dispatch({ type: 'REORDER', column: toColumn, taskId: id, toIndex })
    } else {
      dispatch({ type: 'MOVE_TASK', taskId: id, from, to: toColumn, toIndex })
    }
    draggedId.current = null
  }

  return (
    <div className="board">
      {COLUMNS.map(({ key, label }) => (
        <Column
          key={key}
          columnKey={key}
          label={label}
          taskIds={board.columns[key]}
          tasks={board.tasks}
          dispatch={dispatch}
          useIndexKey={useIndexKey}
          onDragStart={handleDragStart}
          onDrop={handleDrop}
        />
      ))}
    </div>
  )
}
