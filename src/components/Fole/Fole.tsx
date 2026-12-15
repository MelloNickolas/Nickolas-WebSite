/*!
 * UI Trem · Painéis expansíveis
 * https://ui-trem.vercel.app/componentes/fole
 *
 * Licença de uso: liberado em projetos seus e nos sites que você faz para clientes.
 * Proibido revender, redistribuir ou incluir em kits, templates ou bibliotecas, pagos
 * ou gratuitos. Uso comercial indevido será tratado com as medidas cabíveis.
 * Termos: https://ui-trem.vercel.app/licenca
 * Cópia registrada: UT-RFD9-37E9
 *
 * Adaptado para este portfólio: convertido para TypeScript, CSS próprio (fole.css), só o
 * modo fechado "titulo" (os modos "traço" e "mosaico" saíram, não são usados aqui), links
 * externos abrem em outra aba, cada painel pode ter "tags" embaixo do texto e as alturas da
 * pilha (faixa fechada e quanto o aberto cresce) vêm do CSS. Cada painel pode ter uma
 * "imagemPilha", a imagem em pé usada quando a fileira vira pilha no celular.
 */
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent as PointerEventReact,
} from 'react'
import './fole.css'

/* Fole — uma fileira de painéis altos, lado a lado, em que sempre há um aberto.
   O aberto ocupa a maior parte da largura e mostra título grande, etiqueta, texto e botão;
   os outros viram faixas estreitas com o número no topo e o título em pé. Apontar (com
   intenção de 60 ms), tocar ou chegar pelo teclado numa faixa abre ela com mola e fecha a
   anterior ao mesmo tempo, como o fole de uma sanfona. A largura é disputada por flex-grow,
   animado por uma mola de passo fixo (60 Hz). Abaixo de "quebra" px vira pilha vertical. */

export type ItemFole = {
  titulo: string
  etiqueta?: string
  texto?: string
  tags?: string[]
  acao?: { rotulo?: string; href?: string; onClick?: () => void }
  cor?: string
  imagem?: string
  imagemPilha?: string // usada quando vira pilha (celular); sem ela, vale a imagem de cima
}

type Props = Omit<HTMLAttributes<HTMLUListElement>, 'children'> & {
  itens: ItemFole[]
  inicial?: number // índice aberto ao montar
  aberto?: number // controlado: índice aberto (com aoMudar)
  gatilho?: 'hover' | 'clique' // em toque é sempre toque
  abertura?: number // quanto o aberto cresce em relação a uma faixa (flex-grow)
  altura?: string // altura da fileira
  quebra?: number // largura (px) abaixo da qual empilha
  seguirCursor?: boolean // a capa do aberto acompanha o cursor de leve
  destaque?: number // índice do painel em destaque (-1: nenhum)
  cor?: string // destaque: fio, ponto, número apontado
  aoMudar?: (i: number) => void
}

const PALETA = ['#5e17eb', '#8c52ff', '#7a3cf5', '#a47bff']
const PASSO = 1 / 60
const RIGIDEZ = 130 // mola da largura: ~3 % de passo além e assenta em ~550 ms
const AMORTECE = 15.5
const limita = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
const numero = (i: number) => String(i + 1).padStart(2, '0')

type Capa = { x: number; y: number; s: number; ax: number; ay: number; as: number; tx: number; ty: number; ts: number }
type Motor = {
  acordar: () => void
  mover: (i: number, e: PointerEventReact) => void
  sair: (i: number) => void
}

