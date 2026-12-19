import type { HTMLAttributes, ReactNode } from 'react'
import { LINK_TIKTOK } from '../../data/links'
import { useIdioma } from '../../i18n/idioma'
import Quitanda, { type ItemQuitanda } from '../Quitanda/Quitanda'
import styles from './RedesSociais.module.css'

// Ícones de traço no mesmo estilo (Tabler Icons, 24×24, cor do texto).
function Icone({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  )
}

/* Links das redes. Uma rede sem link não aparece no dock, para não ter botão que não leva a lugar nenhum. */
const REDES: ItemQuitanda[] = [
  {
    rotulo: 'GitHub',
    href: 'https://github.com/MelloNickolas',
    icone: (
      <Icone>
        <path d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5" />
      </Icone>
    ),
  },
  {
    rotulo: 'LinkedIn',
    href: 'https://www.linkedin.com/in/nickolasmello/',
    icone: (
      <Icone>
        <path d="M8 11v5" />
        <path d="M8 8v.01" />
        <path d="M12 16v-5" />
        <path d="M16 16v-3a2 2 0 1 0 -4 0" />
        <path d="M3 7a4 4 0 0 1 4 -4h10a4 4 0 0 1 4 4v10a4 4 0 0 1 -4 4h-10a4 4 0 0 1 -4 -4z" />
      </Icone>
    ),
  },
  {
    rotulo: 'TikTok',
    href: LINK_TIKTOK, // o mesmo perfil da série Patch Notes
    icone: (
      <Icone>
        <path d="M21 7.917v4.034a9.948 9.948 0 0 1 -5 -1.951v4.5a6.5 6.5 0 1 1 -8 -6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z" />
      </Icone>
    ),
  },
]

type Props = HTMLAttributes<HTMLDivElement>

/* "Me acompanhe" + o dock com as redes, que cresce embaixo do cursor. */
function RedesSociais({ className = '', ...resto }: Props) {
  const itens = REDES.filter((rede) => rede.href)
  const { t } = useIdioma()

  return (
    <div className={`${styles.redes} ${className}`} {...resto}>
      <span className={styles.rotulo}>{t('Me acompanhe', 'Follow me')}</span>
      <Quitanda itens={itens} aria-label={t('Redes sociais', 'Social media')} />
    </div>
  )
}

export default RedesSociais
