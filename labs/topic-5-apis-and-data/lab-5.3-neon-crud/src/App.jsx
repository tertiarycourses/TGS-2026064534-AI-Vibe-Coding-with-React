import { useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Section from './components/Section'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'
import CourseCard from './components/CourseCard'
import EnrollButton from './components/EnrollButton'
import EnrollmentList from './components/EnrollmentList'
import CartSummary from './components/CartSummary'
import Instructors from './components/Instructors'
import Footer from './components/Footer'
import { useCourses } from './hooks/useCourses'
import { useEnrollments } from './hooks/useEnrollments'
import { useDebounce } from './hooks/useDebounce'
import { categories } from './data/courses'

export default function App() {
  const { courses, loading, error } = useCourses()
  // ONE call to the enrollments hook. Its list and its actions are passed down
  // as props, so every card and the "My learning" list read the same state.
  const { enrollments, enroll, updateStatus, remove } = useEnrollments()

  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const search = useDebounce(query, 300)

  const filtered = useMemo(() => {
    return courses.filter((course) => {
      const matchesCategory = category === 'All' || course.category === category
      const matchesSearch = course.title
        .toLowerCase()
        .includes(search.toLowerCase())
      return matchesCategory && matchesSearch
    })
  }, [courses, category, search])

  return (
    <>
      <Navbar />
      <Hero />

      <Section id="courses" title="Course catalogue">
        <div className="row" style={{ flexWrap: 'wrap', marginBottom: '1.25rem' }}>
          <SearchBar value={query} onChange={setQuery} />
          <CategoryFilter
            categories={categories}
            active={category}
            onChange={setCategory}
          />
        </div>

        {loading && (
          <div className="grid">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton" />
            ))}
          </div>
        )}

        {error && <p className="error">Could not load courses: {error}</p>}

        {!loading && !error && (
          <div className="grid">
            {filtered.map((course) => (
              <div
                key={course.id}
                style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}
              >
                <CourseCard course={course} />
                <EnrollButton
                  course={course}
                  enrolled={enrollments.some((e) => e.course_id === course.id)}
                  onEnroll={enroll}
                />
              </div>
            ))}
          </div>
        )}
      </Section>

      <Section id="my-learning" title="My learning">
        <EnrollmentList
          enrollments={enrollments}
          onUpdateStatus={updateStatus}
          onRemove={remove}
        />
      </Section>

      <Instructors />
      <CartSummary />
      <Footer />
    </>
  )
}
