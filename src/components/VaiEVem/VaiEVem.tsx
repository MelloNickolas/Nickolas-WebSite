/*!
 * UI Trem · Palavras que alternam
 * https://ui-trem.vercel.app/componentes/vai-e-vem
 *
 * Licença de uso: liberado em projetos seus e nos sites que você faz para clientes.
 * Proibido revender, redistribuir ou incluir em kits, templates ou bibliotecas, pagos
 * ou gratuitos. Uso comercial indevido será tratado com as medidas cabíveis.
 * Termos: https://ui-trem.vercel.app/licenca
 * Cópia registrada: UT-99C5-S4ED
 */
import { useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes } from 'react'
import './vai-e-vem.css'

/* Vai e Vem — a palavra vai, outra vem, e a largura acompanha macio. */

type Props = HTMLAttributes<HTMLSpanElement> & {
  prefixo?: string
  palavras?: string[] | string // lista, ou texto separado por "|"
  intervalo?: number // ms entre uma palavra e outra
}

export default function VaiEVem({
  prefixo = 'Componente pra',
  palavras = ['landing page', 'portfólio', 'SaaS', 'e-commerce'],
  intervalo = 2200,
  className = '',
  ...resto
}: Props) {
  const lista = Array.isArray(palavras)
    ? palavras
    : String(palavras)
        .split('|')
        .map((p) => p.trim())
        .filter(Boolean)
  const [i, setI] = useState(0)
  const [largura, setLargura] = useState<number | undefined>(undefined)
  const medidas = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    if (lista.length < 2) return
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const id = setInterval(() => setI((v) => (v + 1) % lista.length), reduz ? intervalo * 1.5 : intervalo)
    return () => clearInterval(id)
  }, [lista.length, intervalo])

  useLayoutEffect(() => {
    const el = medidas.current[i % lista.length]
    if (el) setLargura(el.offsetWidth)
  }, [i, lista.join('|')]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span className={`tr-vaievem ${className}`} {...resto}>
      {prefixo && <span className="tr-vaievem__prefixo">{prefixo} </span>}
      <span
        className="tr-vaievem__janela"
        style={{ width: largura ? `calc(${largura}px + 0.24em)` : undefined }}
        aria-live="polite"
      >
        {lista.map((p, n) => (
          <span
            key={p + n}
            ref={(el) => {
              medidas.current[n] = el
            }}
            className={`tr-vaievem__palavra ${n === i % lista.length ? 'is-atual' : ''} ${
              n === (i - 1 + lista.length) % lista.length ? 'is-saindo' : ''
            }`}
            aria-hidden={n !== i % lista.length}
          >
            {p}
          </span>
        ))}
      </span>
    </span>
  )
}
