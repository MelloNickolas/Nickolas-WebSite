import { useCallback, useState } from 'react'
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

function App() {
  const [carregando, setCarregando] = useState(true)
  const [heroPronto, setHeroPronto] = useState(false)
  useRevelarAoRolar()

  // useCallback: o Loader usa essas funções no useEffect; se mudassem a cada render, ele reiniciaria.
  const aoSair = useCallback(() => setHeroPronto(true), [])
  const aoTerminar = useCallback(() => setCarregando(false), [])

  return (
    <>
      {carregando && <Loader aoSair={aoSair} aoTerminar={aoTerminar} />}
      <Hero animar={heroPronto} />
      <main>
        <Projetos />
        <Stack />
        <Faixa corDeBaixo="#0f001a" />
        <Nebula />
        <Trajetoria />
        <Sobre />
        <PatchNotes />
        <Contato />
      </main>
      <Rodape />
    </>
  )
}

export default App
