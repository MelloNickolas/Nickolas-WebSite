import { useEffect, useState, type CSSProperties } from 'react'
import { useIdioma } from '../../i18n/idioma'
import { fotosDaTelaAtual } from '../Hero/imagens'
import styles from './Loader.module.css'

const TEMPO_MINIMO = 1200 // não pisca na tela quando tudo já está em cache
const TEMPO_MAXIMO = 5000 // internet lenta: o site abre de qualquer jeito
const PAUSA_BARRA_CHEIA = 400 // deixa ver a barra completa antes de sair
const DURACAO_SAIDA = 800 // igual à transição em Loader.module.css

type Props = {
  aoSair: () => void // começou a subir: o hero já pode animar
  aoTerminar: () => void // saiu da tela: pode ser removido
}

/* Baixa e decodifica uma foto do hero. O navegador reaproveita o mesmo download no <img> do hero. */
function carregarImagem(src: string) {
  const img = new Image()
  img.src = src
  return img.decode().catch(() => undefined)
}

const esperar = (ms: number) => new Promise((resolver) => setTimeout(resolver, ms))

function Loader({ aoSair, aoTerminar }: Props) {
  const [progresso, setProgresso] = useState(0)
  const [saindo, setSaindo] = useState(false)
  const { t } = useIdioma()

  useEffect(() => {
    let cancelado = false
    document.documentElement.style.overflow = 'hidden' // trava a rolagem enquanto carrega

    // O que precisa estar pronto antes de mostrar o site: fontes e a(s) foto(s) do hero
    // do tamanho desta tela (no celular não baixa as fotos grandes do desktop).
    const tarefas: Promise<unknown>[] = [document.fonts.ready, ...fotosDaTelaAtual().map(carregarImagem)]
    let concluidas = 0
    tarefas.forEach((tarefa) =>
      tarefa.then(() => {
        if (cancelado) return
        concluidas += 1
        setProgresso(concluidas / tarefas.length)
      }),
    )

    const tudoPronto = Promise.all([...tarefas, esperar(TEMPO_MINIMO)])

    Promise.race([tudoPronto, esperar(TEMPO_MAXIMO)])
      .then(() => {
        if (cancelado) return
        setProgresso(1)
        return esperar(PAUSA_BARRA_CHEIA)
      })
      .then(() => {
        if (cancelado) return
        setSaindo(true)
        document.documentElement.style.overflow = ''
        aoSair()
        return esperar(DURACAO_SAIDA)
      })
      .then(() => {
        if (!cancelado) aoTerminar()
      })

    return () => {
      cancelado = true
      document.documentElement.style.overflow = ''
    }
  }, [aoSair, aoTerminar])

  return (
    <div
      className={`${styles.loader} ${saindo ? styles.saindo : ''}`}
      role="status"
      aria-live="polite"
      aria-label={saindo ? t('Site carregado', 'Site loaded') : t('Carregando o site', 'Loading the site')}
    >
      <div className={styles.centro}>
        <p className={styles.nome}>Nickolas Mello</p>
        <div className={styles.barra} aria-hidden="true">
          <div className={styles.preenchimento} style={{ '--progresso': progresso } as CSSProperties} />
        </div>
      </div>
    </div>
  )
}

export default Loader
