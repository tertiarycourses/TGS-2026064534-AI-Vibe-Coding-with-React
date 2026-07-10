import { useParams, useNavigate, Link } from 'react-router-dom'
import Section from '../components/Section'
import EnrollButton from '../components/EnrollButton'
import { useCourse } from '../hooks/useCourse'
import { useCart } from '../context/CartContext'

export default function CourseDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { course, loading, error } = useCourse(slug)
  const { addItem } = useCart()

  if (loading) {
    return (
      <Section>
        <div className="skeleton" />
      </Section>
    )
  }

  if (error) {
    return (
      <Section title="Something went wrong">
        <p className="error">{error}</p>
      </Section>
    )
  }

  // maybeSingle() returned null: no course has this slug. Render a real 404.
  if (!course) {
    return (
      <Section title="Course not found">
        <p className="muted">
          We couldn’t find a course at <code>/courses/{slug}</code>.
        </p>
        <Link to="/courses">← Back to all courses</Link>
      </Section>
    )
  }

  return (
    <Section>
      {/* -1 goes back to wherever the user came from — no hardcoded path. */}
      <button className="secondary" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="card" style={{ marginTop: '1rem' }}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <span style={{ fontSize: '3rem' }}>{course.emoji}</span>
          <span className="badge">{course.category}</span>
        </div>

        <h1>{course.title}</h1>
        <p className="muted">
          {course.level} · {course.hours} hours · ⭐ {course.rating}
        </p>
        <p>{course.summary}</p>

        <div
          className="row"
          style={{ justifyContent: 'space-between', marginTop: '1rem' }}
        >
          <strong>SGD {course.price}</strong>
          <span className="muted">{course.seats} seats left</span>
        </div>

        <div className="row" style={{ gap: '0.75rem', marginTop: '1rem' }}>
          <EnrollButton course={course} />
          <button className="secondary" onClick={() => addItem(course)}>
            Add to cart
          </button>
        </div>
      </div>
    </Section>
  )
}
