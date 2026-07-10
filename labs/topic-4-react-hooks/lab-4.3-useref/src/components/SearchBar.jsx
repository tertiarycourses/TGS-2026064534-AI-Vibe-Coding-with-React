// React 19: `ref` is just a normal prop on a function component. You destructure
// it like any other prop and attach it to the DOM node you want to expose.
// No forwardRef() wrapper is needed anymore — most tutorials still show it; skip it.
export default function SearchBar({ value, onChange, ref }) {
  return (
    <input
      ref={ref}
      type="search"
      placeholder="Search courses…  (press / to focus)"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  )
}
