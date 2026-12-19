/*!
 * UI Trem · Texto com marca-texto
 * https://ui-trem.vercel.app/componentes/marca-texto
 *
 * Licença de uso: liberado em projetos seus e nos sites que você faz para clientes.
 * Proibido revender, redistribuir ou incluir em kits, templates ou bibliotecas, pagos
 * ou gratuitos. Uso comercial indevido será tratado com as medidas cabíveis.
 * Termos: https://ui-trem.vercel.app/licenca
 * Cópia registrada: UT-45VG-EY2Q
 */
import {
  Children,
  cloneElement,
  forwardRef,
  Fragment,
  isValidElement,
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react'
import './marca-texto.css'

/* Marca-texto — um parágrafo com trechos marcados. Quando ele entra na tela, as palavras
   aparecem e uma caneta marca-texto passa por cima de cada trecho, um por vez, na ordem de
   leitura: sai devagar, corre no meio e freia no fim. A tinta tem pontas chanfradas, bordas
   tremidas e veios de feltro, fica por trás da letra e, em fundo escuro, a letra vira escura
   exatamente onde a caneta passa. Estilos: marca, sublinhado e círculo feito à mão.

   Trechos entre [[ ]] no `texto` são marcados. Com children, valem os <mark> de dentro deles. */

type Ctx = { n: number; k: number }
type Caixa = { x: number; y: number; w: number; h: number }
type Veio = { y: number; h: number; claro: boolean; o: number }
type Traco = {
  k: number
  trecho: number
  estilo: string
  inicio: number
  dur: number
  box: Caixa
  d: string
  grossura?: number
  veios?: Veio[]
  miolo?: { W: number; H: number; pad: number; c: number }
  giro?: number
  em?: number
  borrao?: boolean
}
type Geo = { tracos: Traco[]; total: number }
type PalavraMedida = { el: HTMLElement; left: number; cy: number }
type Controle = {
  repintar: (forcar?: boolean) => void
  marcar: () => void
  limpar: () => void
  forcar?: boolean
}
type ElementoComFilhos = ReactElement<{ className?: string; children?: ReactNode }>

export type MarcaTextoRef = { marcar: () => void; limpar: () => void }

type Props = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  texto?: string
  estilo?: 'marca' | 'sublinhado' | 'circulo'
  cor?: string // cor da tinta
  fundo?: 'escuro' | 'papel'
  gatilho?: 'aparecer' | 'montar' | 'rolagem'
  velocidade?: number // multiplica a velocidade de tudo (0,5 a 2)
  revelarTexto?: boolean // palavras aparecem antes das marcas
  repetir?: boolean // marca de novo toda vez que volta à tela
  aoTerminar?: () => void
  as?: ElementType
  children?: ReactNode
}

const limita = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

// curva de mão: cubic-bezier(.55,.05,.35,1) resolvida para x → y
function curva(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1,
    bx = 3 * (x2 - x1) - cx,
    ax = 1 - cx - bx
  const cy = 3 * y1,
    by = 3 * (y2 - y1) - cy,
    ay = 1 - cy - by
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t
  const sy = (t: number) => ((ay * t + by) * t + cy) * t
  return (x: number) => {
    if (x <= 0) return 0
    if (x >= 1) return 1
    let lo = 0,
      hi = 1,
      t = x
    for (let i = 0; i < 24; i++) {
      const v = sx(t)
      if (Math.abs(v - x) < 1e-5) break
      if (v < x) lo = t
      else hi = t
      t = (lo + hi) / 2
    }
    return sy(t)
  }
}
const MAO = curva(0.55, 0.05, 0.35, 1)

