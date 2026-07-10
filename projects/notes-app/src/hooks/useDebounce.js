import { useState, useEffect } from 'react'

// Returns a copy of `value` that only updates after `value` has stopped
// changing for `delay` milliseconds. Point the search box at the raw value for
// a responsive input, and filter by the debounced value so the list settles.
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)

    // The cleanup function. React runs it before the effect fires again — i.e.
    // on the next keystroke, because `value` changed — and once more on unmount.
    // Cancelling the still-pending timer is the whole trick: every new keystroke
    // clears the previous countdown, so `debounced` only catches up once you
    // pause. Without this clearTimeout you would fire a timer per keystroke and
    // never actually debounce.
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
