import { useEffect, useState } from 'react'

// A countdown to when enrollment "closes". This is the classic effect that
// MUST clean up after itself: it starts a repeating timer.
export default function Countdown({ hours = 24 }) {
  // Lazy initial state again: fix the deadline once, on mount.
  const [deadline] = useState(() => Date.now() + hours * 60 * 60 * 1000)
  const [remaining, setRemaining] = useState(() => deadline - Date.now())

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining(deadline - Date.now())
    }, 1000)

    // The cleanup function. React runs it before the next effect and when the
    // component unmounts. Without it, every re-run would start ANOTHER interval
    // and the old ones would keep firing forever — a memory leak.
    return () => clearInterval(id)
  }, [deadline])

  if (remaining <= 0) {
    return <span className="badge">Enrollment closed</span>
  }

  const totalSeconds = Math.floor(remaining / 1000)
  const hh = Math.floor(totalSeconds / 3600)
  const mm = Math.floor((totalSeconds % 3600) / 60)
  const ss = totalSeconds % 60
  const pad = (n) => String(n).padStart(2, '0')

  return (
    <p className="muted" style={{ margin: '0.75rem 0 0' }}>
      ⏳ Enrollment closes in{' '}
      <strong>
        {pad(hh)}:{pad(mm)}:{pad(ss)}
      </strong>
    </p>
  )
}
