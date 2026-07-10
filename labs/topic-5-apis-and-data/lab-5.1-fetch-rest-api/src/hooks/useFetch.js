import { useEffect, useState } from 'react'

// A generic "read from a URL" hook. Every remote read has the same three
// states — loading, error, data — so we model all three here once and reuse
// this hook everywhere instead of rewriting the useEffect in each component.
export function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // A fresh controller per run lets the cleanup cancel THIS request if the
    // url changes (or the component unmounts) before the response arrives.
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    async function run() {
      try {
        const res = await fetch(url, { signal: controller.signal })
        // fetch() does NOT reject on 404/500. A promise rejection only happens
        // on a network failure, so you MUST check res.ok yourself or a "Not
        // Found" page will sail through as if it were valid data.
        if (!res.ok) throw new Error(`Request failed with status ${res.status}`)
        const json = await res.json()
        setData(json)
      } catch (err) {
        // Aborting a request throws an AbortError. That is expected — it means a
        // newer request replaced this one — so we do not treat it as an error.
        if (err.name !== 'AbortError') setError(err)
      } finally {
        // Only settle loading for the request that actually finished; if this
        // one was aborted, a newer request is still in flight.
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    run()

    // The cleanup function runs before the next effect and on unmount. Aborting
    // here is the fetch equivalent of clearing an interval in Lab 4.2.
    return () => controller.abort()
  }, [url])

  return { data, loading, error }
}
