/*!
 * UI Trem · Linha do tempo com cards
 * https://ui-trem.vercel.app/componentes/jiboia
 *
 * Licença de uso: liberado em projetos seus e nos sites que você faz para clientes.
 * Proibido revender, redistribuir ou incluir em kits, templates ou bibliotecas, pagos
 * ou gratuitos. Uso comercial indevido será tratado com as medidas cabíveis.
 * Termos: https://ui-trem.vercel.app/licenca
 * Cópia registrada: UT-Q3D5-Y7UP
 */
/* Jiboia — linha do tempo vertical que se desenha com a rolagem.
   Uma linha fina corre pelo meio, ondulando de leve entre os marcos. Ao rolar, a tinta avança até a
   linha de leitura (55% da altura visível), com uma ponta acesa; o que falta aparece pontilhado.
   Quando a tinta alcança um marco, o nó salta, enche e solta um anel, e o cartão entra pelo seu lado.
   Subindo, a tinta recolhe e os marcos apagam. Um selo conta "3 de 7 etapas".
   Funciona com a janela ou com um contêiner rolável (prop raiz). Sem JS, tudo aparece aceso.

   Adaptações para o portfólio: faixa de ano (o marco com `ano` diferente do anterior abre uma faixa,
   que acende quando a tinta passa por ela), `subtitulo`, `categoria`, `tags`, `logo` e `destaque` no cartão, ícones de formação e
   links externos abrindo em outra aba. */
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
  type RefObject,
} from 'react'
import './jiboia.css'

/* conjunto pequeno de ícones de traço (24×24, 1.5 px), só formas geométricas */
const ICONES = {
  conversa: <path d="M4 5.5h16v10.5h-9.5L6 19.5V16H4z" />,
  lapis: (
    <>
      <path d="M15.5 4.5l4 4L9 19H5v-4z" />
      <path d="M13.5 6.5l4 4" />
    </>
  ),
  paleta: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="9" cy="9.5" r="1.1" />
      <circle cx="14.5" cy="8.8" r="1.1" />
      <circle cx="15.5" cy="13.8" r="1.1" />
    </>
  ),
  codigo: <path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.5 5l-3 14" />,
  celular: (
    <>
      <rect x="7" y="3" width="10" height="18" rx="2.2" />
      <path d="M11 17.8h2" />
    </>
  ),
  foguete: (
    <>
      <path d="M12 3.2c2.8 1.9 4.2 4.8 4.2 8.6L14.2 16H9.8l-2-4.2c0-3.8 1.4-6.7 4.2-8.6z" />
      <circle cx="12" cy="9.5" r="1.4" />
      <path d="M10 16l-1.6 4M14 16l1.6 4" />
    </>
  ),
  grafico: <path d="M4 4v16h16M8.5 16v-4M12.5 16V8.5M16.5 16v-6" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  // adicionados para a trajetória
  capelo: (
    <>
      <path d="M2.5 9.5L12 5l9.5 4.5L12 14z" />
      <path d="M6.5 11.5v4.2c1.4 1.4 3.3 2.1 5.5 2.1s4.1-.7 5.5-2.1v-4.2" />
      <path d="M21.5 9.5v5" />
    </>
  ),
  medalha: (
    <>
      <circle cx="12" cy="14.5" r="5" />
      <path d="M9 3.5l3 6 3-6M12 12.3v4.4" />
    </>
  ),
  maleta: (
    <>
      <rect x="3.5" y="7.5" width="17" height="12" rx="2" />
      <path d="M9 7.5V5.5h6v2M3.5 12.5h17" />
    </>
  ),
}

type NomeIcone = keyof typeof ICONES

export type Marco = {
  id?: string
  data?: string
  dataISO?: string
  ano?: string // abre uma faixa de ano quando muda em relação ao marco anterior
  titulo: string
  subtitulo?: string // cargo, curso ou instituição, logo abaixo do título
  texto?: ReactNode
  icone?: ReactNode // nome de um ícone do conjunto, um elemento próprio ou null (mostra o número)
  situacao?: 'feito' | 'agora' | 'em-breve'
  categoria?: string
  tags?: string[]
  // logo da empresa ou da escola, como capa no topo do cartão; 'claro' = capa branca (logos escuros), 'escuro' = capa escura
  logo?: { src: string; alt: string; fundo?: 'claro' | 'escuro' }
  // marco especial (ex.: a fundação da Nebula): cartão maior, com brilho, um rótulo e números
  destaque?: { rotulo: string; numeros?: { valor: string; rotulo: string }[] }
  link?: { href: string; rotulo?: string }
}

