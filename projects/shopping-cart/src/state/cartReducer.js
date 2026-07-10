// The cart is an array of line items: { id, name, price, image, category, qty }.
// This reducer is PURE — given the same (cart, action) it returns the same new
// array and never mutates the one passed in. That purity is why React can call
// it twice in StrictMode without corrupting your data.

export const initialCart = []

export function cartReducer(cart, action) {
  switch (action.type) {
    // Add a product. If it is already a line, bump its quantity instead of
    // pushing a duplicate row.
    case 'ADD': {
      const product = action.payload
      const existing = cart.find((item) => item.id === product.id)
      if (existing) {
        return cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      }
      return [...cart, { ...product, qty: 1 }]
    }

    case 'INCREMENT':
      return cart.map((item) =>
        item.id === action.payload ? { ...item, qty: item.qty + 1 } : item
      )

    // Decrement, then drop any line that hit zero — so the last "−" removes it.
    case 'DECREMENT':
      return cart
        .map((item) =>
          item.id === action.payload ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)

    case 'REMOVE':
      return cart.filter((item) => item.id !== action.payload)

    case 'CLEAR':
      return initialCart

    default:
      return cart
  }
}
