import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import Section from '../components/Section'
import CourseGrid from '../components/CourseGrid'
import { useCourses } from '../hooks/useCourses'

export default function HomePage() {
  const { courses, loading, error } = useCourses()
  const featured = courses.slice(0, 3)

  return (
    <>
      <Hero />
      <Section id="featured" title="Featured courses">
        {loading && (
          <div className="grid">
            {[1, 2, 3].map((n) => (
              <div key={n} className="skeleton" />
            ))}
          </div>
        )}
        {error && <p className="error">{error}</p>}
        {!loading && !error && <CourseGrid courses={featured} />}
        <p style={{ marginTop: '1rem' }}>
          <Link to="/courses">See all courses →</Link>
        </p>
      </Section>
    </>
  )
}
