import { useParams, useNavigate, Link } from 'react-router-dom'
import Section from '../components/Section'
import EnrollButton from '../components/EnrollButton'
import StarRating from '../components/StarRating'
import ReviewForm from '../components/ReviewForm'
import ReviewList from '../components/ReviewList'
import { useCourse } from '../hooks/useCourse'
import { useReviews } from '../hooks/useReviews'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function CourseDetailPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { course, loading, error } = useCourse(slug)
  const { addItem } = useCart()
  const { user } = useAuth()

  // Reviews load once we know the course id. The hook is a no-op until then.
  const { reviews, myReview, count, average, submit, remove } = useReviews(course?.id)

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
          {course.level} · {course.hours} hours
          {/* The average is DERIVED from the reviews — never stored on the course. */}
          {average != null && (
            <>
              {' · '}
              <StarRating value={Math.round(average)} /> {average} ({count})
            </>
          )}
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

      {/* ---- Reviews (the mini-capstone feature, Lab 6.6) ---- */}
      <h2 style={{ marginTop: '2rem' }}>
        Reviews {count > 0 && <span className="muted">({count})</span>}
      </h2>

      {/* Only signed-in users may write. Everyone may read. */}
      {user ? (
        <ReviewForm existing={myReview} onSubmit={submit} />
      ) : (
        <p className="muted">
          <Link to="/login">Sign in</Link> to write a review.
        </p>
      )}

      <div style={{ marginTop: '1.25rem' }}>
        <ReviewList reviews={reviews} currentUserId={user?.id} onDelete={remove} />
      </div>
    </Section>
  )
}
