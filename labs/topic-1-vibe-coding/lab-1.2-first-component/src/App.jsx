import CourseCard from './components/CourseCard'

export default function App() {
  return (
    <div className="container">
      <h1>SkillForge Academy</h1>
      <p className="muted">Your very first React component.</p>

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
    </div>
  )
}
