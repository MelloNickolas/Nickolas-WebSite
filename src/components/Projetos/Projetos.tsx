import printTarefa360 from '../../assets/images/projects/tarefa360.webp'
import printVortex from '../../assets/images/projects/vortex-solo.webp'
import type { CSSProperties } from 'react'
import printZero14 from '../../assets/images/projects/zero14.webp'
import { aoMoverInclinar, aoSairInclinar } from '../../utils/inclinar'
import TituloSecao from '../TituloSecao/TituloSecao'
import styles from './Projetos.module.css'

type Projeto = {
  nome: string
  tipo: string
  stack: string
  imagem: string
  posicaoImagem: string // qual parte do print aparece quando o card corta a imagem
  link: string
  noAr: boolean // no ar: o card leva para o site; senão, para o código
}

/* Os 3 projetos em destaque. Os outros entram depois numa lista compacta. */
const projetos: Projeto[] = [
  {
    nome: 'Grupo Zero 14',
    tipo: 'Site + painel admin · Cliente real',
    stack: 'React · .NET 9 · PostgreSQL',
    imagem: printZero14,
    posicaoImagem: 'center top',
    link: 'https://grupozero14.com.br',
    noAr: true,
  },
  {
    nome: 'Vortex',
    tipo: 'Gestão comercial com IA · Projeto solo',
    stack: '.NET 9 · React 19 · SQL Server',
    imagem: printVortex,
    posicaoImagem: 'left top',
    link: 'https://github.com/MelloNickolas/Vortex-Solo',
    noAr: false,
  },
  {
    nome: 'Tarefa360',
    tipo: 'Gestão de tarefas com Scrum · Time de 5',
    stack: 'API .NET · Dapper · JWT + 2FA',
    imagem: printTarefa360,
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
  return (
    <section className={styles.projetos} id="projetos" aria-labelledby="titulo-projetos">
      <div className={styles.container}>
        <header className={styles.topo}>
          <TituloSecao id="titulo-projetos" texto="Projetos em" destaque="destaque" />
          <a
            className={styles.verTodos}
            data-revelar
            style={{ '--atraso': '500ms' } as CSSProperties} href="https://github.com/MelloNickolas" target="_blank" rel="noreferrer">
            Ver todos no GitHub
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
                    alt={`Tela do projeto ${projeto.nome}`}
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
                    <p className={styles.tipo}>{projeto.tipo}</p>
                    <p className={styles.stack}>{projeto.stack}</p>
                  </div>
                  <span className={styles.acao}>
                    {projeto.noAr ? 'Ver site' : 'Ver código'}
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
