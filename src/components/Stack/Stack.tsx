import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useTeclasComSetas } from '../../hooks/useTeclasComSetas'
import { GRUPOS, PORTFOLIO, TECNOLOGIAS } from '../../data/stack'
import { useIdioma } from '../../i18n/idioma'
import TituloSecao from '../TituloSecao/TituloSecao'
import styles from './Stack.module.css'

const atraso = (ms: number) => ({ '--atraso': `${ms}ms` }) as CSSProperties

// A demonstração automática passa só pelas tecnologias principais.
const SEQUENCIA = TECNOLOGIAS.filter((t) => t.grupo !== 'tambem').map((t) => t.id)

function useMovimentoReduzido() {
  const [reduzido, setReduzido] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mudar = () => setReduzido(mq.matches)
    mq.addEventListener('change', mudar)
    return () => mq.removeEventListener('change', mudar)
  }, [])
  return reduzido
}

/*
  Stack: um teclado em que cada tecla é uma tecnologia (ícones oficiais).
  Apertar uma tecla mostra no monitor para que eu uso e em quais projetos. Passar o mouse
  (ou tocar) num projeto acende todas as teclas da stack daquele projeto.
  Enquanto ninguém mexe, o teclado "se digita sozinho", passando pelas tecnologias.
*/
function Stack() {
  const secaoRef = useRef<HTMLElement>(null)
  const monitorRef = useRef<HTMLDivElement>(null)
  const tecladoRef = useRef<HTMLDivElement>(null)
  useTeclasComSetas(tecladoRef)
  const [ativa, setAtiva] = useState(SEQUENCIA[0])
  const [foco, setFoco] = useState<string | null>(null) // projeto em destaque
  const [manual, setManual] = useState(false) // a pessoa já mexeu: a demonstração para
  const [visivel, setVisivel] = useState(false)
  const reduzido = useMovimentoReduzido()
  const { t, tr } = useIdioma()
  const nomeProjeto = (p: string) => (p === PORTFOLIO ? t(PORTFOLIO, 'This portfolio') : p)

  const tecnologia = TECNOLOGIAS.find((t) => t.id === ativa) ?? TECNOLOGIAS[0]
  const grupo = GRUPOS.find((g) => g.id === tecnologia.grupo)

  // Só anima quando a seção está na tela.
  useEffect(() => {
    const secao = secaoRef.current
    if (!secao) return
    const io = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.25 })
    io.observe(secao)
    return () => io.disconnect()
  }, [])

  // Demonstração: aperta a próxima tecla a cada 2,6 s até a pessoa interagir.
  useEffect(() => {
    if (manual || reduzido || !visivel) return
    const id = setInterval(() => {
      setAtiva((atual) => SEQUENCIA[(SEQUENCIA.indexOf(atual) + 1) % SEQUENCIA.length])
    }, 2600)
    return () => clearInterval(id)
  }, [manual, reduzido, visivel])

  const apertar = (id: string) => {
    setManual(true)
    setAtiva(id)
    setFoco(null)
    // No celular o monitor fica embaixo do teclado: traz ele para a tela.
    if (window.matchMedia('(max-width: 900px)').matches) {
      requestAnimationFrame(() =>
        monitorRef.current?.scrollIntoView({ block: 'nearest', behavior: reduzido ? 'auto' : 'smooth' }),
      )
    }
  }

  return (
    <section
      ref={secaoRef}
      className={styles.stack}
      id="stack"
      aria-labelledby="titulo-stack"
      data-foco={foco ? '' : undefined}
    >
      <div className={styles.container}>
        <header className={styles.cabeca}>
          <TituloSecao id="titulo-stack" texto={t('Minha', 'My')} destaque="stack" />
          <p className={styles.intro} data-revelar style={atraso(300)}>
            {t(
              'As ferramentas do meu dia a dia. Aperte uma tecla para ver onde usei cada uma, e passe por um projeto para acender a stack inteira dele.',
              'The tools I use every day. Press a key to see where I used each one, and hover a project to light up its whole stack.',
            )}
          </p>
        </header>

        <div className={styles.palco}>
          {/* ---------- Teclado ---------- */}
          <div
            ref={tecladoRef}
            className={styles.teclado}
            role="toolbar"
            aria-label={t('Tecnologias (use as setas)', 'Technologies (use the arrow keys)')}
            data-revelar
            style={atraso(400)}
          >
            {GRUPOS.map((g, indiceGrupo) => {
              const teclas = TECNOLOGIAS.filter((t) => t.grupo === g.id)
              return (
                <div
                  key={g.id}
                  className={`${styles.linha} ${g.id === 'tambem' ? styles.linhaTambem : ''}`}
                  role="group"
                  aria-label={tr(g.nome)}
                >
                  <span className={styles.rotuloLinha} aria-hidden="true">
                    {tr(g.nome)}
                  </span>
                  <div className={styles.teclas}>
                    {teclas.map((t, i) => (
                      <button
                        key={t.id}
                        type="button"
                        className={styles.tecla}
                        aria-pressed={t.id === ativa}
                        data-no-projeto={foco && t.projetos.includes(foco) ? '' : undefined}
                        style={{ '--i': indiceGrupo * 3 + i } as CSSProperties}
                        onClick={() => apertar(t.id)}
                      >
                        <span className={styles.led} aria-hidden="true" />
                        <img src={t.icone} alt="" width={40} height={40} loading="lazy" />
                        <span className={styles.nomeTecla}>{t.nome}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          {/* ---------- Monitor ---------- */}
          <div ref={monitorRef} className={styles.monitor} data-revelar style={atraso(550)}>
            <div className={styles.barra} aria-hidden="true">
              <span className={styles.bolinhas}>
                <i />
                <i />
                <i />
              </span>
              <span className={styles.arquivo}>stack/{tecnologia.id}.md</span>
              <span className={styles.aoVivo}>{manual ? t('você escolheu', 'your pick') : t('demonstração', 'demo')}</span>
            </div>

            {/* key: trocar de tecnologia remonta o conteúdo e reinicia as animações de entrada */}
            {/* leitor de tela: anuncia só o que a pessoa escolheu (a demonstração não fica falando) */}
            <p className={styles.somenteLeitor} aria-live="polite">
              {manual ? `${tecnologia.nome}: ${tr(tecnologia.uso)}` : ''}
            </p>

            <div key={tecnologia.id} className={styles.tela}>
              <div className={styles.topo}>
                <span className={styles.iconeGrande}>
                  <img src={tecnologia.icone} alt="" width={56} height={56} />
                </span>
                <div>
                  <p className={styles.grupo}>{grupo && tr(grupo.nome)}</p>
                  <h3 className={styles.nome}>{tecnologia.nome}</h3>
                </div>
              </div>

              <p className={styles.comentario} aria-hidden="true">
                {t('// para que eu uso', '// what I use it for')}
              </p>
              {/* Texto "digitado": cada letra entra um pouco depois da anterior. */}
              <p className={styles.uso}>
                {[...tr(tecnologia.uso)].map((letra, i) => (
                  <span key={i} style={{ '--i': i } as CSSProperties}>
                    {letra}
                  </span>
                ))}
                <span className={styles.cursor} />
              </p>

              <p className={styles.comentario} aria-hidden="true">
                {t(
                  `// onde usei (${tecnologia.projetos.length} ${tecnologia.projetos.length === 1 ? 'projeto' : 'projetos'})`,
                  `// where I used it (${tecnologia.projetos.length} ${tecnologia.projetos.length === 1 ? 'project' : 'projects'})`,
                )}
              </p>
              <ul className={styles.projetos} aria-label={t(`Projetos com ${tecnologia.nome}`, `Projects with ${tecnologia.nome}`)}>
                {tecnologia.projetos.map((p, i) => (
                  <li key={p} style={{ '--i': i } as CSSProperties}>
                    <button
                      type="button"
                      className={styles.projeto}
                      aria-pressed={foco === p}
                      onMouseEnter={() => setFoco(p)}
                      onMouseLeave={() => setFoco(null)}
                      onFocus={() => setFoco(p)}
                      onBlur={() => setFoco(null)}
                      onClick={() => {
                        setManual(true)
                        setFoco((atual) => (atual === p ? null : p))
                      }}
                    >
                      {nomeProjeto(p)}
                    </button>
                  </li>
                ))}
              </ul>
              <p className={styles.dica} aria-hidden="true">
                {t('Passe por um projeto para ver a stack inteira dele no teclado.', 'Hover a project to see its whole stack on the keyboard.')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Stack
