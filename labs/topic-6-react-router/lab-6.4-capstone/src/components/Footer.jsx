export default function Footer() {
  return (
    <footer
      className="container muted"
      style={{ textAlign: 'center', borderTop: '1px solid var(--line)' }}
    >
      <p>© 2026 SkillForge Academy · Built with React + Vite + Neon</p>
      <p className="powered-by">
        Powered by{' '}
        <a
          href="https://www.tertiaryinfotech.com/"
          target="_blank"
          rel="noopener"
        >
          Tertiary Infotech Academy Pte Ltd
        </a>
      </p>
    </footer>
  )
}
