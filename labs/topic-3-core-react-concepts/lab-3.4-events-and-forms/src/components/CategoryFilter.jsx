// A row of buttons, one per category. The parent tells us which one is `selected`
// and gives us `onSelect` to call when a button is clicked. We pass an argument to the
// handler by wrapping it in an arrow function: onClick={() => onSelect(category)}.
// Writing onClick={onSelect(category)} would CALL it during render, on every render — a bug.
export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div
      className="row"
      role="group"
      aria-label="Filter by category"
      style={{ flexWrap: 'wrap' }}
    >
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={category === selected ? '' : 'secondary'}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
