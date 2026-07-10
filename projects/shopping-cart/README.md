# ShopKart

> Illustrates: Context API + `useReducer` (global state without prop drilling) · maps to Topic 4 (React Hooks), Lab 4.4

## Why this project exists

A cart is the textbook case for global state: the **Add to cart** buttons live deep in the product grid, but the item-count badge lives up in the header — two far-apart corners of the tree that need the same data. Do it with props and you thread `cart` and `addToCart` through every component in between, most of which never touch them. This project builds that painful version first, then deletes the threading with Context so you can see exactly what Context buys you — and, just as important, what it does not.

## Run it

```bash
cd projects/shopping-cart
npm install
npm run dev
```

## The prop-drilled version (start here)

Before the first line of Context, picture doing this with props alone. The cart lives in `App`, because that is the lowest component that sits above **both** the header and the product grid:

```jsx
// App.jsx — the version we are NOT going to keep
function App() {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const count = cart.reduce((n, item) => n + item.qty, 0)

  return (
    <>
      <Header count={count} />
      <ProductList addToCart={addToCart} />
    </>
  )
}
```

Now follow `addToCart` down to the button that actually calls it:

```jsx
// Every component on the path takes a prop it does not use itself.
<ProductList addToCart={addToCart} />          //  passes it on
  <ProductCard addToCart={addToCart} />         //  passes it on
    <AddToCartButton addToCart={addToCart} />   //  finally uses it
```

`ProductList` and `ProductCard` do not add anything to the cart. They carry `addToCart` purely so the button three levels down can reach it. That is **prop drilling**: intermediate components become couriers for data that is none of their business. And `Header` has the mirror-image problem — it needs `count`, and the only place it can get it is `App`, so `App` has to compute and hand it over.

The cost shows up the moment you change your mind. Add a "you might also like" row inside `ProductCard` that also needs `addToCart`, and you are fine — it is already there. But move `AddToCartButton` to a new location, or add a wishlist button that needs the cart from somewhere else, and you get to re-thread props through a fresh chain of components by hand. Every refactor ripples outward through components that only exist on the path.

Context removes the chain. `App` holds no cart state and passes no cart props; `Header` and `AddToCartButton` each reach into the same context directly.

## The concepts, and where to look

| Concept | See it in | One line |
|---|---|---|
| `createContext` / Provider / `useContext` | `src/context/CartContext.jsx` | Create a channel, put a value on it, read it anywhere below. |
| Custom-hook guard | `src/context/CartContext.jsx` — `useCart()` | Throws a clear error if used outside the provider, instead of a cryptic `null` deref. |
| `useReducer` with named actions | `src/state/cartReducer.js` | `ADD` / `REMOVE` / `INCREMENT` / `DECREMENT` / `CLEAR` in one pure function. |
| `useMemo` on the provider value | `src/context/CartContext.jsx` | Stops a new object literal from re-rendering every consumer each render. |
| Split contexts | `ProductsContext.jsx` + `CartContext.jsx` | Read-only catalogue kept apart from the mutable cart to limit re-renders. |
| localStorage persistence | `src/context/CartContext.jsx` | Lazy init reads it once; an effect writes it on every change. |
| Derived values, not stored state | `Header.jsx`, `CartDropdown.jsx` | Count and total are computed from the cart during render. |

## Walkthrough

### 1. One pure reducer owns every cart transition

Instead of a scatter of `setCart` closures, all five ways the cart can change live in one function. Each `case` returns a **new** array; none mutates the one passed in.

```js
// src/state/cartReducer.js
export const initialCart = []

export function cartReducer(cart, action) {
  switch (action.type) {
    case 'ADD': {
      const product = action.payload
      const existing = cart.find((item) => item.id === product.id)
      if (existing) {
        return cart.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        )
      }
      return [...cart, { ...product, qty: 1 }]
    }
    case 'DECREMENT':
      return cart
        .map((item) =>
          item.id === action.payload ? { ...item, qty: item.qty - 1 } : item,
        )
        .filter((item) => item.qty > 0)
    // INCREMENT, REMOVE, CLEAR ...
    default:
      return cart
  }
}
```

Adding a product that is already in the cart bumps its `qty` rather than pushing a duplicate line — the `existing` check in `ADD`. The last `−` on a line drops it, because `DECREMENT` filters out anything that reaches zero.

