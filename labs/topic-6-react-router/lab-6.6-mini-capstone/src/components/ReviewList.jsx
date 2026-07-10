import StarRating from './StarRating'

// Presentational: renders the reviews and calls back when the owner deletes one.
// `currentUserId` decides whose review shows a Delete button — a UX nicety only;
// RLS is what actually stops anyone deleting a review that is not theirs.
export default function ReviewList({ reviews, currentUserId, onDelete }) {
  if (!reviews.length) {
    return <p className="muted">No reviews yet. Be the first to review this course.</p>
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '1rem' }}>
      {reviews.map((r) => (
        <li key={r.id} className="card">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <StarRating value={r.rating} />
            {r.user_id === currentUserId && (
              <button className="secondary" onClick={() => onDelete(r.id)}>
                Delete
              </button>
            )}
          </div>
          <p style={{ marginTop: '0.5rem' }}>{r.body}</p>
          <p className="muted" style={{ fontSize: '0.8rem' }}>
            {new Date(r.created_at).toLocaleDateString()}
            {r.user_id === currentUserId && ' · your review'}
          </p>
        </li>
      ))}
    </ul>
  )
}
