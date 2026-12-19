import { useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import logo from '../../assets/images/nebula/logo-nebula.webp'
import { casesNebula, INSTAGRAM_NEBULA, MISSAO, NUMEROS } from '../../data/nebula'
import { useIdioma } from '../../i18n/idioma'
import Fole from '../Fole/Fole'
import Estrelas from './Estrelas'
import styles from './Nebula.module.css'

const atraso = (ms: number) => ({ '--atraso': `${ms}ms` }) as CSSProperties
const reduzido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Número que conta de 0 até o valor quando aparece na tela. */
function Contador({ valor }: { valor: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(() => (reduzido() ? valor : 0))

  useEffect(() => {
    const el = ref.current
    if (!el || reduzido()) return
    let raf = 0
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        // anos (2025) contam só o final, para não passar por 0, 1, 2…
        const inicio = valor > 1000 ? valor - 25 : 0
        const t0 = performance.now()
        const passo = (t: number) => {
          const p = Math.min(1, (t - t0) / 1400)
          const suave = 1 - Math.pow(1 - p, 3)
          setN(Math.round(inicio + (valor - inicio) * suave))
          if (p < 1) raf = requestAnimationFrame(passo)
        }
        raf = requestAnimationFrame(passo)
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [valor])

  return <span ref={ref}>{n}</span>
}

/* "Presença digital", "controle automatizado", "vida facilitada": uma de cada vez. */
function Missao() {
  const { idioma } = useIdioma()
  const palavras = MISSAO[idioma]
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduzido()) return
    const id = setInterval(() => setI((a) => (a + 1) % palavras.length), 2600)
    return () => clearInterval(id)
  }, [palavras.length])
  return (
    <span className={styles.missao}>
      <span className={styles.somenteLeitor}>{palavras.join(', ')}</span>
      <span key={i} className={styles.palavraMissao} aria-hidden="true">
        {palavras[i]}
      </span>
    </span>
  )
}

/*
  A logo pura (sem efeito por cima, pedido dele), em 3D só no movimento: flutua devagar
  e inclina em perspectiva seguindo o mouse.
*/
function Logo3D() {
  const ref = useRef<HTMLDivElement>(null)
  const { t } = useIdioma()

  const inclinar = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse' || reduzido()) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--ry', `${(x * 28).toFixed(2)}deg`)
    el.style.setProperty('--rx', `${(-y * 22).toFixed(2)}deg`)
  }

  const soltar = () => {
    ref.current?.style.setProperty('--ry', '0deg')
    ref.current?.style.setProperty('--rx', '0deg')
  }

  return (
    <div ref={ref} className={styles.logo3d} onPointerMove={inclinar} onPointerLeave={soltar}>
      <div className={styles.flutua}>
        <img className={styles.logo} src={logo} alt={t('Logo da Nebula', 'Nebula logo')} width={444} height={576} />
      </div>
    </div>
  )
}

/*
  Nebula: a empresa de software que ele fundou, a seção de maior destaque do site.
  Tem identidade própria (as cores da Nebula, não as do portfólio): céu estrelado,
  a logo, a missão trocando de palavra, números e os 4 sites no ar num Fole.
*/
function Nebula() {
  const { idioma, t, tr } = useIdioma()
  const cases = useMemo(() => casesNebula(idioma), [idioma])
  return (
    <section className={styles.nebula} id="nebula" aria-labelledby="titulo-nebula">
      <Estrelas className={styles.ceu} />

      <div className={styles.container}>
        <div className={styles.topo}>
          <div className={styles.palco} data-revelar>
            <Logo3D />
          </div>

          <div className={styles.texto}>
            <p className={styles.chamada} data-revelar style={atraso(100)}>
              <span aria-hidden="true">👾</span> {t('Minha empresa', 'My company')}
            </p>
            <p className={styles.antes} data-revelar style={atraso(200)} aria-hidden="true">
              {t('Eu fundei a', 'I founded')}
            </p>
            <h2 id="titulo-nebula" className={styles.marca} data-revelar="titulo">
              <span className={styles.somenteLeitor}>{t('Eu fundei a Nebula', 'I founded Nebula')}</span>
              {[...'NEBULA'].map((letra, i) => (
                <span key={i} className={styles.letra} style={{ '--i': i } as CSSProperties} aria-hidden="true">
                  {letra}
                </span>
              ))}
            </h2>

            <p className={styles.descricao} data-revelar style={atraso(450)}>
              {t(
                <>
                  Uma empresa de <strong>software para micro-empresas</strong>, criada em 2025. A missão é fazer com
                  que qualquer empresa tenha sua <Missao />
                </>,
                <>
                  A <strong>software company for small businesses</strong>, founded in 2025. The mission is to give
                  every business its own <Missao />
                </>,
              )}
            </p>

            <dl className={styles.numeros} data-revelar style={atraso(600)}>
              {NUMEROS.map((n) => (
                <div key={n.valor}>
                  <dt>{tr(n.rotulo)}</dt>
                  <dd>
                    <Contador valor={n.valor} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className={styles.cabecaCases} data-revelar>
          <h3>{t('Sites vendidos e no ar', 'Websites sold and live')}</h3>
          <p>{t('Passe o mouse (ou toque) em cada um para abrir.', 'Hover (or tap) each one to open it.')}</p>
        </div>
        <Fole
          className={styles.fole}
          itens={cases}
          inicial={1}
          abertura={4.2}
          altura="36em"
          quebra={760}
          cor="#8c52ff"
          data-revelar
        />

        <div className={styles.rodape} data-revelar>
          <p>
            {t(
              'Além dos sites, a Nebula também cuida do design das redes sociais dos clientes.',
              'Besides websites, Nebula also handles social media design for its clients.',
            )}
          </p>
          <a className={styles.botao} href={INSTAGRAM_NEBULA} target="_blank" rel="noopener noreferrer">
            {t('Conheça a Nebula no Instagram', 'Meet Nebula on Instagram')}
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M5 11 11 5M6 5h5v5" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Nebula
