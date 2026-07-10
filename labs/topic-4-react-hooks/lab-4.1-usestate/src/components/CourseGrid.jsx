import CourseCard from './CourseCard'

// CourseGrid forwards the cart data down to each card. It is a pass-through:
// notice how many props it has to carry just to reach the cards. That "prop
// drilling" is the pain Context will remove in Lab 4.4.
export default function CourseGrid({ courses, cart, onEnroll, onRemove }) {
  if (courses.length === 0) {
    return <p className="muted">No courses match your search.</p>
  }

  return (
    <div className="grid">
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
          enrolled={cart.includes(course.id)}
          onEnroll={onEnroll}
          onRemove={onRemove}
        />
      ))}
    </div>
  )
}
