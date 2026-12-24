import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { ProjectModalProvider } from './context/ProjectModalContext'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <ThemeProvider>
          <ProjectModalProvider>
            <App />
          </ProjectModalProvider>
        </ThemeProvider>
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
)

// A blocked analytics request must never prevent the portfolio from loading.
if (import.meta.env.PROD) {
  import('@vercel/analytics')
    .then(({ inject }) => inject())
    .catch(() => { /* Analytics is optional. */ })
}
