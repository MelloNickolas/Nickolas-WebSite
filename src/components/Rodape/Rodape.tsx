import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { EMAIL_CONTATO, linkWhatsapp } from '../../data/contato'
import { LINK_TIKTOK } from '../../data/links'
import { LINKS_SECOES } from '../../data/navegacao'
import { useIdioma, type Idioma } from '../../i18n/idioma'
import styles from './Rodape.module.css'

const redes = (idioma: Idioma) => [
  { texto: 'GitHub', href: 'https://github.com/MelloNickolas' },
  { texto: 'LinkedIn', href: 'https://www.linkedin.com/in/nickolasmello/' },
  { texto: 'TikTok', href: LINK_TIKTOK },
  { texto: 'WhatsApp', href: linkWhatsapp(idioma) },
  { texto: 'E-mail', href: `mailto:${EMAIL_CONTATO}` },
]

const NOME = 'NICKOLAS MELLO'
const ANO = new Date().getFullYear() // lido uma vez, quando o site carrega

const reduzido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Hora certa em Macatuba (fuso de São Paulo), atualizada a cada 15 s. */
function Relogio() {
  const formatar = () =>
    new Intl.DateTimeFormat('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' })
      .format(new Date())
      .split(':')
  const [hora, setHora] = useState(formatar)
  useEffect(() => {
    const id = setInterval(() => setHora(formatar()), 15000)
    return () => clearInterval(id)
  }, [])
  return (
    <time className={styles.relogio}>
      {hora[0]}
      <span className={styles.doisPontos} aria-hidden="true">
        :
      </span>
      <span className={styles.oculto}>:</span>
      {hora[1]}
    </time>
  )
}

/*
  Rodapé: marca, status com o relógio de Macatuba, links das seções e das redes; embaixo, o
  nome gigante vazado que o cursor "acende" com um círculo magenta (no celular o círculo passeia
  sozinho), e a linha final com o © e o botão de voltar ao topo, que dispara a seta para cima.
*/
function Rodape() {
  const nomeRef = useRef<HTMLDivElement>(null)
  const [subindo, setSubindo] = useState(false)
  const { idioma, t, tr } = useIdioma()

  const mover = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const el = nomeRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  const voltarAoTopo = () => {
    setSubindo(true)
    window.setTimeout(() => setSubindo(false), 900)
    window.scrollTo({ top: 0, behavior: reduzido() ? 'auto' : 'smooth' })
  }

  return (
    <footer className={styles.rodape}>
      <div className={styles.container}>
        <div className={styles.topo}>
          <div className={styles.marca}>
            <p className={styles.assinatura}>Nickolas Mello</p>
            <p className={styles.frase}>{t('Código simples para problemas reais.', 'Simple code for real problems.')}</p>
            <p className={styles.status}>
              <span className={styles.ponto} aria-hidden="true" />
              {t('Aberto a conversar', 'Open to talk')} · <Relogio /> {t('em Macatuba, SP', 'in Macatuba, Brazil')}
            </p>
          </div>

          <nav className={styles.coluna} aria-label={t('Seções do site', 'Site sections')}>
            <p className={styles.tituloColuna}>{t('Navegar', 'Navigate')}</p>
            <ul>
              {LINKS_SECOES.map((l) => (
                <li key={l.href}>
                  <a className={styles.link} href={l.href}>
                    {tr(l.texto)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.coluna}>
            <p className={styles.tituloColuna}>{t('Me encontra', 'Find me')}</p>
            <ul>
              {redes(idioma).map((r) => {
                const externo = r.href.startsWith('http')
                return (
                  <li key={r.texto}>
                    <a
                      className={styles.link}
                      href={r.href}
                      {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {r.texto}
                      <span className={styles.seta} aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        {/* duas camadas do mesmo nome: a vazada embaixo e a magenta em cima, recortada por um círculo */}
        <div
          ref={nomeRef}
          className={styles.nome}
          onPointerMove={mover}
          aria-hidden="true"
        >
          <span className={styles.vazado}>{NOME}</span>
          <span className={styles.aceso}>{NOME}</span>
        </div>

        <div className={styles.base}>
          <p>
            © {ANO} Nickolas Mello.{' '}
            {t('Feito à mão com React, TypeScript e Vite.', 'Handmade with React, TypeScript and Vite.')}
          </p>
          <button
            type="button"
            className={`${styles.voltar} ${subindo ? styles.subindo : ''}`}
            onClick={voltarAoTopo}
          >
            {t('Voltar ao topo', 'Back to top')}
            <span className={styles.foguete} aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M8 13V3.5M4 7l4-4 4 4" />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Rodape
