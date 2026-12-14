import arduino from '../assets/icons/stack/arduino.svg'
import csharp from '../assets/icons/stack/csharp.svg'
import css3 from '../assets/icons/stack/css3.svg'
import docker from '../assets/icons/stack/docker.svg'
import dotnet from '../assets/icons/stack/dotnetcore.svg'
import efcore from '../assets/icons/stack/entityframeworkcore.svg'
import firebase from '../assets/icons/stack/firebase.svg'
import git from '../assets/icons/stack/git.svg'
import github from '../assets/icons/stack/github.svg'
import html5 from '../assets/icons/stack/html5.svg'
import java from '../assets/icons/stack/java.svg'
import javascript from '../assets/icons/stack/javascript.svg'
import jwt from '../assets/icons/stack/jwt.svg'
import postgresql from '../assets/icons/stack/postgresql.svg'
import python from '../assets/icons/stack/python.svg'
import react from '../assets/icons/stack/react.svg'
import spring from '../assets/icons/stack/spring.svg'
import sqlite from '../assets/icons/stack/sqlite.svg'
import sqlserver from '../assets/icons/stack/microsoftsqlserver.svg'
import typescript from '../assets/icons/stack/typescript.svg'
import vercel from '../assets/icons/stack/vercel.svg'
import vite from '../assets/icons/stack/vitejs.svg'

/*
  Tecnologias da seção Stack (ícones oficiais do Devicon, licença MIT).
  `projetos` só lista onde ele usou de verdade (fontes: notas Perfil, Portfólio e Conteúdo
  Faculdade, e os READMEs). Nada de nível ("básico", "avançado"): a prova é o projeto.
*/

export type Grupo = 'back' | 'front' | 'banco' | 'ferramentas' | 'tambem'

export type Tecnologia = {
  id: string
  nome: string
  icone: string
  grupo: Grupo
  uso: string // para que ele usa, em uma frase
  projetos: string[]
}

export const GRUPOS: { id: Grupo; nome: string }[] = [
  { id: 'back', nome: 'Back-end' },
  { id: 'front', nome: 'Front-end' },
  { id: 'banco', nome: 'Banco de dados' },
  { id: 'ferramentas', nome: 'Ferramentas' },
  { id: 'tambem', nome: 'Também já usei' },
]

const PORTFOLIO = 'Este portfólio'

