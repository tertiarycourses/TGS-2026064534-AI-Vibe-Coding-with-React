// Changing the limit changes how many rows the API returns, so this DOES
// refetch: `limit` feeds the request URL, which is the effect's dependency.
const LimitSelector = ({ value, onChange }) => {
  return (
    <div className='field'>
      <label htmlFor='limit'>Show</label>
      <select
        id='limit'
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      >
        <option value='10'>10</option>
        <option value='25'>25</option>
        <option value='50'>50</option>
        <option value='100'>100</option>
      </select>
    </div>
  )
}

export default LimitSelector
