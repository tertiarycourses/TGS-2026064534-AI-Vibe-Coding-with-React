// A controlled input: React owns the value, and every keystroke calls back up
// to the parent. It holds no state of its own.
export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      placeholder="Search courses…"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Search courses"
      style={{ maxWidth: '320px' }}
    />
  )
}