export default function Fole({
  itens,
  inicial = 0,
  aberto,
  gatilho = 'hover',
  abertura = 5,
  altura = '32em',
  quebra = 720,
  seguirCursor = true,
  destaque = -1,
  cor = '#8c52ff',
  aoMudar,
  className = '',
  style,
  ...resto
}: Props) {
  const base = useId()
  const lista = itens
  const n = lista.length
  const ab = Math.max(1.5, Number(abertura) || 5)
  const controlado = aberto !== undefined && aberto !== null
  const [interno, setInterno] = useState(() => limita(Math.round(inicial) || 0, 0, n - 1))
  const atual = limita(Math.round(controlado ? aberto : interno) || 0, 0, n - 1)
  const [modo, setModo] = useState<'linha' | 'pilha'>('linha')

  const raiz = useRef<HTMLUListElement>(null)
  const paineis = useRef<(HTMLLIElement | null)[]>([])
  const capas = useRef<(HTMLDivElement | null)[]>([])
  const pes = useRef<(HTMLDivElement | null)[]>([])
  const cabecas = useRef<(HTMLButtonElement | null)[]>([])
  const motor = useRef<Motor | null>(null)
  const intencao = useRef(0)
  const silencio = useRef(false) // foco movido por nós: não abre o painel

  // valores atuais para o laço e os handlers, sem recriar efeitos
  const vivo = useRef({ atual, ab, modo, aoMudar, controlado, seguirCursor })
  useLayoutEffect(() => {
    vivo.current = { atual, ab, modo, aoMudar, controlado, seguirCursor }
  })

  const abrir = useCallback((i: number) => {
    const v = vivo.current
    if (i === v.atual) return
    if (!v.controlado) setInterno(i)
    v.aoMudar?.(i)
  }, [])

  // mede a fileira: modo, meia faixa e largura do aberto (para o texto não quebrar na mola)
  useLayoutEffect(() => {
    const el = raiz.current
    if (!el) return undefined
    const medir = () => {
      const w = el.clientWidth
      const pilha = w < quebra
      setModo(pilha ? 'pilha' : 'linha')
      const cs = getComputedStyle(el)
      const vao = parseFloat(cs.columnGap) || 0
      const faixa = Math.max(0, (w - vao * (n - 1)) / (ab + n - 1))
      el.style.setProperty('--tr-meio', `${(faixa / 2).toFixed(1)}px`)
      el.style.setProperty('--tr-largo', `${(pilha ? w : faixa * ab).toFixed(1)}px`)
    }
    medir()
    const ro = new ResizeObserver(medir)
    ro.observe(el)
    return () => ro.disconnect()
  }, [quebra, n, ab])

  // mede a altura do pé (texto + botão) de cada painel: o título deitado assenta logo acima
  useLayoutEffect(() => {
    const ro = new ResizeObserver((entradas) => {
      for (const e of entradas) {
        const i = pes.current.indexOf(e.target as HTMLDivElement)
        const li = paineis.current[i]
        if (li) li.style.setProperty('--tr-pe', `${(e.target as HTMLElement).offsetHeight}px`)
      }
    })
    pes.current.slice(0, n).forEach((p, i) => {
      if (!p) return
      paineis.current[i]?.style.setProperty('--tr-pe', `${p.offsetHeight}px`)
      ro.observe(p)
    })
    return () => ro.disconnect()
  }, [n, lista])

  // laço: mola da largura e capa que segue o cursor
  // (layout effect: a largura certa já está escrita na primeira pintura)
  useLayoutEffect(() => {
    const el = raiz.current
    if (!el) return undefined
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const alvoDe = (i: number) => (i === vivo.current.atual ? vivo.current.ab : 1)
    const g = Array.from({ length: n }, (_, i) => alvoDe(i))
    const gAnt = g.slice()
    const v = new Array<number>(n).fill(0)
    const capa: Capa[] = Array.from({ length: n }, () => ({ x: 0, y: 0, s: 1, ax: 0, ay: 0, as: 1, tx: 0, ty: 0, ts: 1 }))

    const escrever = (alfa: number) => {
      const pilha = vivo.current.modo === 'pilha'
      const A = vivo.current.ab
      for (let i = 0; i < n; i++) {
        const li = paineis.current[i]
        if (!li) continue
        const gi = gAnt[i] + (g[i] - gAnt[i]) * alfa
        if (pilha) {
          li.style.flexGrow = ''
          li.style.height = `calc(var(--tr-faixa-pilha) + ${limita((gi - 1) / (A - 1), -0.06, 1.08).toFixed(4)} * var(--tr-extra-pilha))`
        } else {
          li.style.height = ''
          li.style.flexGrow = gi.toFixed(4)
        }
        const c = capa[i]
        const cin = capas.current[i]
        if (cin) {
          const x = c.ax + (c.x - c.ax) * alfa
          const y = c.ay + (c.y - c.ay) * alfa
          const s = c.as + (c.s - c.as) * alfa
          cin.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${s.toFixed(4)})`
        }
      }
    }

    const passo = () => {
      for (let i = 0; i < n; i++) {
        gAnt[i] = g[i]
        const a = RIGIDEZ * (alvoDe(i) - g[i]) - AMORTECE * v[i]
        v[i] += a * PASSO
        g[i] += v[i] * PASSO
        const c = capa[i]
        c.ax = c.x
        c.ay = c.y
        c.as = c.s
        c.x += (c.tx - c.x) * 0.09
        c.y += (c.ty - c.y) * 0.09
        c.s += (c.ts - c.s) * 0.09
      }
    }

    const assentado = () => {
      for (let i = 0; i < n; i++) {
        if (Math.abs(alvoDe(i) - g[i]) > 0.0008 || Math.abs(v[i]) > 0.002) return false
        const c = capa[i]
        if (Math.abs(c.tx - c.x) > 0.05 || Math.abs(c.ty - c.y) > 0.05 || Math.abs(c.ts - c.s) > 0.0005) return false
      }
      return true
    }

    let raf = 0
    let antes = 0
    let acum = 0
    let rodando = false
    let visivel = true

    const quadro = (agora: number) => {
      const dt = Math.min(0.1, (agora - (antes || agora)) / 1000)
      antes = agora
      acum += dt
      while (acum >= PASSO) {
        passo()
        acum -= PASSO
      }
      escrever(acum / PASSO)
      if (visivel && !assentado()) raf = requestAnimationFrame(quadro)
      else {
        rodando = false
        antes = 0
      }
    }

    const acordar = () => {
      if (reduz) {
        // movimento reduzido: tudo vai direto para o estado final
        for (let i = 0; i < n; i++) {
          g[i] = gAnt[i] = alvoDe(i)
          v[i] = 0
        }
        escrever(1)
        return
      }
      if (rodando || !visivel) return
      rodando = true
      antes = 0
      acum = 0
      raf = requestAnimationFrame(quadro)
    }

    const mover = (i: number, e: PointerEventReact) => {
      const li = paineis.current[i]
      if (!li || reduz) return
      const r = li.getBoundingClientRect()
      const rx = limita((e.clientX - r.left) / r.width, 0, 1) - 0.5
      const ry = limita((e.clientY - r.top) / r.height, 0, 1) - 0.5
      const c = capa[i]
      if (vivo.current.seguirCursor && i === vivo.current.atual && e.pointerType !== 'touch') {
        c.tx = rx * 24
        c.ty = ry * 24
        c.ts = 1.04
      } else {
        c.tx = 0
        c.ty = 0
        c.ts = 1
      }
      acordar()
    }

    const sair = (i: number) => {
      const c = capa[i]
      c.tx = 0
      c.ty = 0
      c.ts = 1
      acordar()
    }

    escrever(1)
    motor.current = { acordar, mover, sair }

    // pausa fora da tela
    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting
      if (!visivel) {
        cancelAnimationFrame(raf)
        rodando = false
      } else acordar()
    })
    io.observe(el)
    acordar()

    const lis = paineis.current
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      motor.current = null
      for (const li of lis) {
        if (li) {
          li.style.flexGrow = ''
          li.style.height = ''
        }
      }
    }
  }, [n])

  // a cada troca (de aberto, abertura ou modo), a mola vai atrás do novo alvo
  useLayoutEffect(() => {
    motor.current?.acordar()
    // se o foco estava dentro de um painel que fechou, devolve ao cabeçalho dele
    const ativo = document.activeElement
    paineis.current.forEach((li, i) => {
      if (i !== atual && li && ativo && li.contains(ativo) && !cabecas.current[i]?.contains(ativo)) {
        silencio.current = true
        cabecas.current[i]?.focus({ preventScroll: true })
        silencio.current = false
      }
    })
  }, [atual, ab, modo])

  useEffect(() => () => clearTimeout(intencao.current), [])

  const aoTeclar = (i: number, e: KeyboardEvent<HTMLButtonElement>) => {
    const pilha = modo === 'pilha'
    const prox = pilha ? 'ArrowDown' : 'ArrowRight'
    const ant = pilha ? 'ArrowUp' : 'ArrowLeft'
    let j = -1
    if (e.key === prox) j = (i + 1) % n
    else if (e.key === ant) j = (i - 1 + n) % n
    else if (e.key === 'Home') j = 0
    else if (e.key === 'End') j = n - 1
    if (j < 0) return
    e.preventDefault()
    cabecas.current[j]?.focus() // o foco abre o painel
  }

  const entrar = (i: number, e: PointerEventReact) => {
    clearTimeout(intencao.current)
    if (gatilho !== 'hover' || e.pointerType !== 'mouse') return
    // intenção: só abre se o cursor parar 60 ms na faixa
    intencao.current = window.setTimeout(() => abrir(i), 60)
  }

  const classes = ['tr-fole', className].filter(Boolean).join(' ')

  return (
    <ul
      ref={raiz}
      className={classes}
      data-modo={modo}
      role="list"
      style={{ '--tr-destaque': cor, '--tr-altura': altura, ...style } as CSSProperties}
      {...resto}
    >
      {lista.map((item, i) => {
        const estaAberto = i === atual
        const corItem = item.cor || PALETA[i % PALETA.length]
        const fundo = (modo === 'pilha' && item.imagemPilha) || item.imagem
        const idBotao = `${base}-b${i}`
        const idCorpo = `${base}-c${i}`
        const acao = item.acao
        const externo = acao?.href?.startsWith('http')
        return (
          <li
            key={i}
            ref={(no) => {
              paineis.current[i] = no
            }}
            className={`tr-fole__painel${i === destaque ? ' is-destaque' : ''}${item.imagem ? ' tem-imagem' : ''}`}
            data-estado={estaAberto ? 'aberto' : 'fechado'}
            style={{ '--tr-tinta': corItem } as CSSProperties}
            onPointerEnter={(e) => entrar(i, e)}
            onPointerLeave={() => {
              clearTimeout(intencao.current)
              motor.current?.sair(i)
            }}
            onPointerMove={(e) => motor.current?.mover(i, e)}
          >
            <div className="tr-fole__capa" aria-hidden="true">
              <div
                className="tr-fole__capa-in"
                ref={(no) => {
                  capas.current[i] = no
                }}
                style={fundo ? { backgroundImage: `url("${fundo}")` } : undefined}
              />
              <i className="tr-fole__veu" />
            </div>

            <button
              ref={(no) => {
                cabecas.current[i] = no
              }}
              type="button"
              id={idBotao}
              className="tr-fole__cabeca"
              aria-expanded={estaAberto}
              aria-controls={idCorpo}
              onClick={() => abrir(i)}
              onFocus={() => {
                if (!silencio.current) abrir(i)
              }}
              onKeyDown={(e) => aoTeclar(i, e)}
            >
              <span className="tr-fole__num" aria-hidden="true">
                {numero(i)}
              </span>
              <span className="tr-fole__titulo">
                <span className="tr-fole__nome">
                  <i className="tr-fole__ponto" aria-hidden="true" />
                  {item.titulo}
                </span>
              </span>
            </button>

            <div className="tr-fole__corpo" id={idCorpo} role="region" aria-labelledby={idBotao} inert={!estaAberto}>
              {item.etiqueta && (
                <div className="tr-fole__marca">
                  <p className="tr-fole__etiqueta">{item.etiqueta}</p>
                </div>
              )}
              <div
                className="tr-fole__pe"
                ref={(no) => {
                  pes.current[i] = no
                }}
              >
                {item.texto && <p className="tr-fole__texto">{item.texto}</p>}
                {item.tags && item.tags.length > 0 && (
                  <ul className="tr-fole__tags" aria-label="Tecnologias">
                    {item.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                )}
                {acao &&
                  (acao.href ? (
                    <a
                      className="tr-fole__acao"
                      href={acao.href}
                      onClick={acao.onClick}
                      {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      <span>{acao.rotulo || 'Saiba mais'}</span>
                      <Seta />
                    </a>
                  ) : (
                    <button type="button" className="tr-fole__acao" onClick={acao.onClick}>
                      <span>{acao.rotulo || 'Saiba mais'}</span>
                      <Seta />
                    </button>
                  ))}
              </div>
            </div>

            <i className="tr-fole__fio" aria-hidden="true" />
          </li>
        )
      })}
    </ul>
  )
}

function Seta() {
  return (
    <i className="tr-fole__seta" aria-hidden="true">
      <svg viewBox="0 0 16 16">
        <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
      </svg>
    </i>
  )
}
