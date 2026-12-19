import eletrofranca from '../assets/images/nebula/eletrofranca-desktop.webp'
import guerra from '../assets/images/nebula/guerraarq-desktop.webp'
import trevo from '../assets/images/nebula/trevo-desktop.webp'
import zero14 from '../assets/images/nebula/zero14-desktop.webp'
import tarefa360 from '../assets/images/projects/tarefa360.webp'
import vortex from '../assets/images/projects/vortex-solo.webp'
import type { Texto } from '../i18n/idioma'

/*
  Página "Todos os projetos" (projetos/index.html). Repositórios escolhidos por ele em
  18/12/2026: ficaram de fora os pessoais, os de estudo de escola/curso e os privados.
  `stack` usa os ids das teclas da Stack (src/data/stack.ts), que viram o filtro;
  `extras` são as ferramentas que não têm tecla (aparecem só como etiqueta).
  Fontes: READMEs e linguagens de cada repositório no GitHub.
  Os que não têm `imagem` ganham uma capa automática até ele mandar os prints.
*/

export type ProjetoCompleto = {
  id: string
  nome: string
  nomeEn?: string // quando o nome é descritivo e muda em inglês
  resumo: Texto // uma linha, no card
  descricao: Texto // o que é e o que eu fiz, nos detalhes
  data: string // AAAA-MM: ordena e vira 'Ago/2026' ou 'Aug 2026' na tela
  cliente: boolean // vendido pela Nebula
  papel?: Texto // quando não fiz tudo sozinho
  stack: string[]
  extras: string[]
  github: string
  site?: string
  imagem?: string
  semReadme?: boolean // README vazio no GitHub: a aba README não aparece
}

const GH = 'https://github.com/MelloNickolas/'

