import eletrofranca from '../assets/images/nebula/eletrofranca-desktop.webp'
import guerra from '../assets/images/nebula/guerraarq-desktop.webp'
import trevo from '../assets/images/nebula/trevo-desktop.webp'
import zero14 from '../assets/images/nebula/zero14-desktop.webp'
import tarefa360 from '../assets/images/projects/tarefa360.webp'
import vortex from '../assets/images/projects/vortex-solo.webp'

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
  resumo: string // uma linha, no card
  descricao: string // o que é e o que eu fiz, nos detalhes
  data: string // AAAA-MM, para ordenar
  quando: string // como aparece na tela
  cliente: boolean // vendido pela Nebula
  papel?: string // quando não fiz tudo sozinho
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
    resumo: 'Site com painel administrativo para um grupo de pagode.',
    descricao:
      'Primeiro projeto full-stack entregue a um cliente real. Agenda de shows com ingresso pelo WhatsApp, galeria, clipes, biografia e recados dos fãs, tudo gerenciado por um painel administrativo próprio. Imagens de ~35 MB para ~1 MB, SEO técnico e Google Analytics com consentimento de cookies.',
    data: '2026-08',
    quando: 'Ago/2026',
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
    resumo: 'Portfólio de arquitetura com área administrativa.',
    descricao:
      'Vitrine dos projetos de um escritório de arquitetura, com área administrativa para o próprio cliente publicar os projetos. Front em React e API em .NET com Entity Framework Core e PostgreSQL, imagens no Cloudinary e deploy contínuo.',
    data: '2026-09',
    quando: 'Set/2026',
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
    resumo: 'Site institucional de manutenção elétrica, com cena 3D.',
    descricao:
      'Landing page one-page em HTML, CSS e JavaScript puro, sem framework e sem build. Raio 3D em Three.js com parallax do mouse, animações com GSAP, galeria com lightbox e SEO técnico local. Imagens de ~20 MB para ~1,3 MB.',
    data: '2026-09',
    quando: 'Set/2026',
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
    resumo: 'Vitrine de seminovos com contato direto pelo WhatsApp.',
    descricao:
      'O primeiro projeto vendido a um cliente real. Landing page responsiva com o catálogo de veículos estruturado em JSON e renderizado com JavaScript, e cada carro leva direto para o WhatsApp do dono.',
    data: '2026-02',
    quando: 'Fev/2026',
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
    resumo: 'Agenda de gravações com reserva de equipamentos e push no iPhone.',
    descricao:
      'Sistema para uma produtora de vídeo: agenda de gravações e edições, reserva de equipamentos sem conflito de horário e notificações push no iPhone. App instalável (PWA) em React, API em .NET 9 e banco PostgreSQL com 10 tabelas. Projeto do Bootcamp de Análise de Sistemas e Banco de Dados (UNISAGRADO).',
    data: '2026-12',
    quando: 'Dez/2026',
    cliente: false,
    stack: ['csharp', 'dotnet', 'react', 'typescript', 'postgresql', 'firebase', 'docker', 'vercel', 'git', 'github'],
    extras: ['PWA', 'Render'],
    github: GH + 'Bootcamp-Analise-de-Sistemas-e-Banco-de-Dados',
    site: 'https://tomodachi-web.vercel.app',
  },
  {
    id: 'virtuau-bi',
    nome: 'Painel BI Virtuau Modas',
    resumo: 'Painel de vendas e fiados de uma loja real, consultado pelo celular.',
    descricao:
      'A proprietária registra cada venda numa planilha, fórmulas tratam os dados sozinhas e um painel interativo mostra vendas e fiados em aberto pelo celular. Projeto extensionista do Bootcamp de BI e Big Data (UNISAGRADO).',
    data: '2026-12',
    quando: 'Dez/2026',
    cliente: false,
    stack: ['python', 'git', 'github'],
    extras: ['pandas', 'Google Sheets', 'Looker Studio'],
    github: GH + 'Bootcamp-Business-Intelligence-e-Big-Data',
  },
  {
    id: 'skill-arthur',
    nome: 'Editor de Reels com IA',
    resumo: 'Skill do Claude Code que monta Reels de idiomas sozinha.',
    descricao:
      'Corta o vídeo gravado, intercala com um personagem animado e legenda palavra por palavra com a tradução em inglês. Transcrição com Whisper, cortes com FFmpeg e o vídeo final montado no Remotion.',
    data: '2026-11',
    quando: 'Nov/2026',
    cliente: false,
    stack: ['python', 'react', 'typescript', 'git', 'github'],
    extras: ['Remotion', 'Whisper', 'FFmpeg', 'Claude Code'],
    github: GH + 'Skilll-Edit-Arthur',
  },
  {
    id: 'juiz-online',
    nome: 'Juiz Online na Nuvem',
    resumo: 'Correção automática de exercícios de Python, em contêiner isolado.',
    descricao:
      'O aluno escreve Python no navegador e recebe o resultado de cada caso de teste em segundos. Cada envio roda isolado num contêiner efêmero, com fila para não travar a API. Tudo na Microsoft Azure. Projeto do Bootcamp de Computação em Nuvem (UNISAGRADO).',
    data: '2026-08',
    quando: 'Ago/2026',
    cliente: false,
    stack: ['python', 'docker', 'html', 'git', 'github'],
    extras: ['Azure Functions', 'Container Instances', 'Cosmos DB'],
    github: GH + 'Bootcamp-Computacao-em-Nuvem',
    site: 'https://stjuizonline2609.z13.web.core.windows.net/',
  },
  {
    id: 'tarefa360',
    nome: 'Tarefa360',
    resumo: 'Gestão de tarefas com Scrum, feita por um time de 5.',
    descricao:
      'TCC em equipe do curso Full Stack da Itera360, em três sprints no Azure DevOps. Fiquei com o back-end: API em .NET com Entity Framework Core para escrita e Dapper para leitura, autenticação JWT com verificação em duas etapas e CAPTCHA.',
    data: '2026-07',
    quando: 'Jul/2026',
    cliente: false,
    papel: 'Responsável pelo back-end',
    stack: ['csharp', 'dotnet', 'efcore', 'jwt', 'react', 'sqlite', 'git'],
    extras: ['Dapper', 'Chart.js', 'Azure DevOps'],
    github: GH + 'Tarefa360',
    imagem: tarefa360,
  },
  {
    id: 'vortex',
    nome: 'Vortex',
    resumo: 'Gestão comercial com estoque, dashboards e IA.',
    descricao:
      'TCC individual do curso Full Stack da Itera360, feito do zero e sem IA no desenvolvimento. .NET 9 em 5 camadas, SQL Server com views, stored procedures e functions, React 19 e um agente de IA que analisa os pontos críticos e sugere ações.',
    data: '2026-07',
    quando: 'Jul/2026',
    cliente: false,
    stack: ['csharp', 'dotnet', 'efcore', 'jwt', 'react', 'sqlserver', 'git', 'github'],
    extras: ['BCrypt', 'Swagger', 'GitHub Models'],
    github: GH + 'Vortex-Solo',
    imagem: vortex,
  },
  {
    id: 'virtuau-ia',
    nome: 'Virtuau Inteligent',
    resumo: 'Gerador de posts com IA para uma loja de roupas.',
    descricao:
      'Plataforma que entrega legenda pronta, hashtags, ideia de foto e o melhor horário para postar, no tom da loja. Back-end em Python com FastAPI e IA generativa opcional pelo Claude. Projeto do Bootcamp de Inteligência Artificial (UNISAGRADO).',
    data: '2026-06',
    quando: 'Jun/2026',
    cliente: false,
    stack: ['python', 'react', 'vite', 'javascript', 'git', 'github'],
    extras: ['FastAPI', 'Claude'],
    github: GH + 'Bootcamp-IA',
  },
  {
    id: 'taskflow',
    nome: 'TaskFlow',
    resumo: 'Tarefas, responsáveis e prioridades de uma equipe.',
    descricao:
      'Aplicação full-stack com API em .NET 9 organizada em camadas, Entity Framework Core com SQLite, login com JWT e perfis de acesso (administrador, gerente) e front em React.',
    data: '2026-04',
    quando: 'Abr/2026',
    cliente: false,
    stack: ['csharp', 'dotnet', 'efcore', 'jwt', 'react', 'sqlite', 'git', 'github'],
    extras: ['BCrypt', 'Swagger'],
    github: GH + 'TaskFlow',
  },
  {
    id: 'ideb',
    nome: 'Dashboard IDEB',
    resumo: 'A evolução da educação básica no Brasil de 2005 a 2023.',
    descricao:
      'Dashboard interativo do IDEB com gráficos, filtros por etapa de ensino e upload de dados próprios por planilha Excel.',
    data: '2025-11',
    quando: 'Nov/2025',
    cliente: false,
    stack: ['html', 'css', 'javascript', 'git', 'github'],
    extras: ['Tailwind CSS', 'Chart.js'],
    github: GH + 'IDEB-BI',
  },
  {
    id: 'bikeguard',
    nome: 'BikeGuard',
    resumo: 'Loja de bicicletas e seguros, 100% responsiva.',
    descricao:
      'Site de uma loja de bicicletas personalizadas com seguro para a bike, feito para praticar HTML semântico e layout responsivo com Flexbox e CSS Grid.',
    data: '2025-09',
    quando: 'Set/2025',
    cliente: false,
    stack: ['html', 'css', 'git', 'github'],
    extras: [],
    github: GH + 'BikeGuard',
  },
  {
    id: 'mytcc',
    semReadme: true,
    nome: 'MyTcc',
    resumo: 'Adoção de animais, o TCC do técnico na ETEC.',
    descricao:
      'Aplicação web de adoção de animais. Fiz o desenvolvimento completo: API em Java com Spring Boot, o front em React e o banco. A documentação ficou com a dupla.',
    data: '2023-11',
    quando: 'Nov/2023',
    cliente: false,
    papel: 'Desenvolvimento completo',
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
