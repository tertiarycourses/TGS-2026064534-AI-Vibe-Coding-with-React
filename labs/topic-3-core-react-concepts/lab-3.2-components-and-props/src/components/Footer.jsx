export default function Footer() {
  // A tiny expression in JSX: compute the year once at render time.
  const year = new Date().getFullYear()

  return (
    <footer
      className="container muted"
      id="about"
      style={{ borderTop: '1px solid var(--line)', marginTop: '2rem' }}
    >
      <p>© {year} SkillForge Academy · Built for the WSQ Full-Stack React course.</p>
    </footer>
  )
}
