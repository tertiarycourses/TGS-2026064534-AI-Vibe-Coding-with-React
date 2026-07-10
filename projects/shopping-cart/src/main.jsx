import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ProductsProvider } from './context/ProductsContext'
import { CartProvider } from './context/CartContext'

// Two providers, two concerns. Products are read-only and sit on the outside;
// the cart is mutable. StrictMode double-invokes render and the reducer in dev
// on purpose — impure code breaks here, which is where you want to find it.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProductsProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </ProductsProvider>
  </StrictMode>,
)
