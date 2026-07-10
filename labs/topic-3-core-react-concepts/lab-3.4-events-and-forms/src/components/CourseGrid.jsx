import CourseCard from './CourseCard'

// Unchanged from Lab 3.3. It renders whatever array it is handed and shows a friendly
// empty state when the array is empty — which now happens when a search matches nothing.
export default function CourseGrid({ courses }) {
  if (courses.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center' }}>
        <p className="muted" style={{ margin: 0 }}>
          No courses match your search. Try a different keyword or category.
        </p>
      </div>
    )
  }

  return (
    <div className="grid">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  )
}
