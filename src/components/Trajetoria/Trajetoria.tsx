import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { EXPERIENCIA, FORMACAO, GERAL } from '../../data/trajetoria'
import Cipo from '../Cipo/Cipo'
import Jiboia from '../Jiboia/Jiboia'
import TituloSecao from '../TituloSecao/TituloSecao'
import styles from './Trajetoria.module.css'

const atraso = (ms: number) => ({ '--atraso': `${ms}ms` }) as CSSProperties

const LINHAS = {
  geral: { rotulo: 'Geral', marcos: GERAL },
  formacao: { rotulo: 'Formação', marcos: FORMACAO },
  experiencia: { rotulo: 'Experiência', marcos: EXPERIENCIA },
}

type Aba = keyof typeof LINHAS

const ABAS = (Object.keys(LINHAS) as Aba[]).map((valor) => ({
  valor,
  rotulo: LINHAS[valor].rotulo,
  id: `aba-trajetoria-${valor}`,
  'aria-controls': 'painel-trajetoria',
}))

// No celular a linha vai para a esquerda e todos os cartões ficam do mesmo lado.
function useTelaEstreita() {
  const consulta = '(max-width: 768px)'
  const [estreita, setEstreita] = useState(() => window.matchMedia(consulta).matches)
  useEffect(() => {
    const mq = window.matchMedia(consulta)
    const mudar = () => setEstreita(mq.matches)
    mq.addEventListener('change', mudar)
    return () => mq.removeEventListener('change', mudar)
  }, [])
  return estreita
}

/*
  Trajetória: formação e experiência numa linha do tempo que se desenha com a rolagem (Jiboia).
  As abas (Cipó) trocam a linha: as duas juntas, só formação ou só experiência.
  Cada ano novo abre uma faixa que acende quando a linha passa por ela.
*/
function Trajetoria() {
  const [aba, setAba] = useState<Aba>('geral')
  const estreita = useTelaEstreita()
  const linha = LINHAS[aba]
  const painelRef = useRef<HTMLDivElement>(null)

  // A Geral é bem mais longa: quem troca de aba no meio dela volta para o começo da linha nova,
  // logo abaixo das abas (que estão grudadas no topo), em vez de cair em outra seção.
  const trocarAba = (valor: string) => {
    setAba(valor as Aba)
    const painel = painelRef.current
    if (!painel || painel.getBoundingClientRect().top >= 0) return
    requestAnimationFrame(() => {
      window.scrollTo({ top: painel.getBoundingClientRect().top + window.scrollY - 90 })
    })
  }

  return (
    <section className={styles.trajetoria} id="trajetoria" aria-labelledby="titulo-trajetoria">
      <div className={styles.container}>
        <header className={styles.cabeca}>
          <TituloSecao id="titulo-trajetoria" texto="Minha" destaque="trajetória" />
          <p className={styles.intro} data-revelar style={atraso(300)}>
            Da ETEC até aqui: a faculdade semestre por semestre e o que já faço no mercado. Escolha
            uma linha e role, ela se desenha com você.
          </p>
        </header>

        {/* As abas grudam no topo enquanto a linha do tempo passa. */}
        <div className={styles.abas} data-revelar style={atraso(450)}>
          <Cipo
            itens={ABAS}
            valor={aba}
            onChange={trocarAba}
            ativaAoFocar
            cor="var(--cor-magenta)"
            tamanho="g"
            aria-label="Escolha a linha do tempo"
          />
        </div>

        <div
          ref={painelRef}
          id="painel-trajetoria"
          role="tabpanel"
          aria-labelledby={`aba-trajetoria-${aba}`}
          className={`${styles.painel} ${aba === 'geral' ? '' : styles.semCategoria}`}
        >
          {/* key: trocar de aba monta a linha de novo, já no ponto da rolagem. */}
          <Jiboia
            key={aba}
            sobretitulo=""
            titulo=""
            aria-label={`Linha do tempo: ${linha.rotulo}`}
            marcos={linha.marcos}
            lados={estreita ? 'direita' : 'alternados'}
            cor="var(--cor-magenta)"
            leitura={0.7} // os cartões aparecem quando o nó passa de 70% da tela
            rotuloContador="marcos"
            fim="Próximo capítulo: a primeira vaga."
          />
        </div>
      </div>
    </section>
  )
}

export default Trajetoria
