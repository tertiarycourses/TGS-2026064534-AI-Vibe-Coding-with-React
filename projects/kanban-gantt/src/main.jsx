import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// StrictMode double-invokes reducers and render functions in development.
// That is deliberate: it surfaces impure code (mutation, side effects) that
// would otherwise hide. Everything in this app is written to survive it.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
