import { createContext, useContext, useEffect, useMemo, useState } from 'react'

// createContext makes a "channel". Anything rendered inside the Provider can read
// its value with useContext — no props passed through the components in between.
const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('skillforge-theme') || 'light')

  // The side effect that actually themes the page: set the attribute index.css
  // reads (:root[data-theme='dark']) and remember the choice for next visit.
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('skillforge-theme', theme)
  }, [theme])

  // Memoise the value object so consumers don't re-render just because App did.
  // A fresh { } every render is a new reference and would defeat that.
  const value = useMemo(
    () => ({
      theme,
      toggleTheme: () => setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
    }),
    [theme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

// The custom-hook guard: if someone calls useTheme outside a ThemeProvider,
// ctx is null. Throwing here turns a confusing "cannot read theme of null"
// deep in a component into a clear, immediate error message.
export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used inside a ThemeProvider')
  return ctx
}
