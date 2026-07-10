import CourseCard from './components/CourseCard'

// Everything lives in this one file on purpose. It works, but it is deliberately
// monolithic and repetitive — Topic 3 is where you learn to break it apart
// (3.2 moves these into their own files) and kill the repetition below with
// .map() over real data (3.3). For now, notice the smell; don't fix it yet.

function Navbar() {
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
        <a href="#about">About</a>
        <button>Sign in</button>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <header className="container" style={{ textAlign: 'center' }}>
      <h1>Level up your dev skills</h1>
      <p className="muted">
        Hands-on courses in React, backend and AI — taught the way you actually
        learn: by building.
      </p>
      <button>Browse courses</button>
    </header>
  )
}

function CourseGrid() {
  return (
    <section id="courses" className="container">
      <h2>Popular courses</h2>
      <div className="grid">
        <CourseCard
          emoji="⚛️"
          title="React Fundamentals"
          category="Frontend"
          level="Beginner"
          price={480}
          hours={16}
          rating={4.8}
          seats={12}
          summary="Components, props and state — the three ideas the whole library is built on."
        />
        <CourseCard
          emoji="🪝"
          title="Mastering React Hooks"
          category="Frontend"
          level="Intermediate"
          price={620}
          hours={16}
          rating={4.9}
          seats={8}
          summary="useState, useEffect, useRef, useContext, useReducer and hooks you write yourself."
        />
        <CourseCard
          emoji="🗄️"
          title="Full Stack with Neon"
          category="Backend"
          level="Intermediate"
          price={750}
          hours={24}
          rating={4.7}
          seats={15}
          summary="Give your React app a real Postgres database, authentication and row-level security."
        />
        <CourseCard
          emoji="🤖"
          title="Vibe Coding with AI"
          category="AI"
          level="Beginner"
          price={390}
          hours={8}
          rating={5.0}
          seats={20}
          summary="Ship real software by prompting, reading and correcting an AI coding agent."
        />
        <CourseCard
          emoji="🧭"
          title="React Router In Depth"
          category="Frontend"
          level="Intermediate"
          price={520}
          hours={12}
          rating={4.6}
          seats={10}
          summary="Nested layouts, dynamic segments, search params and routes that guard themselves."
        />
        <CourseCard
          emoji="🧪"
          title="Testing React Apps"
          category="Quality"
          level="Advanced"
          price={690}
          hours={16}
          rating={4.5}
          seats={6}
          summary="Vitest and Testing Library: prove your components behave the way users expect."
        />
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer
      className="container muted"
      style={{ textAlign: 'center', borderTop: '1px solid var(--line)' }}
    >
      <p>© 2026 SkillForge Academy · Built with React + Vite</p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <CourseGrid />
      <Footer />
    </>
  )
}
