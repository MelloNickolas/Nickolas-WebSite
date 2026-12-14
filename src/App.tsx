import { useCallback, useState } from 'react'
import Hero from './components/Hero/Hero'
import Loader from './components/Loader/Loader'
import PatchNotes from './components/PatchNotes/PatchNotes'
import Projetos from './components/Projetos/Projetos'
import Sobre from './components/Sobre/Sobre'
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
        <Sobre />
        <PatchNotes />
        <Trajetoria />
      </main>
    </>
  )
}

export default App
