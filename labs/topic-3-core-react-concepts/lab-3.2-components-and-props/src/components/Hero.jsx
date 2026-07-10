export default function Hero() {
  return (
    <header className="container" id="top">
      <span className="badge">6 courses · self-paced</span>
      <h1 style={{ fontSize: '2.4rem', marginTop: '0.75rem' }}>
        Level up your dev skills
      </h1>
      <p className="muted" style={{ maxWidth: '54ch', fontSize: '1.15rem' }}>
        Hands-on courses in React, backend and AI-assisted development. You learn by
        building real apps, not by watching slides.
      </p>
      <div className="row">
        <button type="button">Browse catalogue</button>
        <button type="button" className="secondary">How it works</button>
      </div>
    </header>
  )
}
