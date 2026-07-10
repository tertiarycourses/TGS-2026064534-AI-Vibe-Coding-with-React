import { useState } from 'react'

// Two counters, one feature, two philosophies.
// LEFT  — the vanilla-JS way: you find a DOM node and overwrite it by hand.
// RIGHT — the React way: you change a value and let React patch the DOM for you.
// useState is a preview here; Topic 4 goes deep on it.
export default function DomVsReact() {
  return (
    <section className="container">
      <h2>The Virtual DOM, seen side by side</h2>
      <p className="muted">
        Both buttons increment a number. Watch <em>how</em> each one gets there —
        that difference is the whole reason React exists.
      </p>

      <div
        className="grid"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}
      >
        <ImperativePanel />
        <ReactPanel />
      </div>
    </section>
  )
}

function ImperativePanel() {
  // No state. On every click we reach into the live page, read the current text,
  // and write the new text back. The DOM itself is holding the number for us.
  function bump() {
    const node = document.getElementById('imperative-count')
    node.textContent = String(Number(node.textContent) + 1)
  }

  return (
    <div className="card">
      <span className="badge">Imperative · vanilla DOM</span>
      <h3>You mutate the DOM</h3>
      <p style={{ fontSize: '2rem', margin: '0.5rem 0' }}>
        Count: <span id="imperative-count">0</span>
      </p>
      <button type="button" onClick={bump}>
        +1 by hand
      </button>
      <p className="muted" style={{ marginBottom: 0 }}>
        The handler says <strong>how</strong> to update: find node #imperative-count,
        rewrite its text. The truth lives in a DOM string.
      </p>
    </div>
  )
}

function ReactPanel() {
  const [count, setCount] = useState(0)

  return (
    <div className="card">
      <span className="badge">Declarative · React state</span>
      <h3>React mutates the DOM</h3>
      <p style={{ fontSize: '2rem', margin: '0.5rem 0' }}>
        Count: <span>{count}</span>
      </p>
      <button type="button" onClick={() => setCount(count + 1)}>
        +1 with state
      </button>
      <p className="muted" style={{ marginBottom: 0 }}>
        You only say <strong>what</strong> the UI should be for a given count. React
        re-renders, diffs, and patches the one number that changed.
      </p>
    </div>
  )
}
