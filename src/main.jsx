import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import { BrowserRouter } from 'react-router-dom'
import { inject } from '@vercel/analytics'
import { ThemeProvider } from './context/ThemeContext'
import { ProjectModalProvider } from './context/ProjectModalContext'
import App from './App'
import './index.css'

inject()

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
