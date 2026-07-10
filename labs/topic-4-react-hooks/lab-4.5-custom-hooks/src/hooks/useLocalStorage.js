import { useEffect, useState } from 'react'

// A custom hook is just a function whose name starts with `use` and which calls
// other hooks. This one has the exact same shape as useState — [value, setValue]
// — but it also mirrors the value into localStorage so it survives a refresh.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored !== null ? JSON.parse(stored) : initialValue
    } catch {
      // Corrupt JSON or a blocked storage API — fall back to the default.
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage can throw in private mode or when the quota is exceeded. Ignore.
    }
  }, [key, value])

  return [value, setValue]
}
