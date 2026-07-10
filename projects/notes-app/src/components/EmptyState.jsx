// A tiny presentational component for the "there is nothing to show" case.
// Reused for both the "no notes yet" and "no search matches" situations so the
// two look consistent.
const EmptyState = ({ title, message }) => (
  <div className='card empty-state'>
    <h3>{title}</h3>
    <p className='muted'>{message}</p>
  </div>
)

export default EmptyState
