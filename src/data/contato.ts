import { escolher, type Idioma } from '../i18n/idioma'

/*
  Seção Contato. E-mail profissional e número passados por ele em 17/12/2026.
  O botão grande abre o WhatsApp dele (wa.me) com uma mensagem já começada, no idioma do site.
*/

export const EMAIL_CONTATO = 'nickolasmellodev@gmail.com'
export const WHATSAPP_NUMERO = '5514998161131' // só dígitos, com país e DDD (formato do wa.me)
export const CURRICULO = `${import.meta.env.BASE_URL}curriculo-nickolas-mello.pdf`

const MENSAGEM_PRONTA = {
  pt: 'Olá, Nickolas! Vi seu portfólio e queria conversar com você.',
  en: 'Hi, Nickolas! I saw your portfolio and would like to talk with you.',
}
export const linkWhatsapp = (idioma: Idioma) =>
  `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(MENSAGEM_PRONTA[idioma])}`

export type TipoContato = 'email' | 'whatsapp' | 'linkedin' | 'github' | 'curriculo' | 'cidade'

export type Contato = {
  tipo: TipoContato
  rotulo: string
  valor: string
  href: string
  copiar?: boolean // mostra o botão Copiar (só no e-mail)
}

export function contatos(idioma: Idioma): Contato[] {
  const t = escolher(idioma)
  return [
    { tipo: 'email', rotulo: 'E-mail', valor: EMAIL_CONTATO, href: `mailto:${EMAIL_CONTATO}`, copiar: true },
    { tipo: 'whatsapp', rotulo: 'WhatsApp', valor: '+55 (14) 99816-1131', href: linkWhatsapp(idioma) },
    { tipo: 'linkedin', rotulo: 'LinkedIn', valor: 'in/nickolasmello', href: 'https://www.linkedin.com/in/nickolasmello/' },
    { tipo: 'github', rotulo: 'GitHub', valor: 'MelloNickolas', href: 'https://github.com/MelloNickolas' },
    {
      tipo: 'curriculo',
      rotulo: t('Currículo', 'Résumé'),
      valor: t('Baixar em PDF', 'Download PDF (Portuguese)'),
      href: CURRICULO,
    },
    {
      tipo: 'cidade',
      rotulo: t('Onde moro', 'Where I live'),
      valor: t('Macatuba, SP', 'Macatuba, SP, Brazil'),
      href: 'https://www.openstreetmap.org/search?query=Macatuba%2C%20SP',
    },
  ]
}
