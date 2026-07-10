import { useCart } from '../context/CartContext'
import Countdown from './Countdown'

// No cart / onRemove props anymore — CartSummary pulls what it needs from Context.
// The count and total are still derived during render from the shared cart.
export default function CartSummary({ courses }) {
  const { cart, remove, clear } = useCart()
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
            <button className="secondary" onClick={() => remove(course.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className="row" style={{ justifyContent: 'space-between' }}>
        <Countdown hours={24} />
        <button className="secondary" onClick={clear}>
          Clear cart
        </button>
      </div>
    </div>
  )
}
