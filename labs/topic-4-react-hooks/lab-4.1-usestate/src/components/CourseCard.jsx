// CourseCard is "dumb": it holds no cart state of its own. It receives whether it
// is enrolled and two callbacks, and reports clicks back up. State lives in App.
export default function CourseCard({ course, enrolled, onEnroll, onRemove }) {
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
        <button className="secondary" onClick={() => onRemove(course.id)}>
          Remove from cart
        </button>
      ) : (
        <button onClick={() => onEnroll(course.id)}>Enroll</button>
      )}
    </article>
  )
}