// sorteio determinístico: mesma semente, mesmo desenho (re-render e resize não mudam nada)
function semente(txt: string, i: number) {
  let h = 2166136261 ^ (i * 374761393)
  for (let k = 0; k < txt.length; k++) h = Math.imul(h ^ txt.charCodeAt(k), 16777619)
  return h >>> 0
}
function sorteio(s: number) {
  let a = s || 1
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const f1 = (v: number) => Math.round(v * 10) / 10

// separa o texto em palavras (spans) e guarda os espaços como texto comum
function palavras(txt: string | number, ctx: Ctx): ReactNode[] {
  return String(txt)
    .split(/(\s+)/)
    .filter((p) => p !== '')
    .map((p) =>
      /^\s+$/.test(p) ? (
        p
      ) : (
        <span
          key={`p${ctx.k++}`}
          className="tr-marca-texto__palavra"
          style={{ '--tr-marca-texto-i': ctx.n++ } as CSSProperties}
        >
          {p}
        </span>
      ),
    )
}

// percorre children: textos viram palavras, <mark> ganha a classe do trecho
function quebrar(no: ReactNode, ctx: Ctx): ReactNode[] {
  if (typeof no === 'string' || typeof no === 'number') return palavras(no, ctx)
  if (Array.isArray(no)) return Children.toArray(no).flatMap((f) => quebrar(f, ctx))
  if (isValidElement(no)) {
    const el = no as ElementoComFilhos
    // fragmento (<>...</>, por exemplo um texto traduzido): abre e percorre o que tem dentro
    if (el.type === Fragment) return quebrar(el.props.children, ctx)
    const ehMarca = el.type === 'mark'
    const extra = ehMarca
      ? { className: `${el.props.className || ''} tr-marca-texto__trecho`.trim() }
      : {}
    if (el.props.children == null) return [cloneElement(el, extra)]
    return [cloneElement(el, extra, quebrar(el.props.children, ctx))]
  }
  return [no]
}

// texto puro com [[trechos]] marcados
function montarTexto(texto: string, ctx: Ctx): ReactNode[] {
  return String(texto)
    .split(/\[\[|\]\]/)
    .flatMap((parte, i): ReactNode[] =>
      i % 2
        ? [
            <mark key={`m${i}`} className="tr-marca-texto__trecho">
              {palavras(parte, ctx)}
            </mark>,
          ]
        : palavras(parte, ctx),
    )
}

// assinatura do conteúdo: só muda quando o texto ou as marcas mudam
function assinar(no: ReactNode): string {
  if (no == null || typeof no === 'boolean') return ''
  if (typeof no === 'string' || typeof no === 'number') return String(no)
  if (Array.isArray(no)) return no.map(assinar).join('')
  if (isValidElement(no)) {
    const el = no as ElementoComFilhos
    const dentro = assinar(el.props.children)
    return el.type === 'mark' ? `[[${dentro}]]` : `<${dentro}>`
  }
  return ''
}

/* ---------- desenho dos traços (coordenadas locais do svg, em px) ---------- */

// borda tremida entre dois pontos, um ponto a cada ~0,3em
function borda(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  em: number,
  rnd: () => number,
  sobe = 0,
) {
  const n = Math.max(2, Math.round(Math.abs(x1 - x0) / (em * 0.3)))
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const s = i / n
    const x = x0 + (x1 - x0) * s
    const fim = x0 < x1 ? s : 1 - s // 0 no começo do gesto, 1 no fim
    const escapa = fim > 0.72 ? -sobe * ((fim - 0.72) / 0.28) ** 2 : 0 // a mão escapa para cima no fim
    const tremor = i === 0 || i === n ? 0 : (rnd() * 2 - 1) * em * 0.04
    pts.push(`${f1(x)},${f1(y0 + (y1 - y0) * s + tremor + escapa)}`)
  }
  return pts
}

function desenharFaixa(
  W: number,
  H: number,
  pad: number,
  em: number,
  rnd: () => number,
  { chanfro, sobe = 0 }: { chanfro: number; sobe?: number },
) {
  const c = chanfro
  const topo = borda(c, pad, W, pad, em, rnd, sobe)
  const base = borda(W - c, pad + H, 0, pad + H, em, rnd, sobe)
  return `M${topo.join(' L')} L${base.join(' L')} Z`
}

