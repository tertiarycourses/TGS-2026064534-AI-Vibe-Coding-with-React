import { useState } from 'react'

// Presentational. The data and the mutation live in App (via useEnrollments),
// which is why this takes `enrolled` and `onEnroll` as props rather than calling
// the hook itself — two calls would mean two divergent copies of the list.
//
// Until Lab 5.4 adds authentication, clicking this button produces a row-level
// security error. That is the expected result, not a bug in your code.
export default function EnrollButton({ course, enrolled, onEnroll }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState(null)

  const handleEnroll = async () => {
    setBusy(true)
    setError(null)
    // onEnroll() returns { data } or { error } — it never throws, so there is
    // nothing for a try/catch to catch here.
    const { error } = await onEnroll(course.id)
    setBusy(false)
    if (error) setError(error.message)
  }

  if (enrolled) return <button disabled>✓ Enrolled</button>

  return (
    <>
      <button onClick={handleEnroll} disabled={busy}>
        {busy ? 'Enrolling…' : 'Enroll now'}
      </button>
      {error && <p className="error">{error}</p>}
    </>
  )
}
