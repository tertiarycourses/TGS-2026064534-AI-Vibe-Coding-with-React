import { useState } from 'react'

// A runnable demonstration of the key={index} bug (rescued from an older project).
//
// Drop <KeyBugDemo /> into App temporarily. Each row has an UNCONTROLLED input —
// React does not own its text, the DOM node does. That is the whole point: the
// typed text lives on the DOM node, and `key` is what decides which node React
// keeps when the list reorders.
//
//   • Flip the toggle to "key={index}" (broken), type a note into each row,
//     then press "Move first to last". The notes stay put while the labels move
//     past them — the text is stranded on the wrong row.
//   • Flip the toggle back to "key={item.id}" (correct) and reorder again. Now
//     the notes travel WITH their row, because React matches nodes by stable id.
export default function KeyBugDemo() {
  const [items, setItems] = useState([
    { id: 'a', label: 'React Fundamentals' },
    { id: 'b', label: 'Node & Express APIs' },
    { id: 'c', label: 'Postgres for Developers' },
  ])
  const [useIndexKey, setUseIndexKey] = useState(false)

  const rotate = () => {
    // Move the first item to the end — a reorder, which is exactly what breaks
    // index keys (the labels shift by one slot but the DOM nodes do not).
    setItems((prev) => [...prev.slice(1), prev[0]])
  }

  return (
    <div className="card">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h3>🔬 Key bug demo</h3>
        <span className="badge">
          {useIndexKey ? 'key={index} — broken' : 'key={item.id} — correct'}
        </span>
      </div>

      <p className="muted">
        Type a note into each row, then reorder. With index keys the notes get
        stranded on the wrong row; with id keys they follow.
      </p>

      <div className="row" style={{ gap: '0.75rem', margin: '0.75rem 0' }}>
        <button onClick={rotate}>Move first to last</button>
        <button className="secondary" onClick={() => setUseIndexKey((v) => !v)}>
          Use {useIndexKey ? 'key={item.id}' : 'key={index}'}
        </button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.5rem' }}>
        {items.map((item, index) => (
          <li
            // THIS is the line the toggle flips. Same list, same render — only
            // the key strategy changes, and that alone decides the behaviour.
            key={useIndexKey ? index : item.id}
            className="row"
            style={{ gap: '0.75rem', justifyContent: 'space-between' }}
          >
            <span>{item.label}</span>
            <input type="text" placeholder="your notes…" defaultValue="" />
          </li>
        ))}
      </ul>
    </div>
  )
}
