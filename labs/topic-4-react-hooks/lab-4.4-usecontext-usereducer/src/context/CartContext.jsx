import { createContext, useContext, useMemo, useReducer } from 'react'

const CartContext = createContext(null)

// A reducer is a PURE function: (currentState, action) => nextState. No side
// effects, no mutation — it always returns a brand-new array. Because it is pure
// it is trivial to reason about and to unit-test in isolation.
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return state.includes(action.id) ? state : [...state, action.id]
    case 'REMOVE':
      return state.filter((id) => id !== action.id)
    case 'CLEAR':
      return []
    default:
      throw new Error(`Unknown cart action: ${action.type}`)
  }
}

export function CartProvider({ children }) {
  // useReducer beats useState here: several actions change one value, each next
  // state depends on the previous one, and the actions have names worth reading.
  const [cart, dispatch] = useReducer(cartReducer, [])

  const value = useMemo(
    () => ({
      cart,
      add: (id) => dispatch({ type: 'ADD', id }),
      remove: (id) => dispatch({ type: 'REMOVE', id }),
      clear: () => dispatch({ type: 'CLEAR' }),
    }),
    [cart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside a CartProvider')
  return ctx
}
