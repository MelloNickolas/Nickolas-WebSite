import { useRef, type CSSProperties } from 'react'
import fundoDesktop from '../../assets/images/patch-notes/patch-notes-fundo.webp'
import fundoMobile from '../../assets/images/patch-notes/patch-notes-fundo-mobile.webp'
import { LINK_TIKTOK } from '../../data/links'
import { useParallax } from '../../hooks/useParallax'
import { useIdioma } from '../../i18n/idioma'
import { aoMoverInclinar, aoSairInclinar } from '../../utils/inclinar'
import Apito from '../Apito/Apito'
import TituloSecao from '../TituloSecao/TituloSecao'
import VaiEVem from '../VaiEVem/VaiEVem'
import styles from './PatchNotes.module.css'

// A série sai no TikTok dele. Sem link, o botão vira o aviso "Primeiro episódio em breve".
const LINK_SERIE = LINK_TIKTOK

// Temas que giram na frase "Eu explico ___", tirados dos módulos do roadmap (nota Trilha).
const TEMAS = {
  pt: ['stack vs heap', 'garbage collector', 'boxing e unboxing', 'estruturas de dados', 'SOLID', 'concorrência', 'testes', 'banco de dados'],
  en: ['stack vs heap', 'garbage collector', 'boxing and unboxing', 'data structures', 'SOLID', 'concurrency', 'testing', 'databases'],
}

// Versão atual: Módulo 1 da trilha. Cada item vira um vídeo.
const VERSAO_ATUAL = {
  versao: 'v0.1',
  nome: { pt: 'A Máquina', en: 'The Machine' },
  mudancas: {
    pt: ['Stack vs heap: onde mora cada variável', 'Boxing e unboxing', 'Garbage collector por dentro', 'Cache locality na prática'],
    en: ['Stack vs heap: where each variable lives', 'Boxing and unboxing', 'Inside the garbage collector', 'Cache locality in practice'],
  },
}

// Os outros módulos da trilha, como as próximas versões. A v1.0 é a primeira vaga.
const PROXIMAS: [string, string, string][] = [
  ['v0.2', 'Estruturas de dados', 'Data structures'],
  ['v0.3', 'POO de produção', 'Production-grade OOP'],
  ['v0.4', 'Concorrência', 'Concurrency'],
  ['v0.5', 'Testes', 'Testing'],
  ['v0.6', 'Banco de dados', 'Databases'],
  ['v0.7', 'Sistemas distribuídos', 'Distributed systems'],
  ['v0.8', 'Produção e deploy', 'Production and deploy'],
]

const atraso = (ms: number) => ({ '--atraso': `${ms}ms` }) as CSSProperties

/*
  Patch Notes: a série de vídeos em que ele explica os conceitos do roadmap.
  Cada vídeo é uma "atualização" dele, rumo à v1.0 (a primeira vaga).
  Fundo: a foto do setup dele; à direita, uma janela de changelog que inclina com o mouse.
*/
function PatchNotes() {
  const secaoRef = useRef<HTMLElement>(null)
  useParallax(secaoRef)
  const { idioma, t, tr } = useIdioma()
  const temas = TEMAS[idioma]

  return (
    <section
      ref={secaoRef}
      className={styles.patchNotes}
      id="patch-notes"
      aria-labelledby="titulo-patch-notes"
    >
      <div className={styles.fundo} aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet={fundoMobile} />
          <img src={fundoDesktop} alt="" loading="lazy" width={2000} height={1116} />
        </picture>
      </div>

      {/* Cantos de visor de câmera: é uma série em vídeo. */}
      <div className={styles.visor} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className={styles.container}>
        <div className={styles.conteudo}>
          <p className={styles.rec} data-revelar>
            <span className={styles.ponto} aria-hidden="true" />
            {t('REC · Série em vídeo', 'REC · Video series')}
          </p>

          <TituloSecao id="titulo-patch-notes" texto="Patch" destaque="Notes" />

          <p className={styles.chamada} data-revelar style={atraso(300)}>
            {/* Leitor de tela lê a lista inteira de uma vez, em vez de anunciar cada troca. */}
            <span className={styles.somenteLeitor}>
              {t('Eu explico', 'I explain')}: {temas.join(', ')}.
            </span>
            <VaiEVem
              key={idioma}
              prefixo={t('Eu explico', 'I explain')}
              palavras={temas}
              intervalo={2200}
              aria-hidden="true"
            />
          </p>

          <p className={styles.texto} data-revelar style={atraso(400)}>
            {t(
              <>
                Uma série de vídeos curtos em que eu explico, com exemplos, cada conceito que estou estudando no meu
                roadmap. Cada vídeo é uma nova versão minha, rumo à <strong>v1.0</strong>: a primeira vaga como
                full-stack.
              </>,
              <>
                A series of short videos where I explain, with examples, every concept I am studying on my roadmap.
                Each video is a new version of me, on the way to <strong>v1.0</strong>: my first full-stack job.
              </>,
            )}
          </p>

          <div data-revelar style={atraso(500)}>
            {LINK_SERIE ? (
              // Botão magnético: puxa para o cursor e solta um "bora!" no clique.
              <Apito className={styles.botao} href={LINK_SERIE} variante="roxo" som={t('bora!', "let's go!")}>
                {t('Acompanhe minha trilha', 'Follow my journey')}
                <span className={styles.seta} aria-hidden="true">
                  →
                </span>
              </Apito>
            ) : (
              <p className={styles.emBreve}>
                <span className={styles.ponto} aria-hidden="true" />
                {t('Primeiro episódio em breve', 'First episode coming soon')}
              </p>
            )}
          </div>
        </div>

        {/* Janela de changelog. A inclinação 3D e o brilho seguem o mouse (só no desktop). */}
        <div className={styles.janelaArea} data-revelar style={atraso(250)}>
          <div
            className={styles.janela}
            onPointerMove={aoMoverInclinar}
            onPointerLeave={aoSairInclinar}
          >
            <div className={styles.barra}>
              <span className={styles.bolinhas} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className={styles.arquivo}>patch-notes.md</span>
            </div>

            <div className={styles.corpo}>
              <p className={styles.versaoAtual}>
                <span className={styles.tag}>{VERSAO_ATUAL.versao}</span>
                {tr(VERSAO_ATUAL.nome)}
                <span className={styles.status}>{t('em produção', 'in production')}</span>
              </p>

              <ul className={styles.mudancas}>
                {VERSAO_ATUAL.mudancas[idioma].map((mudanca, indice) => (
                  <li key={mudanca} style={{ '--n': indice } as CSSProperties}>
                    <span className={styles.mais} aria-hidden="true">
                      +
                    </span>
                    {mudanca}
                  </li>
                ))}
              </ul>

              <p className={styles.rotulo}>{t('Próximas versões', 'Upcoming versions')}</p>
              <ol className={styles.proximas}>
                {PROXIMAS.map(([versao, nomePt, nomeEn], indice) => (
                  <li key={versao} style={{ '--n': indice } as CSSProperties}>
                    <span>{versao}</span> {t(nomePt, nomeEn)}
                  </li>
                ))}
              </ol>
            </div>

            {/* Da v0.1 até a v1.0: o quanto já andou na trilha. */}
            <div className={styles.progresso}>
              <div className={styles.trilho}>
                <span className={styles.preenchido} />
              </div>
              <div className={styles.marcos}>
                <span>{t('v0.1 · agora', 'v0.1 · now')}</span>
                <span>
                  <strong>v1.0</strong> · {t('primeira vaga', 'first job')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PatchNotes
