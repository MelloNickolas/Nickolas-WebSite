import type { CSSProperties } from 'react'
import { useIdioma } from '../../i18n/idioma'
import styles from './Faixa.module.css'

/*
  Faixa: duas fitas cruzadas que separam uma seção da outra.
  A da frente é magenta sólida e anda para a esquerda; a de trás é roxa, com o texto vazado,
  e anda para a direita. É só decoração (aria-hidden): o conteúdo já está nas seções.
*/

const FRENTE = {
  pt: ['Código simples', 'Problemas reais', 'Back-end .NET', 'Front-end React', 'Do banco ao deploy'],
  en: ['Simple code', 'Real problems', '.NET back-end', 'React front-end', 'From database to deploy'],
}
const TRAS = ['C#', '.NET', 'React', 'TypeScript', 'PostgreSQL', 'SQL Server', 'Docker', 'Git']

function Brilho() {
  return (
    <svg className={styles.brilho} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0c.9 6.6 4.5 10.2 12 12-7.5 1.8-11.1 5.4-12 12-.9-6.6-4.5-10.2-12-12C7.5 10.2 11.1 6.6 12 0Z" />
    </svg>
  )
}

// O texto aparece duas vezes seguidas: quando a primeira metade sai, a segunda está no lugar dela.
function Fita({ itens, className }: { itens: string[]; className: string }) {
  const grupo = (copia: number) => (
    <span className={styles.grupo} key={copia}>
      {itens.map((item) => (
        <span className={styles.item} key={item}>
          {item}
          <Brilho />
        </span>
      ))}
    </span>
  )
  return (
    <div className={`${styles.fita} ${className}`}>
      <div className={styles.trilho}>{[grupo(0), grupo(1)]}</div>
    </div>
  )
}

// corDeBaixo: pinta a metade de baixo, para a faixa "costurar" duas seções de fundos diferentes
function Faixa({ corDeBaixo }: { corDeBaixo?: string }) {
  const { idioma } = useIdioma()
  return (
    <div
      className={styles.faixa}
      style={corDeBaixo ? ({ '--faixa-embaixo': corDeBaixo } as CSSProperties) : undefined}
      aria-hidden="true"
    >
      <Fita itens={TRAS} className={styles.tras} />
      <Fita itens={FRENTE[idioma]} className={styles.frente} />
    </div>
  )
}

export default Faixa
