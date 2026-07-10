// One prop, one object. Before this refactor CourseCard took nine separate props
// (emoji, title, category, level, price, hours, rating, seats, summary). Now it takes
// a single `course` object and destructures the fields it needs. Fewer props to thread
// through the tree, and the shape now matches a database row — in Topic 5 we fetch this
// exact object from a Neon Postgres table and pass it in unchanged.
export default function CourseCard({ course }) {
  const { emoji, title, category, level, price, hours, rating, summary } = course

  return (
    <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <span style={{ fontSize: '2rem' }} aria-hidden="true">{emoji}</span>
        <span className="badge">{category}</span>
      </div>

      <div>
        <h3 style={{ marginBottom: '0.25rem' }}>{title}</h3>
        <p className="muted" style={{ margin: 0 }}>
          {level} · {hours}h · ★ {rating}
        </p>
      </div>

      <p style={{ margin: 0 }}>{summary}</p>

      <div className="row" style={{ justifyContent: 'space-between', marginTop: 'auto' }}>
        <strong style={{ fontSize: '1.1rem' }}>${price}</strong>
        <button type="button">Enroll</button>
      </div>
    </article>
  )
}
