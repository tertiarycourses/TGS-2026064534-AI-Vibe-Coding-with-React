import { useCart } from '../context/CartContext'

export default function CartDropdown({ onClose }) {
  const { cart, dispatch } = useCart()

  // Both totals are derived from the line items during render — never stored.
  const itemCount = cart.reduce((total, item) => total + item.qty, 0)
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <div className='cart-dropdown card'>
      <div className='cart-dropdown__head'>
        <strong>Your cart</strong>
        <button className='secondary cart-dropdown__close' onClick={onClose}>
          Close
        </button>
      </div>

      {cart.length === 0 ? (
        <p className='muted'>Your cart is empty.</p>
      ) : (
        <>
          <ul className='cart-lines'>
            {cart.map((item) => (
              <li key={item.id} className='cart-line'>
                <span className='cart-line__image' aria-hidden='true'>
                  {item.image}
                </span>
                <span className='cart-line__body'>
                  <span className='cart-line__name'>{item.name}</span>
                  <span className='muted'>${item.price.toFixed(2)} each</span>
                </span>
                <span className='qty'>
                  <button
                    className='secondary qty__btn'
                    onClick={() => dispatch({ type: 'DECREMENT', payload: item.id })}
                    aria-label={`Decrease ${item.name}`}
                  >
                    −
                  </button>
                  <span className='qty__value'>{item.qty}</span>
                  <button
                    className='secondary qty__btn'
                    onClick={() => dispatch({ type: 'INCREMENT', payload: item.id })}
                    aria-label={`Increase ${item.name}`}
                  >
                    +
                  </button>
                </span>
                <button
                  className='secondary cart-line__remove'
                  onClick={() => dispatch({ type: 'REMOVE', payload: item.id })}
                  aria-label={`Remove ${item.name}`}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>

          <div className='cart-dropdown__foot'>
            <span className='muted'>{itemCount} item{itemCount === 1 ? '' : 's'}</span>
            <strong className='cart-total'>${total.toFixed(2)}</strong>
          </div>
          <button
            className='secondary cart-clear'
            onClick={() => dispatch({ type: 'CLEAR' })}
          >
            Clear cart
          </button>
        </>
      )}
    </div>
  )
}
