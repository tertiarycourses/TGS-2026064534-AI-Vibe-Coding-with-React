// A star rating that works two ways: read-only when you pass just `value`, and
// interactive when you also pass `onChange`. Interactive stars are real
// <button>s so they are keyboard-accessible — never plain divs with onClick.
export default function StarRating({ value, onChange }) {
  const stars = [1, 2, 3, 4, 5]
  if (!onChange) {
    return (
      <span aria-label={`${value} out of 5 stars`}>
        {stars.map((n) => (
          <span key={n} style={{ color: n <= value ? 'var(--warn)' : 'var(--line)' }}>
            ★
          </span>
        ))}
      </span>
    )
  }
  return (
    <span className="row" style={{ gap: '0.15rem' }}>
      {stars.map((n) => (
        <button
          key={n}
          type="button"
          onClick={() => onChange(n)}
          aria-label={`Rate ${n} star${n > 1 ? 's' : ''}`}
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            fontSize: '1.5rem',
            cursor: 'pointer',
            color: n <= value ? 'var(--warn)' : 'var(--line)',
          }}
        >
          ★
        </button>
      ))}
    </span>
  )
}
