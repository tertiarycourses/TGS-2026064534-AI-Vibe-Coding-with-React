// A controlled input. Its `value` comes from props, and every keystroke fires
// `onChange`, which reports the new text up to the parent. The parent owns the text;
// this component only displays it and announces changes. That is what "controlled" means:
// React state is the single source of truth, not the DOM input.
export default function SearchBar({ value, onChange }) {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      style={{ flex: 1, minWidth: '220px' }}
    >
      <label>
        <span
          className="muted"
          style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.25rem' }}
        >
          Search courses
        </span>
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Try 'react' or 'neon'"
        />
      </label>
    </form>
  )
}
