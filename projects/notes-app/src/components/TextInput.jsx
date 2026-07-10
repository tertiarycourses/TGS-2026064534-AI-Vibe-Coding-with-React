// A presentational, controlled text input. It owns no state — the parent passes
// `value` down and gets edits back through `onChange`. Because the caller sets
// `name`, one generic change handler upstream can tell which field changed.
const TextInput = ({ label, name, value, onChange, placeholder, required = false }) => (
  <label className='field'>
    <span className='field-label'>{label}</span>
    <input
      type='text'
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
    />
  </label>
)

export default TextInput
