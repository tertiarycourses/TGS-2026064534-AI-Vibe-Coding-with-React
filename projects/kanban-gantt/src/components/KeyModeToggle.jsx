// The live switch for the `key` demo. On the left it is the correct
// key={task.id}; flip it and every card is rendered with key={index}, so a
// trainer can reorder a card with typed notes and watch the text jump to the
// wrong card — then flip back and watch it behave.
export default function KeyModeToggle({ useIndexKey, onChange }) {
  return (
    <label className={`key-toggle card${useIndexKey ? ' armed' : ''}`}>
      <input
        type="checkbox"
        checked={useIndexKey}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span>
        <strong>Use index as key (broken)</strong>
        <span className="muted key-toggle-hint">
          {useIndexKey
            ? 'key={index} — type a note, then reorder: the note stays with the slot.'
            : 'key={task.id} — the safe default. Notes follow their card.'}
        </span>
      </span>
    </label>
  )
}