function desenharCirculo(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  em: number,
  rnd: () => number,
) {
  const inicio = -2.35 // em cima, à esquerda
  const volta = Math.PI * 2 * 1.15 // fecha passando do ponto inicial
  // inclinação pequena: num trecho largo, as pontas não podem invadir a linha de cima ou de baixo
  const maxInclina = Math.min((4 * Math.PI) / 180, Math.atan((em * 0.12) / rx))
  const inclina = (rnd() * 2 - 1) * maxInclina
  const n = 64
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const s = i / n
    const a = inicio + volta * s
    // a mão abre um pouco na volta (medida em em, para trecho largo não estourar para os lados)
    const tremor = Math.sin(s * 9 + rnd()) * 0.012
    const x = Math.cos(a) * (rx + em * 0.14 * s) * (1 + tremor)
    const y = Math.sin(a) * ry * (1 + 0.06 * s + tremor)
    pts.push(
      `${f1(cx + x * Math.cos(inclina) - y * Math.sin(inclina))},${f1(cy + x * Math.sin(inclina) + y * Math.cos(inclina))}`,
    )
  }
  return `M${pts.join(' L')}`
}

const MarcaTexto = forwardRef<MarcaTextoRef, Props>(function MarcaTexto(
  {
    texto = 'Na Padaria Pão de Mel o pão sai do forno [[às seis da manhã]], feito com [[fermentação natural]] e farinha de moinho pequeno. [[Encomenda de festa]] com dois dias de antecedência e [[entrega no mesmo bairro]].',
    estilo = 'marca',
    cor = '#B5FF39',
    fundo = 'escuro',
    gatilho = 'aparecer',
    velocidade = 1,
    revelarTexto = true,
    repetir = false,
    aoTerminar,
    as,
    children,
    className = '',
    style,
    ...resto
  },
  ref,
) {
  const raiz = useRef<HTMLElement>(null)
  const camada = useRef<HTMLSpanElement>(null)
  const ctrl = useRef<Controle | null>(null)
  const fimRef = useRef(aoTerminar)
  const id = useId().replace(/:/g, '')
  const [geo, setGeo] = useState<Geo>({ tracos: [], total: 0 })

  useEffect(() => {
    fimRef.current = aoTerminar
  }, [aoTerminar])

  const temFilhos = children != null && children !== false
  const Tag: ElementType = as || (temFilhos ? 'div' : 'p')
  const assinatura = temFilhos ? assinar(children) : String(texto)
  const ctx: Ctx = { n: 0, k: 0 }
  const conteudo = temFilhos ? quebrar(children, ctx) : montarTexto(texto, ctx)
  const nPalavras = ctx.n
  const vel = limita(Number(velocidade) || 1, 0.25, 4)

  // estado inicial antes da primeira pintura: palavras escondidas, sem tinta
  // (só se ainda não tem fase: um Suspense em volta que esconde e mostra de novo o conteúdo refaz
  // os layout effects, e isso não pode apagar as palavras de um parágrafo já marcado)
  useLayoutEffect(() => {
    const el = raiz.current
    if (el && !el.hasAttribute('data-fase')) el.setAttribute('data-fase', 'espera')
  }, [])

  useEffect(() => {
    const el = raiz.current
    if (!el) return
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const escuro = fundo !== 'papel'
    const revelar = revelarTexto && gatilho !== 'rolagem' && !reduz
    const tempoPalavras = revelar ? (320 + Math.max(0, nPalavras - 1) * 35) / vel : 0
    const espera = revelar ? tempoPalavras + 250 / vel : 0

    let T = -1 // tempo da linha das tintas (ms); -1 = nada pintado
    let relogio = 0
    let correndo = false
    let raf = 0
    let ultimo = 0
    let visivel = true
    let ja = false // já disparou
    let fase = 'espera'
    let vivo = true
    let palavrasPorTraco: PalavraMedida[][] = []
    let geoAtual: Geo = { tracos: [], total: 0 }

    const porFase = (f: string) => {
      fase = f
      el.setAttribute('data-fase', f)
    }

    // mede cada pedaço de linha de cada trecho e desenha os traços
    const medir = () => {
      if (!vivo || !el.offsetWidth) return // escondido: mede quando aparecer (ResizeObserver)
      const caixa = el.getBoundingClientRect()
      const escala = el.offsetWidth ? caixa.width / el.offsetWidth : 1
      const local = (r: DOMRect): Caixa => ({
        x: (r.left - caixa.left) / escala,
        y: (r.top - caixa.top) / escala,
        w: r.width / escala,
        h: r.height / escala,
      })
      const marcas = [...el.querySelectorAll<HTMLElement>('.tr-marca-texto__trecho')]
      const tela = document.createElement('canvas').getContext('2d')
      if (!tela) return
      const tracos: Traco[] = []
      const ppt: PalavraMedida[][] = []
      let t = 0
      marcas.forEach((m, i) => {
        const cs = getComputedStyle(m)
        const em = parseFloat(cs.fontSize) || 16
        tela.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
        const mF = tela.measureText('Hxg')
        const asc = mF.fontBoundingBoxAscent || em * 0.9
        const desc = mF.fontBoundingBoxDescent || em * 0.25
        const cap = tela.measureText('H').actualBoundingBoxAscent || em * 0.68
        const frags = [...m.getClientRects()].map(local).filter((r) => r.w > 1)
        if (!frags.length) return
        const txt = m.textContent || ''
        const nChars = Math.max(1, txt.replace(/\s+/g, ' ').trim().length)
        const somaW = frags.reduce((s, r) => s + r.w, 0) || 1
        const est = estilo === 'circulo' && frags.length > 1 ? 'marca' : estilo
        const rnd = sorteio(semente(txt, i))
        // palavras do trecho, cada uma presa ao pedaço de linha mais perto
        const pals = [...m.querySelectorAll<HTMLElement>('.tr-marca-texto__palavra')].map((p) => {
          const r = local(p.getBoundingClientRect())
          return { el: p, left: r.x, cy: r.y + r.h / 2 }
        })
        if (i > 0 && tracos.length) t += 220
        frags.forEach((r, j) => {
          // a fonte manda: linha de base = topo da caixa + ascendente (confere com a altura medida)
          const base = Math.abs(r.h - (asc + desc)) < em * 0.35 ? r.y + asc : r.y + r.h * 0.78
          const chars = (nChars * r.w) / somaW
          const dur = 180 + 9 * chars
          if (j > 0) t += 60 // a caneta levanta e muda de linha
          const tr: Traco = {
            k: tracos.length,
            trecho: i,
            estilo: est,
            inicio: t,
            dur,
            box: { x: 0, y: 0, w: 0, h: 0 },
            d: '',
          }
          const pad = em * 0.12
          if (est === 'circulo') {
            const cx = r.x + r.w / 2
            const cy = base - (cap - em * 0.12) / 2
            const rx = r.w / 2 + em * 0.3
            const ry = (cap + em * 0.12) / 2 + em * 0.3
            const mx = rx + em * 0.2 + pad // folga da caixa: a volta abre e passa do ponto
            const my = ry * 1.1 + em * 0.12 + pad
            const bx = cx - mx
            const by = cy - my
            tr.box = { x: bx, y: by, w: mx * 2, h: my * 2 }
            tr.d = desenharCirculo(cx - bx, cy - by, rx, ry, em, rnd)
            tr.grossura = em * 0.08
          } else if (est === 'sublinhado') {
            const x0 = r.x - em * 0.15
            const W = r.w + em * 0.3
            const H = em * 0.14
            const y = base + em * 0.08
            tr.box = { x: x0, y: y - pad - em * 0.06, w: W, h: H + pad * 2 + em * 0.06 }
            tr.d = desenharFaixa(W, H, pad + em * 0.06, em, rnd, { chanfro: em * 0.08, sobe: em * 0.05 })
          } else {
            const x0 = r.x - em * 0.15
            const W = r.w + em * 0.3
            // no escuro a tinta cobre a letra inteira (a letra vira escura em cima dela);
            // no papel, do meio das minúsculas até um pouco abaixo da linha de base
            const topo = escuro ? base - cap - em * 0.09 : base - em * 0.5
            const fundoTinta = escuro ? base + em * 0.2 : base + em * 0.12
            const H = fundoTinta - topo
            const c = em * 0.2
            tr.box = { x: x0, y: topo - pad, w: W, h: H + pad * 2 }
            tr.d = desenharFaixa(W, H, pad, em, rnd, { chanfro: c })
            // veios de feltro: listras finas mais claras e mais escuras
            const nv = 3 + Math.floor(rnd() * 3)
            tr.veios = Array.from({ length: nv }, (_, v) => ({
              y: f1(pad + H * (0.14 + (0.72 * (v + rnd() * 0.8)) / nv)),
              h: f1(em * (0.025 + rnd() * 0.045)),
              claro: v % 2 === 0,
              o: f1((0.08 + rnd() * 0.12) * 100) / 100,
            }))
            tr.miolo = { W, H, pad, c }
            const maxGrau = (Math.atan((em * 0.07) / W) * 180) / Math.PI
            tr.giro = f1(limita((rnd() * 2 - 1) * 1, -maxGrau, maxGrau) * 100) / 100
            tr.em = em
          }
          ppt[tr.k] =
            est === 'marca' && escuro
              ? pals.filter((p) => Math.abs(p.cy - (r.y + r.h / 2)) < r.h * 0.75)
              : []
          tracos.push(tr)
          t += dur
        })
      })
      // o borrão: a caneta encosta um instante no fim da última marca
      const ult = tracos[tracos.length - 1]
      if (ult && ult.estilo === 'marca') ult.borrao = true
      palavrasPorTraco = ppt
      geoAtual = { tracos, total: t }
      setGeo(geoAtual)
    }

    // pinta a linha do tempo no instante T (ms, já na velocidade 1)
    const pintar = (tt: number) => {
      const svgs = camada.current ? camada.current.children : []
      geoAtual.tracos.forEach((tr, k) => {
        const s = svgs[k] as SVGElement | undefined
        const p = tt < 0 ? 0 : limita((tt - tr.inicio) / tr.dur, 0, 1)
        const e = MAO(p)
        if (s) {
          s.style.opacity = p > 0 ? '1' : '0'
          if (tr.estilo === 'circulo') {
            const linha = s.querySelector('path')
            if (linha) linha.style.strokeDashoffset = String(1 - e)
            s.style.clipPath = '' // o círculo se desenha pelo traço, nunca por recorte
          } else {
            s.style.clipPath = `inset(-40% ${((1 - e) * 100).toFixed(2)}% -40% 0)`
          }
        }
        const pals = palavrasPorTraco[k]
        if (pals && pals.length) {
          const ponta = tr.box.x + e * tr.box.w
          for (const pl of pals)
            pl.el.style.setProperty(
              '--tr-marca-texto-x',
              p > 0 ? `${(ponta - pl.left).toFixed(1)}px` : '-1px',
            )
        }
      })
    }

    const terminar = () => {
      correndo = false
      cancelAnimationFrame(raf)
      T = geoAtual.total
      porFase('pronto')
      pintar(T)
      fimRef.current?.()
    }

    const quadro = (agora: number) => {
      raf = 0
      if (!correndo) return
      const dt = Math.min(50, agora - (ultimo || agora))
      ultimo = agora
      if (visivel) relogio += dt
      T = (relogio - espera) * vel
      if (fase === 'revelando' && relogio >= tempoPalavras) porFase('marcando')
      pintar(T)
      if (geoAtual.tracos.length && T >= geoAtual.total) return terminar()
      raf = requestAnimationFrame(quadro)
    }

    const disparar = () => {
      ja = true
      if (reduz) {
        T = geoAtual.total
        porFase('pronto')
        pintar(T)
        fimRef.current?.()
        return
      }
      relogio = 0
      ultimo = 0
      T = -1
      pintar(-1)
      porFase(revelar ? 'revelando' : 'marcando')
      correndo = true
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(quadro)
    }

    const resetar = () => {
      correndo = false
      cancelAnimationFrame(raf)
      ja = false
      T = -1
      porFase('espera')
      pintar(-1)
    }

    // gatilho por rolagem: a posição da página manda no tempo
    let rafRolagem = 0
    const pelaRolagem = () => {
      rafRolagem = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight || 1
      const g = limita((vh * 0.85 - r.top) / (vh * 0.45 + r.height), 0, 1)
      T = g * geoAtual.total
      pintar(g <= 0 ? -1 : T)
    }
    const aoRolar = () => {
      if (!rafRolagem) rafRolagem = requestAnimationFrame(pelaRolagem)
    }

    // depois de medir de novo (fontes, largura): pinta no ponto certo
    ctrl.current = {
      repintar: (forcar) => {
        if (gatilho === 'rolagem') return pelaRolagem()
        if (forcar && (fase === 'revelando' || fase === 'marcando')) return terminar()
        // já pronto: a nova medida pode ter mais pedaços de linha, então pinta até o fim dela
        if (fase === 'pronto' && T >= 0) T = geoAtual.total
        pintar(fase === 'espera' ? -1 : T)
      },
      marcar: () => {
        if (gatilho === 'rolagem') return
        resetar()
        disparar()
      },
      limpar: () => {
        correndo = false
        cancelAnimationFrame(raf)
        T = -1
        porFase('pronto')
        pintar(-1)
      },
    }

    porFase(gatilho === 'rolagem' || reduz ? 'pronto' : 'espera')
    medir()
    document.fonts?.ready?.then(() => medir())

    let largura = el.offsetWidth
    const ro = new ResizeObserver(() => {
      // largura 0 = escondido (display: none): não mede nada, retoma igual quando voltar
      if (!el.offsetWidth || el.offsetWidth === largura) return
      largura = el.offsetWidth
      if (ctrl.current) ctrl.current.forcar = true
      medir()
    })
    ro.observe(el)

    const io = new IntersectionObserver(
      ([en]) => {
        const vh = window.innerHeight || 1
        const dentro =
          en.isIntersecting &&
          (en.intersectionRatio >= 0.35 || en.intersectionRect.height >= vh * 0.35)
        visivel = en.isIntersecting
        if (gatilho === 'aparecer' && dentro && !ja) disparar()
        if (gatilho === 'aparecer' && repetir && !en.isIntersecting && ja && !correndo) resetar()
        if (gatilho === 'montar' && repetir && !en.isIntersecting && ja && !correndo) resetar()
        if (gatilho === 'montar' && repetir && dentro && !ja) disparar()
      },
      { threshold: [0, 0.35] },
    )
    io.observe(el)

    // movimento reduzido: já nasce pronto, marcado, sem esperar aparecer na tela
    if (gatilho === 'montar' || (reduz && gatilho === 'aparecer')) disparar()
    if (gatilho === 'rolagem') {
      document.addEventListener('scroll', aoRolar, { passive: true, capture: true })
      window.addEventListener('resize', aoRolar, { passive: true })
      aoRolar()
    }

    return () => {
      vivo = false
      correndo = false
      cancelAnimationFrame(raf)
      cancelAnimationFrame(rafRolagem)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('scroll', aoRolar, { capture: true })
      window.removeEventListener('resize', aoRolar)
      for (const pals of palavrasPorTraco)
        for (const pl of pals || []) pl.el.style.removeProperty('--tr-marca-texto-x')
      ctrl.current = null
    }
  }, [assinatura, estilo, fundo, gatilho, vel, revelarTexto, repetir, nPalavras])

  // depois que os traços novos entram no DOM, pinta no ponto certo da linha do tempo
  useLayoutEffect(() => {
    const c = ctrl.current
    if (!c) return
    const forcar = !!c.forcar
    c.forcar = false
    c.repintar(forcar)
  }, [geo])

  useImperativeHandle(
    ref,
    () => ({
      marcar: () => ctrl.current?.marcar(),
      limpar: () => ctrl.current?.limpar(),
    }),
    [],
  )

  const classes = [
    'tr-marca-texto',
    `tr-marca-texto--${fundo === 'papel' ? 'papel' : 'escuro'}`,
    `tr-marca-texto--${estilo}`,
    revelarTexto ? 'tr-marca-texto--revela' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag
      ref={raiz}
      className={classes}
      style={{ '--tr-marca-texto-cor': cor, '--tr-marca-texto-vel': vel, ...style } as CSSProperties}
      {...resto}
    >
      <span ref={camada} className="tr-marca-texto__tinta" aria-hidden="true">
        {geo.tracos.map((tr) => {
          const { x, y, w, h } = tr.box
          const clip = `${id}-c${tr.k}`
          const grad = `${id}-g${tr.k}`
          return (
            <svg
              key={`${tr.k}-${tr.trecho}-${tr.estilo}`}
              className={`tr-marca-texto__traco tr-marca-texto__traco--${tr.estilo}`}
              style={{ left: x, top: y, width: w, height: h, opacity: 0 }}
              viewBox={`0 0 ${f1(w)} ${f1(h)}`}
              focusable="false"
            >
              {tr.estilo === 'circulo' ? (
                <path
                  d={tr.d}
                  pathLength="1"
                  fill="none"
                  stroke="var(--tr-marca-texto-cor)"
                  strokeWidth={tr.grossura}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="1 1"
                  strokeDashoffset="1"
                />
              ) : tr.estilo === 'sublinhado' || !tr.miolo ? (
                <path d={tr.d} fill="var(--tr-marca-texto-cor)" />
              ) : (
                <g
                  transform={`rotate(${tr.giro} ${f1(tr.miolo.W / 2)} ${f1(tr.miolo.pad + tr.miolo.H / 2)})`}
                >
                  <defs>
                    <clipPath id={clip}>
                      <path d={tr.d} />
                    </clipPath>
                    {/* mais tinta nas pontas, onde a caneta anda devagar */}
                    <linearGradient id={grad} x1="0" x2="1" y1="0" y2="0">
                      <stop offset="0" stopColor="#000" stopOpacity="0.16" />
                      <stop offset="0.16" stopColor="#000" stopOpacity="0" />
                      <stop offset="0.84" stopColor="#000" stopOpacity="0" />
                      <stop offset="1" stopColor="#000" stopOpacity="0.16" />
                    </linearGradient>
                  </defs>
                  <path d={tr.d} fill="var(--tr-marca-texto-cor)" fillOpacity="0.9" />
                  <g clipPath={`url(#${clip})`}>
                    {(tr.veios ?? []).map((v, i) => (
                      <rect
                        key={i}
                        x="0"
                        y={v.y}
                        width={f1(tr.miolo!.W)}
                        height={v.h}
                        fill={v.claro ? '#fff' : '#000'}
                        fillOpacity={v.o}
                      />
                    ))}
                    <rect x="0" y="0" width={f1(tr.miolo.W)} height={f1(h)} fill={`url(#${grad})`} />
                  </g>
                  {tr.borrao && (
                    <ellipse
                      cx={f1(tr.miolo.W - tr.miolo.c * 0.6 - (tr.em ?? 16) * 0.1)}
                      cy={f1(tr.miolo.pad + tr.miolo.H / 2)}
                      rx={f1((tr.em ?? 16) * 0.2)}
                      ry={f1(tr.miolo.H / 2 + (tr.em ?? 16) * 0.015)}
                      fill="var(--tr-marca-texto-cor)"
                    />
                  )}
                  {tr.borrao && (
                    <ellipse
                      cx={f1(tr.miolo.W - tr.miolo.c * 0.6 - (tr.em ?? 16) * 0.1)}
                      cy={f1(tr.miolo.pad + tr.miolo.H / 2)}
                      rx={f1((tr.em ?? 16) * 0.2)}
                      ry={f1(tr.miolo.H / 2 + (tr.em ?? 16) * 0.015)}
                      fill="#000"
                      fillOpacity="0.2"
                    />
                  )}
                </g>
              )}
            </svg>
          )
        })}
      </span>
      {conteudo}
    </Tag>
  )
})

export default MarcaTexto
