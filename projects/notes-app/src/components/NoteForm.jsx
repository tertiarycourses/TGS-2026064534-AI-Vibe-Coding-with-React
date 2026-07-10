import { useState } from 'react'
import TextInput from './TextInput'
import TextArea from './TextArea'

const blankForm = { title: '', body: '', tag: '' }

const NoteForm = ({ editingNote, onSave, onCancel }) => {
  // One state object holds the whole form instead of one useState per field.
  // The lazy initialiser seeds it from the note being edited (or blank for a
  // new note). App remounts this component with a fresh key when you switch
  // notes, so this runs again and the form re-seeds — no useEffect needed.
  const [form, setForm] = useState(() =>
    editingNote
      ? { title: editingNote.title, body: editingNote.body, tag: editingNote.tag }
      : blankForm,
  )

  // ONE handler for every field. `e.target.name` names the field, and the
  // computed key `[e.target.name]` writes to exactly that property. Adding a
  // fourth field never touches this function — that is why it scales.
  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    // Without preventDefault the browser performs its native form submit — a
    // full-page GET/POST navigation that reloads the app and discards all React
    // state. We want to handle the data in JS instead, so we stop that here.
    e.preventDefault()
    const title = form.title.trim()
    if (!title) return // title is required; bail quietly if empty
    onSave({
      title,
      body: form.body.trim(),
      tag: form.tag.trim() || 'General',
    })
  }

  return (
    <form className='card note-form' onSubmit={handleSubmit}>
      <h2>{editingNote ? 'Edit note' : 'New note'}</h2>
      <TextInput
        label='Title'
        name='title'
        value={form.title}
        onChange={handleChange}
        placeholder='Buy oat milk'
        required
      />
      <TextArea
        label='Body'
        name='body'
        value={form.body}
        onChange={handleChange}
        placeholder='From the corner shop'
      />
      <TextInput
        label='Tag'
        name='tag'
        value={form.tag}
        onChange={handleChange}
        placeholder='Errands'
      />
      <div className='row form-actions'>
        <button type='submit'>{editingNote ? 'Save changes' : 'Add note'}</button>
        <button type='button' className='secondary' onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}

export default NoteForm
