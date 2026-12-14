/*!
 * UI Trem · Botão magnético
 * https://ui-trem.vercel.app/componentes/apito
 *
 * Licença de uso: liberado em projetos seus e nos sites que você faz para clientes.
 * Proibido revender, redistribuir ou incluir em kits, templates ou bibliotecas, pagos
 * ou gratuitos. Uso comercial indevido será tratado com as medidas cabíveis.
 * Termos: https://ui-trem.vercel.app/licenca
 * Cópia registrada: UT-YABL-TH47
 */
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react'
import './apito.css'

/* Apito — botão magnético que puxa pro cursor e apita "piuí!" no clique. */

type Props = Omit<HTMLAttributes<HTMLElement>, 'onClick'> & {
  children?: ReactNode
  forca?: number // quanto o botão segue o cursor (0 a 1)
  alcance?: number // px em volta do botão em que o ímã já puxa
  variante?: 'lima' | 'roxo' | 'contorno'
  som?: string // texto que "apita" no clique; vazio desliga
  onClick?: (e: MouseEvent<HTMLElement>) => void
  // Adaptação: com href vira um link de verdade (abre em outra aba se for outro site).
  href?: string
}

type Piui = { id: number; x: number; rot: number }

export default function Apito({
  children = 'Embarcar agora',
  forca = 0.35,
  alcance = 60,
  variante = 'lima',
  som = 'piuí!',
  onClick,
  href,
  className = '',
  ...resto
}: Props) {
  const ref = useRef<HTMLElement>(null)
  const rotulo = useRef<HTMLSpanElement>(null)
  const [apitos, setApitos] = useState<Piui[]>([])

  useEffect(() => {
    const btn = ref.current
    if (!btn || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const alvo = { x: 0, y: 0 }
    const atual = { x: 0, y: 0 }
    const anima = () => {
      atual.x += (alvo.x - atual.x) * 0.18
      atual.y += (alvo.y - atual.y) * 0.18
      btn.style.transform = `translate(${atual.x}px, ${atual.y}px)`
      if (rotulo.current)
        rotulo.current.style.transform = `translate(${atual.x * 0.4}px, ${atual.y * 0.4}px)`
      if (Math.abs(alvo.x - atual.x) > 0.05 || Math.abs(alvo.y - atual.y) > 0.05)
        raf = requestAnimationFrame(anima)
    }
    const mover = (e: PointerEvent) => {
      const r = btn.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dentro = Math.abs(dx) < r.width / 2 + alcance && Math.abs(dy) < r.height / 2 + alcance
      alvo.x = dentro ? dx * forca : 0
      alvo.y = dentro ? dy * forca : 0
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(anima)
    }
    window.addEventListener('pointermove', mover, { passive: true })
    return () => {
      window.removeEventListener('pointermove', mover)
      cancelAnimationFrame(raf)
    }
  }, [forca, alcance])

  const clicar = (e: MouseEvent<HTMLElement>) => {
    if (som && ref.current) {
      const id = Date.now() + Math.random()
      const r = ref.current.getBoundingClientRect()
      setApitos((a) => [...a, { id, x: e.clientX - r.left || r.width / 2, rot: (Math.random() - 0.5) * 24 }])
      setTimeout(() => setApitos((a) => a.filter((p) => p.id !== id)), 900)
    }
    onClick?.(e)
  }

  const Tag = (href ? 'a' : 'button') as ElementType
  const externo = href?.startsWith('http')

  return (
    <Tag
      ref={ref}
      className={`tr-apito tr-apito--${variante} ${className}`}
      onClick={clicar}
      href={href}
      type={href ? undefined : 'button'}
      target={externo ? '_blank' : undefined}
      rel={externo ? 'noreferrer' : undefined}
      {...resto}
    >
      <span ref={rotulo} className="tr-apito__rotulo">
        {children}
      </span>
      {apitos.map((p) => (
        <span
          key={p.id}
          className="tr-apito__piui"
          style={{ left: p.x, '--tr-rot': `${p.rot}deg` } as CSSProperties}
          aria-hidden="true"
        >
          {som}
        </span>
      ))}
    </Tag>
  )
}
