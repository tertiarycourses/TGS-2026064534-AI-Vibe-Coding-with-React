import { Link } from 'react-router-dom'

// Presentational: it renders the list and calls back on actions. The data and
// the mutations live in the parent (via useEnrollments).
export default function EnrollmentList({ enrollments, onUpdateStatus, onRemove }) {
  if (!enrollments.length) {
    return (
      <p className="muted">
        You have not enrolled in any courses yet.{' '}
        <Link to="/courses">Browse the catalogue</Link>.
      </p>
    )
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '1rem' }}>
      {enrollments.map((e) => (
        <li key={e.id} className="card">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ margin: 0 }}>
                {e.courses?.emoji} {e.courses?.title ?? 'Course'}
              </h3>
              <span className="badge">{e.status}</span>
            </div>
            <div className="row" style={{ gap: '0.5rem' }}>
              {e.status !== 'completed' && (
                <button
                  className="secondary"
                  onClick={() => onUpdateStatus(e.id, 'completed')}
                >
                  Mark complete
                </button>
              )}
              <button className="secondary" onClick={() => onRemove(e.id)}>
                Remove
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}
