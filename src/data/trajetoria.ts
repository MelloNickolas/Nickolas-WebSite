import logoBracell from '../assets/images/time-line/logo-bracell.webp'
import logoEtec from '../assets/images/time-line/logo-etec.webp'
import logoItera from '../assets/images/time-line/logo-itera.webp'
import logoMendix from '../assets/images/time-line/logo-mendix.webp'
import logoNebula from '../assets/images/time-line/logo-nebula.webp'
import logoUnisagrado from '../assets/images/time-line/logo-unisagrado.webp'
import type { Marco } from '../components/Jiboia/Jiboia'
import { escolher, type Idioma } from '../i18n/idioma'

const UNISAGRADO = { src: logoUnisagrado, alt: 'UNISAGRADO' }

/*
  Marcos da seção Trajetória, do mais antigo para o mais novo.
  `ano` abre a faixa do ano na linha do tempo; `dataISO` (AAAA-MM) ordena a aba Geral.
  Regras (nota Perfil): só conta como entregue o que está no ar; a IA da Bracell foi
  "configurada", não desenvolvida; volume de design não entra como experiência de dev.
*/

// Tudo vira função do idioma: t('texto em português', 'text in English').
export function linhasDoTempo(idioma: Idioma) {
  const t = escolher(idioma)
  const EXPERIENCIA_ = t('Experiência', 'Experience')
  const FORMACAO_ = t('Formação', 'Education')
  const COMPUTACAO = t('Ciência da Computação · UNISAGRADO', 'Computer Science · UNISAGRADO')

  const EXPERIENCIA: Marco[] = [
    {
      id: 'nebula',
      ano: '2025',
      data: t('mar/2025', 'Mar 2025'),
      dataISO: '2025-03',
      categoria: EXPERIENCIA_,
      titulo: t('Fundei a Nebula', 'I founded Nebula'),
      subtitulo: t('Minha empresa · Full Stack Developer & Founder', 'My company · Full Stack Developer & Founder'),
      logo: { src: logoNebula, alt: 'Nebula', fundo: 'escuro' },
      situacao: 'agora',
      destaque: {
        rotulo: t('Fundação', 'Founded'),
        numeros: [
          { valor: '100+', rotulo: t('clientes de design', 'design clients') },
          { valor: '3', rotulo: t('sites entregues', 'websites delivered') },
          { valor: '1', rotulo: t('pessoa no time: eu', 'person on the team: me') },
        ],
      },
      texto: t(
        'Meu estúdio de design e desenvolvimento. Cuido de tudo, do primeiro traço ao deploy, e entrego sites completos com painel administrativo para clientes como Grupo Zero 14, Guerra Arquitetura e Trevo Veículos.',
        'My design and development studio. I handle everything, from the first sketch to deploy, and deliver complete websites with an admin panel to clients like Grupo Zero 14, Guerra Arquitetura and Trevo Veículos.',
      ),
      link: { href: 'https://www.instagram.com/_nebula_designs_/', rotulo: t('Conheça a Nebula no Instagram', 'Meet Nebula on Instagram') },
    },
    {
      id: 'bracell',
      ano: '2025',
      data: t('ago/2025', 'Aug 2025'),
      dataISO: '2025-08',
      categoria: EXPERIENCIA_,
      titulo: t('Jovem Aprendiz · Facilities', 'Young Apprentice · Facilities'),
      subtitulo: 'Bracell',
      logo: { src: logoBracell, alt: 'Bracell' },
      situacao: 'agora',
      texto: t(
        'Único responsável por dados e automação da área: dashboards em Power BI usados por toda a Facilities e um atendimento com IA no WhatsApp que configurei para o fretado.',
        'The only person in charge of data and automation in the department: Power BI dashboards used across Facilities and an AI WhatsApp assistant I configured for the employee shuttle.',
      ),
      tags: ['Power BI', 'Power Automate', 'Power Apps'],
    },
  ]

  const FORMACAO: Marco[] = [
    {
      // sem data por enquanto: fica antes da faixa de 2025
      id: 'etec',
      categoria: FORMACAO_,
      titulo: t('Técnico em Desenvolvimento de Sistemas', 'Systems Development Technician'),
      subtitulo: 'Etec Cidade do Livro · Lençóis Paulista',
      logo: { src: logoEtec, alt: 'Etec Cidade do Livro' },
      texto: t(
        'No TCC (MyTcc, um sistema de adoção de animais) fiz a API, o front-end e o banco de dados.',
        'For the final project (MyTcc, a pet adoption system) I built the API, the front-end and the database.',
      ),
      tags: ['Java', 'Spring Boot', 'React', 'SQL', 'Git'],
    },
    {
      id: 'semestre-1',
      ano: '2025',
      data: t('fev–jun/2025', 'Feb–Jun 2025'),
      dataISO: '2025-02',
      categoria: FORMACAO_,
      titulo: t('1º semestre', '1st semester'),
      subtitulo: COMPUTACAO,
      logo: UNISAGRADO,
      texto: t(
        'Começo da faculdade: IoT com Arduino, redes e sistemas operacionais, UX, lógica e algoritmos. Projetos: irrigação automatizada e o app UscRide.',
        'Starting university: IoT with Arduino, networks and operating systems, UX, logic and algorithms. Projects: automated irrigation and the UscRide app.',
      ),
      tags: ['Arduino', 'IoT', 'App Inventor', 'Firebase'],
    },
    {
      id: 'semestre-2',
      ano: '2025',
      data: t('ago–dez/2025', 'Aug–Dec 2025'),
      dataISO: '2025-08',
      categoria: FORMACAO_,
      titulo: t('2º semestre', '2nd semester'),
      subtitulo: COMPUTACAO,
      logo: UNISAGRADO,
      texto: t(
        'Desenvolvimento web responsivo e orientação a objetos em Java. Projeto individual: o site BikeGuard.',
        'Responsive web development and object-oriented programming in Java. Solo project: the BikeGuard website.',
      ),
      tags: ['HTML', 'CSS', 'JavaScript', 'Java', t('POO', 'OOP')],
    },
    {
      id: 'semestre-3',
      ano: '2026',
      data: t('fev–jun/2026', 'Feb–Jun 2026'),
      dataISO: '2026-02',
      categoria: FORMACAO_,
      titulo: t('3º semestre', '3rd semester'),
      subtitulo: COMPUTACAO,
      logo: UNISAGRADO,
      texto: t(
        'Engenharia de software, requisitos e POO em C#; IA, machine learning e segurança da informação. Projetos: a API TaskFlow e o Virtuau Inteligent.',
        'Software engineering, requirements and OOP in C#; AI, machine learning and information security. Projects: the TaskFlow API and Virtuau Inteligent.',
      ),
      tags: ['C#', '.NET', 'Python', t('IA', 'AI'), t('Requisitos', 'Requirements')],
    },
    {
      id: 'mendix',
      ano: '2026',
      data: t('mai/2026', 'May 2026'),
      dataISO: '2026-05',
      categoria: FORMACAO_,
      titulo: 'Rapid Developer',
      subtitulo: t('Certificação Mendix', 'Mendix certification'),
      logo: { src: logoMendix, alt: 'Mendix' },
      texto: t(
        'Certificação de desenvolvimento low-code. Passei no exame com 98%.',
        'Low-code development certification. I passed the exam with 98%.',
      ),
      tags: ['Mendix', 'Low-code'],
    },
    {
      id: 'itera360',
      ano: '2026',
      data: t('jun/2026', 'Jun 2026'),
      dataISO: '2026-06',
      categoria: FORMACAO_,
      titulo: t('Formação Full Stack', 'Full Stack Program'),
      subtitulo: t('Itera360 · 580 horas', 'Itera360 · 580 hours'),
      logo: { src: logoItera, alt: 'Itera360', fundo: 'escuro' },
      texto: t(
        'Fiz o back-end do TCC em time de 5 (Tarefa360) e, sozinho, o projeto de conclusão Vortex.',
        'I built the back-end of the final project in a team of 5 (Tarefa360) and, on my own, the Vortex capstone.',
      ),
      tags: ['.NET', 'React', 'SQL Server', 'Dapper', 'JWT'],
    },
    {
      id: 'semestre-4',
      ano: '2026',
      data: t('ago–dez/2026', 'Aug–Dec 2026'),
      dataISO: '2026-08',
      categoria: FORMACAO_,
      titulo: t('4º semestre', '4th semester'),
      subtitulo: COMPUTACAO,
      logo: UNISAGRADO,
      texto: t(
        'Big Data, BI, análise de sistemas e modelagem de banco. Projetos com empresas reais: um painel de BI para a Virtuau Modas e um sistema em produção na Tomodachi.',
        'Big Data, BI, systems analysis and database modeling. Projects with real companies: a BI dashboard for Virtuau Modas and a system in production at Tomodachi.',
      ),
      tags: ['Big Data', 'BI', 'SQL', t('Modelagem', 'Modeling'), 'Scrum'],
    },
    {
      id: 'formatura',
      ano: '2028',
      data: t('fim de 2028', 'late 2028'),
      dataISO: '2028-12',
      categoria: FORMACAO_,
      titulo: t('Formatura', 'Graduation'),
      subtitulo: COMPUTACAO,
      logo: UNISAGRADO,
      situacao: 'em-breve',
      texto: t('Bacharelado em Ciência da Computação.', 'Bachelor of Computer Science.'),
    },
  ]

  // Geral: as duas linhas juntas, em ordem de data (o que não tem data vai primeiro).
  const GERAL: Marco[] = [...FORMACAO, ...EXPERIENCIA].sort((a, b) =>
    (a.dataISO ?? '').localeCompare(b.dataISO ?? ''),
  )

  return { geral: GERAL, formacao: FORMACAO, experiencia: EXPERIENCIA }
}
