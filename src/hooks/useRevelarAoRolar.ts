import { useEffect } from 'react'

/*
  Revela os elementos com o atributo data-revelar quando eles entram na tela.
  Marca o elemento com data-visivel (uma vez só) e o CSS faz a animação.
  Fica no App e roda uma vez: as seções já estão todas na página desde o início.
*/
export function useRevelarAoRolar() {
  useEffect(() => {
    const elementos = document.querySelectorAll<HTMLElement>('[data-revelar]')

    const revelar = (elemento: Element) => elemento.setAttribute('data-visivel', '')

    if (!('IntersectionObserver' in window)) {
      elementos.forEach(revelar)
      return
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const entrada of entradas) {
          if (!entrada.isIntersecting) continue
          revelar(entrada.target)
          observador.unobserve(entrada.target) // depois de aparecer, não some mais
        }
      },
      // Só revela quando o elemento já subiu um pouco na tela, para a animação ser vista.
      { rootMargin: '0px 0px -10% 0px', threshold: 0.15 },
    )

    elementos.forEach((elemento) => observador.observe(elemento))
    return () => observador.disconnect()
  }, [])
}
