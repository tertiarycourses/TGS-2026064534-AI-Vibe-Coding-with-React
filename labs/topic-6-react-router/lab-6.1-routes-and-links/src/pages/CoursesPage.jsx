import { useState } from 'react'
import Section from '../components/Section'
import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'
import CourseGrid from '../components/CourseGrid'
import { useCourses } from '../hooks/useCourses'

// The search + filter UI you built in Topic 4/5, now living on its own page.
// For now the filter state is plain component state — Lab 6.2 moves it into the
// URL so a filtered view becomes shareable.
export default function CoursesPage() {
  const { courses, loading, error } = useCourses()
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')

  const needle = query.toLowerCase()
  const visible = courses.filter((c) => {
    const matchesCat = category === 'All' || c.category === category
    const matchesQ =
      !needle ||
      c.title.toLowerCase().includes(needle) ||
      c.summary.toLowerCase().includes(needle)
    return matchesCat && matchesQ
  })

  return (
    <Section id="courses" title="All courses">
      <div
        className="row"
        style={{ gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}
      >
        <SearchBar value={query} onChange={setQuery} />
        <CategoryFilter value={category} onChange={setCategory} />
      </div>

      {loading && (
        <div className="grid">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="skeleton" />
          ))}
        </div>
      )}
      {error && <p className="error">{error}</p>}
      {!loading && !error && <CourseGrid courses={visible} />}
    </Section>
  )
}
