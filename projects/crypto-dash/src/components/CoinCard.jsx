const CoinCard = ({ coin }) => {
  const change = coin.price_change_percentage_24h ?? 0
  const up = change >= 0

  return (
    <article className='card coin-card'>
      <div className='coin-head'>
        <img
          src={coin.image}
          alt=''
          className='coin-image'
          width='40'
          height='40'
        />
        <div>
          <h2 className='coin-name'>{coin.name}</h2>
          <span className='badge'>{coin.symbol.toUpperCase()}</span>
        </div>
      </div>

      <p className='coin-price'>${coin.current_price.toLocaleString()}</p>
      <p
        className='coin-change'
        style={{ color: up ? 'var(--ok)' : 'var(--danger)' }}
      >
        {up ? '▲' : '▼'} {change.toFixed(2)}%
      </p>
      <p className='muted coin-cap'>
        Market cap ${coin.market_cap.toLocaleString()}
      </p>
    </article>
  )
}

export default CoinCard
