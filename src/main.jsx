import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/global.css'
import { initAnalytics } from './lib/analytics'

const gaId = import.meta.env.VITE_GA_ID 
initAnalytics(gaId)

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)