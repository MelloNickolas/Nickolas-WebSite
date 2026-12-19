import { useEffect, type RefObject } from 'react'

/*
  Teclado de tecnologias navegável pelas setas (padrão "toolbar" de acessibilidade).
  Com Tab, o teclado inteiro é uma parada só: entra na tecla apertada (ou na primeira) e o
  próximo Tab já sai do teclado. Dentro dele, as setas andam entre as teclas, e Home e End
  vão para a primeira e a última. Antes eram 27 paradas de Tab para passar pela Stack.
  As teclas são os <button aria-pressed> de dentro do container.
*/
export function useTeclasComSetas(container: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const raiz = container.current
    if (!raiz) return
    const teclas = () => [...raiz.querySelectorAll<HTMLButtonElement>('button[aria-pressed]')]

    // só uma tecla fica na ordem do Tab: a que recebeu foco por último, a apertada ou a primeira
    let atual: HTMLButtonElement | null = null
    const arrumar = () => {
      const lista = teclas()
      if (!lista.length) return
      const alvo =
        (atual && lista.includes(atual) && atual) ||
        lista.find((t) => t.getAttribute('aria-pressed') === 'true') ||
        lista[0]
      lista.forEach((t) => (t.tabIndex = t === alvo ? 0 : -1))
    }

    const aoFocar = (e: FocusEvent) => {
      const tecla = (e.target as HTMLElement).closest<HTMLButtonElement>('button[aria-pressed]')
      if (!tecla || !raiz.contains(tecla)) return
      atual = tecla
      arrumar()
    }

    const aoTeclar = (e: KeyboardEvent) => {
      const lista = teclas()
      const i = lista.indexOf(document.activeElement as HTMLButtonElement)
      if (i < 0) return
      let j = -1
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % lista.length
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = (i - 1 + lista.length) % lista.length
      else if (e.key === 'Home') j = 0
      else if (e.key === 'End') j = lista.length - 1
      if (j < 0) return
      e.preventDefault() // as setas não rolam a página enquanto anda pelas teclas
      lista[j].focus()
    }

    arrumar()
    // teclas que trocam de estado (aria-pressed) ou mudam de idioma: refaz a ordem do Tab
    const vigia = new MutationObserver(arrumar)
    vigia.observe(raiz, { subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed'] })
    raiz.addEventListener('focusin', aoFocar)
    raiz.addEventListener('keydown', aoTeclar)
    return () => {
      vigia.disconnect()
      raiz.removeEventListener('focusin', aoFocar)
      raiz.removeEventListener('keydown', aoTeclar)
    }
  }, [container])
}
