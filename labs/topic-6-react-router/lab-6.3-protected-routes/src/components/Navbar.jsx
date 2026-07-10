import { NavLink, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { useCart } from '../context/CartContext'

// NavLink hands its render-prop an { isActive } flag so the current tab can
// style itself. We use the `style` form here; the `className` form works the
// same way: className={({ isActive }) => (isActive ? 'active' : undefined)}.
const linkStyle = ({ isActive }) => ({
  color: isActive ? 'var(--brand)' : 'var(--ink-soft)',
  fontWeight: isActive ? 600 : 400,
  textDecoration: 'none',
})

export default function Navbar() {
  const { user, signOut } = useAuth()
  const { theme, toggle } = useTheme()
  const { count } = useCart()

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
        {user && (
          <NavLink to="/dashboard" style={linkStyle}>
            Dashboard
          </NavLink>
        )}

        <button className="secondary" onClick={toggle} aria-label="Toggle theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        <span className="badge">🛒 {count}</span>

        {user ? (
          <button className="secondary" onClick={signOut}>
            Sign out
          </button>
        ) : (
          <Link to="/login">
            <button>Sign in</button>
          </Link>
        )}
      </div>
    </nav>
  )
}
