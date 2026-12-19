import type { Texto } from '../i18n/idioma'

// Links das seções, num lugar só: o menu do topo e o rodapé usam a mesma lista.
export const LINKS_SECOES: { href: string; texto: Texto }[] = [
  { href: '#projetos', texto: { pt: 'Projetos', en: 'Projects' } },
  { href: '#stack', texto: { pt: 'Stack', en: 'Stack' } },
  { href: '#nebula', texto: { pt: 'Nebula', en: 'Nebula' } },
  { href: '#trajetoria', texto: { pt: 'Trajetória', en: 'Journey' } },
  { href: '#sobre', texto: { pt: 'Sobre', en: 'About' } },
  { href: '#patch-notes', texto: { pt: 'Patch Notes', en: 'Patch Notes' } },
  { href: '#contato', texto: { pt: 'Contato', en: 'Contact' } },
]
