import { createContext, useContext, useMemo } from 'react'

/*
  PT/EN sem biblioteca. O idioma fica num contexto do React e cada texto é escrito com as duas
  versões lado a lado: t('Ver projetos', 'See projects'). O TypeScript obriga a passar as duas,
  então não tem como esquecer uma tradução.

  Ordem para escolher o idioma: ?lang=en na URL (link para mandar a um recrutador de fora),
  depois a escolha salva da última visita, depois o idioma do navegador.
*/

export type Idioma = 'pt' | 'en'

// Texto em dados (listas de projetos, tecnologias...): as duas versões num objeto.
export type Texto = Record<Idioma, string>

export const CHAVE = 'idioma'
const valido = (v: string | null): v is Idioma => v === 'pt' || v === 'en'

export function idiomaInicial(): Idioma {
  const daUrl = new URLSearchParams(window.location.search).get('lang')
  if (valido(daUrl)) return daUrl
  try {
    const salvo = localStorage.getItem(CHAVE)
    if (valido(salvo)) return salvo
  } catch {
    // navegação privada sem localStorage: segue para o idioma do navegador
  }
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en'
}

// Escolhe a versão do idioma: serve para texto e para JSX (trechos com <strong>, <mark>...).
// A primeira assinatura evita que o TypeScript trave o tipo no texto exato em português.
type Escolher = {
  (pt: string, en: string): string
  <T>(pt: T, en: NoInfer<T>): T
}

export const escolher = (idioma: Idioma): Escolher =>
  ((pt: unknown, en: unknown) => (idioma === 'pt' ? pt : en)) as Escolher

export type Metadados = { titulo: Texto; descricao: Texto }

export type Valor = {
  idioma: Idioma
  trocar: (novo: Idioma) => void
}

export const Contexto = createContext<Valor | null>(null)

/* t(pt, en) escolhe pela língua atual; tr(texto) faz o mesmo com um Texto vindo dos dados. */
export function useIdioma() {
  const valor = useContext(Contexto)
  if (!valor) throw new Error('useIdioma precisa estar dentro do IdiomaProvider')
  const { idioma, trocar } = valor
  return useMemo(
    () => ({
      idioma,
      trocar,
      t: escolher(idioma),
      tr: (texto: Texto) => texto[idioma],
    }),
    [idioma, trocar],
  )
}

// "2026-08" → "Ago/2026" ou "Aug 2026"
export function mesAno(data: string, idioma: Idioma) {
  const [ano, mes] = data.split('-').map(Number)
  const nome = new Intl.DateTimeFormat(idioma === 'pt' ? 'pt-BR' : 'en-US', { month: 'short' })
    .format(new Date(ano, mes - 1, 1))
    .replace('.', '')
  const capital = nome.charAt(0).toUpperCase() + nome.slice(1)
  return idioma === 'pt' ? `${capital}/${ano}` : `${capital} ${ano}`
}
