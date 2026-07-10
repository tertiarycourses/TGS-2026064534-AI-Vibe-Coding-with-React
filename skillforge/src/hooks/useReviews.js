import { useState, useEffect, useCallback } from 'react'
import { neon } from '../lib/neon'
import { useAuth } from '../context/AuthContext'

// The data layer for the reviews mini-capstone (Lab 6.6).
//
// This is the same shape as useEnrollments — deliberately. Reviews are public
// (anyone may read them, like the catalogue), but only a signed-in user may
// write, and RLS lets them touch only their own row. You never send user_id:
// the column defaults to auth.user_id(), so Postgres stamps it from the JWT.
export function useReviews(courseId) {
  const { user } = useAuth()
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    if (!courseId) return
    setLoading(true)
    try {
      const { data, error } = await neon
        .from('reviews')
        .select('*')
        .eq('course_id', courseId)
        .order('created_at', { ascending: false })
      // Two failure channels (Lab 5.2): a query error resolves into `error`,
      // a network error rejects. Re-throw the first so one catch handles both.
      if (error) throw new Error(error.message)
      setReviews(data)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [courseId])

  useEffect(() => {
    load()
  }, [load])

  // The signed-in user's own review, if any — used to switch the form between
  // "write" and "edit", and to enforce one-per-course in the UI.
  const myReview = reviews.find((r) => r.user_id === user?.id) ?? null

  async function submit({ rating, body }) {
    // upsert-by-hand: update my existing row, or insert a new one.
    const query = myReview
      ? neon.from('reviews').update({ rating, body }).eq('id', myReview.id)
      : neon.from('reviews').insert({ course_id: courseId, rating, body })
    const { error } = await query.select().single()
    if (error) {
      // 23505 = unique_violation: one review per user per course.
      if (error.code === '23505') {
        return { error: { message: 'You have already reviewed this course.' } }
      }
      return { error }
    }
    await load() // refetch so the list and the average stay correct
    return {}
  }

  async function remove(id) {
    const { error } = await neon.from('reviews').delete().eq('id', id)
    if (error) return { error }
    setReviews((prev) => prev.filter((r) => r.id !== id))
    return {}
  }

  // Derived at render — never stored. The average and count fall straight out
  // of the reviews array, so they cannot drift from it.
  const count = reviews.length
  const average = count
    ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / count) * 10) / 10
    : null

  return { reviews, myReview, count, average, loading, error, submit, remove }
}
