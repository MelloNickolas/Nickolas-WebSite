import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { flushSync } from 'react-dom'
import { GRUPOS, TECNOLOGIAS, type Tecnologia } from '../../data/stack'
import { LINK_GITHUB, TODOS_PROJETOS, type ProjetoCompleto } from '../../data/todosProjetos'
import styles from './PaginaProjetos.module.css'

// a biblioteca de markdown só baixa quando alguém abre a aba README
const Readme = lazy(() => import('./Readme'))

const INICIO = import.meta.env.BASE_URL
const POR_ID = new Map(TECNOLOGIAS.map((t) => [t.id, t]))
const tecnologiasDe = (p: ProjetoCompleto) =>
  p.stack.map((id) => POR_ID.get(id)).filter((t): t is Tecnologia => Boolean(t))

// Git e GitHub estão em quase todos os projetos: como filtro não ajudam, então não viram tecla
// (continuam na stack dos detalhes). Só viram tecla as tecnologias que aparecem em algum projeto.
const SEMPRE = new Set(['git', 'github'])
const USADAS = new Set(TODOS_PROJETOS.flatMap((p) => p.stack).filter((id) => !SEMPRE.has(id)))
const principais = (p: ProjetoCompleto) => tecnologiasDe(p).filter((t) => !SEMPRE.has(t.id))
const GRUPOS_TECLADO = GRUPOS.map((g) => ({
  ...g,
  teclas: TECNOLOGIAS.filter((t) => t.grupo === g.id && USADAS.has(t.id)),
})).filter((g) => g.teclas.length > 0)

const TOTAL_CLIENTES = TODOS_PROJETOS.filter((p) => p.cliente).length

const reduzido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Troca o filtro com uma View Transition (os cards deslizam para o lugar novo), quando o navegador tem. */
function comTransicao(mudar: () => void) {
  if (!document.startViewTransition || reduzido()) {
    mudar()
    return
  }
  document.startViewTransition(() => flushSync(mudar))
}

function SetaDireita() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  )
}

function IconeGitHub() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.iconeGithub}>
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  )
}

function IconeLivro() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.iconeLivro}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zm0 15A2.5 2.5 0 0 0 6.5 23H20v-5M8 7h8M8 11h6" />
    </svg>
  )
}

/* Capa: o print, quando já existe; senão uma capa gerada com o nome e os ícones da stack. */
function Capa({ projeto, grande = false }: { projeto: ProjetoCompleto; grande?: boolean }) {
  if (projeto.imagem) {
    return (
      <div className={styles.capa}>
        <img src={projeto.imagem} alt={`Tela do projeto ${projeto.nome}`} loading="lazy" />
      </div>
    )
  }
  const icones = principais(projeto).slice(0, 3)
  const repo = projeto.github.split('/').pop()
  return (
    <div className={`${styles.capa} ${styles.capaGerada}`} data-cliente={projeto.cliente || undefined}>
      <span className={styles.capaRepo} aria-hidden="true">
        {'<'}/{'>'} {repo}
      </span>
      <span className={styles.capaIcones} aria-hidden="true">
        {icones.map((t, i) => (
          <span key={t.id} style={{ '--i': i } as CSSProperties}>
            <img src={t.icone} alt="" width={28} height={28} />
          </span>
        ))}
      </span>
      <span className={`${styles.capaNome} ${grande ? styles.capaNomeGrande : ''}`} aria-hidden="true">
        {projeto.nome}
      </span>
    </div>
  )
}

type Aba = 'geral' | 'readme'

