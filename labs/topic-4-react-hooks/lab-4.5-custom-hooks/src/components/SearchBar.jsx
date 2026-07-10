// `pending` is true while the debounce timer is still counting down — i.e. the
// typed text has not yet been applied to the filter. A tiny hint makes the
// 300 ms delay feel intentional instead of laggy.
export default function SearchBar({ value, onChange, pending, ref }) {
  return (
    <div>
      <input
        ref={ref}
        type="search"
        placeholder="Search courses…  (press / to focus)"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {pending && (
        <p className="muted" style={{ margin: '0.25rem 0 0', fontSize: '0.85rem' }}>
          Searching…
        </p>
      )}
    </div>
  )
}
