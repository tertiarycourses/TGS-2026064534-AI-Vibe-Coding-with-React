// A controlled search input. It holds no state of its own: `value` comes down
// from App and every keystroke goes straight back up through `onChange`. App
// then debounces that value before filtering.
const SearchBar = ({ value, onChange }) => (
  <div className='search-bar'>
    <input
      type='search'
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder='Search title and body…'
      aria-label='Search notes'
    />
  </div>
)

export default SearchBar
