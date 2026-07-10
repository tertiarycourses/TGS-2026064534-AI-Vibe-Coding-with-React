// The fourth state the three-states model forgets: the request SUCCEEDED, but
// the current filter matches nothing. Distinct from loading and from error —
// show it so a working search doesn't look like a broken app.
const EmptyState = ({ search, onClear }) => {
  return (
    <div className='card empty-state'>
      <p className='panel-icon'>🔍</p>
      <h2>No coins match “{search}”</h2>
      <p className='muted'>Try a different name or symbol.</p>
      <button className='secondary' onClick={onClear}>
        Clear search
      </button>
    </div>
  )
}

export default EmptyState
