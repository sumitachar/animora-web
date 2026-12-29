import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' // Added for Route Handling
import { HelmetProvider } from 'react-helmet-async' // Added for Marketing SEO
import { AppProvider } from './context/AppContext' // Added for Global State
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* 1. SEO Context: Handles dynamic titles and meta tags for marketing */}
    <HelmetProvider>
      {/* 2. Business Logic Context: Stores your company state (Animora LLP data) */}
      <AppProvider>
        {/* 3. Routing Context: Enables navigation between Home, About, Products, etc. */}
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </AppProvider>
    </HelmetProvider>
  </StrictMode>,
)