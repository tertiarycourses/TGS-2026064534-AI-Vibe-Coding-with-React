// A controlled input. Typing updates App's `search` state, which drives a
// derived filter on every render — it does NOT trigger a refetch.
const SearchBar = ({ value, onChange }) => {
  return (
    <div className='field field-grow'>
      <label htmlFor='search'>Search</label>
      <input
        id='search'
        type='search'
        placeholder='Filter by name or symbol…'
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export default SearchBar
