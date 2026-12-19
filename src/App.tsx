import { startTransition, useCallback, useEffect, useState } from 'react'
import Contato from './components/Contato/Contato'
import Faixa from './components/Faixa/Faixa'
import Hero from './components/Hero/Hero'
import Loader from './components/Loader/Loader'
import Nebula from './components/Nebula/Nebula'
import PatchNotes from './components/PatchNotes/PatchNotes'
import Projetos from './components/Projetos/Projetos'
import Rodape from './components/Rodape/Rodape'
import Sobre from './components/Sobre/Sobre'
import Stack from './components/Stack/Stack'
import Trajetoria from './components/Trajetoria/Trajetoria'
import { useRevelarAoRolar } from './hooks/useRevelarAoRolar'
import { useIdioma } from './i18n/idioma'

// Seções abaixo do topo, na ordem da página. Entram uma por vez depois que o topo aparece.
const SECOES = [
  <Projetos key="projetos" />,
  <Stack key="stack" />,
  <Faixa key="faixa" corDeBaixo="#0f001a" />,
  <Nebula key="nebula" />,
  <Trajetoria key="trajetoria" />,
  <Sobre key="sobre" />,
  <PatchNotes key="patch-notes" />,
  <Contato key="contato" />,
]

function App() {
  const [carregando, setCarregando] = useState(true)
  const [heroPronto, setHeroPronto] = useState(false)
  const [quantas, setQuantas] = useState(0) // quantas seções já entraram
  const todas = quantas === SECOES.length
  const { t } = useIdioma()
  useRevelarAoRolar()

  // Primeiro só o topo (e a tela de carregamento). As outras seções entram logo depois, uma por
  // vez e em transição: cada passo é curto e a tela não trava (antes era ~1 s de uma vez só).
  useEffect(() => {
    if (todas) return
    const passo = setTimeout(() => startTransition(() => setQuantas((n) => n + 1)), 0)
    return () => clearTimeout(passo)
  }, [quantas, todas])

  // Link direto para uma seção (ex.: /#contato): rola até ela assim que ela existir.
  useEffect(() => {
    if (!todas || !location.hash) return
    document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView()
  }, [todas])

  // useCallback: o Loader usa essas funções no useEffect; se mudassem a cada render, ele reiniciaria.
  const aoSair = useCallback(() => setHeroPronto(true), [])
  const aoTerminar = useCallback(() => setCarregando(false), [])

  return (
    <>
      {/* atalho para quem navega pelo teclado: aparece no primeiro Tab e pula o menu do topo */}
      <a className="pular" href="#conteudo">
        {t('Pular para o conteúdo', 'Skip to content')}
      </a>
      {carregando && <Loader aoSair={aoSair} aoTerminar={aoTerminar} />}
      <Hero animar={heroPronto} />
      <main id="conteudo" tabIndex={-1}>
        {SECOES.slice(0, quantas)}
      </main>
      {todas && <Rodape />}
    </>
  )
}

export default App
