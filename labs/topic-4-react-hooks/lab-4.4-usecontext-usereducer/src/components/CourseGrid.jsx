import CourseCard from './CourseCard'

// Compare this to the Lab 4.3 version: no more cart / onEnroll / onRemove props
// to carry. Each CourseCard now reaches into the cart itself via useCart(), so
// the grid only has to know about the courses it lays out.
export default function CourseGrid({ courses, ref }) {
  return (
    <div ref={ref}>
      {courses.length === 0 ? (
        <p className="muted">No courses match your search.</p>
      ) : (
        <div className="grid">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  )
}
