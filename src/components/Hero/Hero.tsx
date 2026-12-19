import { useRef, useState } from 'react'
import { CURRICULO } from '../../data/contato'
import { useParallax } from '../../hooks/useParallax'
import { useIdioma } from '../../i18n/idioma'
import MenuTopo, { BotaoMenu } from '../MenuTopo/MenuTopo'
import TrocaIdioma from '../TrocaIdioma/TrocaIdioma'
import styles from './Hero.module.css'
import { fotos, imagemVazia, telas } from './imagens'

type Props = {
  animar: boolean // vira true quando a tela de carregamento sai
}

function Hero({ animar }: Props) {
  const heroRef = useRef<HTMLElement>(null)
  const [menuAberto, setMenuAberto] = useState(false)
  const { t } = useIdioma()
  useParallax(heroRef)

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
        {/* Barra do topo da hero: PT|EN e o botão Menu. As seções ficam no painel do MenuTopo. */}
        <div className={styles.menu}>
          <TrocaIdioma className={styles.idioma} />
          <BotaoMenu aberto={menuAberto} aoClicar={() => setMenuAberto(!menuAberto)} />
        </div>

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
      <MenuTopo heroRef={heroRef} aberto={menuAberto} setAberto={setMenuAberto} />
    </header>
  )
}

export default Hero
