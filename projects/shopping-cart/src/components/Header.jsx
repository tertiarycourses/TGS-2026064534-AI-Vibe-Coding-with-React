import { useState } from 'react'
import { useCart } from '../context/CartContext'
import CartDropdown from './CartDropdown'

export default function Header() {
  const { cart } = useCart()
  const [open, setOpen] = useState(false)

  // Derived during render, never stored. The count is a fact ABOUT the cart, so
  // it is computed from the cart every time rather than kept in its own state
  // that you would have to remember to update.
  const count = cart.reduce((total, item) => total + item.qty, 0)

  return (
    <header className='site-header'>
      <div className='site-header__inner container'>
        <span className='brand'>🛒 ShopKart</span>
        <div className='cart-anchor'>
          <button
            className='cart-toggle'
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
          >
            Cart
            {count > 0 && <span className='cart-badge'>{count}</span>}
          </button>
          {open && <CartDropdown onClose={() => setOpen(false)} />}
        </div>
      </div>
    </header>
  )
}
