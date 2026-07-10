import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { useCart } from '../context/CartContext'

// Session-aware navigation. `user` comes from Neon Auth via useAuth(), so the
// bar re-renders by itself the moment somebody signs in or out.
// (There is still only one page — Topic 6 turns these into real routes.)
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
      <strong>🎓 SkillForge Academy</strong>

      <div className="row" style={{ gap: '1rem' }}>
        <a href="#courses">Courses</a>

        <button className="secondary" onClick={toggle} aria-label="Toggle theme">
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>

        <span className="badge">🛒 {count}</span>

        {user ? (
          <>
            <span className="muted">{user.email}</span>
            <button className="secondary" onClick={signOut}>
              Sign out
            </button>
          </>
        ) : (
          <a href="#my-learning">
            <button>Sign in</button>
          </a>
        )}
      </div>
    </nav>
  )
}
