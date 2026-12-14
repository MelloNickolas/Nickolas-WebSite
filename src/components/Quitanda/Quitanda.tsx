/*!
 * UI Trem · Dock com ampliação
 * https://ui-trem.vercel.app/componentes/quitanda
 *
 * Licença de uso: liberado em projetos seus e nos sites que você faz para clientes.
 * Proibido revender, redistribuir ou incluir em kits, templates ou bibliotecas, pagos
 * ou gratuitos. Uso comercial indevido será tratado com as medidas cabíveis.
 * Termos: https://ui-trem.vercel.app/licenca
 * Cópia registrada: UT-WLEF-7UBF
 */
import { useEffect, useRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react'
import './quitanda.css'

/* Quitanda — dock que cresce o item onde o cursor passa, feito banca de feira
   mostrando a mercadoria. Recebe itens: [{ rotulo, icone, onClick, href }]. */

export type ItemQuitanda = {
  rotulo: string
  icone: ReactNode
  onClick?: () => void
  href?: string
  ativo?: boolean
}

type Props = HTMLAttributes<HTMLElement> & {
  itens?: ItemQuitanda[]
  tamanho?: number // px de cada item parado
  ampliacao?: number // quanto o item embaixo do cursor cresce
  alcance?: number // px: até onde o cursor ainda faz os vizinhos crescerem
}

export default function Quitanda({
  itens = [],
  tamanho = 46,
  ampliacao = 1.7,
  alcance = 150,
  className = '',
  style,
  ...resto
}: Props) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const dock = ref.current
    if (!dock) return
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const botoes = [...dock.querySelectorAll<HTMLElement>('.tr-quitanda__item')]
    const escala = botoes.map(() => 1)
    const alvo = botoes.map(() => 1)
    let raf = 0
    const anima = () => {
      let parado = true
      botoes.forEach((b, i) => {
        escala[i] += (alvo[i] - escala[i]) * (reduz ? 1 : 0.2)
        if (Math.abs(alvo[i] - escala[i]) > 0.002) parado = false
        b.style.setProperty('--tr-s', escala[i].toFixed(3))
      })
      if (!parado) raf = requestAnimationFrame(anima)
    }
    const kick = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(anima)
    }
    const mover = (e: PointerEvent) => {
      botoes.forEach((b, i) => {
        const r = b.getBoundingClientRect()
        const d = Math.abs(e.clientX - (r.left + r.width / 2))
        const k = Math.max(0, 1 - d / alcance)
        alvo[i] = 1 + (ampliacao - 1) * Math.cos((1 - k) * (Math.PI / 2)) ** 2 * (k > 0 ? 1 : 0)
      })
      kick()
    }
    const sair = () => {
      alvo.fill(1)
      kick()
    }
    dock.addEventListener('pointermove', mover)
    dock.addEventListener('pointerleave', sair)
    return () => {
      dock.removeEventListener('pointermove', mover)
      dock.removeEventListener('pointerleave', sair)
      cancelAnimationFrame(raf)
    }
  }, [itens.length, ampliacao, alcance])

  return (
    <nav
      ref={ref}
      className={`tr-quitanda ${className}`}
      style={{ '--tr-tam': `${tamanho}px`, ...style } as CSSProperties}
      {...resto}
    >
      {itens.map((item, i) => {
        const Tag = item.href ? 'a' : 'button'
        // Adaptação: link para outro site abre em outra aba.
        const externo = item.href?.startsWith('http')
        return (
          <Tag
            key={item.rotulo + i}
            className="tr-quitanda__item"
            href={item.href}
            onClick={item.onClick}
            aria-label={item.rotulo}
            type={Tag === 'button' ? 'button' : undefined}
            target={externo ? '_blank' : undefined}
            rel={externo ? 'noreferrer' : undefined}
          >
            <span className="tr-quitanda__icone">{item.icone}</span>
            <span className="tr-quitanda__rotulo" role="tooltip">
              {item.rotulo}
            </span>
            {item.ativo && <span className="tr-quitanda__ponto" aria-hidden="true" />}
          </Tag>
        )
      })}
    </nav>
  )
}
