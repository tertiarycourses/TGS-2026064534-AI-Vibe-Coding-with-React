import { categories } from '../data/courses'

// Renders one button per category. The selected one is solid (brand); the rest
// use the shared `.secondary` outline style.
export default function CategoryFilter({ value, onChange }) {
  return (
    <div className="row" style={{ flexWrap: 'wrap', gap: '0.5rem' }}>
      {categories.map((cat) => (
        <button
          key={cat}
          className={cat === value ? '' : 'secondary'}
          onClick={() => onChange(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  )
}
