import { useEffect, useRef, useState } from 'react'
import { courses, categories } from './data/courses'
import { useCart } from './context/CartContext'
import { useDebounce } from './hooks/useDebounce'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Section from './components/Section'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'
import CourseGrid from './components/CourseGrid'
import CartSummary from './components/CartSummary'
import RenderCounter from './components/RenderCounter'

export default function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  // `search` updates on every keystroke (so the input stays responsive), but the
  // filter reads `debouncedSearch`, which only catches up 300 ms after you stop.
  const debouncedSearch = useDebounce(search, 300)
  const pending = search !== debouncedSearch

  const { cart } = useCart()
  const searchRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    document.title = cart.length
      ? `SkillForge (${cart.length})`
      : 'SkillForge Academy'
  }, [cart])

  useEffect(() => {
    searchRef.current?.focus()
  }, [])

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === '/' && document.activeElement !== searchRef.current) {
        event.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const visible = courses.filter((course) => {
    const matchesCategory = category === 'All' || course.category === category
    const matchesSearch = course.title
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase())
    return matchesCategory && matchesSearch
  })

  function scrollToCourses() {
    gridRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Navbar />
      <Hero />
      <Section id="courses" title="Browse courses">
        <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <SearchBar
            ref={searchRef}
            value={search}
            onChange={setSearch}
            pending={pending}
          />
          <CategoryFilter
            categories={categories}
            active={category}
            onChange={setCategory}
          />
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <button className="secondary" onClick={scrollToCourses}>
              Browse courses ↓
            </button>
            <RenderCounter />
          </div>
        </div>

        <CartSummary courses={courses} />

        <CourseGrid ref={gridRef} courses={visible} />
      </Section>
      <Footer />
    </>
  )
}
