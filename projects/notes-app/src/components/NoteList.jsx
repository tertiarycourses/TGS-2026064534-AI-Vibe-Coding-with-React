import NoteCard from './NoteCard'
import EmptyState from './EmptyState'

// NoteList receives `onEdit` and `onDelete` but never calls either — it only
// forwards them to each NoteCard. That pass-through is prop drilling: App owns
// the handlers, NoteCard needs them, and NoteList is the middle layer they tunnel
// through. Two levels is fine. Topic 4.4 (and the shopping-cart project) removes
// this plumbing with Context so a deep child can read handlers directly. We keep
// the drilling here on purpose so you can feel the problem Context solves.
const NoteList = ({ notes, totalCount, onEdit, onDelete }) => {
  // Two distinct empty states. "No notes at all" is a different situation from
  // "you have notes, but none match the current search / tag" — say so clearly.
  if (totalCount === 0) {
    return (
      <EmptyState
        title='No notes yet'
        message='Use the "New note" button above to write your first one.'
      />
    )
  }

  if (notes.length === 0) {
    return (
      <EmptyState
        title='No matches'
        message='No notes match your search and the selected tag. Try clearing the filters.'
      />
    )
  }

  return (
    <ul className='grid note-grid'>
      {notes.map((note) => (
        // A stable, unique key per note. Without it React re-uses the wrong DOM
        // node when the list reorders, and edits can appear on the wrong card.
        <NoteCard key={note.id} note={note} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  )
}

export default NoteList
