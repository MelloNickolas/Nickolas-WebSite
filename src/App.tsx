import { useCallback, useState } from 'react'
import Hero from './components/Hero/Hero'
import Loader from './components/Loader/Loader'
import Projetos from './components/Projetos/Projetos'

function App() {
  const [carregando, setCarregando] = useState(true)
  const [heroPronto, setHeroPronto] = useState(false)

  // useCallback: o Loader usa essas funções no useEffect; se mudassem a cada render, ele reiniciaria.
  const aoSair = useCallback(() => setHeroPronto(true), [])
  const aoTerminar = useCallback(() => setCarregando(false), [])

  return (
    <>
      {carregando && <Loader aoSair={aoSair} aoTerminar={aoTerminar} />}
      <Hero animar={heroPronto} />
      <main>
        <Projetos />
      </main>
    </>
  )
}

export default App
