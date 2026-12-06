import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { FavoritesProvider } from "./context/FavoritesContext"
import { ProfileProvider } from "./context/ProfileContext"
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <FavoritesProvider>
        <ProfileProvider>
          <App />
        </ProfileProvider>
      </FavoritesProvider>
    </BrowserRouter>
  </StrictMode>,
)
