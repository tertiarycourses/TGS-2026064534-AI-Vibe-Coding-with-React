import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <header className="container" style={{ textAlign: 'center' }}>
      <h1>Level up your dev skills</h1>
      <p className="muted">
        Hands-on courses in React, backend and AI — taught the way you actually
        learn: by building.
      </p>
      <Link to="/courses">
        <button>Browse courses</button>
      </Link>
    </header>
  )
}
