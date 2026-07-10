import CourseCard from './CourseCard'

// The `ref` prop is attached to a wrapper div that is ALWAYS rendered (even when
// there are no results), so scrollIntoView() from App never targets a missing node.
export default function CourseGrid({ courses, cart, onEnroll, onRemove, ref }) {
  return (
    <div ref={ref}>
      {courses.length === 0 ? (
        <p className="muted">No courses match your search.</p>
      ) : (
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
      )}
    </div>
  )
}