/* Painel de detalhes: capa, título e duas abas, Visão geral (descrição e stack) e README (do GitHub). */
function Painel({ projeto, fechar }: { projeto: ProjetoCompleto; fechar: () => void }) {
  const [aba, setAba] = useState<Aba>('geral')
  const abas: { id: Aba; nome: string }[] = projeto.semReadme
    ? []
    : [
        { id: 'geral', nome: 'Visão geral' },
        { id: 'readme', nome: 'README' },
      ]
  const refs = useRef<Record<Aba, HTMLButtonElement | null>>({ geral: null, readme: null })
  const listaAbas = useRef<HTMLDivElement>(null)

  // a barrinha embaixo da aba usa a largura real de cada botão
  useLayoutEffect(() => {
    const lista = listaAbas.current
    const { geral, readme } = refs.current
    if (!lista || !geral || !readme) return
    const medir = () => {
      lista.style.setProperty('--largura-geral', `${geral.offsetWidth}px`)
      lista.style.setProperty('--largura-readme', `${readme.offsetWidth}px`)
    }
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(geral)
    return () => observador.disconnect()
  }, [])

  // setas do teclado trocam de aba, como em qualquer lista de abas
  const teclar = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const proxima: Aba = aba === 'geral' ? 'readme' : 'geral'
    setAba(proxima)
    refs.current[proxima]?.focus()
  }

  return (
    <div className={styles.painel} data-aba={aba}>
      <button type="button" className={styles.fechar} onClick={fechar} aria-label="Fechar">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="m4 4 8 8M12 4l-8 8" />
        </svg>
      </button>
      <Capa projeto={projeto} grande />
      <div className={styles.painelCorpo}>
        <p className={styles.meta}>
          {projeto.cliente && <span className={styles.selo}>Cliente · Nebula</span>}
          <span className={styles.quando}>{projeto.quando}</span>
          {projeto.papel && <span className={styles.quando}>· {projeto.papel}</span>}
        </p>
        <h2 id="titulo-detalhe" className={styles.painelTitulo}>
          {projeto.nome}
        </h2>

        {abas.length > 0 && (
          <div ref={listaAbas} className={styles.abas} role="tablist" aria-label="Seções do projeto" onKeyDown={teclar}>
            {abas.map((a) => (
              <button
                key={a.id}
                ref={(no) => {
                  refs.current[a.id] = no
                }}
                type="button"
                role="tab"
                id={`aba-${a.id}`}
                aria-selected={aba === a.id}
                aria-controls={`conteudo-${a.id}`}
                tabIndex={aba === a.id ? 0 : -1}
                onClick={() => setAba(a.id)}
              >
                {a.id === 'readme' && <IconeLivro />}
                {a.nome}
              </button>
            ))}
            <span className={styles.indicador} aria-hidden="true" />
          </div>
        )}

        {aba === 'geral' ? (
          <div
            className={styles.conteudoAba}
            role={abas.length ? 'tabpanel' : undefined}
            id="conteudo-geral"
            aria-labelledby={abas.length ? 'aba-geral' : undefined}
          >
            <p className={styles.painelTexto}>{projeto.descricao}</p>

            <p className={styles.rotuloStack}>Stack</p>
            <ul className={styles.stackDetalhe}>
              {tecnologiasDe(projeto).map((t, i) => (
                <li key={t.id} style={{ '--i': i } as CSSProperties}>
                  <img src={t.icone} alt="" width={22} height={22} />
                  {t.nome}
                </li>
              ))}
              {projeto.extras.map((x, i) => (
                <li key={x} className={styles.extra} style={{ '--i': projeto.stack.length + i } as CSSProperties}>
                  {x}
                </li>
              ))}
            </ul>

            {!projeto.semReadme && (
              <button type="button" className={styles.chamadaReadme} onClick={() => setAba('readme')}>
                <IconeLivro />
                Ler o README completo aqui
                <SetaDireita />
              </button>
            )}
          </div>
        ) : (
          <div className={styles.conteudoAba} role="tabpanel" id="conteudo-readme" aria-labelledby="aba-readme">
            <Suspense fallback={<p className={styles.painelTexto}>Carregando o README…</p>}>
              <Readme github={projeto.github} />
            </Suspense>
          </div>
        )}

        <div className={styles.acoes}>
          {projeto.site && (
            <a className={styles.botaoPrincipal} href={projeto.site} target="_blank" rel="noopener noreferrer">
              Ver site no ar
              <SetaDireita />
            </a>
          )}
          <a className={styles.botaoSecundario} href={projeto.github} target="_blank" rel="noopener noreferrer">
            <IconeGitHub />
            Ver código no GitHub
          </a>
        </div>
      </div>
    </div>
  )
}

