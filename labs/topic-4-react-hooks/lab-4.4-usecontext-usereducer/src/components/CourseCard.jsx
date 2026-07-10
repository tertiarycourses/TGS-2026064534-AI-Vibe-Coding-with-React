import { useCart } from '../context/CartContext'

// The card now consumes the cart directly instead of receiving props for it.
// A leaf component reaching into shared state is exactly what Context is for.
export default function CourseCard({ course }) {
  const { cart, add, remove } = useCart()
  const enrolled = cart.includes(course.id)

  return (
    <article className="card">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <span style={{ fontSize: '2rem' }}>{course.emoji}</span>
        <span className="badge">{course.category}</span>
      </div>

      <h3>{course.title}</h3>
      <p className="muted">{course.level}</p>
      <p>{course.summary}</p>

      <div className="row" style={{ justifyContent: 'space-between' }}>
        <strong>SGD {course.price}</strong>
        <span className="muted">{course.hours} hours</span>
      </div>

      <p className="muted">
        ⭐ {course.rating} · {course.seats} seats left
      </p>

      {enrolled ? (
        <button className="secondary" onClick={() => remove(course.id)}>
          Remove from cart
        </button>
      ) : (
        <button onClick={() => add(course.id)}>Enroll</button>
      )}
    </article>
  )
}
