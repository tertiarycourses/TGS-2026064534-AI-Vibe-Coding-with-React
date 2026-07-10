import { useEffect, useState } from 'react'
import { courses, categories } from './data/courses'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import Section from './components/Section'
import SearchBar from './components/SearchBar'
import CategoryFilter from './components/CategoryFilter'
import CourseGrid from './components/CourseGrid'
import CartSummary from './components/CartSummary'

const CART_KEY = 'skillforge-cart'

export default function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  // Lazy initial state: this function runs ONCE, on the first render only, to
  // restore the cart from localStorage. Without the arrow wrapper, the
  // JSON.parse would run on every single render and be thrown away.
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem(CART_KEY)
    return saved ? JSON.parse(saved) : []
  })

  // Effect (a): keep the browser tab title in sync with the cart count.
  // Re-runs whenever `cart` changes because cart is in the dependency array.
  useEffect(() => {
    document.title = cart.length
      ? `SkillForge (${cart.length})`
      : 'SkillForge Academy'
  }, [cart])

  // Effect (b): persist the cart. This is the write side; the lazy initial
  // state above is the read side. Together they survive a page refresh.
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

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
