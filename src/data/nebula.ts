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
import { escolher, type Idioma } from '../i18n/idioma'

/*
  Seção Nebula: a empresa de software que ele fundou. Aqui entram só os sites vendidos que
  estão no ar (o Cosmo Cash fica de fora, a pedido dele). O design para redes sociais é só
  uma menção: não misturar esse volume com a experiência de dev (regra do Perfil).
*/

export const INSTAGRAM_NEBULA = 'https://www.instagram.com/_nebula_designs_/'

// "Fazer com que qualquer empresa tenha sua ___" (missão da Nebula)
export const MISSAO = {
  pt: ['presença digital', 'controle automatizado', 'vida facilitada'],
  en: ['online presence', 'automated control', 'easier life'],
}

export const NUMEROS = [
  { valor: 4, rotulo: { pt: 'sites vendidos e no ar', en: 'websites sold and live' } },
  { valor: 2, rotulo: { pt: 'com painel administrativo', en: 'with an admin panel' } },
  { valor: 2025, rotulo: { pt: 'ano da fundação', en: 'year founded' } },
]

// Do primeiro vendido ao mais recente. Abre no Grupo Zero 14 (o primeiro full-stack completo).
export function casesNebula(idioma: Idioma): ItemFole[] {
  const t = escolher(idioma)
  const verSite = t('Ver site no ar', 'Visit the live site')
  return [
    {
      titulo: 'Trevo Veículos',
      etiqueta: t('Fev/2026 · A primeira venda', 'Feb 2026 · The first sale'),
      texto: t(
        'Vitrine de seminovos com filtro e contato direto pelo WhatsApp. Junto com o site, criei e cuido do Instagram da loja.',
        'A used car showcase with filters and direct contact over WhatsApp. Along with the site, I created and run the store’s Instagram.',
      ),
      tags: ['HTML', 'CSS', 'JavaScript'],
      acao: { rotulo: verSite, href: 'https://trevoveiculosmacatuba.com' },
      imagem: trevo,
      imagemPilha: trevoCel,
      cor: '#22c55e',
    },
    {
      titulo: 'Grupo Zero 14',
      etiqueta: t('Ago/2026 · Site + painel administrativo', 'Aug 2026 · Website + admin panel'),
      texto: t(
        'Do design ao deploy: o grupo atualiza agenda, fotos e feedbacks sozinho pelo painel. Domínio próprio, SEO e Google Analytics.',
        'From design to deploy: the band updates its schedule, photos and feedback on its own through the panel. Custom domain, SEO and Google Analytics.',
      ),
      tags: ['React', 'TypeScript', '.NET 9', 'PostgreSQL', 'Docker'],
      acao: { rotulo: verSite, href: 'https://grupozero14.com.br' },
      imagem: zero14,
      imagemPilha: zero14Cel,
      cor: '#2b3bff',
    },
    {
      titulo: 'Guerra Arquitetura',
      etiqueta: t('Set/2026 · Portfólio + painel administrativo', 'Sep 2026 · Portfolio + admin panel'),
      texto: t(
        'Portfólio do arquiteto com os projetos gerenciados pelo painel, imagens otimizadas e uma animação em cada seção.',
        'The architect’s portfolio, with projects managed through the panel, optimized images and an animation in every section.',
      ),
      tags: ['React', '.NET 9', 'PostgreSQL', 'GSAP'],
      acao: { rotulo: verSite, href: 'https://guerraarq.com.br' },
      imagem: guerra,
      imagemPilha: guerraCel,
      cor: '#1f6b4f',
    },
    {
      titulo: 'Eletrofrança',
      etiqueta: t('Set/2026 · Site institucional', 'Sep 2026 · Business website'),
      texto: t(
        'Site animado para manutenções elétricas em Bauru e Lençóis Paulista, com pedido de orçamento direto pelo WhatsApp.',
        'An animated website for electrical maintenance in Bauru and Lençóis Paulista, with quote requests straight to WhatsApp.',
      ),
      tags: ['HTML', 'CSS', 'JavaScript', 'GSAP', 'Three.js'],
      acao: { rotulo: verSite, href: 'https://eletro-franca.vercel.app/' },
      imagem: eletrofranca,
      imagemPilha: eletrofrancaCel,
      cor: '#f5b301',
    },
  ]
}
