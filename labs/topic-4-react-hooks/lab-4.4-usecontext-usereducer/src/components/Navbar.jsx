import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  // Navbar is far from where the theme state lives, yet it reads and flips it
  // with one line — no props threaded down from App. That is dependency injection.
  const { theme, toggleTheme } = useTheme()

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
      <div className="row">
        <a href="#courses">Courses</a>
        <button className="secondary" onClick={toggleTheme}>
          {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>
        <button>Sign in</button>
      </div>
    </nav>
  )
}
