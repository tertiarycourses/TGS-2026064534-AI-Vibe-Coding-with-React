// The error state. A dead end for the user unless we give them a way out, so
// this always ships a Retry button wired to the hook's refetch().
const ErrorPanel = ({ message, onRetry }) => {
  return (
    <div className='card error-panel' role='alert'>
      <p className='panel-icon'>⚠️</p>
      <h2 className='error'>Could not load coins</h2>
      <p className='muted'>{message}</p>
      <button onClick={onRetry}>Retry</button>
    </div>
  )
}

export default ErrorPanel