const LISTA: ProjetoCompleto[] = [
  // ---------- Clientes da Nebula ----------
  {
    id: 'zero14',
    nome: 'Grupo Zero 14',
    resumo: {
      pt: 'Site com painel administrativo para um grupo de pagode.',
      en: 'Website with an admin panel for a pagode band.',
    },
    descricao: {
      pt: 'Primeiro projeto full-stack entregue a um cliente real. Agenda de shows com ingresso pelo WhatsApp, galeria, clipes, biografia e recados dos fãs, tudo gerenciado por um painel administrativo próprio. Imagens de ~35 MB para ~1 MB, SEO técnico e Google Analytics com consentimento de cookies.',
      en: 'The first full-stack project delivered to a real client. Show schedule with tickets via WhatsApp, gallery, music videos, biography and fan messages, all managed through a custom admin panel. Images cut from ~35 MB to ~1 MB, technical SEO and Google Analytics with cookie consent.',
    },
    data: '2026-08',
    cliente: true,
    stack: ['csharp', 'dotnet', 'efcore', 'jwt', 'react', 'typescript', 'vite', 'css', 'postgresql', 'docker', 'vercel', 'git', 'github'],
    extras: ['Tailwind CSS', 'Cloudinary', 'BCrypt', 'Render'],
    github: GH + 'Zero14',
    site: 'https://grupozero14.com.br',
    imagem: zero14,
  },
  {
    id: 'guerra',
    nome: 'Guerra Arquitetura',
    resumo: {
      pt: 'Portfólio de arquitetura com área administrativa.',
      en: 'Architecture portfolio with an admin area.',
    },
    descricao: {
      pt: 'Vitrine dos projetos de um escritório de arquitetura, com área administrativa para o próprio cliente publicar os projetos. Front em React e API em .NET com Entity Framework Core e PostgreSQL, imagens no Cloudinary e deploy contínuo.',
      en: 'A showcase of an architecture firm’s projects, with an admin area so the client can publish projects on their own. React front-end and a .NET API with Entity Framework Core and PostgreSQL, images on Cloudinary and continuous deployment.',
    },
    data: '2026-09',
    cliente: true,
    stack: ['csharp', 'dotnet', 'efcore', 'jwt', 'react', 'typescript', 'vite', 'postgresql', 'docker', 'vercel', 'git', 'github'],
    extras: ['Cloudinary', 'Render'],
    github: GH + 'GuerraArq',
    site: 'https://guerraarq.com.br',
    imagem: guerra,
  },
  {
    id: 'eletrofranca',
    nome: 'Eletrofrança',
    resumo: {
      pt: 'Site institucional de manutenção elétrica, com cena 3D.',
      en: 'Business website for electrical maintenance, with a 3D scene.',
    },
    descricao: {
      pt: 'Landing page one-page em HTML, CSS e JavaScript puro, sem framework e sem build. Raio 3D em Three.js com parallax do mouse, animações com GSAP, galeria com lightbox e SEO técnico local. Imagens de ~20 MB para ~1,3 MB.',
      en: 'A one-page landing page in plain HTML, CSS and JavaScript, with no framework and no build step. A 3D lightning bolt in Three.js with mouse parallax, GSAP animations, a lightbox gallery and local technical SEO. Images cut from ~20 MB to ~1.3 MB.',
    },
    data: '2026-09',
    cliente: true,
    stack: ['html', 'css', 'javascript', 'vercel', 'git', 'github'],
    extras: ['GSAP', 'Three.js'],
    github: GH + 'EletroFranca',
    site: 'https://eletro-franca.vercel.app/',
    imagem: eletrofranca,
  },
  {
    id: 'trevo',
    semReadme: true,
    nome: 'Trevo Veículos',
    resumo: {
      pt: 'Vitrine de seminovos com contato direto pelo WhatsApp.',
      en: 'Used car showcase with direct contact over WhatsApp.',
    },
    descricao: {
      pt: 'O primeiro projeto vendido a um cliente real. Landing page responsiva com o catálogo de veículos estruturado em JSON e renderizado com JavaScript, e cada carro leva direto para o WhatsApp do dono.',
      en: 'The first project sold to a real client. A responsive landing page with the vehicle catalog structured in JSON and rendered with JavaScript, where each car leads straight to the owner’s WhatsApp.',
    },
    data: '2026-02',
    cliente: true,
    stack: ['html', 'css', 'javascript', 'git', 'github'],
    extras: [],
    github: GH + 'Trevo-Page',
    site: 'https://trevoveiculosmacatuba.com',
    imagem: trevo,
  },

  // ---------- Os outros, do mais novo para o mais antigo ----------
  {
    id: 'tomodachi',
    nome: 'Agenda Tomodachi',
    nomeEn: 'Tomodachi Scheduler',
    resumo: {
      pt: 'Agenda de gravações com reserva de equipamentos e push no iPhone.',
      en: 'Shoot scheduling with equipment booking and iPhone push notifications.',
    },
    descricao: {
      pt: 'Sistema para uma produtora de vídeo: agenda de gravações e edições, reserva de equipamentos sem conflito de horário e notificações push no iPhone. App instalável (PWA) em React, API em .NET 9 e banco PostgreSQL com 10 tabelas. Projeto do Bootcamp de Análise de Sistemas e Banco de Dados (UNISAGRADO).',
      en: 'A system for a video production company: shoot and editing schedule, conflict-free equipment booking and push notifications on iPhone. Installable app (PWA) in React, a .NET 9 API and a PostgreSQL database with 10 tables. Project for the Systems Analysis and Databases Bootcamp (UNISAGRADO).',
    },
    data: '2026-12',
    cliente: false,
    stack: ['csharp', 'dotnet', 'react', 'typescript', 'postgresql', 'firebase', 'docker', 'vercel', 'git', 'github'],
    extras: ['PWA', 'Render'],
    github: GH + 'Bootcamp-Analise-de-Sistemas-e-Banco-de-Dados',
    site: 'https://tomodachi-web.vercel.app',
  },
  {
    id: 'virtuau-bi',
    nome: 'Painel BI Virtuau Modas',
    nomeEn: 'Virtuau Modas BI Dashboard',
    resumo: {
      pt: 'Painel de vendas e fiados de uma loja real, consultado pelo celular.',
      en: 'Sales and store credit dashboard for a real shop, checked on the phone.',
    },
    descricao: {
      pt: 'A proprietária registra cada venda numa planilha, fórmulas tratam os dados sozinhas e um painel interativo mostra vendas e fiados em aberto pelo celular. Projeto extensionista do Bootcamp de BI e Big Data (UNISAGRADO).',
      en: 'The owner logs each sale in a spreadsheet, formulas clean the data automatically and an interactive dashboard shows sales and open store credit on the phone. Community extension project for the BI and Big Data Bootcamp (UNISAGRADO).',
    },
    data: '2026-12',
    cliente: false,
    stack: ['python', 'git', 'github'],
    extras: ['pandas', 'Google Sheets', 'Looker Studio'],
    github: GH + 'Bootcamp-Business-Intelligence-e-Big-Data',
  },
  {
    id: 'skill-arthur',
    nome: 'Editor de Reels com IA',
    nomeEn: 'AI Reels Editor',
    resumo: {
      pt: 'Skill do Claude Code que monta Reels de idiomas sozinha.',
      en: 'A Claude Code skill that edits language-learning Reels on its own.',
    },
    descricao: {
      pt: 'Corta o vídeo gravado, intercala com um personagem animado e legenda palavra por palavra com a tradução em inglês. Transcrição com Whisper, cortes com FFmpeg e o vídeo final montado no Remotion.',
      en: 'It cuts the recorded video, intercuts it with an animated character and captions it word by word with the English translation. Transcription with Whisper, cuts with FFmpeg and the final video assembled in Remotion.',
    },
    data: '2026-11',
    cliente: false,
    stack: ['python', 'react', 'typescript', 'git', 'github'],
    extras: ['Remotion', 'Whisper', 'FFmpeg', 'Claude Code'],
    github: GH + 'Skilll-Edit-Arthur',
  },
  {
    id: 'juiz-online',
    nome: 'Juiz Online na Nuvem',
    nomeEn: 'Cloud Online Judge',
    resumo: {
      pt: 'Correção automática de exercícios de Python, em contêiner isolado.',
      en: 'Automatic grading of Python exercises, in an isolated container.',
    },
    descricao: {
      pt: 'O aluno escreve Python no navegador e recebe o resultado de cada caso de teste em segundos. Cada envio roda isolado num contêiner efêmero, com fila para não travar a API. Tudo na Microsoft Azure. Projeto do Bootcamp de Computação em Nuvem (UNISAGRADO).',
      en: 'Students write Python in the browser and get the result of each test case in seconds. Each submission runs isolated in an ephemeral container, with a queue so the API never stalls. All on Microsoft Azure. Project for the Cloud Computing Bootcamp (UNISAGRADO).',
    },
    data: '2026-08',
    cliente: false,
    stack: ['python', 'docker', 'html', 'git', 'github'],
    extras: ['Azure Functions', 'Container Instances', 'Cosmos DB'],
    github: GH + 'Bootcamp-Computacao-em-Nuvem',
    site: 'https://stjuizonline2609.z13.web.core.windows.net/',
  },
  {
    id: 'tarefa360',
    nome: 'Tarefa360',
    resumo: {
      pt: 'Gestão de tarefas com Scrum, feita por um time de 5.',
      en: 'Scrum task management, built by a team of 5.',
    },
    descricao: {
      pt: 'TCC em equipe do curso Full Stack da Itera360, em três sprints no Azure DevOps. Fiquei com o back-end: API em .NET com Entity Framework Core para escrita e Dapper para leitura, autenticação JWT com verificação em duas etapas e CAPTCHA.',
      en: 'Team final project for the Itera360 Full Stack program, in three sprints on Azure DevOps. I owned the back-end: a .NET API with Entity Framework Core for writes and Dapper for reads, JWT authentication with two-step verification and CAPTCHA.',
    },
    data: '2026-07',
    cliente: false,
    papel: { pt: 'Responsável pelo back-end', en: 'Back-end owner' },
    stack: ['csharp', 'dotnet', 'efcore', 'jwt', 'react', 'sqlite', 'git'],
    extras: ['Dapper', 'Chart.js', 'Azure DevOps'],
    github: GH + 'Tarefa360',
    imagem: tarefa360,
  },
  {
    id: 'vortex',
    nome: 'Vortex',
    resumo: {
      pt: 'Gestão comercial com estoque, dashboards e IA.',
      en: 'Sales management with inventory, dashboards and AI.',
    },
    descricao: {
      pt: 'TCC individual do curso Full Stack da Itera360, feito do zero e sem IA no desenvolvimento. .NET 9 em 5 camadas, SQL Server com views, stored procedures e functions, React 19 e um agente de IA que analisa os pontos críticos e sugere ações.',
      en: 'Solo final project for the Itera360 Full Stack program, built from scratch without AI in development. .NET 9 in 5 layers, SQL Server with views, stored procedures and functions, React 19 and an AI agent that analyzes critical points and suggests actions.',
    },
    data: '2026-07',
    cliente: false,
    stack: ['csharp', 'dotnet', 'efcore', 'jwt', 'react', 'sqlserver', 'git', 'github'],
    extras: ['BCrypt', 'Swagger', 'GitHub Models'],
    github: GH + 'Vortex-Solo',
    imagem: vortex,
  },
  {
    id: 'virtuau-ia',
    nome: 'Virtuau Inteligent',
    resumo: {
      pt: 'Gerador de posts com IA para uma loja de roupas.',
      en: 'AI post generator for a clothing store.',
    },
    descricao: {
      pt: 'Plataforma que entrega legenda pronta, hashtags, ideia de foto e o melhor horário para postar, no tom da loja. Back-end em Python com FastAPI e IA generativa opcional pelo Claude. Projeto do Bootcamp de Inteligência Artificial (UNISAGRADO).',
      en: 'A platform that delivers a ready caption, hashtags, a photo idea and the best time to post, in the store’s voice. Python back-end with FastAPI and optional generative AI through Claude. Project for the Artificial Intelligence Bootcamp (UNISAGRADO).',
    },
    data: '2026-06',
    cliente: false,
    stack: ['python', 'react', 'vite', 'javascript', 'git', 'github'],
    extras: ['FastAPI', 'Claude'],
    github: GH + 'Bootcamp-IA',
  },
  {
    id: 'taskflow',
    nome: 'TaskFlow',
    resumo: {
      pt: 'Tarefas, responsáveis e prioridades de uma equipe.',
      en: 'Tasks, owners and priorities for a team.',
    },
    descricao: {
      pt: 'Aplicação full-stack com API em .NET 9 organizada em camadas, Entity Framework Core com SQLite, login com JWT e perfis de acesso (administrador, gerente) e front em React.',
      en: 'A full-stack application with a layered .NET 9 API, Entity Framework Core with SQLite, JWT login with access roles (admin, manager) and a React front-end.',
    },
    data: '2026-04',
    cliente: false,
    stack: ['csharp', 'dotnet', 'efcore', 'jwt', 'react', 'sqlite', 'git', 'github'],
    extras: ['BCrypt', 'Swagger'],
    github: GH + 'TaskFlow',
  },
  {
    id: 'ideb',
    nome: 'Dashboard IDEB',
    nomeEn: 'IDEB Dashboard',
    resumo: {
      pt: 'A evolução da educação básica no Brasil de 2005 a 2023.',
      en: 'The evolution of basic education in Brazil from 2005 to 2023.',
    },
    descricao: {
      pt: 'Dashboard interativo do IDEB com gráficos, filtros por etapa de ensino e upload de dados próprios por planilha Excel.',
      en: 'An interactive IDEB dashboard with charts, filters by school level and uploads of your own data from an Excel spreadsheet.',
    },
    data: '2025-11',
    cliente: false,
    stack: ['html', 'css', 'javascript', 'git', 'github'],
    extras: ['Tailwind CSS', 'Chart.js'],
    github: GH + 'IDEB-BI',
  },
  {
    id: 'bikeguard',
    nome: 'BikeGuard',
    resumo: {
      pt: 'Loja de bicicletas e seguros, 100% responsiva.',
      en: 'Bike and insurance shop, 100% responsive.',
    },
    descricao: {
      pt: 'Site de uma loja de bicicletas personalizadas com seguro para a bike, feito para praticar HTML semântico e layout responsivo com Flexbox e CSS Grid.',
      en: 'Website for a custom bike shop with bike insurance, built to practice semantic HTML and responsive layouts with Flexbox and CSS Grid.',
    },
    data: '2025-09',
    cliente: false,
    stack: ['html', 'css', 'git', 'github'],
    extras: [],
    github: GH + 'BikeGuard',
  },
  {
    id: 'mytcc',
    semReadme: true,
    nome: 'MyTcc',
    resumo: {
      pt: 'Adoção de animais, o TCC do técnico na ETEC.',
      en: 'Pet adoption, my final project at ETEC technical school.',
    },
    descricao: {
      pt: 'Aplicação web de adoção de animais. Fiz o desenvolvimento completo: API em Java com Spring Boot, o front em React e o banco. A documentação ficou com a dupla.',
      en: 'A pet adoption web app. I did the whole development: a Java API with Spring Boot, the React front-end and the database. My partner handled the documentation.',
    },
    data: '2023-11',
    cliente: false,
    papel: { pt: 'Desenvolvimento completo', en: 'Full development' },
    stack: ['java', 'spring', 'react', 'typescript', 'git', 'github'],
    extras: ['SCSS'],
    github: GH + 'MyTcc',
  },
]

// Clientes da Nebula primeiro; dentro de cada grupo, do mais novo para o mais antigo.
export const TODOS_PROJETOS = [...LISTA].sort(
  (a, b) => Number(b.cliente) - Number(a.cliente) || b.data.localeCompare(a.data),
)

export const LINK_GITHUB = 'https://github.com/MelloNickolas'
