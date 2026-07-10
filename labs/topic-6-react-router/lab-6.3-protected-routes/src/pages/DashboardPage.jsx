import { NavLink, Outlet } from 'react-router-dom'
import Section from '../components/Section'
import { useAuth } from '../context/AuthContext'

// A nested layout: the two tabs are relative links (no leading slash), so
// "my-courses" resolves to /dashboard/my-courses. The active child renders in
// this page's own <Outlet/>.
const tabStyle = ({ isActive }) => ({
  padding: '0.5rem 1rem',
  borderRadius: '8px',
  textDecoration: 'none',
  color: isActive ? '#fff' : 'var(--brand)',
  background: isActive ? 'var(--brand)' : 'transparent',
  border: '1px solid var(--line)',
})

export default function DashboardPage() {
  const { user } = useAuth()

  return (
    <Section title="Your dashboard">
      <p className="muted">Signed in as {user?.email}</p>

      <nav className="row" style={{ gap: '0.5rem', margin: '1rem 0' }}>
        <NavLink to="my-courses" style={tabStyle}>
          My courses
        </NavLink>
        <NavLink to="profile" style={tabStyle}>
          Profile
        </NavLink>
      </nav>

      <Outlet />
    </Section>
  )
}
