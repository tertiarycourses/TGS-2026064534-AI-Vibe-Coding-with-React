import { useState } from 'react'
import { courses, categories } from './data/courses'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Section from './components/Section'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'
import CourseGrid from './components/CourseGrid'
import CartSummary from './components/CartSummary'

export default function App() {
  // Three independent pieces of state, each its own useState call.
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  // The cart is an array of course ids. It lives HERE, in the closest common
  // parent of every component that reads or changes it — that is "lifting state up".
  const [cart, setCart] = useState([])

  // Derived data: computed fresh on every render from state. No extra state needed.
  const visible = courses.filter((course) => {
    const matchesCategory = category === 'All' || course.category === category
    const matchesSearch = course.title
      .toLowerCase()
      .includes(search.toLowerCase())
    return matchesCategory && matchesSearch
  })

  function enroll(id) {
    // Immutable update: build a NEW array, never cart.push(). The updater form
    // (prev => ...) reads the latest state, so it is safe even if called twice.
    setCart((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }

  function remove(id) {
    setCart((prev) => prev.filter((courseId) => courseId !== id))
  }

  return (
    <>
      <Navbar />
      <Hero />
      <Section id="courses" title="Browse courses">
        <div style={{ display: 'grid', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <SearchBar value={search} onChange={setSearch} />
          <CategoryFilter
            categories={categories}
            active={category}
            onChange={setCategory}
          />
        </div>

        <CartSummary cart={cart} courses={courses} onRemove={remove} />

        <CourseGrid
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
