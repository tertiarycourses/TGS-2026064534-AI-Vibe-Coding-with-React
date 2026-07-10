// The multi-line twin of TextInput. Same controlled contract: label, name,
// value, onChange. Kept separate so the form reads declaratively.
const TextArea = ({ label, name, value, onChange, placeholder, rows = 3 }) => (
  <label className='field'>
    <span className='field-label'>{label}</span>
    <textarea
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
    />
  </label>
)

export default TextArea
