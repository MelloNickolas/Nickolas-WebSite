import { useRef } from 'react'
import fotoFundo from '../../assets/images/hero/nickolas-fundo.webp'
import fotoRecorte from '../../assets/images/hero/nickolas-recorte.webp'
import { useParallax } from '../../hooks/useParallax'
import styles from './Hero.module.css'

const links = [
  { href: '#sobre', texto: 'Sobre' },
  { href: '#projetos', texto: 'Projetos' },
  { href: '#experiencia', texto: 'Experiência' },
  { href: '#contato', texto: 'Contato' },
]

type Props = {
  animar: boolean // vira true quando a tela de carregamento sai
}

function Hero({ animar }: Props) {
  const heroRef = useRef<HTMLElement>(null)
  useParallax(heroRef)

  return (
    <header ref={heroRef} className={`${styles.hero} ${animar ? styles.animar : ''}`} id="topo">
      {/* Parallax em 2 camadas: o fundo (sem a pessoa) mexe pouco e o recorte mexe mais, o que dá profundidade.
          As duas são <img> (e não background) para o navegador baixar cedo. */}
      <img
        className={`${styles.foto} ${styles.fundo}`}
        src={fotoFundo}
        alt=""
        fetchPriority="high"
        width={2560}
        height={1429}
      />
      <img
        className={`${styles.foto} ${styles.pessoa}`}
        src={fotoRecorte}
        alt="Nickolas Mello"
        fetchPriority="high"
        width={2560}
        height={1429}
      />
      <div className={styles.camada} aria-hidden="true" />

      {/* A foto ocupa a tela toda; o conteúdo fica limitado a 1400px e centralizado. */}
      <div className={styles.container}>
        <nav className={styles.menu} aria-label="Principal">
          {/* A troca de idioma entra na fase PT/EN; por enquanto só o visual. */}
          <div className={styles.idioma} aria-label="Idioma">
            <button type="button" aria-pressed="true">
              PT
            </button>
            <span aria-hidden="true">|</span>
            <button type="button" aria-pressed="false">
              EN
            </button>
          </div>

          <ul className={styles.links}>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.texto}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Esquerda e direita na mesma linha, centralizadas na altura da tela. */}
        <div className={styles.corpo}>
          <div className={styles.conteudo}>
            <p className={styles.saudacao}>Olá, eu sou</p>
            <h1 className={styles.nome}>
              Nickolas
              <br />
              Mello
            </h1>
            <p className={styles.cargo}>
              Desenvolvedor Full-Stack
              <span>C#/.NET · React</span>
            </p>

            <div className={styles.botoes}>
              <a className={styles.botaoPrimario} href="#projetos">
                Ver projetos
              </a>
              <a className={styles.botaoSecundario} href="/curriculo-nickolas-mello.pdf" target="_blank" rel="noreferrer">
                Currículo
              </a>
            </div>
          </div>

          <p className={styles.frase}>
            Código simples
            <br />
            para <span>problemas reais.</span>
          </p>
        </div>
      </div>
    </header>
  )
}

export default Hero
