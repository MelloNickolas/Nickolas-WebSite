import printTarefa360 from '../../assets/images/projects/tarefa360.webp'
import printTarefa360Menor from '../../assets/images/projects/tarefa360-800.webp'
import printVortex from '../../assets/images/projects/vortex-solo.webp'
import printVortexMenor from '../../assets/images/projects/vortex-solo-800.webp'
import type { CSSProperties } from 'react'
import printZero14 from '../../assets/images/projects/zero14.webp'
import printZero14Menor from '../../assets/images/projects/zero14-800.webp'
import { useIdioma, type Texto } from '../../i18n/idioma'
import { aoMoverInclinar, aoSairInclinar } from '../../utils/inclinar'
import TituloSecao from '../TituloSecao/TituloSecao'
import styles from './Projetos.module.css'

type Projeto = {
  nome: string
  tipo: Texto
  stack: string
  imagem: string // print em 1600 px (tablet e telas com mais densidade)
  imagemMenor: string // o mesmo print em 800 px (celular e card do desktop)
  posicaoImagem: string // qual parte do print aparece quando o card corta a imagem
  link: string
  noAr: boolean // no ar: o card leva para o site; senão, para o código
}

/* Os 3 projetos em destaque. Os outros entram depois numa lista compacta. */
const projetos: Projeto[] = [
  {
    nome: 'Grupo Zero 14',
    tipo: { pt: 'Site + painel admin · Cliente real', en: 'Website + admin panel · Real client' },
    stack: 'React · .NET 9 · PostgreSQL',
    imagem: printZero14,
    imagemMenor: printZero14Menor,
    posicaoImagem: 'center top',
    link: 'https://grupozero14.com.br',
    noAr: true,
  },
  {
    nome: 'Vortex',
    tipo: { pt: 'Gestão comercial com IA · Projeto solo', en: 'Sales management with AI · Solo project' },
    stack: '.NET 9 · React 19 · SQL Server',
    imagem: printVortex,
    imagemMenor: printVortexMenor,
    posicaoImagem: 'left top',
    link: 'https://github.com/MelloNickolas/Vortex-Solo',
    noAr: false,
  },
  {
    nome: 'Tarefa360',
    tipo: { pt: 'Gestão de tarefas com Scrum · Time de 5', en: 'Scrum task management · Team of 5' },
    stack: 'API .NET · Dapper · JWT + 2FA',
    imagem: printTarefa360,
    imagemMenor: printTarefa360Menor,
    posicaoImagem: 'center',
    link: 'https://github.com/MelloNickolas/Tarefa360',
    noAr: false,
  },
]

function Seta() {
  return (
    <svg className={styles.seta} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function Projetos() {
  const { t, tr } = useIdioma()
  return (
    <section className={styles.projetos} id="projetos" aria-labelledby="titulo-projetos">
      <div className={styles.container}>
        <header className={styles.topo}>
          <TituloSecao id="titulo-projetos" texto={t('Projetos em', 'Featured')} destaque={t('destaque', 'projects')} />
          <a
            className={styles.verTodos}
            data-revelar
            style={{ '--atraso': '500ms' } as CSSProperties}
            href={`${import.meta.env.BASE_URL}projetos/`}>
            {t('Ver todos os projetos', 'See all projects')}
            <Seta />
          </a>
        </header>

        <ol className={styles.lista}>
          {projetos.map((projeto, indice) => (
            // Os cards entram em cascata (--atraso) e o print inclina seguindo o mouse.
            <li
              key={projeto.nome}
              data-revelar
              style={{ '--atraso': `${indice * 120}ms` } as CSSProperties}
            >
              <a
                className={styles.card}
                href={projeto.link}
                target="_blank"
                rel="noreferrer"
                onPointerMove={aoMoverInclinar}
                onPointerLeave={aoSairInclinar}
              >
                <div className={styles.imagem}>
                  <img
                    src={projeto.imagem}
                    srcSet={`${projeto.imagemMenor} 800w, ${projeto.imagem} 1600w`}
                    // até 1024px os cards ficam em uma coluna; acima, três de ~400px
                    sizes="(max-width: 1024px) 90vw, 400px"
                    alt={t(`Tela do projeto ${projeto.nome}`, `Screenshot of ${projeto.nome}`)}
                    loading="lazy"
                    width={1600}
                    height={788}
                    style={{ objectPosition: projeto.posicaoImagem }}
                  />
                </div>

                <div className={styles.info}>
                  <span className={styles.numero} aria-hidden="true">
                    {String(indice + 1).padStart(2, '0')}
                  </span>
                  <div className={styles.textos}>
                    <h3 className={styles.nome}>{projeto.nome}</h3>
                    <p className={styles.tipo}>{tr(projeto.tipo)}</p>
                    <p className={styles.stack}>{projeto.stack}</p>
                  </div>
                  <span className={styles.acao}>
                    {projeto.noAr ? t('Ver site', 'Visit site') : t('Ver código', 'View code')}
                    <Seta />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Projetos
