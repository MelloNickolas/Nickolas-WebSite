import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import IdiomaProvider from './i18n/IdiomaProvider'

// Título da aba e descrição em cada idioma (trocam junto com o PT | EN).
const METADADOS = {
  titulo: { pt: 'Nickolas Mello | Desenvolvedor Full-Stack', en: 'Nickolas Mello | Full-Stack Developer' },
  descricao: {
    pt: 'Portfólio de Nickolas Mello, desenvolvedor full-stack C#/.NET e React. Projetos para clientes reais, stack e trajetória.',
    en: 'Portfolio of Nickolas Mello, a full-stack developer working with C#/.NET and React. Projects for real clients, stack and journey.',
  },
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <IdiomaProvider metadados={METADADOS}>
      <App />
    </IdiomaProvider>
  </StrictMode>,
)
