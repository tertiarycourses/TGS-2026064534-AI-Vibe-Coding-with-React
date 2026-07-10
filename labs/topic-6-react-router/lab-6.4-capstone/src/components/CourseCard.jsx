import { Link } from 'react-router-dom'

// The whole card is a <Link> to the detail page. Clicking it navigates on the
// client — no full page reload — because React Router intercepts the click.
export default function CourseCard({ course }) {
  const { slug, emoji, title, category, level, price, hours, rating, seats, summary } =
    course

  return (
    <Link
      to={`/courses/${slug}`}
      className="card"
      style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}
    >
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
    </Link>
  )
}
