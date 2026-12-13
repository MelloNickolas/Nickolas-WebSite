import { useRef, type CSSProperties } from 'react'
import fotoSobre from '../../assets/images/sobre/nickolas-sobre.webp'
import { useParallax } from '../../hooks/useParallax'
import TituloSecao from '../TituloSecao/TituloSecao'
import styles from './Sobre.module.css'

// Atraso de cada bloco na cascata de entrada.
const atraso = (ms: number) => ({ '--atraso': `${ms}ms` }) as CSSProperties

/* Versão curta do "Sobre" aprovado no LinkedIn. Bracell e Nebula em detalhe ficam na seção Experiência. */
function Sobre() {
  const secaoRef = useRef<HTMLElement>(null)
  useParallax(secaoRef) // a foto acompanha o mouse de leve, como no hero

  return (
    <section ref={secaoRef} className={styles.sobre} id="sobre" aria-labelledby="titulo-sobre">
      <div className={styles.container}>
        {/* A foto fica encostada na base da seção: o corte na cintura "senta" na linha da próxima seção. */}
        <div className={styles.foto} data-revelar>
          <div className={styles.brilho} aria-hidden="true" />
          <img
            src={fotoSobre}
            alt="Nickolas Mello sorrindo, de camiseta preta"
            loading="lazy"
            width={1400}
            height={1174}
          />
        </div>

        <div className={styles.conteudo}>
          <TituloSecao id="titulo-sobre" texto="Sobre" destaque="mim" />

          <p className={styles.destaque} data-revelar style={atraso(300)}>
            Meu objetivo é fazer com que qualquer pessoa consiga usar a tecnologia e{' '}
            <span>ter a vida facilitada por ela.</span>
          </p>

          <div className={styles.texto}>
            <p data-revelar style={atraso(450)}>
              Tudo começou com jogos. Eu queria entender por que um{' '}
              {/* Passar o mouse em "glitch" faz a palavra dar glitch (também acontece uma vez ao aparecer). */}
              <span className={styles.glitch} data-texto="glitch">
                glitch
              </span>{' '}
              acontecia, como um bug era possível. Essa curiosidade virou profissão.
            </p>
            <p data-revelar style={atraso(550)}>
              Hoje sou desenvolvedor full-stack em formação (Ciência da Computação na UNISAGRADO),
              com foco em back-end com <strong>C#/.NET</strong> e front-end com{' '}
              <strong>React</strong>. Desde 2025 entrego sites completos para clientes reais pela
              Nebula, o meu estúdio.
            </p>
            <p data-revelar style={atraso(650)}>
              Estou estudando os fundamentos a fundo (memória, estruturas de dados, banco de dados)
              porque quero entender o porquê das coisas, e não só fazer funcionar.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Sobre
