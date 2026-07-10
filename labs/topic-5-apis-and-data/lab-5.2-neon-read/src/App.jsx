import { useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Section from './components/Section'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'
import CourseGrid from './components/CourseGrid'
import CartSummary from './components/CartSummary'
import Instructors from './components/Instructors'
import Footer from './components/Footer'
import { useCourses } from './hooks/useCourses'
import { useDebounce } from './hooks/useDebounce'
import { categories } from './data/courses'

// The catalogue now comes from Neon's Data API instead of the local array. The
// search and category logic you built in Topic 4 is unchanged — it just filters
// a list that happens to arrive over the network.
export default function App() {
  const { courses, loading, error } = useCourses()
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

        {error && (
          <p className="error">
            Could not load courses: {error}. Check that you ran neon/schema.sql
            and that .env.local has your VITE_NEON_DATA_API_URL and
            VITE_NEON_AUTH_URL (then restart the dev server).
          </p>
        )}

        {!loading && !error && <CourseGrid courses={filtered} />}
      </Section>

      <Instructors />
      <CartSummary />
      <Footer />
    </>
  )
}
