import { Fragment, type CSSProperties } from 'react'
import styles from './TituloSecao.module.css'

type Props = {
  id: string // usado no aria-labelledby da seção
  texto: string // parte normal do título
  destaque: string // última palavra, em magenta e sublinhada
}

/*
  Título grande das seções. Quando entra na tela, cada palavra sobe de dentro de uma "máscara",
  uma depois da outra, e o sublinhado da palavra em destaque se desenha da esquerda para a direita.
*/
function TituloSecao({ id, texto, destaque }: Props) {
  const palavras = texto.split(' ').filter(Boolean)

  return (
    <div className={styles.raiz} data-revelar="titulo">
      <h2 id={id} className={styles.titulo}>
        {palavras.map((palavra, indice) => (
          <Fragment key={indice}>
            <span className={styles.palavra} style={{ '--i': indice } as CSSProperties}>
              <span>{palavra}</span>
            </span>{' '}
          </Fragment>
        ))}
        <span
          className={`${styles.palavra} ${styles.destaque}`}
          style={{ '--i': palavras.length } as CSSProperties}
        >
          <span>{destaque}</span>
        </span>
      </h2>
    </div>
  )
}

export default TituloSecao
