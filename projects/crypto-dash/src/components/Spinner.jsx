// The loading state. Skeleton cards (shared `.skeleton` class) hold the same
// grid layout the data will fill, so the page doesn't jump when data arrives.
const Spinner = ({ count = 8 }) => {
  return (
    <main className='grid' aria-busy='true' aria-label='Loading coins'>
      {Array.from({ length: count }).map((_, i) => (
        <div className='skeleton' key={i} />
      ))}
    </main>
  )
}

export default Spinner
