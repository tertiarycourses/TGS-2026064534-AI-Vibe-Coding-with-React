import { useFetch } from '../hooks/useFetch'

// Reads four fake users from a public, key-free REST API and shows them as an
// "Our instructors" band. The whole point is the three render states below:
// while loading we show skeletons, on failure we show the error, and only on
// success do we map the data. AI-generated code almost always ships the first
// and third and silently forgets the middle one.
export default function Instructors() {
  const { data: users, loading, error } = useFetch(
    'https://jsonplaceholder.typicode.com/users?_limit=4',
  )

  return (
    <section id="instructors" className="container">
      <h2>Our instructors</h2>
      <p className="muted">Practitioners who teach the way you actually learn.</p>

      {loading && (
        <div className="grid">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="skeleton" style={{ height: 120 }} />
          ))}
        </div>
      )}

      {error && (
        <p className="error">Could not load instructors: {error.message}</p>
      )}

      {users && (
        <div className="grid">
          {users.map((user) => (
            <article key={user.id} className="card">
              <h3>{user.name}</h3>
              <p className="muted">@{user.username}</p>
              <p>{user.email}</p>
              <p className="muted">{user.company.name}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