/*
  Página "Todos os projetos": o teclado da Stack vira o filtro (aperta uma tecla, ficam só os
  projetos com ela), com o filtro Cliente · Nebula ao lado. Passar o mouse num card acende a
  stack dele no teclado; clicar abre os detalhes. Os cards entram em cascata ao abrir a página
  e deslizam para o lugar novo a cada filtro.
*/
function PaginaProjetos() {
  const [tecla, setTecla] = useState<string | null>(null)
  const [soCliente, setSoCliente] = useState(false)
  const [foco, setFoco] = useState<string | null>(null)
  const [aberto, setAberto] = useState<ProjetoCompleto | null>(null)
  const [entrou, setEntrou] = useState(false)
  const dialogo = useRef<HTMLDialogElement>(null)

  // dispara a animação de entrada um quadro depois de montar
  useEffect(() => {
    const id = requestAnimationFrame(() => setEntrou(true))
    return () => cancelAnimationFrame(id)
  }, [])

  // abre e fecha o <dialog> junto com o estado
  useEffect(() => {
    const d = dialogo.current
    if (!d) return
    if (aberto && !d.open) d.showModal()
    if (!aberto && d.open) d.close()
  }, [aberto])

  const base = soCliente ? TODOS_PROJETOS.filter((p) => p.cliente) : TODOS_PROJETOS
  const lista = tecla ? base.filter((p) => p.stack.includes(tecla)) : base
  const contagem = (id: string) => base.filter((p) => p.stack.includes(id)).length
  const tecnologiaAtiva = tecla ? POR_ID.get(tecla) : undefined
  const destaque = aberto?.id ?? foco
  const projetoDestaque = TODOS_PROJETOS.find((p) => p.id === destaque)

  const apertar = (id: string) => comTransicao(() => setTecla((atual) => (atual === id ? null : id)))
  const mudarCliente = (valor: boolean) => comTransicao(() => setSoCliente(valor))
  const limpar = () =>
    comTransicao(() => {
      setTecla(null)
      setSoCliente(false)
    })

  return (
    <div className={styles.pagina} data-entrou={entrou || undefined}>
      <header className={styles.barra}>
        <a className={styles.voltar} href={INICIO}>
          <span aria-hidden="true">←</span> Início
        </a>
        <a className={styles.marca} href={INICIO}>
          Nickolas Mello
        </a>
        <a className={styles.github} href={LINK_GITHUB} target="_blank" rel="noopener noreferrer">
          <IconeGitHub />
          Meu GitHub
          <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main className={styles.container}>
        <div className={styles.cabeca}>
          <p className={styles.sobretitulo}>
            <span>{TODOS_PROJETOS.length} projetos</span>
            <span aria-hidden="true">·</span>
            <span>{TOTAL_CLIENTES} para clientes</span>
          </p>
          <h1 className={styles.titulo}>
            <span className={styles.linhaTitulo}>
              <span>Todos os</span>
            </span>
            <span className={styles.linhaTitulo}>
              <span className={styles.destaque}>projetos</span>
            </span>
          </h1>
          <p className={styles.intro}>
            Do primeiro site vendido aos sistemas com IA. Aperte uma tecla para ver só os projetos com
            aquela tecnologia, e passe o mouse num projeto para acender a stack dele.
          </p>
        </div>

        <div className={styles.palco}>
          {/* ---------- Filtros ---------- */}
          <aside className={styles.filtros} aria-label="Filtros" data-foco={destaque ? '' : undefined}>
            <div className={styles.filtrosTopo}>
              <p className={styles.filtrosTitulo}>Filtrar</p>
              {(tecla || soCliente) && (
                <button type="button" className={styles.limpar} onClick={limpar}>
                  Limpar
                </button>
              )}
            </div>

            <div className={styles.segmentos} role="group" aria-label="Tipo de projeto">
              <button type="button" aria-pressed={!soCliente} onClick={() => mudarCliente(false)}>
                Todos
              </button>
              <button type="button" aria-pressed={soCliente} onClick={() => mudarCliente(true)}>
                <span className={styles.pontoNebula} aria-hidden="true" />
                Cliente · Nebula
              </button>
            </div>

            <div className={styles.teclado}>
              {GRUPOS_TECLADO.map((g, ig) => (
                <div key={g.id} className={styles.grupo} role="group" aria-label={g.nome}>
                  <p className={styles.rotuloGrupo} aria-hidden="true">
                    {g.nome}
                  </p>
                  <div className={styles.teclas}>
                    {g.teclas.map((t, i) => {
                      const n = contagem(t.id)
                      return (
                        <button
                          key={t.id}
                          type="button"
                          className={styles.tecla}
                          aria-pressed={tecla === t.id}
                          aria-label={`${t.nome}: ${n} ${n === 1 ? 'projeto' : 'projetos'}`}
                          data-vazia={n === 0 || undefined}
                          data-no-projeto={projetoDestaque?.stack.includes(t.id) || undefined}
                          style={{ '--i': ig * 4 + i } as CSSProperties}
                          onClick={() => apertar(t.id)}
                        >
                          <span className={styles.led} aria-hidden="true" />
                          <span className={styles.qtd} aria-hidden="true">
                            {n}
                          </span>
                          <img src={t.icone} alt="" width={32} height={32} />
                          <span className={styles.nomeTecla}>{t.nome}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>

            <p className={styles.resultado} aria-live="polite">
              {lista.length === TODOS_PROJETOS.length
                ? `Mostrando todos os ${lista.length}`
                : `Mostrando ${lista.length} de ${TODOS_PROJETOS.length}`}
              {tecnologiaAtiva && (
                <>
                  {' '}
                  com <strong>{tecnologiaAtiva.nome}</strong>
                </>
              )}
            </p>
          </aside>

          {/* ---------- Cards ---------- */}
          <div className={styles.areaCards}>
            {lista.length === 0 ? (
              <div className={styles.vazio}>
                <p>
                  Nenhum projeto para cliente com <strong>{tecnologiaAtiva?.nome}</strong> ainda.
                </p>
                <button type="button" className={styles.limpar} onClick={limpar}>
                  Ver todos
                </button>
              </div>
            ) : (
              <ul className={styles.grade}>
                {lista.map((p, i) => {
                  const techs = principais(p)
                  return (
                    <li
                      key={p.id}
                      className={styles.item}
                      style={{ '--i': i, viewTransitionName: `projeto-${p.id}` } as CSSProperties}
                    >
                      <button
                        type="button"
                        className={styles.card}
                        data-cliente={p.cliente || undefined}
                        onMouseEnter={() => setFoco(p.id)}
                        onMouseLeave={() => setFoco(null)}
                        onFocus={() => setFoco(p.id)}
                        onBlur={() => setFoco(null)}
                        onClick={() => setAberto(p)}
                        aria-haspopup="dialog"
                      >
                        <Capa projeto={p} />
                        <span className={styles.corpo}>
                          <span className={styles.meta}>
                            {p.cliente && <span className={styles.selo}>Cliente · Nebula</span>}
                            <span className={styles.quando}>{p.quando}</span>
                          </span>
                          <span className={styles.nome}>{p.nome}</span>
                          <span className={styles.resumo}>{p.resumo}</span>
                          <span className={styles.rodapeCard}>
                            <span className={styles.miniIcones} aria-label={`Stack: ${techs.map((t) => t.nome).join(', ')}`}>
                              {techs.slice(0, 6).map((t) => (
                                <img key={t.id} src={t.icone} alt="" width={20} height={20} title={t.nome} />
                              ))}
                              {techs.length > 6 && <span className={styles.mais}>+{techs.length - 6}</span>}
                            </span>
                            <span className={styles.detalhes}>
                              Detalhes
                              <SetaDireita />
                            </span>
                          </span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </div>
      </main>

      {/* ---------- Detalhes ---------- */}
      <dialog
        ref={dialogo}
        className={styles.dialogo}
        aria-labelledby="titulo-detalhe"
        onClose={() => setAberto(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setAberto(null) // clique fora do painel
        }}
      >
        {aberto && <Painel key={aberto.id} projeto={aberto} fechar={() => setAberto(null)} />}
      </dialog>
    </div>
  )
}

export default PaginaProjetos
