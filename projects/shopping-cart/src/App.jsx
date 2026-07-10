import Header from './components/Header'
import ProductList from './components/ProductList'

// Notice what App does NOT do: it holds no cart state and passes no cart props.
// Header and ProductList both reach the cart through context on their own.
export default function App() {
  return (
    <>
      <Header />
      <main className='container'>
        <h1>Browse the catalogue</h1>
        <p className='muted'>
          Add a few things, then open the cart in the header. Refresh the page —
          your cart is still there.
        </p>
        <ProductList />
      </main>
    </>
  )
}