### 2. The provider wires reducer, persistence, and a memoised value

```jsx
// src/context/CartContext.jsx
export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, initialCart, readStoredCart)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  const value = useMemo(() => ({ cart, dispatch }), [cart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
```

`readStoredCart` is the third argument to `useReducer` — a lazy initialiser that runs **once** to seed the cart from `localStorage`. The effect mirrors every change back. And `value` is memoised — that line is not decoration; skip it and every consumer re-renders on every provider render (see the concept section).

### 3. `useCart` is the only way anyone touches the cart

```jsx
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error('useCart must be used inside <CartProvider>')
  }
  return ctx
}
```

Components never import `CartContext` or call `useContext` directly — they call `useCart()`. The guard turns "you forgot the provider" from a mysterious crash into a sentence that names the fix.

### 4. Consumers derive what they show

The header badge and the cart total are never stored. They are recomputed from the line items each render:

```jsx
// Header.jsx
const count = cart.reduce((total, item) => total + item.qty, 0)

// CartDropdown.jsx
const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)
```

If `count` were its own `useState`, you would have to update it in every action — and the day you forgot, the badge would lie. Derive it and it cannot drift.

## 🎤 Vibe prompt

> Build a React 19 + Vite storefront called ShopKart, no TypeScript, no CSS framework, no backend. Products come from a local `src/data/products.js` array (8 items: id, name, price, emoji image, category). Global cart via Context + `useReducer`, not `useState`. Reducer actions: `ADD` (increment qty if the item already exists, don't duplicate), `REMOVE`, `INCREMENT`, `DECREMENT` (remove the line when qty hits 0), `CLEAR` — keep the reducer pure. Two separate contexts: a read-only `ProductsContext` and a mutable `CartContext`. Expose a `useCart()` hook that throws `'useCart must be used inside <CartProvider>'` when there is no provider. Memoise the provider's `value` object with `useMemo`. Persist the cart to localStorage (lazy init + an effect). A `Header` shows a badge with the total item count and toggles a `CartDropdown` (line items, +/− quantity, remove, clear, total). The count and total must be derived during render, never stored in state.

## 🔍 Read what the AI wrote

- **Is the provider `value` memoised?** Look for `useMemo(() => ({ cart, dispatch }), [cart])`. A raw `value={{ cart, dispatch }}` is the single most common miss — it silently re-renders every consumer.
- **Does `useCart` guard against a missing provider?** A hook that just does `return useContext(CartContext)` will hand back `null` and let the crash happen far from the real bug.
- **Is the reducer pure?** No `cart.push`, no `item.qty++`, no `sort()` on the original array — every case must return a new array. StrictMode runs it twice; a mutating reducer double-applies and corrupts the cart.
- **Are count and total derived, or stored?** Search for a `useState` holding the count or total. There should be none — both come from `reduce` during render.
- **Does `ADD` dedupe?** Adding the same product twice must produce one line with `qty: 2`, not two lines.
- **Is the catalogue really read-only and separate?** Products should have their own context; a single mega-context that also holds the cart makes the whole tree re-render whenever the cart changes.

## 🧠 The concept, properly explained

**What prop drilling actually costs.** Threading a prop through five components to reach the one that needs it is not just typing. Every component on the path takes a parameter it does not use, which quietly widens its interface and makes it read as if it cares about the cart when it does not. Worse, the arrangement is brittle: change *where* the consumer sits, or add a second consumer on a different branch, and you re-thread the prop through a new chain by hand. The components in the middle — `ProductList`, `ProductCard` here — become couriers, and couriers break every time the route changes. Context lets the consumer and the source talk directly, so the couriers can go back to minding their own business.

**Context is dependency injection, not a state manager.** This is the misconception to unlearn. `createContext` does not hold state and cannot update anything. It is a delivery mechanism: it makes one value available to a subtree without passing it through props. Whatever changing state you have still lives in a `useState` or `useReducer` *inside the provider component* — Context just carries the current value (and, here, `dispatch`) down to whoever reads it. So Context solves **distribution** (how does a deep component get this value?). It does not solve **management** (how does the value change over time?) — that is what `useReducer` is doing. Confuse the two and you will reach for Context expecting a Redux and be surprised when nothing re-renders correctly.

**When `useReducer` beats `useState`.** Reach for `useReducer` when the *next* state depends on the *current* state in more than a trivial way, or when one piece of state changes in several distinct ways. Our cart is both: `ADD` has to look through the current items to decide between "bump quantity" and "add a line", and there are five different transitions. As `setCart` closures, that logic scatters across the components that trigger it and gets re-derived each time. As a reducer, every transition is one named `case` in one file you can read top to bottom and test in isolation — `cartReducer(someCart, { type: 'ADD', payload })` is a plain function call, no React required. If instead you had a single boolean or a text input, `useState` is the right tool and a reducer is overkill.

**Why the reducer must be pure — and why StrictMode is your friend.** A reducer must compute the next state purely from its arguments: no mutation of the input, no `Date.now()`, no writing to `localStorage` inside it. React leans on this — it may call your reducer more than once for a single dispatch, and in development **StrictMode deliberately double-invokes it** to flush out impurity. If you had written `item.qty++` or `cart.push(...)`, that double call would apply your change twice and the cart would jump by two, or mutate state React thought it still owned. Because every case here returns a fresh array and touches nothing outside its arguments, running it twice produces the same result as running it once — the double invocation is a free correctness check, not a bug.

**The re-render caveat, with a concrete before/after.** A Context Provider re-renders its consumers whenever the `value` prop is a *new reference* — React compares by identity (`Object.is`), not by contents. An object literal is a brand-new reference every render:

```jsx
// BEFORE — a new object every render. Even a render caused by something
// unrelated hands consumers a fresh `value`, so ALL of them re-render.
return <CartContext.Provider value={{ cart, dispatch }}>{children}</CartContext.Provider>

// AFTER — same object identity until `cart` actually changes.
const value = useMemo(() => ({ cart, dispatch }), [cart])
return <CartContext.Provider value={value}>{children}</CartContext.Provider>
```

`dispatch` from `useReducer` is already stable across renders, so the memo only produces a new `value` when `cart` genuinely changes — which is exactly when consumers *should* re-render. That is also the reason this app uses **two** contexts. The product catalogue never changes, so `ProductsContext` hands down a module constant whose identity is fixed forever — reading it never triggers a re-render. If products and cart shared one context, every `ADD` would change that context's value and re-render every product card too, even though the catalogue did not move. Splitting the contexts keeps each consumer subscribed only to the data it actually depends on.

## 🛠 Your turn

1. **A wishlist context.** Add a third context, `WishlistContext`, with a heart button on each `ProductCard` and a count in the header next to the cart badge. Notice you can drop it in without touching `ProductList` or `ProductCard`'s props — that is the payoff.
2. **A subtotal with quantity discount.** Extend the derived total in `CartDropdown` so that 3+ of the same item takes 10% off that line. Keep it derived — do not add a `discount` field to state.
3. **Move persistence into a reusable hook.** Extract the lazy-read + write-on-change pattern from `CartContext` into a `useLocalStorage(key, initial)` hook, and confirm the cart still survives a refresh. Where does the reducer's lazy initialiser fit?

## Common errors

| Error | Cause | Fix |
|---|---|---|
| `Cannot read properties of null (reading 'cart')` | A component called `useCart()` outside `<CartProvider>` (or you forgot to wrap `<App>`). | Wrap the tree in `<CartProvider>`; the `useCart` guard's message tells you exactly this. |
| Adding an item adds a second row instead of `qty: 2` | The `ADD` case skips the `existing` check and always pushes. | Find the matching line by `id` first; `map` to bump its `qty`, only push when there is no match. |
| The cart quantity jumps by 2 on a single click | The reducer mutates its input (`item.qty++` / `cart.push`); StrictMode's double-invoke applies it twice. | Return new arrays/objects only — spread, `map`, `filter`. Never mutate the argument. |
| Every product card flashes/re-renders when you change the cart | Products and cart share one context, or the provider `value` is a raw object literal. | Split into `ProductsContext` + `CartContext`, and memoise the cart's `value` with `useMemo`. |
| Cart resets to empty on refresh | Persistence effect writes but the initial state ignores `localStorage`. | Seed `useReducer` with the lazy initialiser (`readStoredCart`) as its third argument. |
| The header count is stale after removing an item | The count is stored in its own `useState` and not updated on every action. | Delete that state and derive it: `cart.reduce((n, i) => n + i.qty, 0)` during render. |
