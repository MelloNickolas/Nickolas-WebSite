// cada site tem duas imagens: deitada (cards lado a lado) e em pé (pilha do celular)
import eletrofranca from '../assets/images/nebula/eletrofranca-desktop.webp'
import eletrofrancaCel from '../assets/images/nebula/eletrofranca-mobile.webp'
import guerra from '../assets/images/nebula/guerraarq-desktop.webp'
import guerraCel from '../assets/images/nebula/guerraarq-mobile.webp'
import trevo from '../assets/images/nebula/trevo-desktop.webp'
import trevoCel from '../assets/images/nebula/trevo-mobile.webp'
import zero14 from '../assets/images/nebula/zero14-desktop.webp'
import zero14Cel from '../assets/images/nebula/zero14-mobile.webp'
import type { ItemFole } from '../components/Fole/Fole'

/*
  Seção Nebula: a empresa de software que ele fundou. Aqui entram só os sites vendidos que
  estão no ar (o Cosmo Cash fica de fora, a pedido dele). O design para redes sociais é só
  uma menção: não misturar esse volume com a experiência de dev (regra do Perfil).
*/

export const INSTAGRAM_NEBULA = 'https://www.instagram.com/_nebula_designs_/'

// "Fazer com que qualquer empresa tenha sua ___" (missão da Nebula)
export const MISSAO = ['presença digital', 'controle automatizado', 'vida facilitada']

export const NUMEROS = [
  { valor: 4, rotulo: 'sites vendidos e no ar' },
  { valor: 2, rotulo: 'com painel administrativo' },
  { valor: 2025, rotulo: 'ano da fundação' },
]

// Do primeiro vendido ao mais recente. Abre no Grupo Zero 14 (o primeiro full-stack completo).
export const CASES: ItemFole[] = [
  {
    titulo: 'Trevo Veículos',
    etiqueta: 'Fev/2026 · A primeira venda',
    texto:
      'Vitrine de seminovos com filtro e contato direto pelo WhatsApp. Junto com o site, criei e cuido do Instagram da loja.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    acao: { rotulo: 'Ver site no ar', href: 'https://trevoveiculosmacatuba.com' },
    imagem: trevo,
    imagemPilha: trevoCel,
    cor: '#22c55e',
  },
  {
    titulo: 'Grupo Zero 14',
    etiqueta: 'Ago/2026 · Site + painel administrativo',
    texto:
      'Do design ao deploy: o grupo atualiza agenda, fotos e feedbacks sozinho pelo painel. Domínio próprio, SEO e Google Analytics.',
    tags: ['React', 'TypeScript', '.NET 9', 'PostgreSQL', 'Docker'],
    acao: { rotulo: 'Ver site no ar', href: 'https://grupozero14.com.br' },
    imagem: zero14,
    imagemPilha: zero14Cel,
    cor: '#2b3bff',
  },
  {
    titulo: 'Guerra Arquitetura',
    etiqueta: 'Set/2026 · Portfólio + painel administrativo',
    texto:
      'Portfólio do arquiteto com os projetos gerenciados pelo painel, imagens otimizadas e uma animação em cada seção.',
    tags: ['React', '.NET 9', 'PostgreSQL', 'GSAP'],
    acao: { rotulo: 'Ver site no ar', href: 'https://guerraarq.com.br' },
    imagem: guerra,
    imagemPilha: guerraCel,
    cor: '#1f6b4f',
  },
  {
    titulo: 'Eletrofrança',
    etiqueta: 'Set/2026 · Site institucional',
    texto:
      'Site animado para manutenções elétricas em Bauru e Lençóis Paulista, com pedido de orçamento direto pelo WhatsApp.',
    tags: ['HTML', 'CSS', 'JavaScript', 'GSAP', 'Three.js'],
    acao: { rotulo: 'Ver site no ar', href: 'https://eletro-franca.vercel.app/' },
    imagem: eletrofranca,
    imagemPilha: eletrofrancaCel,
    cor: '#f5b301',
  },
]
