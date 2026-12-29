import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// Valitse mikä harjoitus on näkyvissä:
// import App from './practice01/App.jsx'
// import App from './practice02/App.jsx'
// import App from './practice03/App.jsx'
// import App from './practice04/App.jsx'
import App from './practice05/App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
