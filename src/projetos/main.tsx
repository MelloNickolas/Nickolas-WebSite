import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import PaginaProjetos from '../components/PaginaProjetos/PaginaProjetos'
import IdiomaProvider from '../i18n/IdiomaProvider'

const METADADOS = {
  titulo: { pt: 'Projetos | Nickolas Mello', en: 'Projects | Nickolas Mello' },
  descricao: {
    pt: 'Todos os projetos de Nickolas Mello, desenvolvedor full-stack C#/.NET e React: sites para clientes da Nebula, sistemas e projetos da faculdade.',
    en: 'Every project by Nickolas Mello, a full-stack C#/.NET and React developer: websites for Nebula clients, systems and university projects.',
  },
}

// Entrada da página /projetos/ (segunda página do site, ver vite.config.ts).
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <IdiomaProvider metadados={METADADOS}>
      <PaginaProjetos />
    </IdiomaProvider>
  </StrictMode>,
)
