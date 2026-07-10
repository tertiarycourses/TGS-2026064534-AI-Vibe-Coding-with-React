import { useState, useEffect, useCallback } from 'react'
import { neon } from '../lib/neon'

// The full CRUD surface for the `enrollments` table, in one hook:
//   enroll        -> INSERT
//   (load/reload) -> SELECT
//   updateStatus  -> UPDATE
//   remove        -> DELETE
//
// Call this hook ONCE (in App) and pass the pieces down. Calling it in two
// components would give you two independent copies of `enrollments` that drift
// apart — a mistake AI code makes when it drops the hook into every component.
//
// There is no authentication yet, so every call below runs as the `anonymous`
// role. That role has no privileges on `enrollments`, and the RLS policies only
// admit `authenticated`. Reads therefore come back empty and writes are
// rejected. That failure is deliberate: it is the whole motivation for Lab 5.4.
export function useEnrollments() {
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const { data, error } = await neon
        .from('enrollments')
        .select('*')
        .order('created_at', { ascending: false })
      // Two failure channels (see useCourses in Lab 5.2): a *query* error
      // resolves into `error`, a *network* error rejects. Re-throw the first so
      // one `catch` handles both, and `finally` always clears the spinner.
      if (error) throw new Error(error.message)
      setEnrollments(data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  // Notice we never send `user_id`. The column defaults to auth.user_id(), so
  // Postgres stamps it from the verified JWT — a client cannot enroll on
  // someone else's behalf. Signed out, auth.user_id() is NULL and the insert is
  // refused by the row-level security policy.
  async function enroll(courseId, notes = '') {
    // .select().single() asks Postgres to hand the inserted row straight back,
    // so we can drop it into local state without a second round-trip.
    const { data, error } = await neon
      .from('enrollments')
      .insert({ course_id: courseId, status: 'active', notes })
      .select()
      .single()

    if (error) {
      // 23505 = unique_violation, from `unique (user_id, course_id)`.
      // That means "already enrolled" — handle it, don't show a raw DB error.
      if (error.code === '23505') {
        return { error: { message: 'You are already enrolled in this course.' } }
      }
      return { error }
    }
    setEnrollments((prev) => [data, ...prev])
    return { data }
  }

  async function updateStatus(id, status) {
    // Optimistic update: change local state first so the click feels instant.
    const previous = enrollments
    setEnrollments((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)))

    // The .eq('id', id) is NOT optional. An update() with no filter rewrites
    // every row RLS lets you touch. A missing .eq() is an expensive mistake.
    const { error } = await neon.from('enrollments').update({ status }).eq('id', id)

    if (error) {
      setEnrollments(previous) // Server disagreed — roll the UI back.
      return { error }
    }
    return {}
  }

  async function remove(id) {
    const previous = enrollments
    setEnrollments((prev) => prev.filter((e) => e.id !== id))

    // Same warning: delete() with no filter empties every row you may touch.
    const { error } = await neon.from('enrollments').delete().eq('id', id)

    if (error) {
      setEnrollments(previous)
      return { error }
    }
    return {}
  }

  return { enrollments, loading, error, enroll, updateStatus, remove, reload: load }
}
