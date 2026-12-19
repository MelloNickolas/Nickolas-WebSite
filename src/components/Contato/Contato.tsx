import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { contatos, linkWhatsapp, type TipoContato } from '../../data/contato'
import { useIdioma } from '../../i18n/idioma'
import Apito from '../Apito/Apito'
import TituloSecao from '../TituloSecao/TituloSecao'
import styles from './Contato.module.css'

const atraso = (ms: number) => ({ '--atraso': `${ms}ms` }) as CSSProperties

const ICONES: Record<TipoContato, ReactNode> = {
  email: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="m4 7.5 8 5.5 8-5.5" />
    </>
  ),
  // balão de conversa com o telefone dentro
  whatsapp: (
    <>
      <path d="M4.2 20 5.4 16.4A8.3 8.3 0 1 1 8.6 19Z" />
      <path d="M9.2 8.6c.3-.5.9-.6 1.2-.2l.8 1.2c.2.4.1.8-.2 1.1l-.4.3c.4 1 1.3 1.9 2.3 2.4l.3-.4c.3-.3.8-.4 1.1-.2l1.2.8c.4.3.3.9-.2 1.2-.8.5-1.8.6-2.7.1a8 8 0 0 1-3.4-3.4c-.5-.9-.4-1.9 0-2.9Z" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M8 10.5v6M8 7.5v.1M11.5 16.5v-6M11.5 13.2c0-1.7 1-2.7 2.4-2.7s2.1 1 2.1 2.7v3.3" />
    </>
  ),
  // símbolo de ramo do git
  github: (
    <>
      <circle cx="7" cy="6" r="2" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="8" r="2" />
      <path d="M7 8v8M17 10c0 4-6 3-9.2 6.4" />
    </>
  ),
  curriculo: (
    <>
      <path d="M7 3.5h7l4 4v13H7Z" />
      <path d="M14 3.5v4h4M9.5 12h6M9.5 15.5h6" />
    </>
  ),
  cidade: (
    <>
      <path d="M12 20.5s-6-5.2-6-10.3a6 6 0 0 1 12 0c0 5.1-6 10.3-6 10.3Z" />
      <circle cx="12" cy="10.2" r="2.2" />
    </>
  ),
}

function Icone({ tipo, className }: { tipo: TipoContato; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      {ICONES[tipo]}
    </svg>
  )
}

/* "Copiar" que vira "Copiado ✓" por 1,6 s. */
function Copiar({ valor }: { valor: string }) {
  const [feito, setFeito] = useState(false)
  const timer = useRef(0)
  const { t } = useIdioma()
  useEffect(() => () => clearTimeout(timer.current), [])

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(valor)
    } catch {
      return // sem permissão: o e-mail continua visível para copiar na mão
    }
    setFeito(true)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setFeito(false), 1600)
  }

  return (
    <button
      type="button"
      className={`${styles.copiar} ${feito ? styles.copiado : ''}`}
      onClick={copiar}
      aria-label={feito ? t('E-mail copiado', 'E-mail copied') : t(`Copiar ${valor}`, `Copy ${valor}`)}
    >
      <span aria-live="polite">{feito ? t('Copiado ✓', 'Copied ✓') : t('Copiar', 'Copy')}</span>
    </button>
  )
}

/*
  Contato: à esquerda o convite e um botão grande que abre o WhatsApp dele com a mensagem
  já começada; à direita a lista de contatos (e-mail com Copiar, WhatsApp, LinkedIn, GitHub,
  currículo e cidade). Sem formulário: o WhatsApp já é o canal.
*/
function Contato() {
  const { idioma, t } = useIdioma()
  return (
    <section className={styles.contato} id="contato" aria-labelledby="titulo-contato">
      <div className={styles.container}>
        <div className={styles.convite}>
          <TituloSecao id="titulo-contato" texto={t('Vamos', "Let's")} destaque={t('conversar?', 'talk?')} />
          <p className={styles.texto} data-revelar style={atraso(250)}>
            {t(
              <>
                Moro em <strong>Macatuba, SP</strong>. Me chama para falar de vaga, de um projeto ou só para trocar
                uma ideia.
              </>,
              <>
                I live in <strong>Macatuba, SP, Brazil</strong>. Reach out to talk about a job, a project or just to
                chat.
              </>,
            )}
          </p>

          <div className={styles.acao} data-revelar style={atraso(400)}>
            <Apito className={styles.botao} href={linkWhatsapp(idioma)} variante="roxo" som={t('já vou!', 'on my way!')} alcance={90}>
              <Icone tipo="whatsapp" className={styles.iconeBotao} />
              {t('Me chama no WhatsApp', 'Message me on WhatsApp')}
              <span className={styles.seta} aria-hidden="true">
                →
              </span>
            </Apito>
            <p className={styles.dica}>
              {t(
                'Abre o WhatsApp com uma mensagem pronta, é só enviar.',
                'Opens WhatsApp with a ready-made message, just hit send.',
              )}
            </p>
          </div>
        </div>

        <ul className={styles.lista}>
          {contatos(idioma).map((c, i) => {
            const externo = /^https?:/.test(c.href)
            return (
              <li key={c.tipo} className={styles.item} data-revelar style={atraso(200 + i * 80)}>
                <span className={styles.icone}>
                  <Icone tipo={c.tipo} />
                </span>
                <span className={styles.txt}>
                  <span className={styles.rotulo}>{c.rotulo}</span>
                  <a
                    className={styles.valor}
                    href={c.href}
                    {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {/* no e-mail, se precisar quebrar, quebra logo depois do @ */}
                    {c.tipo === 'email' ? (
                      <>
                        {c.valor.split('@')[0]}@<wbr />
                        {c.valor.split('@')[1]}
                      </>
                    ) : (
                      c.valor
                    )}
                  </a>
                </span>
                {c.copiar ? (
                  <Copiar valor={c.valor} />
                ) : (
                  <span className={styles.ir} aria-hidden="true">
                    ↗
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export default Contato
