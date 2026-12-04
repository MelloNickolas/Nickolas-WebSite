import { useEffect, type RefObject } from 'react'

const SUAVIDADE = 0.08 // quanto anda por quadro em direção ao mouse (menor = mais "atrasado" e suave)

/*
  Acompanha o mouse e escreve a posição em duas variáveis CSS no elemento:
  --mx e --my, de -1 (esquerda/topo) a 1 (direita/base). O CSS decide quanto cada camada se mexe.
  Não muda estado do React: atualizar variável CSS não re-renderiza nada.
*/
export function useParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const elemento = ref.current
    if (!elemento) return

    // Só em mouse de verdade (celular não tem hover) e para quem não pediu menos movimento.
    const podeAnimar = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    )
    if (!podeAnimar.matches) return

    let alvoX = 0
    let alvoY = 0
    let x = 0
    let y = 0
    let quadro = 0

    const animar = () => {
      x += (alvoX - x) * SUAVIDADE
      y += (alvoY - y) * SUAVIDADE
      elemento.style.setProperty('--mx', x.toFixed(4))
      elemento.style.setProperty('--my', y.toFixed(4))

      const chegou = Math.abs(alvoX - x) < 0.001 && Math.abs(alvoY - y) < 0.001
      quadro = chegou ? 0 : requestAnimationFrame(animar) // para de rodar quando o mouse para
    }

    const iniciar = () => {
      if (!quadro) quadro = requestAnimationFrame(animar)
    }

    const aoMover = (evento: PointerEvent) => {
      alvoX = (evento.clientX / window.innerWidth) * 2 - 1
      alvoY = (evento.clientY / window.innerHeight) * 2 - 1
      iniciar()
    }

    // Mouse saiu da janela: tudo volta devagar para o centro.
    const aoSair = () => {
      alvoX = 0
      alvoY = 0
      iniciar()
    }

    window.addEventListener('pointermove', aoMover)
    document.documentElement.addEventListener('mouseleave', aoSair)

    return () => {
      window.removeEventListener('pointermove', aoMover)
      document.documentElement.removeEventListener('mouseleave', aoSair)
      cancelAnimationFrame(quadro)
    }
  }, [ref])
}
