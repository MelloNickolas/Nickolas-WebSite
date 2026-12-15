import { useEffect, useRef } from 'react'

/*
  Céu da seção Nebula: estrelas que piscam, em três camadas que se deslocam com o mouse
  (as mais próximas andam mais) e, de vez em quando, uma estrela cadente.
  Só anima com a seção na tela; com movimento reduzido, desenha o céu parado uma vez.
*/

type Estrela = { x: number; y: number; r: number; camada: number; fase: number; vel: number; cor: string }
type Cadente = { x: number; y: number; vx: number; vy: number; vida: number }

const CORES = ['#ffffff', '#ffffff', '#d9c8ff', '#8c52ff']

export default function Estrelas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const tela = ref.current
    const ctx = tela?.getContext('2d')
    if (!tela || !ctx) return
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const secao = tela.parentElement as HTMLElement

    let w = 0
    let h = 0
    let estrelas: Estrela[] = []
    let cadente: Cadente | null = null
    let proximaCadente = 2500
    let mx = 0 // mouse de -0.5 a 0.5, suavizado
    let my = 0
    let alvoX = 0
    let alvoY = 0

    const criar = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = secao.clientWidth
      h = secao.clientHeight
      tela.width = w * dpr
      tela.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const total = Math.round((w * h) / 4200)
      estrelas = Array.from({ length: total }, () => {
        const camada = Math.random() < 0.6 ? 0 : Math.random() < 0.7 ? 1 : 2
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.4 + camada * 0.45 + Math.random() * 0.5,
          camada,
          fase: Math.random() * Math.PI * 2,
          vel: 0.6 + Math.random() * 1.6,
          cor: CORES[Math.floor(Math.random() * CORES.length)],
        }
      })
    }

    const desenhar = (t: number) => {
      ctx.clearRect(0, 0, w, h)
      for (const e of estrelas) {
        const desloca = (e.camada + 1) * 14
        let x = e.x - mx * desloca
        let y = e.y - my * desloca
        x = ((x % w) + w) % w
        y = ((y % h) + h) % h
        const brilho = reduz ? 0.75 : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 0.001 * e.vel + e.fase))
        ctx.globalAlpha = brilho
        ctx.fillStyle = e.cor
        ctx.beginPath()
        ctx.arc(x, y, e.r, 0, Math.PI * 2)
        ctx.fill()
      }
      if (cadente) {
        const c = cadente
        const cauda = 14
        ctx.globalAlpha = Math.min(1, c.vida)
        ctx.strokeStyle = '#ffffff'
        ctx.lineWidth = 1.6
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(c.x, c.y)
        ctx.lineTo(c.x - c.vx * cauda, c.y - c.vy * cauda)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    }

    let raf = 0
    let antes = 0
    let rodando = false

    const quadro = (t: number) => {
      const dt = Math.min(50, t - (antes || t))
      antes = t
      mx += (alvoX - mx) * 0.05
      my += (alvoY - my) * 0.05
      proximaCadente -= dt
      if (!cadente && proximaCadente <= 0) {
        const vel = 0.55 + Math.random() * 0.35
        cadente = { x: Math.random() * w * 0.7, y: Math.random() * h * 0.4, vx: vel * 1.6, vy: vel * 0.7, vida: 1.4 }
        proximaCadente = 3500 + Math.random() * 5000
      }
      if (cadente) {
        cadente.x += cadente.vx * dt
        cadente.y += cadente.vy * dt
        cadente.vida -= dt / 900
        if (cadente.vida <= 0 || cadente.x > w || cadente.y > h) cadente = null
      }
      desenhar(t)
      raf = requestAnimationFrame(quadro)
    }

    const iniciar = () => {
      if (rodando || reduz) return
      rodando = true
      antes = 0
      raf = requestAnimationFrame(quadro)
    }
    const parar = () => {
      cancelAnimationFrame(raf)
      rodando = false
    }

    const aoMover = (e: PointerEvent) => {
      const r = secao.getBoundingClientRect()
      alvoX = (e.clientX - r.left) / r.width - 0.5
      alvoY = (e.clientY - r.top) / r.height - 0.5
    }

    criar()
    desenhar(0)
    const ro = new ResizeObserver(() => {
      criar()
      desenhar(performance.now())
    })
    ro.observe(secao)
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? iniciar() : parar()))
    io.observe(secao)
    secao.addEventListener('pointermove', aoMover)

    return () => {
      parar()
      ro.disconnect()
      io.disconnect()
      secao.removeEventListener('pointermove', aoMover)
    }
  }, [])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
