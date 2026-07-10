import { useState } from 'react'
import { useFetch } from './hooks/useFetch'
import SearchBar from './components/SearchBar'
import SortSelector from './components/SortSelector'
import LimitSelector from './components/LimitSelector'
import CoinCard from './components/CoinCard'
import Spinner from './components/Spinner'
import ErrorPanel from './components/ErrorPanel'
import EmptyState from './components/EmptyState'

// Read the base from the environment, fall back to the public CoinGecko URL.
// This is a VITE_ var, so it is compiled into the bundle and is PUBLIC — fine
// for a public base URL, never for a secret. See .env.example / the README.
const API_BASE =
  import.meta.env.VITE_API_URL ||
  'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd'

const App = () => {
  // `limit` is part of the request — changing it refetches.
  const [limit, setLimit] = useState(10)
  // `search` and `sortBy` only shape data already in memory — no refetch.
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('market_cap_desc')

  const url = `${API_BASE}&order=market_cap_desc&per_page=${limit}&page=1&sparkline=false`
  const { data, loading, error, refetch } = useFetch(url)

  const coins = data ?? []

  // Derived data: recomputed on every render from `coins` + the controls.
  // It is deliberately NOT stored in useState — mirroring it into state would
  // let it drift out of sync with the source and force an extra render.
  const visibleCoins = coins
    .filter((coin) => {
      const q = search.trim().toLowerCase()
      if (!q) return true
      return (
        coin.name.toLowerCase().includes(q) ||
        coin.symbol.toLowerCase().includes(q)
      )
    })
    .slice() // copy first: sort() mutates in place, and `coins` must stay stable
    .sort((a, b) => {
      switch (sortBy) {
        case 'price_desc':
          return b.current_price - a.current_price
        case 'price_asc':
          return a.current_price - b.current_price
        case 'change_desc':
          return b.price_change_percentage_24h - a.price_change_percentage_24h
        case 'change_asc':
          return a.price_change_percentage_24h - b.price_change_percentage_24h
        case 'market_cap_desc':
        default:
          return b.market_cap - a.market_cap
      }
    })

  return (
    <div className='container'>
      <header className='dash-header'>
        <h1>🚀 Crypto Dash</h1>
        <p className='muted powered-by'>
          Live top cryptocurrencies by market cap · data from CoinGecko
        </p>
      </header>

      <div className='controls-bar'>
        <SearchBar value={search} onChange={setSearch} />
        <SortSelector value={sortBy} onChange={setSortBy} />
        <LimitSelector value={limit} onChange={setLimit} />
      </div>

      {/* Exactly one of these four branches renders at a time. */}
      {loading && <Spinner count={Math.min(limit, 12)} />}

      {!loading && error && <ErrorPanel message={error} onRetry={refetch} />}

      {!loading && !error && visibleCoins.length === 0 && (
        <EmptyState search={search} onClear={() => setSearch('')} />
      )}

      {!loading && !error && visibleCoins.length > 0 && (
        <main className='grid'>
          {visibleCoins.map((coin) => (
            <CoinCard coin={coin} key={coin.id} />
          ))}
        </main>
      )}
    </div>
  )
}

export default App
