import logoBracell from '../assets/images/time-line/logo-bracell.webp'
import logoEtec from '../assets/images/time-line/logo-etec.webp'
import logoItera from '../assets/images/time-line/logo-itera.webp'
import logoMendix from '../assets/images/time-line/logo-mendix.webp'
import logoNebula from '../assets/images/time-line/logo-nebula.webp'
import logoUnisagrado from '../assets/images/time-line/logo-unisagrado.webp'
import type { Marco } from '../components/Jiboia/Jiboia'

const UNISAGRADO = { src: logoUnisagrado, alt: 'UNISAGRADO' }

/*
  Marcos da seção Trajetória, do mais antigo para o mais novo.
  `ano` abre a faixa do ano na linha do tempo; `dataISO` (AAAA-MM) ordena a aba Geral.
  Regras (nota Perfil): só conta como entregue o que está no ar; a IA da Bracell foi
  "configurada", não desenvolvida; volume de design não entra como experiência de dev.
*/

export const EXPERIENCIA: Marco[] = [
  {
    id: 'nebula',
    ano: '2025',
    data: 'mar/2025',
    dataISO: '2025-03',
    categoria: 'Experiência',
    titulo: 'Fundei a Nebula',
    subtitulo: 'Minha empresa · Full Stack Developer & Founder',
    logo: { src: logoNebula, alt: 'Nebula', fundo: 'escuro' },
    situacao: 'agora',
    destaque: {
      rotulo: 'Fundação',
      numeros: [
        { valor: '100+', rotulo: 'clientes de design' },
        { valor: '3', rotulo: 'sites entregues' },
        { valor: '1', rotulo: 'pessoa no time: eu' },
      ],
    },
    texto:
      'Meu estúdio de design e desenvolvimento. Cuido de tudo, do primeiro traço ao deploy, e entrego sites completos com painel administrativo para clientes como Grupo Zero 14, Guerra Arquitetura e Trevo Veículos.',
    link: { href: 'https://www.instagram.com/_nebula_designs_/', rotulo: 'Conheça a Nebula no Instagram' },
  },
  {
    id: 'bracell',
    ano: '2025',
    data: 'ago/2025',
    dataISO: '2025-08',
    categoria: 'Experiência',
    titulo: 'Jovem Aprendiz · Facilities',
    subtitulo: 'Bracell',
    logo: { src: logoBracell, alt: 'Bracell' },
    situacao: 'agora',
    texto:
      'Único responsável por dados e automação da área: dashboards em Power BI usados por toda a Facilities e um atendimento com IA no WhatsApp que configurei para o fretado.',
    tags: ['Power BI', 'Power Automate', 'Power Apps'],
  },
]

const COMPUTACAO = 'Ciência da Computação · UNISAGRADO'

export const FORMACAO: Marco[] = [
  {
    // sem data por enquanto: fica antes da faixa de 2025
    id: 'etec',
    categoria: 'Formação',
    titulo: 'Técnico em Desenvolvimento de Sistemas',
    subtitulo: 'Etec Cidade do Livro · Lençóis Paulista',
    logo: { src: logoEtec, alt: 'Etec Cidade do Livro' },
    texto: 'No TCC (MyTcc, um sistema de adoção de animais) fiz a API, o front-end e o banco de dados.',
    tags: ['Java', 'Spring Boot', 'React', 'SQL', 'Git'],
  },
  {
    id: 'semestre-1',
    ano: '2025',
    data: 'fev–jun/2025',
    dataISO: '2025-02',
    categoria: 'Formação',
    titulo: '1º semestre',
    subtitulo: COMPUTACAO,
    logo: UNISAGRADO,
    texto:
      'Começo da faculdade: IoT com Arduino, redes e sistemas operacionais, UX, lógica e algoritmos. Projetos: irrigação automatizada e o app UscRide.',
    tags: ['Arduino', 'IoT', 'App Inventor', 'Firebase'],
  },
  {
    id: 'semestre-2',
    ano: '2025',
    data: 'ago–dez/2025',
    dataISO: '2025-08',
    categoria: 'Formação',
    titulo: '2º semestre',
    subtitulo: COMPUTACAO,
    logo: UNISAGRADO,
    texto:
      'Desenvolvimento web responsivo e orientação a objetos em Java. Projeto individual: o site BikeGuard.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Java', 'POO'],
  },
  {
    id: 'semestre-3',
    ano: '2026',
    data: 'fev–jun/2026',
    dataISO: '2026-02',
    categoria: 'Formação',
    titulo: '3º semestre',
    subtitulo: COMPUTACAO,
    logo: UNISAGRADO,
    texto:
      'Engenharia de software, requisitos e POO em C#; IA, machine learning e segurança da informação. Projetos: a API TaskFlow e o Virtuau Inteligent.',
    tags: ['C#', '.NET', 'Python', 'IA', 'Requisitos'],
  },
  {
    id: 'mendix',
    ano: '2026',
    data: 'mai/2026',
    dataISO: '2026-05',
    categoria: 'Formação',
    titulo: 'Rapid Developer',
    subtitulo: 'Certificação Mendix',
    logo: { src: logoMendix, alt: 'Mendix' },
    texto: 'Certificação de desenvolvimento low-code. Passei no exame com 98%.',
    tags: ['Mendix', 'Low-code'],
  },
  {
    id: 'itera360',
    ano: '2026',
    data: 'jun/2026',
    dataISO: '2026-06',
    categoria: 'Formação',
    titulo: 'Formação Full Stack',
    subtitulo: 'Itera360 · 580 horas',
    logo: { src: logoItera, alt: 'Itera360', fundo: 'escuro' },
    texto:
      'Fiz o back-end do TCC em time de 5 (Tarefa360) e, sozinho, o projeto de conclusão Vortex.',
    tags: ['.NET', 'React', 'SQL Server', 'Dapper', 'JWT'],
  },
  {
    id: 'semestre-4',
    ano: '2026',
    data: 'ago–dez/2026',
    dataISO: '2026-08',
    categoria: 'Formação',
    titulo: '4º semestre',
    subtitulo: COMPUTACAO,
    logo: UNISAGRADO,
    texto:
      'Big Data, BI, análise de sistemas e modelagem de banco. Projetos com empresas reais: um painel de BI para a Virtuau Modas e um sistema em produção na Tomodachi.',
    tags: ['Big Data', 'BI', 'SQL', 'Modelagem', 'Scrum'],
  },
  {
    id: 'formatura',
    ano: '2028',
    data: 'fim de 2028',
    dataISO: '2028-12',
    categoria: 'Formação',
    titulo: 'Formatura',
    subtitulo: COMPUTACAO,
    logo: UNISAGRADO,
    situacao: 'em-breve',
    texto: 'Bacharelado em Ciência da Computação.',
  },
]

// Geral: as duas linhas juntas, em ordem de data (o que não tem data vai primeiro).
export const GERAL: Marco[] = [...FORMACAO, ...EXPERIENCIA].sort((a, b) =>
  (a.dataISO ?? '').localeCompare(b.dataISO ?? ''),
)
