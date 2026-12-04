import fotoFundo from '../../assets/images/hero/nickolas-fundo.webp'
import fotoMobile from '../../assets/images/hero/nickolas-mobile.webp'
import fotoRecorte from '../../assets/images/hero/nickolas-recorte.webp'
import fotoSmall from '../../assets/images/hero/nickolas-small.webp'

/*
  Fotos do hero por tamanho de tela. Os mesmos limites estão em Hero.module.css.
  - Acima de 767px (desktop e tablet): 2 camadas (fundo sem a pessoa + recorte) para o parallax.
  - Mobile e small: uma foto inteira só. Lá não tem mouse, então não tem parallax.
*/
export const telas = {
  small: '(max-width: 549px)',
  mobile: '(max-width: 767px)',
}

export const fotos = {
  desktopFundo: fotoFundo,
  desktopRecorte: fotoRecorte,
  mobile: fotoMobile,
  small: fotoSmall,
}

/* GIF transparente de 1px: no <picture> do recorte, evita baixar a imagem grande em telas que não a usam. */
export const imagemVazia = 'data:image/gif;base64,R0lGODlhAQABAAAAACw='

/* Só as fotos que a tela atual vai mostrar (a tela de carregamento espera por elas). */
export function fotosDaTelaAtual(): string[] {
  if (window.matchMedia(telas.small).matches) return [fotos.small]
  if (window.matchMedia(telas.mobile).matches) return [fotos.mobile]
  return [fotos.desktopFundo, fotos.desktopRecorte]
}
