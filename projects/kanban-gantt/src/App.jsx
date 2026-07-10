import { useReducer, useState } from 'react'
import { boardReducer, initialBoard } from './state/boardReducer'
import Board from './components/Board'
import GanttChart from './components/GanttChart'
import AddTaskForm from './components/AddTaskForm'
import KeyModeToggle from './components/KeyModeToggle'

export default function App() {
  // One reducer owns the entire board. Every mutation to it goes through a
  // named action, so the list of things that can happen to the board is the
  // list of `case` labels in boardReducer.js — nothing else can touch it.
  const [board, dispatch] = useReducer(boardReducer, initialBoard)

  // Plain UI state, not board data: which view is showing, and whether the
  // key-bug demo is armed.
  const [view, setView] = useState('kanban')
  const [useIndexKey, setUseIndexKey] = useState(false)

  return (
    <div className="container">
      <header className="app-head">
        <div>
          <h1>TaskFlow</h1>
          <p className="muted">A Kanban board and a hand-rolled Gantt timeline over the same tasks.</p>
        </div>
        <div className="view-toggle" role="tablist" aria-label="View">
          <button
            className={view === 'kanban' ? '' : 'secondary'}
            aria-selected={view === 'kanban'}
            onClick={() => setView('kanban')}
          >
            Kanban
          </button>
          <button
            className={view === 'gantt' ? '' : 'secondary'}
            aria-selected={view === 'gantt'}
            onClick={() => setView('gantt')}
          >
            Gantt
          </button>
        </div>
      </header>

      <div className="toolbar">
        <AddTaskForm dispatch={dispatch} />
        <KeyModeToggle useIndexKey={useIndexKey} onChange={setUseIndexKey} />
      </div>

      {view === 'kanban' ? (
        <Board board={board} dispatch={dispatch} useIndexKey={useIndexKey} />
      ) : (
        <GanttChart tasks={board.tasks} columns={board.columns} />
      )}
    </div>
  )
}
