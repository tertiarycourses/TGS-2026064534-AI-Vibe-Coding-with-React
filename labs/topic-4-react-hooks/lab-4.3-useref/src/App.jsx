import { useEffect, useRef, useState } from 'react'
import { courses, categories } from './data/courses'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Section from './components/Section'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'
import CourseGrid from './components/CourseGrid'
import CartSummary from './components/CartSummary'
import RenderCounter from './components/RenderCounter'

const CART_KEY = 'skillforge-cart'

export default function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem(CART_KEY)
    return saved ? JSON.parse(saved) : []
  })

  // Two refs into the DOM. useRef(null) gives a stable { current: null } box;
  // React fills in `.current` with the real element after it mounts.
  const searchRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    document.title = cart.length
      ? `SkillForge (${cart.length})`
      : 'SkillForge Academy'
  }, [cart])

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  // Focus the search box once, on mount. The element exists by the time an
  // effect runs, so `.current` is the real <input> here.
  useEffect(() => {
    searchRef.current?.focus()
  }, [])

  // "Press / to search" — a global keyboard shortcut. Note the cleanup: the
  // listener is removed when the component unmounts, so it is never doubled up.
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
      .includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  function enroll(id) {
    setCart((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }

  function remove(id) {
    setCart((prev) => prev.filter((courseId) => courseId !== id))
  }

  function scrollToCourses() {
    // Imperative DOM: reach past React to call a browser method directly.
    gridRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <Navbar />
      <Hero />
      <Section id="courses" title="Browse courses">
        <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <SearchBar ref={searchRef} value={search} onChange={setSearch} />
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

        <CartSummary cart={cart} courses={courses} onRemove={remove} />

        <CourseGrid
          ref={gridRef}
          courses={visible}
          cart={cart}
          onEnroll={enroll}
          onRemove={remove}
        />
      </Section>
      <Footer />
    </>
  )
}
