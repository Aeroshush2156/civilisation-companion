import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Fonts are bundled with the app (no requests to Google Fonts): Cormorant for titles,
// Source Serif 4 for text.
import '@fontsource-variable/cormorant'
import '@fontsource-variable/source-serif-4'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
