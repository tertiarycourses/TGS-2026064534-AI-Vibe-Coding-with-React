import { useState, useEffect, useCallback } from 'react'
import { neon } from '../lib/neon'
import { useAuth } from '../context/AuthContext'

// The dashboard's data layer: read the signed-in user's enrollments (joined to
// their course) and create / update / delete them.
//
// RLS on the enrollments table is what actually scopes these queries to the
// current user — the client-side `user` check below only avoids firing a query
// we already know will come back empty. Notice that `select('*')` has no
// `.eq('user_id', ...)` filter anywhere: it does not need one. Postgres removes
// every row that fails `auth.user_id() = user_id` before it is ever sent.
export function useEnrollments() {
  const { user } = useAuth()
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    if (!user) {
      setEnrollments([])
      setLoading(false)
      return
    }
    setLoading(true)
    try {
      // `courses(*)` is a PostgREST embed. It works because enrollments.course_id
      // has a foreign key to courses.id — that FK is what tells the Data API how
      // the two tables join.
      const { data, error } = await neon
        .from('enrollments')
        .select('*, courses(*)')
        .order('created_at', { ascending: false })
      if (error) throw new Error(error.message)
      setEnrollments(data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [user])

  useEffect(() => {
    load()
  }, [load])

  // We never send user_id. The column defaults to auth.user_id(), so Postgres
  // stamps it from the verified JWT — a client cannot enroll on someone's behalf.
  async function enroll(courseId, notes = '') {
    const { data, error } = await neon
      .from('enrollments')
      .insert({ course_id: courseId, status: 'active', notes })
      .select('*, courses(*)')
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
    // every row RLS lets you touch — here, all of your own enrollments.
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
