import { useState, useEffect, useCallback } from 'react'

// useFetch(url) → { data, loading, error, refetch }
// Owns the three states of every remote read: loading, error, success.
export function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  // Bumping this re-runs the effect without changing the url (Retry button).
  const [reloadKey, setReloadKey] = useState(0)

  const refetch = useCallback(() => setReloadKey((k) => k + 1), [])

  useEffect(() => {
    // The effect callback itself must NOT be async: an async function returns a
    // Promise, but React expects the callback to return either nothing or a
    // cleanup function. So the awaiting work lives in an inner function.
    const controller = new AbortController()

    const run = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(url, { signal: controller.signal })
        // fetch does NOT reject on a 404 or a 500 — only a network failure
        // rejects. A "successful" HTTP error still resolves, so we must inspect
        // res.ok ourselves and throw to reach the catch block.
        if (!res.ok) {
          throw new Error(`Request failed: ${res.status} ${res.statusText}`)
        }
        const json = await res.json()
        setData(json)
      } catch (err) {
        // AbortError means this request was cancelled because a newer one
        // replaced it (see cleanup below). That is not a failure — swallow it,
        // and let the newer request own the state.
        if (err.name === 'AbortError') return
        setError(err.message)
      } finally {
        // If we aborted, a fresh effect is already running; don't clobber its
        // loading flag.
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    run()

    // Cleanup runs before the next effect (url or reloadKey changed) and on
    // unmount. Aborting the in-flight request stops a slow, stale response from
    // overwriting the data from a newer request.
    return () => controller.abort()
  }, [url, reloadKey])

  return { data, loading, error, refetch }
}
