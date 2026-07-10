import { NavLink, Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

// The brand is a plain <Link> (just navigate home). The two nav items are
// <NavLink>s, which know whether their route is active and pass that to the
// render-prop below so the current page's link can style itself.
const linkStyle = ({ isActive }) => ({
  color: isActive ? 'var(--brand)' : 'var(--ink-soft)',
  fontWeight: isActive ? 600 : 400,
  textDecoration: 'none',
})

export default function Navbar() {
  const { theme, toggle } = useTheme()

  return (
    <nav
      className="row"
      style={{
        justifyContent: 'space-between',
        padding: '1rem 1.5rem',
        borderBottom: '1px solid var(--line)',
        background: 'var(--surface)',
      }}
    >
      <Link to="/" style={{ textDecoration: 'none' }}>
        <strong>🎓 SkillForge Academy</strong>
      </Link>

      <div className="row" style={{ gap: '1rem' }}>
        <NavLink to="/courses" style={linkStyle}>
          Courses
        </NavLink>
        <NavLink to="/about" style={linkStyle}>
          About
        </NavLink>
        <button className="secondary" onClick={toggle} aria-label="Toggle theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </div>
    </nav>
  )
}
