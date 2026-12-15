import { useEffect, useRef, useState } from 'react'
import { useParallax } from '../../hooks/useParallax'
import styles from './Hero.module.css'
import { fotos, imagemVazia, telas } from './imagens'

const links = [
  { href: '#projetos', texto: 'Projetos' },
  { href: '#stack', texto: 'Stack' },
  { href: '#nebula', texto: 'Nebula' },
  { href: '#trajetoria', texto: 'Trajetória' },
  { href: '#sobre', texto: 'Sobre' },
  { href: '#patch-notes', texto: 'Patch Notes' },
  { href: '#contato', texto: 'Contato' },
]

type Props = {
  animar: boolean // vira true quando a tela de carregamento sai
}

function Hero({ animar }: Props) {
  const heroRef = useRef<HTMLElement>(null)
  const [menuAberto, setMenuAberto] = useState(false)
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

          {/* Botão do menu: só aparece no celular. */}
          <button
            type="button"
            className={`${styles.botaoMenu} ${menuAberto ? styles.botaoMenuAberto : ''}`}
            aria-expanded={menuAberto}
            aria-controls="menu-principal"
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMenuAberto((aberto) => !aberto)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>

          <ul id="menu-principal" className={`${styles.links} ${menuAberto ? styles.linksAbertos : ''}`}>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setMenuAberto(false)}>
                  {link.texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Esquerda e direita na mesma linha. No celular: nome em cima, o resto embaixo. */}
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
              <a className={styles.botaoSecundario} href={`${import.meta.env.BASE_URL}curriculo-nickolas-mello.pdf`} target="_blank" rel="noreferrer">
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
