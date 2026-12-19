import { useEffect } from 'react'

/*
  Revela os elementos com o atributo data-revelar quando eles entram na tela.
  Marca o elemento com data-visivel (uma vez só) e o CSS faz a animação.
  Fica no App e roda uma vez. Elementos que aparecem depois (por exemplo os recriados ao
  trocar o idioma) também entram: um MutationObserver vigia a página e observa os novos.
*/
export function useRevelarAoRolar() {
  useEffect(() => {
    const revelar = (elemento: Element) => elemento.setAttribute('data-visivel', '')
    const pendentes = (raiz: ParentNode) =>
      raiz.querySelectorAll<HTMLElement>('[data-revelar]:not([data-visivel])')

    if (!('IntersectionObserver' in window)) {
      pendentes(document).forEach(revelar)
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

    const observar = (raiz: ParentNode) => pendentes(raiz).forEach((elemento) => observador.observe(elemento))
    observar(document)

    // elementos novos na página: o próprio nó ou algum filho dele pode ter data-revelar
    const vigia = new MutationObserver((mudancas) => {
      for (const mudanca of mudancas) {
        mudanca.addedNodes.forEach((no) => {
          if (!(no instanceof HTMLElement)) return
          if (no.matches('[data-revelar]:not([data-visivel])')) observador.observe(no)
          observar(no)
        })
      }
    })
    vigia.observe(document.body, { childList: true, subtree: true })

    return () => {
      vigia.disconnect()
      observador.disconnect()
    }
  }, [])
}
