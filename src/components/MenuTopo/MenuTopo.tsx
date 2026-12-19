import { useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { CURRICULO } from '../../data/contato'
import { LINKS_SECOES } from '../../data/navegacao'
import { useIdioma } from '../../i18n/idioma'
import TrocaIdioma from '../TrocaIdioma/TrocaIdioma'
import styles from './MenuTopo.module.css'

/*
  Menu do topo, em duas partes que dividem o mesmo estado (aberto/fechado):
  - BotaoMenu: o "Menu ☰" que fica na barra de dentro da hero (o Hero coloca ele lá);
  - MenuTopo: a barra fixa que desce do topo depois que a hero sai da tela e o painel de tela cheia
    com as seções. Os dois vão para o <body> por portal: dentro da hero (que tem isolation e overflow)
    as seções de baixo passariam por cima da barra fixa.
*/

// A seção em que a pessoa está: a última cujo topo já passou de 40% da altura da tela.
function secaoNaTela() {
  let achada: string | null = null
  for (const l of LINKS_SECOES) {
    const el = document.getElementById(l.href.slice(1))
    if (el && el.getBoundingClientRect().top <= innerHeight * 0.4) achada = l.href
  }
  return achada
}

type BotaoProps = {
  aberto: boolean
  aoClicar: () => void
  className?: string
}

export function BotaoMenu({ aberto, aoClicar, className = '' }: BotaoProps) {
  const { t } = useIdioma()
  return (
    <button
      type="button"
      className={`${styles.botao} ${aberto ? styles.botaoAberto : ''} ${className}`}
      aria-expanded={aberto}
      aria-controls="menu-principal"
      onClick={aoClicar}
    >
      <span className={styles.botaoTexto}>{aberto ? t('Fechar', 'Close') : 'Menu'}</span>
      <span className={styles.linhas} aria-hidden="true">
        <span />
        <span />
      </span>
    </button>
  )
}

type Props = {
  heroRef: RefObject<HTMLElement | null>
  aberto: boolean
  setAberto: (aberto: boolean) => void
}

function MenuTopo({ heroRef, aberto, setAberto }: Props) {
  const { t, tr } = useIdioma()
  const [passouHero, setPassouHero] = useState(false)
  // calculada na hora em que o menu abre
  const atual = useMemo(() => (aberto ? secaoNaTela() : null), [aberto])
  const primeiroLink = useRef<HTMLAnchorElement>(null)
  const quemAbriu = useRef<HTMLElement | null>(null)
  const porLink = useRef(false) // fechou clicando numa seção: o foco segue para lá

  // A barra fixa aparece quando a hero sai inteira pelo topo da tela.
  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const vigia = new IntersectionObserver(([e]) => setPassouHero(!e.isIntersecting && e.boundingClientRect.top < 0))
    vigia.observe(hero)
    return () => vigia.disconnect()
  }, [heroRef])

  // Aberto: trava a rolagem, deixa o resto da página fora do Tab (inert),
  // põe o foco no primeiro link e fecha com Esc. Ao fechar, o foco volta para o botão que abriu.
  useEffect(() => {
    if (!aberto) return
    quemAbriu.current = document.activeElement as HTMLElement | null
    const raiz = document.getElementById('root')
    raiz?.setAttribute('inert', '')
    document.documentElement.style.overflow = 'hidden'
    const foco = setTimeout(() => primeiroLink.current?.focus({ preventScroll: true }), 50)
    const fecharComEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAberto(false)
    }
    window.addEventListener('keydown', fecharComEsc)
    return () => {
      clearTimeout(foco)
      raiz?.removeAttribute('inert')
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', fecharComEsc)
      const voltar = quemAbriu.current
      if (!porLink.current && voltar?.isConnected) voltar.focus({ preventScroll: true })
      porLink.current = false
    }
  }, [aberto, setAberto])

  // com o menu aberto a barra aparece também no topo, porque é nela que fica o "Fechar"
  const barraVisivel = passouHero || aberto
  const fechar = () => setAberto(false)

  // Link para uma seção: com o menu aberto a rolagem está travada, e o navegador não consegue
  // descer até a seção. Então fecha primeiro e rola logo depois, já destravado.
  const irPara = (evento: MouseEvent<HTMLAnchorElement>) => {
    const href = evento.currentTarget.getAttribute('href') ?? ''
    if (!aberto || !href.startsWith('#')) return
    evento.preventDefault()
    porLink.current = true
    fechar()
    // o clique é um evento "discreto": o React já fechou o menu (e destravou a rolagem) quando isto roda
    setTimeout(() => {
      document.getElementById(href.slice(1))?.scrollIntoView()
      history.pushState(null, '', href)
    })
  }

  return createPortal(
    <>
      <div className={`${styles.barra} ${barraVisivel ? styles.barraVisivel : ''}`} inert={!barraVisivel}>
        <div className={styles.barraConteudo}>
          <a
            className={styles.marca}
            href="#topo"
            onClick={irPara}
            aria-label={t('Nickolas Mello, voltar ao topo', 'Nickolas Mello, back to top')}
          >
            <span className={styles.nome}>Nickolas Mello</span>
          </a>
          <div className={styles.direita}>
            <TrocaIdioma className={styles.idioma} />
            <BotaoMenu aberto={aberto} aoClicar={() => setAberto(!aberto)} />
          </div>
        </div>
      </div>

      <nav
        id="menu-principal"
        className={`${styles.painel} ${aberto ? styles.painelAberto : ''}`}
        aria-label={t('Principal', 'Main')}
        inert={!aberto}
      >
        <div className={styles.painelConteudo}>
          <p className={styles.rotulo} aria-hidden="true">
            {t('Navegação', 'Navigation')}
          </p>
          <ol className={styles.lista}>
            {LINKS_SECOES.map((link, i) => (
              <li key={link.href} style={{ '--i': i } as CSSProperties}>
                <a
                  ref={i === 0 ? primeiroLink : undefined}
                  href={link.href}
                  aria-current={atual === link.href ? 'location' : undefined}
                  onClick={irPara}
                >
                  <span className={styles.numero} aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.texto}>{tr(link.texto)}</span>
                  <span className={styles.seta} aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ol>
          <div className={styles.extras} style={{ '--i': LINKS_SECOES.length } as CSSProperties}>
            <a href="/projetos/">{t('Ver todos os projetos', 'See all projects')} ↗</a>
            <a href={CURRICULO} target="_blank" rel="noreferrer">
              {t('Currículo (PDF)', 'Résumé (PT, PDF)')} ↗
            </a>
          </div>
        </div>
      </nav>
    </>,
    document.body,
  )
}

export default MenuTopo
