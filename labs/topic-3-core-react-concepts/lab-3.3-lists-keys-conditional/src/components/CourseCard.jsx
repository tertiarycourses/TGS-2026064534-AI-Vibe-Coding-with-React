export default function CourseCard({ course }) {
  const { emoji, title, category, level, price, hours, rating, seats, summary } = course

  // Derived flags. Compute them once, read them in the JSX below.
  const almostFull = seats > 0 && seats < 10

  return (
    <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <span style={{ fontSize: '2rem' }} aria-hidden="true">{emoji}</span>
        <div className="row" style={{ gap: '0.4rem' }}>
          <span className="badge">{category}</span>
          {almostFull && (
            <span className="badge" style={{ background: 'var(--warn)', color: '#fff' }}>
              Almost full
            </span>
          )}
        </div>
      </div>

      <div>
        <h3 style={{ marginBottom: '0.25rem' }}>{title}</h3>
        <p className="muted" style={{ margin: 0 }}>
          {level} · {hours}h · ★ {rating}
        </p>
      </div>

      <p style={{ margin: 0 }}>{summary}</p>

      <div className="row" style={{ justifyContent: 'space-between', marginTop: 'auto' }}>
        {/* Ternary: pick one of two things to render. */}
        <strong style={{ fontSize: '1.1rem' }}>{price === 0 ? 'Free' : `$${price}`}</strong>
        {seats > 0 ? (
          <button type="button">Enroll</button>
        ) : (
          <button type="button" disabled>Sold out</button>
        )}
      </div>

      {/* Footgun watch: write `seats > 0 &&`, NOT `seats &&`. When seats is 0 the bare
          `seats && ...` evaluates to the number 0 — and React renders a literal "0"
          on the card. The comparison turns it into a real boolean, which renders nothing. */}
      {seats > 0 && (
        <p className="muted" style={{ margin: 0, fontSize: '0.8rem' }}>
          {seats} seats left
        </p>
      )}
    </article>
  )
}
