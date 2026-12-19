import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import PaginaProjetos from '../components/PaginaProjetos/PaginaProjetos'

// Entrada da página /projetos/ (segunda página do site, ver vite.config.ts).
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PaginaProjetos />
  </StrictMode>,
)
