import { useAuth } from '../../context/AuthContext'

export default function ProfilePage() {
  const { user, signOut } = useAuth()

  return (
    <div className="panel">
      <h3>Profile</h3>
      <p>
        <strong>Name:</strong> {user?.name}
      </p>
      <p>
        <strong>Email:</strong> {user?.email}
      </p>
      <p>
        {/* This is the same value auth.user_id() returns inside your RLS
            policies — the JWT's `sub` claim. */}
        <strong>User ID:</strong> <code>{user?.id}</code>
      </p>
      <p className="muted">
        Joined {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}
      </p>
      <button className="btn btn--quiet" onClick={signOut}>
        Sign out
      </button>
    </div>
  )
}
