import { createContext, useContext } from 'react'
import { neon } from '../lib/neon'

// One place that knows "who is signed in". Any component can read it with
// useAuth(). neon-js stores the session and attaches its JWT to every Data API
// request automatically — that token is what auth.user_id() reads inside your
// RLS policies, and it cannot be forged from the browser.
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  // useSession() is a hook from Neon Auth. `isPending` is true until the session
  // has been resolved on first paint.
  //
  // `loading` is not optional. Without it the UI flashes "signed out" for a
  // moment even for a logged-in user, and — far worse — a route guard
  // (Lab 6.3) bounces them to /login on every refresh.
  const { data, isPending } = neon.auth.useSession()

  const value = {
    session: data?.session ?? null,
    user: data?.user ?? null,
    loading: isPending,
    // Neon Auth is built on Better Auth: sign-up requires a display name, and
    // every call resolves to { data, error } rather than throwing.
    signUp: (email, password, name) =>
      neon.auth.signUp.email({ email, password, name }),
    signIn: (email, password) => neon.auth.signIn.email({ email, password }),
    signOut: () => neon.auth.signOut(),
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === null) {
    throw new Error('useAuth must be used inside an <AuthProvider>')
  }
  return context
}