const MARCOS_PADRAO: Marco[] = [
  { data: 'Semana 1', titulo: 'Conversa inicial', texto: 'Entendemos o negócio, o público e o que precisa sair.', icone: 'conversa', situacao: 'feito' },
  { data: 'Semana 2', titulo: 'Rascunhos', texto: 'Ideias rápidas no papel até achar o caminho.', icone: 'lapis', situacao: 'feito' },
  { data: 'Semana 3', titulo: 'Visual', texto: 'Cores, tipografia e telas, no detalhe.', icone: 'paleta', situacao: 'feito' },
  { data: 'Semana 5', titulo: 'Construção', texto: 'Página por página, testando no celular.', icone: 'codigo', situacao: 'agora' },
  { data: 'Semana 7', titulo: 'Testes', texto: 'Em aparelhos de verdade, com gente de verdade.', icone: 'celular', situacao: 'em-breve' },
  { data: 'Semana 8', titulo: 'No ar', texto: 'Publicamos e acompanhamos de perto.', icone: 'foguete', situacao: 'em-breve' },
  { data: 'Depois', titulo: 'Ajustes', texto: 'Melhorias com o que o uso real mostrar.', icone: 'grafico', situacao: 'em-breve' },
]

// textos fixos do componente (dá para trocar pela prop rotulos, por exemplo em outro idioma)
const ROTULOS_PADRAO = {
  agora: 'agora',
  emBreve: 'em breve',
  de: 'de',
  tags: 'Tecnologias e temas',
  linhaDoTempo: 'Linha do tempo',
  etapa: 'Etapa',
}

type Raiz = HTMLElement | RefObject<HTMLElement | null> | null

// quem rola: a prop raiz (elemento ou ref); null = janela
function acharRaiz(raiz: Raiz): HTMLElement | null {
  const el = raiz && typeof raiz === 'object' && 'current' in raiz ? raiz.current : raiz
  return el && el.nodeType === 1 ? el : null
}

type Tabela = { xs: number[]; ys: number[]; ls: number[]; passo: number }

// comprimento do caminho na altura y (tabela amostrada, y cresce sempre ao longo do caminho)
function comprimentoNaAltura(tab: Tabela, y: number) {
  const { ys, ls } = tab
  const n = ys.length
  if (!n) return 0
  if (y <= ys[0]) return 0
  if (y >= ys[n - 1]) return ls[n - 1]
  let a = 0
  let b = n - 1
  while (b - a > 1) {
    const m = (a + b) >> 1
    if (ys[m] <= y) a = m
    else b = m
  }
  const f = ys[b] === ys[a] ? 0 : (y - ys[a]) / (ys[b] - ys[a])
  return ls[a] + (ls[b] - ls[a]) * f
}

// ponto do caminho num comprimento (interpola a mesma tabela)
function pontoNoComprimento(tab: Tabela, l: number) {
  const { xs, ys, passo } = tab
  const n = xs.length
  if (!n) return { x: 0, y: 0 }
  const i = Math.min(n - 2, Math.max(0, Math.floor(l / passo)))
  if (n < 2) return { x: xs[0], y: ys[0] }
  const f = Math.min(1, Math.max(0, (l - i * passo) / passo))
  return { x: xs[i] + (xs[i + 1] - xs[i]) * f, y: ys[i] + (ys[i + 1] - ys[i]) * f }
}

type EstadoDesenho = {
  tab: Tabela
  L: number
  nos: number[]
  anos: { el: HTMLElement; l: number }[]
  cur: number
  alvo: number
  raf: number
  ultimo: number
  k: number
  kMax: number
  fim: boolean
  visivel: boolean
  iniciado: boolean
}

