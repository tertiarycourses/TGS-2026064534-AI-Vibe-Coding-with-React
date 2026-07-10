import { useState, useEffect } from 'react'
import { neon } from '../lib/neon'

// Loads the whole public catalogue from Neon's Data API. The `anonymous` role
// has GRANT SELECT on courses plus an RLS policy of `using (true)`, which is why
// this read works even while signed out.
//
// A Data API call can fail in TWO different ways, and you must handle both:
//
//   1. A *query* error — bad column name, a missing GRANT, an RLS policy
//      refusing you. The promise RESOLVES and the problem is reported in the
//      `error` field of `{ data, error }`. neon-js does not throw for these.
//   2. A *network* error — a typo in VITE_NEON_DATA_API_URL, DNS failure, an
//      offline laptop. The promise REJECTS, so `error` is never even read.
//
// Handle only the first and one typo in .env.local leaves the UI stuck on the
// loading skeleton forever. The `finally` block guarantees the spinner stops.
export function useCourses() {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    async function load() {
      try {
        const { data, error } = await neon.from('courses').select('*').order('id')
        if (!active) return
        // Turn a query error into a thrown one so both failure modes land in the
        // same `catch`, and `error` is always a string the UI can render.
        if (error) throw new Error(error.message)
        setCourses(data)
        setError(null)
      } catch (err) {
        if (active) setError(err.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    load()
    // `active` guards against setting state after the component unmounted.
    return () => {
      active = false
    }
  }, [])

  return { courses, loading, error }
}
