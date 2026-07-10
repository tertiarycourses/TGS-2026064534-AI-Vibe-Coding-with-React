import { useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useDebounce } from './hooks/useDebounce'
import { seedNotes } from './data/seedNotes'
import NoteForm from './components/NoteForm'
import NoteList from './components/NoteList'
import SearchBar from './components/SearchBar'
import TagFilter from './components/TagFilter'

const App = () => {
  // The single source of truth for notes, persisted to localStorage. On first
  // run it is seeded; after that the stored value wins.
  const [notes, setNotes] = useLocalStorage('quicknotes:notes', seedNotes)

  const [search, setSearch] = useState('')
  const [activeTag, setActiveTag] = useState('All')
  const [editingId, setEditingId] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)

  // The search box updates `search` on every keystroke (snappy input), but we
  // filter by the debounced copy so the list only re-filters ~300ms after you
  // stop typing.
  const debouncedSearch = useDebounce(search, 300)

  const editingNote = notes.find((n) => n.id === editingId) ?? null

  // Derived state, recomputed on every render straight from `notes`. There is
  // deliberately NO useState + useEffect mirroring this list — see the README
  // ("The derived-state anti-pattern") for why that stale-by-one-render version
  // is a bug, not a style choice.
  const query = debouncedSearch.trim().toLowerCase()
  const filteredNotes = notes.filter((note) => {
    const matchesTag = activeTag === 'All' || note.tag === activeTag
    const matchesText =
      query === '' ||
      note.title.toLowerCase().includes(query) ||
      note.body.toLowerCase().includes(query)
    return matchesTag && matchesText
  })

  // Tags are also derived — the chip row is always in sync with the notes.
  const tags = ['All', ...new Set(notes.map((n) => n.tag))]

  const closeForm = () => {
    setEditingId(null)
    setIsFormOpen(false)
  }

  const handleSave = (data) => {
    if (editingId) {
      setNotes((prev) =>
        prev.map((n) => (n.id === editingId ? { ...n, ...data } : n)),
      )
    } else {
      // Immutable update: build a brand-new array rather than push()-ing, so
      // React sees a new reference and re-renders.
      setNotes((prev) => [
        { id: crypto.randomUUID(), createdAt: Date.now(), ...data },
        ...prev,
      ])
    }
    closeForm()
  }

  const handleDelete = (id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id))
    if (id === editingId) closeForm()
  }

  const handleEdit = (id) => {
    setEditingId(id)
    setIsFormOpen(true)
  }

  return (
    <div className='container notes-app'>
      <header className='app-header'>
        <div className='row header-row'>
          <h1>QuickNotes</h1>
          {/* The `0 &&` footgun, written correctly.
              WRONG:  {notes.length && <span>…</span>}
              When notes.length is 0, `0 && anything` evaluates to 0 — and React
              renders the number 0 on the page instead of nothing. Fix it by
              making the left side a real boolean, so a falsy case yields
              `false`, which React renders as nothing. */}
          {notes.length > 0 && <span className='badge'>{notes.length} saved</span>}
        </div>
        <p className='muted'>
          A controlled-form and custom-hooks demo. Your notes are saved in this
          browser and survive a refresh.
        </p>
      </header>

      <div className='toolbar'>
        <SearchBar value={search} onChange={setSearch} />
        <TagFilter tags={tags} activeTag={activeTag} onSelect={setActiveTag} />
      </div>

      {/* Collapsible form: conditionally render the whole form, or a button to
          open it. `key` remounts NoteForm when you switch which note you edit,
          so its internal form state re-seeds from the new note. */}
      <div className='form-region'>
        {isFormOpen ? (
          <NoteForm
            key={editingId ?? 'new'}
            editingNote={editingNote}
            onSave={handleSave}
            onCancel={closeForm}
          />
        ) : (
          <button onClick={() => setIsFormOpen(true)}>+ New note</button>
        )}
      </div>

      <NoteList
        notes={filteredNotes}
        totalCount={notes.length}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  )
}

export default App
