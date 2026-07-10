import CourseCard from './CourseCard'

// Maps an array of courses to cards. `key={course.id}` gives React a stable
// identity per row — never use the array index here.
export default function CourseGrid({ courses }) {
  if (!courses.length) {
    return <p className="muted">No courses match your search.</p>
  }
  return (
    <div className="grid">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  )
}
