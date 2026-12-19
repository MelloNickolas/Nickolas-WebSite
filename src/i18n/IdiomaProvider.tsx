import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { CHAVE, Contexto, idiomaInicial, type Idioma, type Metadados } from './idioma'

/* Guarda o idioma escolhido e mantém a página em dia: lang do <html>, título da aba e descrição. */
function IdiomaProvider({ metadados, children }: { metadados: Metadados; children: ReactNode }) {
  const [idioma, setIdioma] = useState<Idioma>(idiomaInicial)

  // Troca com um cross-fade (View Transition) onde o navegador tem.
  const trocar = useCallback((novo: Idioma) => {
    const mudar = () => setIdioma(novo)
    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (document.startViewTransition && !reduzido) document.startViewTransition(() => flushSync(mudar))
    else mudar()
  }, [])

  // Idioma da página (leitor de tela e tradutor do navegador), título da aba e descrição.
  useEffect(() => {
    document.documentElement.lang = idioma === 'pt' ? 'pt-BR' : 'en'
    document.title = metadados.titulo[idioma]
    document.querySelector('meta[name="description"]')?.setAttribute('content', metadados.descricao[idioma])
    try {
      localStorage.setItem(CHAVE, idioma)
    } catch {
      // sem localStorage: vale só para esta visita
    }
  }, [idioma, metadados])

  const valor = useMemo(() => ({ idioma, trocar }), [idioma, trocar])
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>
}

export default IdiomaProvider
