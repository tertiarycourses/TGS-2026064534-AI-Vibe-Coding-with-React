import { createClient } from '@neondatabase/neon-js'
import { BetterAuthReactAdapter } from '@neondatabase/neon-js/auth/react/adapters'

// Vite only exposes env vars to the browser if they start with VITE_.
// Both of these values are safe to ship in the bundle: they are public
// endpoints, not credentials. Row Level Security (Lab 5.4) is what actually
// protects your data.
//
// What must NEVER appear in client code is your Neon connection string
// (DATABASE_URL) — that carries the database password and bypasses RLS entirely.
const dataApiUrl = import.meta.env.VITE_NEON_DATA_API_URL
const authUrl = import.meta.env.VITE_NEON_AUTH_URL

if (!dataApiUrl || !authUrl) {
  throw new Error(
    'Missing Neon env vars. Copy .env.example to .env.local and fill in ' +
      'VITE_NEON_DATA_API_URL and VITE_NEON_AUTH_URL, then restart `npm run dev`.',
  )
}

// One client for both jobs:
//   neon.from('courses').select('*')   -> the Data API (PostgREST over HTTPS)
//   neon.auth.useSession()             -> Neon Auth
// When a user is signed in, their JWT is attached to every Data API request
// automatically, and Postgres reads it back out via auth.user_id().
export const neon = createClient({
  auth: {
    url: authUrl,
    adapter: BetterAuthReactAdapter(),
  },
  dataApi: {
    url: dataApiUrl,
  },
})
