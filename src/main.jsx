import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Prerendered pages (see scripts/prerender.mjs) already contain the HTML: hydrate it.
// Client-only routes (account, event details…) are served the empty shell: render.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
