import { useEffect, useRef, useState } from 'react'
import { CURRICULO } from '../../data/contato'
import { LINKS_SECOES } from '../../data/navegacao'
import { useParallax } from '../../hooks/useParallax'
import { useIdioma } from '../../i18n/idioma'
import TrocaIdioma from '../TrocaIdioma/TrocaIdioma'
import styles from './Hero.module.css'
import { fotos, imagemVazia, telas } from './imagens'

const links = LINKS_SECOES

type Props = {
  animar: boolean // vira true quando a tela de carregamento sai
}

function Hero({ animar }: Props) {
  const heroRef = useRef<HTMLElement>(null)
  const [menuAberto, setMenuAberto] = useState(false)
  const { t, tr } = useIdioma()
  useParallax(heroRef)

  // Menu do celular aberto: trava a rolagem e fecha com Esc.
  useEffect(() => {
    if (!menuAberto) return
    const fecharComEsc = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') setMenuAberto(false)
    }
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', fecharComEsc)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', fecharComEsc)
    }
  }, [menuAberto])

  return (
    <header ref={heroRef} className={`${styles.hero} ${animar ? styles.animar : ''}`} id="topo">
      {/* Camada 1: acima de 767px é o fundo sem a pessoa; no celular é a foto inteira.
          <img> (e não background) para o navegador baixar cedo. */}
      <picture>
        <source media={telas.small} srcSet={fotos.small} width={900} height={1113} />
        <source media={telas.mobile} srcSet={fotos.mobile} width={1200} height={1072} />
        <img
          className={`${styles.foto} ${styles.fundo}`}
          src={fotos.desktopFundo}
          alt="Nickolas Mello"
          fetchPriority="high"
          width={2560}
          height={1429}
        />
      </picture>

      {/* Camada 2 (fora do celular): o recorte, que se mexe mais que o fundo no parallax. */}
      <picture>
        <source media={telas.mobile} srcSet={imagemVazia} />
        <img
          className={`${styles.foto} ${styles.pessoa}`}
          src={fotos.desktopRecorte}
          alt=""
          fetchPriority="high"
          width={2560}
          height={1429}
        />
      </picture>
      <div className={styles.camada} aria-hidden="true" />

      {/* A foto ocupa a tela toda; o conteúdo fica limitado a 1400px e centralizado. */}
      <div className={styles.container}>
        <nav className={styles.menu} aria-label={t('Principal', 'Main')}>
          <TrocaIdioma className={styles.idioma} />

          {/* Botão do menu: só aparece no celular. */}
          <button
            type="button"
            className={`${styles.botaoMenu} ${menuAberto ? styles.botaoMenuAberto : ''}`}
            aria-expanded={menuAberto}
            aria-controls="menu-principal"
            aria-label={menuAberto ? t('Fechar menu', 'Close menu') : t('Abrir menu', 'Open menu')}
            onClick={() => setMenuAberto((aberto) => !aberto)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>

          <ul id="menu-principal" className={`${styles.links} ${menuAberto ? styles.linksAbertos : ''}`}>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setMenuAberto(false)}>
                  {tr(link.texto)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Esquerda e direita na mesma linha. No celular: nome em cima, o resto embaixo. */}
        <div className={styles.corpo}>
          <div className={styles.conteudo}>
            <p className={styles.saudacao}>{t('Olá, eu sou', "Hi, I'm")}</p>
            <h1 className={styles.nome}>
              Nickolas
              <br />
              Mello
            </h1>
            <p className={styles.cargo}>
              {t('Desenvolvedor Full-Stack', 'Full-Stack Developer')}
              <span>C#/.NET · React</span>
            </p>

            <div className={styles.botoes}>
              <a className={styles.botaoPrimario} href="#projetos">
                {t('Ver projetos', 'See projects')}
              </a>
              <a className={styles.botaoSecundario} href={CURRICULO} target="_blank" rel="noreferrer">
                {t('Currículo', 'Résumé (PT)')}
              </a>
            </div>
          </div>

          <p className={styles.frase}>
            {t(
              <>
                Código simples
                <br />
                para <span>problemas reais.</span>
              </>,
              <>
                Simple code
                <br />
                for <span>real problems.</span>
              </>,
            )}
          </p>
        </div>
      </div>
    </header>
  )
}

export default Hero
