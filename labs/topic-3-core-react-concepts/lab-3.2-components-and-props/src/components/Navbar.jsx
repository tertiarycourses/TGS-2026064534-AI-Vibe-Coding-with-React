export default function Navbar() {
  return (
    <nav
      className="container row"
      style={{ justifyContent: 'space-between', paddingTop: '1rem', paddingBottom: '1rem' }}
    >
      <a href="#top" className="row" style={{ fontWeight: 700, fontSize: '1.15rem' }}>
        <span aria-hidden="true">🔥</span> SkillForge Academy
      </a>
      <div className="row">
        <a href="#catalogue">Catalogue</a>
        <a href="#about">About</a>
        <button type="button">Sign in</button>
      </div>
    </nav>
  )
}
