// Renders one chip per tag. The active chip is styled differently — a small
// example of deriving className from state. Clicking a chip lifts the choice
// back up to App, which uses it when it computes the filtered list.
const TagFilter = ({ tags, activeTag, onSelect }) => (
  <div className='row tag-filter'>
    {tags.map((tag) => (
      <button
        key={tag}
        className={tag === activeTag ? 'chip chip-active' : 'chip'}
        onClick={() => onSelect(tag)}
      >
        {tag}
      </button>
    ))}
  </div>
)

export default TagFilter
