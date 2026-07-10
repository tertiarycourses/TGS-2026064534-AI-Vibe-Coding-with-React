// Sorting is applied to data already in memory, so changing it does NOT refetch.
const SortSelector = ({ value, onChange }) => {
  return (
    <div className='field'>
      <label htmlFor='sort'>Sort by</label>
      <select id='sort' value={value} onChange={(e) => onChange(e.target.value)}>
        <option value='market_cap_desc'>Market cap</option>
        <option value='price_desc'>Price (high → low)</option>
        <option value='price_asc'>Price (low → high)</option>
        <option value='change_desc'>24h change (high → low)</option>
        <option value='change_asc'>24h change (low → high)</option>
      </select>
    </div>
  )
}

export default SortSelector
