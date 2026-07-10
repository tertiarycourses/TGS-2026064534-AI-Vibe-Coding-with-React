import { useEffect, useState } from 'react'

// Returns a copy of `value` that only updates after `delay` ms of quiet. Perfect
// for a search box: filter after the user stops typing, not on every keystroke.
//
// The cleanup is the same idea you met in Lab 4.2's Countdown: each time `value`
// changes, React runs the cleanup (clearTimeout) BEFORE the next effect, so the
// previous pending update is cancelled. Only the last keystroke's timer survives.
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(id)
  }, [value, delay])

  return debounced
}
