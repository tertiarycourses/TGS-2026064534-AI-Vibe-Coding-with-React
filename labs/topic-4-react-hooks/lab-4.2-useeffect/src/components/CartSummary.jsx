import Countdown from './Countdown'

// The count and total are still computed DURING RENDER from props — no useEffect
// and no extra state. Deriving during render is the correct pattern; syncing it
// into state with an effect would be the #1 useEffect anti-pattern.
export default function CartSummary({ cart, courses, onRemove }) {
  const enrolled = courses.filter((course) => cart.includes(course.id))
  const total = enrolled.reduce((sum, course) => sum + course.price, 0)

  if (enrolled.length === 0) {
    return (
      <p className="muted" style={{ marginBottom: '1.25rem' }}>
        Your cart is empty — enroll in a course to get started.
      </p>
    )
  }

  return (
    <div className="card" style={{ marginBottom: '1.25rem' }}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <strong>
          {enrolled.length} course{enrolled.length > 1 ? 's' : ''} in your cart
        </strong>
        <strong>SGD {total}</strong>
      </div>

      <ul style={{ listStyle: 'none', margin: '0.75rem 0 0', padding: 0 }}>
        {enrolled.map((course) => (
          <li
            key={course.id}
            className="row"
            style={{ justifyContent: 'space-between', marginBottom: '0.5rem' }}
          >
            <span>
              {course.emoji} {course.title}
            </span>
            <button className="secondary" onClick={() => onRemove(course.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>

      <Countdown hours={24} />
    </div>
  )
}
