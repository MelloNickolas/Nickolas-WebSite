import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { linhasDoTempo } from '../../data/trajetoria'
import { useIdioma } from '../../i18n/idioma'
import Cipo from '../Cipo/Cipo'
import Jiboia from '../Jiboia/Jiboia'
import TituloSecao from '../TituloSecao/TituloSecao'
import styles from './Trajetoria.module.css'

const atraso = (ms: number) => ({ '--atraso': `${ms}ms` }) as CSSProperties

const ROTULOS_ABAS = {
  geral: { pt: 'Geral', en: 'All' },
  formacao: { pt: 'Formação', en: 'Education' },
  experiencia: { pt: 'Experiência', en: 'Experience' },
}

type Aba = keyof typeof ROTULOS_ABAS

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
  const { idioma, t, tr } = useIdioma()
  const linhas = useMemo(() => linhasDoTempo(idioma), [idioma])
  const abas = (Object.keys(ROTULOS_ABAS) as Aba[]).map((valor) => ({
    valor,
    rotulo: tr(ROTULOS_ABAS[valor]),
    id: `aba-trajetoria-${valor}`,
    'aria-controls': 'painel-trajetoria',
  }))
  const rotuloLinha = tr(ROTULOS_ABAS[aba])
  const painelRef = useRef<HTMLDivElement>(null)

  // A Geral é bem mais longa: quem troca de aba no meio dela volta para o começo da linha nova,
  // logo abaixo das abas (que estão grudadas no topo), em vez de cair em outra seção.
  const trocarAba = (valor: string) => {
    setAba(valor as Aba)
    const painel = painelRef.current
    if (!painel || painel.getBoundingClientRect().top >= 0) return
    requestAnimationFrame(() => {
      window.scrollTo({ top: painel.getBoundingClientRect().top + window.scrollY - 90 - parseFloat(getComputedStyle(document.documentElement).fontSize) * 4 })
    })
  }

  return (
    <section className={styles.trajetoria} id="trajetoria" aria-labelledby="titulo-trajetoria">
      <div className={styles.container}>
        <header className={styles.cabeca}>
          <TituloSecao id="titulo-trajetoria" texto={t('Minha', 'My')} destaque={t('trajetória', 'journey')} />
          <p className={styles.intro} data-revelar style={atraso(300)}>
            {t(
              'Da ETEC até aqui: a faculdade semestre por semestre e o que já faço no mercado. Escolha uma linha e role, ela se desenha com você.',
              'From technical school to today: university semester by semester and the work I already do. Pick a line and scroll, it draws itself as you go.',
            )}
          </p>
        </header>

        {/* As abas grudam no topo enquanto a linha do tempo passa. */}
        <div className={styles.abas} data-revelar style={atraso(450)}>
          <Cipo
            itens={abas}
            valor={aba}
            onChange={trocarAba}
            ativaAoFocar
            cor="var(--cor-magenta)"
            tamanho="g"
            aria-label={t('Escolha a linha do tempo', 'Choose the timeline')}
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
            key={`${aba}-${idioma}`}
            sobretitulo=""
            titulo=""
            aria-label={t(`Linha do tempo: ${rotuloLinha}`, `Timeline: ${rotuloLinha}`)}
            marcos={linhas[aba]}
            lados={estreita ? 'direita' : 'alternados'}
            cor="var(--cor-magenta)"
            leitura={0.7} // os cartões aparecem quando o nó passa de 70% da tela
            rotuloContador={t('marcos', 'milestones')}
            rotulos={t(
              { agora: 'agora', emBreve: 'em breve', de: 'de', tags: 'Tecnologias e temas', linhaDoTempo: 'Linha do tempo', etapa: 'Marco' },
              { agora: 'now', emBreve: 'soon', de: 'of', tags: 'Technologies and topics', linhaDoTempo: 'Timeline', etapa: 'Milestone' },
            )}
            fim={t('Próximo capítulo: a primeira vaga.', 'Next chapter: my first developer job.')}
          />
        </div>
      </div>
    </section>
  )
}

export default Trajetoria
