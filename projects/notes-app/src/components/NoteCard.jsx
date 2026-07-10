// The leaf of the tree. `onEdit` and `onDelete` were defined all the way up in
// App and passed through NoteList to get here — this is where they are finally
// called. See the prop-drilling note in NoteList.
const NoteCard = ({ note, onEdit, onDelete }) => (
  <li className='card note-card'>
    <div className='row note-card-head'>
      <h3>{note.title}</h3>
      {note.tag && <span className='badge'>{note.tag}</span>}
    </div>
    {note.body && <p className='note-body'>{note.body}</p>}
    <div className='row note-actions'>
      <button className='secondary' onClick={() => onEdit(note.id)}>
        Edit
      </button>
      <button className='secondary danger-btn' onClick={() => onDelete(note.id)}>
        Delete
      </button>
    </div>
  </li>
)

export default NoteCard