type Props = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  sobretitulo?: string
  titulo?: string
  marcos?: Marco[]
  lados?: 'alternados' | 'direita' // 'direita': todos à direita, linha à esquerda
  curva?: number // 0 = reta; até 2
  cor?: string // tinta, nós e ponta
  espessura?: number // px
  guia?: boolean // pontilhado apagado por baixo
  contador?: boolean // selo "N de M etapas"
  rotuloContador?: string
  rotulos?: Partial<typeof ROTULOS_PADRAO>
  fim?: string // '' esconde
  leitura?: number // altura da linha de leitura (fração da área visível)
  apagar?: boolean // marcos apagam quando a tinta recua
  raiz?: Raiz // elemento/ref que rola; padrão: janela
  aoAlcancar?: (i: number) => void // quando um marco acende
}

export default function Jiboia({
  sobretitulo = 'Como trabalhamos',
  titulo = 'Do briefing ao ar',
  marcos = MARCOS_PADRAO,
  lados = 'alternados',
  curva = 1,
  cor = '#B5FF39',
  espessura = 2.5,
  guia = true,
  contador = true,
  rotuloContador = 'etapas',
  rotulos: rotulosProp,
  fim = 'E seguimos.',
  leitura = 0.55,
  apagar = true,
  raiz = null,
  aoAlcancar,
  className = '',
  style,
  ...resto
}: Props) {
  const lista = Array.isArray(marcos) ? marcos.filter(Boolean) : []
  const rotulos = { ...ROTULOS_PADRAO, ...rotulosProp }
  const rotuloSituacao = { agora: rotulos.agora, 'em-breve': rotulos.emBreve }
  const total = lista.length

  const secaoRef = useRef<HTMLElement>(null)
  const corpoRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const guiaRef = useRef<SVGPathElement>(null)
  const tintaRef = useRef<SVGPathElement>(null)
  const pontaRef = useRef<HTMLSpanElement>(null)
  const fimRef = useRef<HTMLParagraphElement>(null)
  const nosRef = useRef<(HTMLSpanElement | null)[]>([])
  const anosRef = useRef<(HTMLParagraphElement | null)[]>([])

  // o site só roda no navegador: já nasce pronto e com a preferência de movimento lida
  const [pronto] = useState(true)
  const [reduzido, setReduzido] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visivel, setVisivel] = useState(false)
  const [acesos, setAcesos] = useState(0)
  const [fimAceso, setFimAceso] = useState(false)
  const [rolo, setRolo] = useState<{ atual: number; antes: number | null; sobe: boolean; id: number }>({
    atual: 0,
    antes: null,
    sobe: true,
    id: 0,
  })
  const [anuncio, setAnuncio] = useState('')

  // estado mutável do desenho (não passa pelo React a cada quadro)
  const m = useRef<EstadoDesenho>({
    tab: { xs: [], ys: [], ls: [], passo: 3 },
    L: 0,
    nos: [],
    anos: [],
    cur: 0,
    alvo: 0,
    raf: 0,
    ultimo: 0,
    k: 0,
    kMax: 0,
    fim: false,
    visivel: false,
    iniciado: false,
  })
  const props = useRef({ leitura, apagar, aoAlcancar, reduzido, total, raiz })
  // os laços de desenho leem as props mais recentes por aqui, sem recriar os callbacks
  useLayoutEffect(() => {
    props.current = { leitura, apagar, aoAlcancar, reduzido, total, raiz }
  })

  // movimento reduzido
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const ver = () => setReduzido(mq.matches)
    mq.addEventListener('change', ver)
    return () => mq.removeEventListener('change', ver)
  }, [])

  // aplica tinta, ponta e marcos para o comprimento atual
  const desenhar = useCallback(() => {
    const s = m.current
    const { apagar: apg, aoAlcancar: cb, total: tot } = props.current
    const L = s.L
    const cur = Math.max(0, Math.min(L, s.cur))
    if (tintaRef.current) tintaRef.current.style.strokeDashoffset = String(L - cur)
    if (pontaRef.current) {
      const p = pontoNoComprimento(s.tab, cur)
      pontaRef.current.style.transform = `translate(${p.x}px, ${p.y}px)`
      pontaRef.current.style.opacity = cur > 0.5 ? '1' : '0'
    }
    if (secaoRef.current) secaoRef.current.style.setProperty('--tr-p', L ? (cur / L).toFixed(4) : '0')

    // faixas de ano: acendem quando a tinta passa por elas (direto no DOM, sem render)
    for (const ano of s.anos) {
      const aceso = cur >= ano.l - 0.5 || (!apg && ano.el.dataset.aceso === 'true')
      ano.el.dataset.aceso = aceso ? 'true' : 'false'
    }

    let k = 0
    while (k < s.nos.length && s.nos[k] <= cur + 0.5) k++
    if (!apg) k = Math.max(k, s.kMax)
    const fimAgora = L > 0 && cur >= L - 1
    if (k !== s.k) {
      const antes = s.k
      s.k = k
      if (k > s.kMax) s.kMax = k
      setAcesos(k)
      setRolo((r) => (r.atual === k ? r : { atual: k, antes: r.atual, sobe: k > r.atual, id: r.id + 1 }))
      if (cb && k > antes) for (let i = antes; i < Math.min(k, tot); i++) cb(i)
    }
    if (fimAgora !== s.fim && (apg || fimAgora)) {
      s.fim = fimAgora
      setFimAceso(fimAgora)
    }
  }, [])

  // onde a tinta deveria estar agora: o ponto em que o caminho cruza a linha de leitura
  const calcularAlvo = useCallback(() => {
    const s = m.current
    const corpo = corpoRef.current
    if (!corpo || !s.L) return 0
    if (props.current.reduzido) return s.L
    const caixa = acharRaiz(props.current.raiz)
    let topo = 0
    let altura = window.innerHeight
    if (caixa) {
      const r = caixa.getBoundingClientRect()
      topo = r.top
      altura = caixa.clientHeight
    }
    const linha = topo + altura * props.current.leitura
    const y = linha - corpo.getBoundingClientRect().top
    return comprimentoNaAltura(s.tab, y)
  }, [])

  // laço: a tinta corre atrás do alvo com suavização exponencial (~0,12 s), independente da taxa de quadros
  const passo = useCallback(
    function passoQuadro(t: number) {
      const s = m.current
      s.raf = 0
      const dt = Math.min(0.1, Math.max(0, (t - s.ultimo) / 1000))
      s.ultimo = t
      s.alvo = calcularAlvo()
      s.cur += (s.alvo - s.cur) * (1 - Math.exp(-dt / 0.12))
      if (Math.abs(s.alvo - s.cur) < 0.3) s.cur = s.alvo
      desenhar()
      if (s.cur !== s.alvo && s.visivel) s.raf = requestAnimationFrame(passoQuadro)
    },
    [calcularAlvo, desenhar],
  )

  const acordar = useCallback(() => {
    const s = m.current
    if (s.raf || !s.visivel) return
    s.ultimo = performance.now()
    s.raf = requestAnimationFrame(passo)
  }, [passo])

  // mede nós, monta o caminho em S e amostra a tabela y → comprimento
  const medir = useCallback(() => {
    const s = m.current
    const corpo = corpoRef.current
    const svg = svgRef.current
    const g = guiaRef.current
    const tinta = tintaRef.current
    if (!corpo || !svg || !g || !tinta) return
    const rc = corpo.getBoundingClientRect()
    const w = corpo.clientWidth
    const h = corpo.clientHeight
    const em = parseFloat(getComputedStyle(corpo).fontSize) || 16
    const reta = getComputedStyle(corpo).getPropertyValue('--tr-jiboia-reta').trim() === '1'
    const pts = nosRef.current
      .slice(0, props.current.total)
      .filter((no): no is HTMLSpanElement => Boolean(no))
      .map((no) => {
        const r = no.getBoundingClientRect()
        return {
          x: r.left + r.width / 2 - rc.left,
          y: r.top + r.height / 2 - rc.top,
          lado: no.dataset.lado === 'esquerda' ? -1 : 1,
        }
      })
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`)
    svg.setAttribute('width', String(w))
    svg.setAttribute('height', String(h))
    if (!pts.length) {
      g.setAttribute('d', '')
      tinta.setAttribute('d', '')
      s.L = 0
      s.nos = []
      s.anos = []
      s.tab = { xs: [], ys: [], ls: [], passo: 3 }
      return
    }
    const x0 = pts[0].x
    const curvaAtual = Math.max(0, Math.min(2, Number(corpo.dataset.curva) || 0))
    const umLado = corpo.dataset.lados === 'direita'
    const amp = reta ? 0 : curvaAtual * (umLado ? 0.5 : 2.5) * em
    let d = `M ${x0} 0 L ${pts[0].x} ${pts[0].y}`
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i]
      const b = pts[i + 1]
      const alt = b.y - a.y
      // o S se inclina para o lado do próximo cartão (com um lado só, alterna para não grudar no cartão)
      const dir = umLado ? (i % 2 ? -1 : 1) : b.lado
      d += ` C ${a.x + amp * dir} ${a.y + alt * 0.42} ${b.x - amp * dir * 0.35} ${b.y - alt * 0.42} ${b.x} ${b.y}`
    }
    const ult = pts[pts.length - 1]
    let yFim = ult.y + 3 * em
    if (fimRef.current) {
      const rf = fimRef.current.getBoundingClientRect()
      yFim = Math.max(ult.y + 1, rf.top - rc.top - 0.35 * em)
    }
    d += ` L ${ult.x} ${yFim}`
    g.setAttribute('d', d)
    tinta.setAttribute('d', d)

    const L = g.getTotalLength()
    const passoA = 3
    const n = Math.max(2, Math.ceil(L / passoA) + 1)
    const xs = new Array<number>(n)
    const ys = new Array<number>(n)
    const ls = new Array<number>(n)
    let maxY = -Infinity
    for (let i = 0; i < n; i++) {
      const l = Math.min(L, i * passoA)
      const p = g.getPointAtLength(l)
      xs[i] = p.x
      maxY = Math.max(maxY, p.y) // garante y sempre crescente para a busca binária
      ys[i] = maxY
      ls[i] = l
    }
    s.tab = { xs, ys, ls, passo: passoA }
    s.L = L
    s.nos = pts.map((p) => comprimentoNaAltura(s.tab, p.y))
    s.anos = anosRef.current
      .slice(0, props.current.total)
      .filter((el): el is HTMLParagraphElement => Boolean(el && el.isConnected))
      .map((el) => {
        const r = el.getBoundingClientRect()
        return { el, l: comprimentoNaAltura(s.tab, r.top + r.height / 2 - rc.top) }
      })
    tinta.style.strokeDasharray = `${L} ${L}`
    if (s.cur > L) s.cur = L
  }, [])

  // monta o caminho e acompanha mudanças de tamanho (inclusive texto maior)
  useLayoutEffect(() => {
    const corpo = corpoRef.current
    if (!corpo) return undefined
    const refazer = () => {
      medir()
      const s = m.current
      s.alvo = calcularAlvo()
      if (!s.iniciado || props.current.reduzido) {
        s.cur = s.alvo
        s.iniciado = true
      }
      desenhar()
      acordar()
    }
    refazer()
    const ro = new ResizeObserver(refazer)
    ro.observe(corpo)
    return () => ro.disconnect()
  }, [medir, calcularAlvo, desenhar, acordar, total, lados, curva, fim, marcos, reduzido, espessura])

  // rolagem (janela ou contêiner) e visibilidade
  useEffect(() => {
    const s = m.current
    const caixa = acharRaiz(raiz)
    const alvoRolagem: HTMLElement | Window = caixa || window
    const aoRolar = () => acordar()
    alvoRolagem.addEventListener('scroll', aoRolar, { passive: true })
    window.addEventListener('resize', aoRolar, { passive: true })
    const io = new IntersectionObserver(
      ([e]) => {
        s.visivel = e.isIntersecting
        setVisivel(e.isIntersecting)
        if (e.isIntersecting) acordar()
        else if (s.raf) {
          cancelAnimationFrame(s.raf)
          s.raf = 0
        }
      },
      { root: caixa, rootMargin: '15% 0px' },
    )
    if (secaoRef.current) io.observe(secaoRef.current)
    return () => {
      alvoRolagem.removeEventListener('scroll', aoRolar)
      window.removeEventListener('resize', aoRolar)
      io.disconnect()
      if (s.raf) cancelAnimationFrame(s.raf)
      s.raf = 0
    }
  }, [raiz, acordar])

  // apagar desligado: o que já acendeu fica aceso; religado: volta a seguir a tinta
  useEffect(() => {
    const s = m.current
    if (apagar) s.kMax = s.k
    desenhar()
  }, [apagar, desenhar])

  // leitor de tela: anuncia só quando a rolagem assenta
  useEffect(() => {
    if (reduzido || !acesos) return undefined
    const id = setTimeout(() => setAnuncio(`${rotulos.etapa} ${acesos} ${rotulos.de} ${total}`), 500)
    return () => clearTimeout(id)
  }, [acesos, total, reduzido, rotulos.etapa, rotulos.de])

  const umLado = lados === 'direita'
  const classes = ['tr-jiboia', umLado ? 'tr-jiboia--direita' : '', reduzido ? 'is-reduzido' : '', className]
    .filter(Boolean)
    .join(' ')
  const numero = Math.min(rolo.atual, total)

  return (
    <section
      ref={secaoRef}
      className={classes}
      data-pronto={pronto ? '' : undefined}
      data-visivel={visivel ? '' : undefined}
      aria-label={titulo ? undefined : sobretitulo || rotulos.linhaDoTempo}
      style={{ '--tr-cor': cor, '--tr-espessura': `${espessura}px`, ...style } as CSSProperties}
      {...resto}
    >
      {(sobretitulo || titulo) && (
        <header className="tr-jiboia__cabeca">
          {sobretitulo && <p className="tr-jiboia__sobretitulo">{sobretitulo}</p>}
          {titulo && <h2 className="tr-jiboia__titulo">{titulo}</h2>}
        </header>
      )}

      <div ref={corpoRef} className="tr-jiboia__corpo" data-curva={curva} data-lados={lados}>
        {contador && total > 0 && (
          <div className="tr-jiboia__selo-trilho">
            <p className="tr-jiboia__selo">
              <span aria-hidden="true" className="tr-jiboia__selo-visual">
                {reduzido ? (
                  <>
                    <b className="tr-jiboia__num">{total}</b> {rotuloContador}
                  </>
                ) : (
                  <>
                    <span className="tr-jiboia__num">
                      {rolo.antes !== null && (
                        <b
                          key={`a${rolo.id}`}
                          className={`tr-jiboia__dig is-saindo ${rolo.sobe ? 'is-sobe' : 'is-desce'}`}
                        >
                          {Math.min(rolo.antes, total)}
                        </b>
                      )}
                      <b
                        key={`n${rolo.id}`}
                        className={`tr-jiboia__dig ${rolo.id ? 'is-entrando' : ''} ${rolo.sobe ? 'is-sobe' : 'is-desce'}`}
                      >
                        {numero}
                      </b>
                    </span>{' '}
                    {rotulos.de} {total} {rotuloContador}
                  </>
                )}
              </span>
              <span className="tr-jiboia__oculto" aria-live="polite">
                {anuncio}
              </span>
            </p>
          </div>
        )}

        <svg ref={svgRef} className="tr-jiboia__svg" aria-hidden="true" focusable="false">
          <path ref={guiaRef} className="tr-jiboia__guia" style={guia ? undefined : { display: 'none' }} />
          <path ref={tintaRef} className="tr-jiboia__tinta" />
        </svg>
        <span ref={pontaRef} className="tr-jiboia__ponta" aria-hidden="true" />

        <ol className="tr-jiboia__lista">
          {lista.map((mc, i) => {
            const lado = umLado ? 'direita' : i % 2 ? 'esquerda' : 'direita'
            const situacao = mc.situacao === 'agora' || mc.situacao === 'em-breve' ? mc.situacao : 'feito'
            const icone =
              mc.icone === null
                ? null
                : typeof mc.icone === 'string'
                  ? (ICONES[mc.icone as NomeIcone] ?? null)
                  : mc.icone
            const aceso = i < acesos
            const novoAno = Boolean(mc.ano) && mc.ano !== lista[i - 1]?.ano
            const externo = mc.link?.href.startsWith('http')
            const data = mc.data ? <time dateTime={mc.dataISO || undefined}>{mc.data}</time> : null
            return (
              <li
                key={mc.id ?? `${i}-${mc.titulo}`}
                className={`tr-jiboia__marco tr-jiboia__marco--${lado} tr-jiboia__marco--${situacao}${mc.destaque ? ' tr-jiboia__marco--destaque' : ''}`}
                data-aceso={aceso ? 'true' : 'false'}
                data-categoria={mc.categoria || undefined}
              >
                {novoAno && (
                  <p
                    ref={(el) => {
                      anosRef.current[i] = el
                    }}
                    className="tr-jiboia__ano"
                    data-aceso="false"
                  >
                    <span className="tr-jiboia__ano-rotulo">{mc.ano}</span>
                  </p>
                )}
                {data && <p className="tr-jiboia__data tr-jiboia__data--lado">{data}</p>}
                <span
                  ref={(el) => {
                    nosRef.current[i] = el
                  }}
                  className={`tr-jiboia__no${i === 0 ? ' is-primeiro' : ''}`}
                  data-lado={lado}
                  aria-hidden="true"
                />
                <div className={`tr-jiboia__cartao${mc.logo ? ' tr-jiboia__cartao--capa' : ''}`}>
                  {mc.logo && (
                    <div className={`tr-jiboia__capa tr-jiboia__capa--${mc.logo.fundo ?? 'claro'}`}>
                      <img src={mc.logo.src} alt={mc.logo.alt} loading="lazy" decoding="async" />
                      {situacao !== 'feito' && (
                        <span className="tr-jiboia__etiqueta">{rotuloSituacao[situacao]}</span>
                      )}
                    </div>
                  )}
                  {mc.categoria && <p className="tr-jiboia__categoria">{mc.categoria}</p>}
                  {data && <p className="tr-jiboia__data tr-jiboia__data--dentro">{data}</p>}
                  {mc.destaque && <p className="tr-jiboia__destaque-rotulo">{mc.destaque.rotulo}</p>}
                  <div className="tr-jiboia__topo">
                    {!mc.logo && (
                    <span className="tr-jiboia__icone" aria-hidden="true">
                      {icone ? (
                        typeof mc.icone === 'string' ? (
                          <svg viewBox="0 0 24 24" focusable="false">
                            {icone}
                          </svg>
                        ) : (
                          icone
                        )
                      ) : (
                        <span className="tr-jiboia__indice">{i + 1}</span>
                      )}
                    </span>
                    )}
                    <h3 className="tr-jiboia__nome">{mc.titulo}</h3>
                    {situacao !== 'feito' && !mc.logo && (
                      <span className="tr-jiboia__etiqueta">{rotuloSituacao[situacao]}</span>
                    )}
                  </div>
                  {mc.subtitulo && <p className="tr-jiboia__subtitulo">{mc.subtitulo}</p>}
                  {mc.texto && <p className="tr-jiboia__texto">{mc.texto}</p>}
                  {mc.destaque?.numeros && (
                    <dl className="tr-jiboia__numeros">
                      {mc.destaque.numeros.map((n) => (
                        <div key={n.rotulo}>
                          <dt>{n.rotulo}</dt>
                          <dd>{n.valor}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {mc.tags && mc.tags.length > 0 && (
                    <ul className="tr-jiboia__tags" aria-label={rotulos.tags}>
                      {mc.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  )}
                  {mc.link && mc.link.href && (
                    <a
                      className="tr-jiboia__link"
                      href={mc.link.href}
                      {...(externo ? { target: '_blank', rel: 'noreferrer' } : {})}
                    >
                      {mc.link.rotulo || 'Saiba mais'}
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  )}
                </div>
              </li>
            )
          })}
        </ol>

        {fim && (
          <p ref={fimRef} className="tr-jiboia__fim" data-aceso={fimAceso || reduzido ? 'true' : 'false'}>
            {fim}
          </p>
        )}
      </div>
    </section>
  )
}
