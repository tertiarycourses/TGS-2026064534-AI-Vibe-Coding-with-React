// A Gantt chart from scratch: no chart library, just CSS grid. The grid has one
// label column plus one column per calendar day. A task bar is a single grid
// item placed with `gridColumn: ${offset + 1} / span ${days}`. Every number
// below is DERIVED from `tasks` during render — the day range, the bar
// positions, the "today" line. Nothing here is stored in state.

const MS_PER_DAY = 86_400_000

// Parse an ISO date as local midnight. Doing the arithmetic on whole local days
// avoids the timezone off-by-one you get from `new Date('2026-07-01')`, which
// is parsed as UTC.
const toDate = (iso) => new Date(`${iso}T00:00:00`)
const daysBetween = (a, b) => Math.round((toDate(b) - toDate(a)) / MS_PER_DAY)
const addDays = (iso, n) => {
  const d = toDate(iso)
  d.setDate(d.getDate() + n)
  return d.toISOString().slice(0, 10)
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const STATUS_LABEL = { todo: 'To Do', doing: 'In Progress', done: 'Done' }

export default function GanttChart({ tasks, columns }) {
  const taskList = Object.values(tasks)
  if (taskList.length === 0) {
    return <p className="muted">No tasks to chart yet.</p>
  }

  // Which column each task sits in — derived, so the bar colour always matches
  // the Kanban view without a second copy of that fact.
  const statusOf = (id) => Object.keys(columns).find((col) => columns[col].includes(id))

  // Project range: the earliest start and latest end across every task. ISO
  // date strings sort lexically, so plain min/max on the strings is correct.
  const rangeStart = taskList.reduce((min, t) => (t.start < min ? t.start : min), taskList[0].start)
  const rangeEnd = taskList.reduce((max, t) => (t.end > max ? t.end : max), taskList[0].end)
  const totalDays = daysBetween(rangeStart, rangeEnd) + 1

  // One ISO date per column, left to right.
  const days = Array.from({ length: totalDays }, (_, i) => addDays(rangeStart, i))

  // Group consecutive days by month so the top header can span each month.
  const monthSpans = []
  days.forEach((iso, i) => {
    const d = toDate(iso)
    const label = `${MONTHS[d.getMonth()]} ${d.getFullYear()}`
    const last = monthSpans[monthSpans.length - 1]
    if (last && last.label === label) last.span += 1
    else monthSpans.push({ label, start: i, span: 1 })
  })

  const today = new Date().toISOString().slice(0, 10)
  const todayOffset = daysBetween(rangeStart, today)
  const todayInRange = todayOffset >= 0 && todayOffset < totalDays

  // Label column + one column per day.
  const gridTemplateColumns = `var(--gantt-label-w) repeat(${totalDays}, minmax(26px, 1fr))`

  // Bars sit in body rows starting at grid row 1 (the two header rows live in
  // their own grid above). Ordering: keep tasks grouped by column, in board
  // order, so the timeline reads like the board.
  const order = [...columns.todo, ...columns.doing, ...columns.done].filter((id) => tasks[id])

  return (
    <div className="gantt card">
      <div className="gantt-scroll">
        {/* Header grid: month row on top, day-number row below. */}
        <div className="gantt-header" style={{ gridTemplateColumns }}>
          <div className="gantt-corner" style={{ gridRow: '1 / span 2' }}>
            Task
          </div>
          {monthSpans.map((m) => (
            <div
              key={m.label}
              className="gantt-month"
              style={{ gridColumn: `${m.start + 2} / span ${m.span}`, gridRow: 1 }}
            >
              {m.label}
            </div>
          ))}
          {days.map((iso, i) => {
            const d = toDate(iso)
            const weekend = d.getDay() === 0 || d.getDay() === 6
            return (
              <div
                key={iso}
                className={`gantt-day${weekend ? ' weekend' : ''}`}
                style={{ gridColumn: `${i + 2}`, gridRow: 2 }}
              >
                {d.getDate()}
              </div>
            )
          })}
        </div>

        {/* Body grid: one row per task, each bar a single placed grid item. */}
        <div
          className="gantt-body"
          style={{ gridTemplateColumns, gridTemplateRows: `repeat(${order.length}, 2.25rem)` }}
        >
          {/* Weekend background stripes, one item per weekend day spanning all rows. */}
          {days.map((iso, i) => {
            const d = toDate(iso)
            const weekend = d.getDay() === 0 || d.getDay() === 6
            if (!weekend) return null
            return (
              <div
                key={`w${iso}`}
                className="gantt-stripe"
                style={{ gridColumn: `${i + 2}`, gridRow: '1 / -1' }}
              />
            )
          })}

          {/* The "today" marker: a thin line spanning every row in today's column. */}
          {todayInRange && (
            <div
              className="gantt-today"
              style={{ gridColumn: `${todayOffset + 2}`, gridRow: '1 / -1' }}
              title={`Today · ${today}`}
            />
          )}

          {order.map((id, row) => {
            const t = tasks[id]
            const offset = daysBetween(rangeStart, t.start)
            const span = daysBetween(t.start, t.end) + 1
            const status = statusOf(id)
            return (
              <div key={id} className="gantt-row-contents" style={{ display: 'contents' }}>
                <div className="gantt-label" style={{ gridColumn: 1, gridRow: row + 1 }}>
                  {t.title}
                </div>
                <div
                  className={`gantt-bar status-${status}`}
                  style={{ gridColumn: `${offset + 2} / span ${span}`, gridRow: row + 1 }}
                  title={`${t.title} · ${t.start} → ${t.end} · ${STATUS_LABEL[status]}`}
                >
                  <span className="gantt-bar-label">
                    {span} day{span === 1 ? '' : 's'}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <p className="muted gantt-caption">
        {rangeStart} → {rangeEnd} · {totalDays} days · every bar computed from task dates, nothing stored.
      </p>
    </div>
  )
}
