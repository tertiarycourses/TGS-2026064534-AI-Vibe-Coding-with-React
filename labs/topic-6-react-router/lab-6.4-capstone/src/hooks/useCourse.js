import { useState, useEffect } from 'react'
import { neon } from '../lib/neon'

// Loads ONE course by its slug. `.maybeSingle()` returns null (not an error)
// when no row matches, which is exactly what we want for a real 404 page.
//
// Like useCourses, this guards both failure modes: a query error arrives in
// `error` on a resolved promise, while a network error rejects. See useCourses.js.
export function useCourse(slug) {
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    setLoading(true)

    async function load() {
      try {
        const { data, error } = await neon
          .from('courses')
          .select('*')
          .eq('slug', slug)
          .maybeSingle()
        if (!active) return
        if (error) throw new Error(error.message)
        setCourse(data)
        setError(null)
      } catch (err) {
        if (active) setError(err.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    load()
    return () => {
      active = false
    }
  }, [slug])

  return { course, loading, error }
}