export const TECNOLOGIAS: Tecnologia[] = [
  // Back-end
  {
    id: 'csharp',
    nome: 'C#',
    icone: csharp,
    grupo: 'back',
    uso: 'Minha linguagem principal. É nela que escrevo as APIs e as regras de negócio dos projetos.',
    projetos: ['Grupo Zero 14', 'Guerra Arquitetura', 'Trevo Veículos', 'Vortex', 'Tarefa360', 'TaskFlow'],
  },
  {
    id: 'dotnet',
    nome: '.NET',
    icone: dotnet,
    grupo: 'back',
    uso: 'APIs REST em .NET 9, organizadas em camadas, com autenticação e painel administrativo.',
    projetos: ['Grupo Zero 14', 'Guerra Arquitetura', 'Trevo Veículos', 'Vortex', 'Tarefa360', 'TaskFlow'],
  },
  {
    id: 'efcore',
    nome: 'EF Core',
    icone: efcore,
    grupo: 'back',
    uso: 'Acesso ao banco com migrations e consultas em LINQ. No Tarefa360, junto com o Dapper.',
    projetos: ['Grupo Zero 14', 'Tarefa360', 'TaskFlow'],
  },
  {
    id: 'jwt',
    nome: 'JWT',
    icone: jwt,
    grupo: 'back',
    uso: 'Login e perfis de acesso nas APIs. No Tarefa360, com verificação em duas etapas por e-mail.',
    projetos: ['Grupo Zero 14', 'Tarefa360', 'TaskFlow'],
  },
  // Front-end
  {
    id: 'react',
    nome: 'React',
    icone: react,
    grupo: 'front',
    uso: 'As telas de todos os meus sistemas, do site do cliente ao painel administrativo.',
    projetos: ['Grupo Zero 14', 'Guerra Arquitetura', 'Trevo Veículos', 'Vortex', 'TaskFlow', 'MyTcc', PORTFOLIO],
  },
  {
    id: 'typescript',
    nome: 'TypeScript',
    icone: typescript,
    grupo: 'front',
    uso: 'Tipos no front-end para pegar erro antes de chegar no navegador.',
    projetos: ['Grupo Zero 14', PORTFOLIO],
  },
  {
    id: 'javascript',
    nome: 'JavaScript',
    icone: javascript,
    grupo: 'front',
    uso: 'Onde tudo começou no front: interações e comportamento das páginas.',
    projetos: ['BikeGuard'],
  },
  {
    id: 'vite',
    nome: 'Vite',
    icone: vite,
    grupo: 'front',
    uso: 'Ambiente de desenvolvimento e build do front-end, rápido e sem configuração pesada.',
    projetos: [PORTFOLIO],
  },
  {
    id: 'html',
    nome: 'HTML',
    icone: html5,
    grupo: 'front',
    uso: 'Estrutura semântica e acessível, a base de qualquer página.',
    projetos: ['BikeGuard', PORTFOLIO],
  },
  {
    id: 'css',
    nome: 'CSS',
    icone: css3,
    grupo: 'front',
    uso: 'Layout responsivo e animações, como todas as deste site.',
    projetos: ['BikeGuard', 'Grupo Zero 14', PORTFOLIO],
  },
  // Banco de dados
  {
    id: 'postgresql',
    nome: 'PostgreSQL',
    icone: postgresql,
    grupo: 'banco',
    uso: 'O banco dos sites que entreguei para clientes, rodando em produção.',
    projetos: ['Grupo Zero 14', 'Guerra Arquitetura', 'Trevo Veículos'],
  },
  {
    id: 'sqlserver',
    nome: 'SQL Server',
    icone: sqlserver,
    grupo: 'banco',
    uso: 'Modelagem com views, procedures e functions no Vortex.',
    projetos: ['Vortex'],
  },
  {
    id: 'sqlite',
    nome: 'SQLite',
    icone: sqlite,
    grupo: 'banco',
    uso: 'Banco leve para a API do TaskFlow, sem precisar de servidor.',
    projetos: ['TaskFlow'],
  },
  // Ferramentas
  {
    id: 'docker',
    nome: 'Docker',
    icone: docker,
    grupo: 'ferramentas',
    uso: 'O back-end do Grupo Zero 14 roda em contêiner, igual em qualquer máquina.',
    projetos: ['Grupo Zero 14'],
  },
  {
    id: 'git',
    nome: 'Git',
    icone: git,
    grupo: 'ferramentas',
    uso: 'Versionamento de todos os projetos, do primeiro commit ao deploy.',
    projetos: ['Grupo Zero 14', 'Vortex', 'Tarefa360', 'TaskFlow', PORTFOLIO],
  },
  {
    id: 'github',
    nome: 'GitHub',
    icone: github,
    grupo: 'ferramentas',
    uso: 'Código no ar e deploy automático: este site sobe sozinho com GitHub Actions.',
    projetos: ['Vortex', 'Tarefa360', 'TaskFlow', 'BikeGuard', PORTFOLIO],
  },
  {
    id: 'vercel',
    nome: 'Vercel',
    icone: vercel,
    grupo: 'ferramentas',
    uso: 'Deploy do front-end dos sites de clientes.',
    projetos: ['Grupo Zero 14', 'EletroFranca'],
  },
  // Também já usei
  {
    id: 'python',
    nome: 'Python',
    icone: python,
    grupo: 'tambem',
    uso: 'API com FastAPI no Virtuau Inteligent e estruturas de dados na faculdade.',
    projetos: ['Virtuau Inteligent'],
  },
  {
    id: 'java',
    nome: 'Java',
    icone: java,
    grupo: 'tambem',
    uso: 'Orientação a objetos na faculdade e o back-end do meu TCC da ETEC.',
    projetos: ['MyTcc'],
  },
  {
    id: 'spring',
    nome: 'Spring Boot',
    icone: spring,
    grupo: 'tambem',
    uso: 'A API do MyTcc, o sistema de adoção de animais do técnico.',
    projetos: ['MyTcc'],
  },
  {
    id: 'firebase',
    nome: 'Firebase',
    icone: firebase,
    grupo: 'tambem',
    uso: 'Banco em tempo real do UscRide, o app de transporte dos alunos.',
    projetos: ['UscRide'],
  },
  {
    id: 'arduino',
    nome: 'Arduino',
    icone: arduino,
    grupo: 'tambem',
    uso: 'Protótipo de irrigação automatizada para estufas, na faculdade.',
    projetos: ['Irrigação automatizada'],
  },
]
