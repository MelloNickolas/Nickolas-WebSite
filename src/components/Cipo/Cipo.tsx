/*!
 * UI Trem · Abas com pílula deslizante
 * https://ui-trem.vercel.app/componentes/cipo
 *
 * Licença de uso: liberado em projetos seus e nos sites que você faz para clientes.
 * Proibido revender, redistribuir ou incluir em kits, templates ou bibliotecas, pagos
 * ou gratuitos. Uso comercial indevido será tratado com as medidas cabíveis.
 * Termos: https://ui-trem.vercel.app/licenca
 * Cópia registrada: UT-3CNC-D87Q
 */
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import './cipo.css'

/* Cipó — barra de abas em pílula. Uma pílula de fundo desliza e estica, feito cipó, até a aba
   apontada pelo cursor ou pelo foco, e volta para a aba ativa quando o cursor sai. Em cima da
   aba ativa ela ganha a cor de destaque.
   Teclado: ← → Home End movem o foco; Enter ou Espaço ativam (ou ativa ao focar, com `ativaAoFocar`).
   Controlado (`valor` + `onChange`) ou não (`inicial`). Cada item é um texto ou { valor, rotulo };
   as outras chaves do objeto (id, aria-controls...) vão para o botão da aba. */

export type ItemCipo =
  | string
  | ({ valor: string; rotulo?: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>)

type Marca = { e: number; d: number; visivel: boolean; direto?: boolean; volta?: boolean }

type Props = Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> & {
  itens?: ItemCipo[] | string
  valor?: string
  inicial?: string
  onChange?: (valor: string) => void
  ativaAoFocar?: boolean
  variante?: 'escuro' | 'claro' | 'contorno'
  cor?: string
  tamanho?: 'm' | 'g'
}

export default function Cipo({
  itens = ['Início', 'Serviços', 'Preços', 'Contato'],
  valor,
  inicial,
  onChange,
  ativaAoFocar = false,
  variante = 'escuro',
  cor = '#B5FF39',
  tamanho = 'm',
  className = '',
  style,
  ...resto
}: Props) {
  const lista = (Array.isArray(itens) ? itens : String(itens).split('|')).map((item) =>
    item !== null && typeof item === 'object' ? item : { valor: item, rotulo: item },
  )
  const [interno, setInterno] = useState(inicial ?? lista[0]?.valor)
  const [sobre, setSobre] = useState<string | null>(null) // aba com o cursor em cima
  const [foco, setFoco] = useState<string | null>(null) // aba com o foco do teclado
  const [marca, setMarca] = useState<Marca | null>(null) // onde a pílula está: { e, d } são as distâncias até as bordas do trilho
  const trilho = useRef<HTMLDivElement>(null)
  const abas = useRef<(HTMLButtonElement | null)[]>([])
  const alvo = useRef(-1)

  const ativa = valor ?? interno
  const iAtiva = lista.findIndex((item) => item.valor === ativa)
  const apontada = sobre ?? foco ?? ativa
  const iApontada = lista.findIndex((item) => item.valor === apontada)
  const assinatura = lista.map((item) => item.valor).join('|')

  // mede a aba apontada; "direto" leva a pílula sem animar (redimensionamento, fontes)
  const medir = useCallback((direto: boolean) => {
    const el = abas.current[alvo.current]
    if (!el || !trilho.current) {
      setMarca((m) => (m?.visivel ? { ...m, visivel: false } : m))
      return
    }
    const e = el.offsetLeft
    const d = trilho.current.offsetWidth - e - el.offsetWidth
    setMarca((m) =>
      m?.visivel && m.e === e && m.d === d
        ? m
        : { e, d, visivel: true, direto: direto || !m?.visivel, volta: Boolean(m) && e < (m?.e ?? 0) },
    )
  }, [])

  useLayoutEffect(() => {
    alvo.current = iApontada
    medir(false)
  }, [iApontada, assinatura, medir])

  // mede de novo quando o tamanho muda e quando as fontes terminam de carregar
  useEffect(() => {
    let vivo = true
    const remedir = () => vivo && medir(true)
    const ro = new ResizeObserver(remedir)
    if (trilho.current) ro.observe(trilho.current)
    abas.current.forEach((el) => el && ro.observe(el))
    document.fonts?.ready.then(remedir)
    return () => {
      vivo = false
      ro.disconnect()
    }
  }, [assinatura, medir])

  const escolher = (v: string) => {
    if (v === ativa) return
    if (valor === undefined) setInterno(v)
    onChange?.(v)
  }

  const tecla = (e: KeyboardEvent<HTMLDivElement>) => {
    const aba = (e.target as HTMLElement).closest('[role="tab"]') as HTMLButtonElement | null
    const i = abas.current.indexOf(aba)
    const destinos: Record<string, number> = {
      ArrowRight: i + 1,
      ArrowLeft: i - 1,
      Home: 0,
      End: lista.length - 1,
    }
    const destino = destinos[e.key]
    if (i < 0 || destino === undefined) return
    e.preventDefault()
    const n = (destino + lista.length) % lista.length
    abas.current[n]?.focus()
    if (ativaAoFocar) escolher(lista[n].valor)
  }

  return (
    <div
      role="tablist"
      className={`tr-cipo tr-cipo--${variante} tr-cipo--${tamanho} ${className}`}
      style={{ '--tr-cor': cor, ...style } as CSSProperties}
      onKeyDown={tecla}
      onPointerLeave={(e) => e.pointerType !== 'touch' && setSobre(null)}
      {...resto}
    >
      <div ref={trilho} className="tr-cipo__trilho">
        {marca && (
          <span
            className={`tr-cipo__pilula${marca.visivel ? ' is-visivel' : ''}${iApontada > -1 && iApontada === iAtiva ? ' is-ativa' : ''}${marca.direto ? ' is-direta' : ''}${marca.volta ? ' is-volta' : ''}`}
            style={{ '--tr-cipo-e': `${marca.e}px`, '--tr-cipo-d': `${marca.d}px` } as CSSProperties}
            aria-hidden="true"
          />
        )}
        {lista.map(({ valor: v, rotulo, ...extra }, i) => (
          <button
            key={v}
            type="button"
            role="tab"
            {...extra}
            ref={(el) => {
              abas.current[i] = el
            }}
            // "is-acesa": aba ativa com a pílula parada em cima (o texto muda de cor)
            className={`tr-cipo__aba${i === iAtiva ? ' is-ativa' : ''}${i === iAtiva && i === iApontada ? ' is-acesa' : ''}`}
            aria-selected={i === iAtiva}
            tabIndex={i === Math.max(0, iAtiva) ? 0 : -1}
            onClick={() => escolher(v)}
            // a pílula só segue o foco do teclado; o foco que fica depois de um clique não conta
            onFocus={(e) => (e.target as HTMLElement).matches(':focus-visible') && setFoco(v)}
            onBlur={() => setFoco(null)}
            onPointerEnter={(e) => e.pointerType !== 'touch' && setSobre(v)}
          >
            <span className="tr-cipo__rotulo">{rotulo ?? v}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
