import type { PointerEvent } from 'react'

/*
  Inclinação 3D de um card seguindo o mouse, mais um brilho que acompanha o cursor.
  Escreve variáveis CSS no próprio elemento (--rx, --ry, --px, --py) sem re-renderizar o React.
  O CSS decide o que inclina e onde o brilho aparece.
*/
const INCLINACAO_MAXIMA = 8 // graus

const podeInclinar = () =>
  window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    .matches

export function aoMoverInclinar(evento: PointerEvent<HTMLElement>) {
  if (evento.pointerType !== 'mouse' || !podeInclinar()) return

  const elemento = evento.currentTarget
  const caixa = elemento.getBoundingClientRect()
  const x = (evento.clientX - caixa.left) / caixa.width // 0 (esquerda) a 1 (direita)
  const y = (evento.clientY - caixa.top) / caixa.height // 0 (topo) a 1 (base)

  elemento.style.setProperty('--px', `${(x * 100).toFixed(1)}%`)
  elemento.style.setProperty('--py', `${(y * 100).toFixed(1)}%`)
  elemento.style.setProperty('--rx', `${((0.5 - y) * INCLINACAO_MAXIMA).toFixed(2)}deg`)
  elemento.style.setProperty('--ry', `${((x - 0.5) * INCLINACAO_MAXIMA).toFixed(2)}deg`)
}

// Mouse saiu: tira as variáveis e o card volta reto (a transição do CSS suaviza).
export function aoSairInclinar(evento: PointerEvent<HTMLElement>) {
  const estilo = evento.currentTarget.style
  for (const variavel of ['--px', '--py', '--rx', '--ry']) estilo.removeProperty(variavel)
}
