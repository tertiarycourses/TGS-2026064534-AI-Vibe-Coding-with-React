import { useCart } from '../context/CartContext'

export default function CartSummary() {
  const { items, removeItem, clear, total } = useCart()

  if (!items.length) return null

  return (
    <aside className="card" style={{ marginBottom: '1rem' }}>
      <h3>Your cart</h3>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.5rem' }}>
        {items.map((c) => (
          <li key={c.id} className="row" style={{ justifyContent: 'space-between' }}>
            <span>
              {c.emoji} {c.title}
            </span>
            <span className="row" style={{ gap: '0.5rem' }}>
              <span className="muted">SGD {c.price}</span>
              <button
                className="secondary"
                onClick={() => removeItem(c.id)}
                aria-label={`Remove ${c.title}`}
              >
                ✕
              </button>
            </span>
          </li>
        ))}
      </ul>
      <div
        className="row"
        style={{ justifyContent: 'space-between', marginTop: '0.75rem' }}
      >
        <strong>Total: SGD {total}</strong>
        <button className="secondary" onClick={clear}>
          Clear
        </button>
      </div>
    </aside>
  )
}
