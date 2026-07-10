// A component is just a function that returns JSX.
// Its props are the arguments — here we destructure them straight from the
// single props object React passes in, so each field is a plain variable.
export default function CourseCard({
  emoji,
  title,
  category,
  level,
  price,
  hours,
  rating,
  seats,
  summary,
}) {
  return (
    <article className="card">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <span style={{ fontSize: '2rem' }}>{emoji}</span>
        <span className="badge">{category}</span>
      </div>

      <h3>{title}</h3>
      <p className="muted">{level}</p>
      <p>{summary}</p>

      <div className="row" style={{ justifyContent: 'space-between' }}>
        <strong>SGD {price}</strong>
        <span className="muted">{hours} hours</span>
      </div>

      <p className="muted">
        ⭐ {rating} · {seats} seats left
      </p>
    </article>
  )
}
