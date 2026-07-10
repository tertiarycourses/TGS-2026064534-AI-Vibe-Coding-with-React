import { useState, useEffect } from 'react'

// A drop-in replacement for useState that mirrors its value into localStorage,
// so the state survives a page refresh. Same shape as useState: [value, setValue].
export function useLocalStorage(key, initialValue) {
  // Lazy initialiser (a function, not a value): React runs it exactly once, on
  // the first render, before anything commits. If we read localStorage inline
  // it would run on every re-render for no reason. If nothing is stored yet we
  // fall back to initialValue — this is how the seed notes appear on first run
  // and are ignored on every run after.
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch {
      // Private-mode browsers or corrupt JSON should not crash the app.
      return initialValue
    }
  })

  // Write back whenever the value (or key) changes. This effect also runs once
  // on mount, which harmlessly re-saves what we just read.
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])

  return [value, setValue]
}
