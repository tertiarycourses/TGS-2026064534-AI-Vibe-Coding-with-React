import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import Section from '../components/Section'
import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'
import CourseGrid from '../components/CourseGrid'
import CartSummary from '../components/CartSummary'
import { useCourses } from '../hooks/useCourses'
import { useDebounce } from '../hooks/useDebounce'

// The filter state lives in the URL (?category=...&q=...), not in component
// state. That makes a filtered view shareable, bookmarkable and back-button
// friendly, and it survives a refresh.
export default function CoursesPage() {
  const { courses, loading, error } = useCourses()
  const [searchParams, setSearchParams] = useSearchParams()

  const category = searchParams.get('category') ?? 'All'
  const q = searchParams.get('q') ?? ''

  // Local state for the text box so typing feels instant; the debounced value
  // is what we write to the URL, so we don't push a history entry per keystroke.
  const [query, setQuery] = useState(q)
  const debounced = useDebounce(query, 300)

  useEffect(() => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (debounced) next.set('q', debounced)
        else next.delete('q')
        return next
      },
      { replace: true },
    )
  }, [debounced, setSearchParams])

  const setCategory = (cat) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      if (cat && cat !== 'All') next.set('category', cat)
      else next.delete('category')
      return next
    })
  }

  const needle = q.toLowerCase()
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

      <CartSummary />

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
