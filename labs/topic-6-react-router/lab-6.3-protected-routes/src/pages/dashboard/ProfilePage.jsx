import { useAuth } from '../../context/AuthContext'

export default function ProfilePage() {
  const { user, signOut } = useAuth()

  return (
    <div className="card">
      <h3>Profile</h3>
      <p>
        <strong>Email:</strong> {user?.email}
      </p>
      <p>
        <strong>User ID:</strong> <code>{user?.id}</code>
      </p>
      <p className="muted">
        Joined{' '}
        {user?.created_at
          ? new Date(user.created_at).toLocaleDateString()
          : '—'}
      </p>
      <button className="secondary" onClick={signOut}>
        Sign out
      </button>
    </div>
  )
}
