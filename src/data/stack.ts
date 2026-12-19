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
import type { Texto } from '../i18n/idioma'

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
  uso: Texto // para que ele usa, em uma frase
  projetos: string[]
}

export const GRUPOS: { id: Grupo; nome: Texto }[] = [
  { id: 'back', nome: { pt: 'Back-end', en: 'Back-end' } },
  { id: 'front', nome: { pt: 'Front-end', en: 'Front-end' } },
  { id: 'banco', nome: { pt: 'Banco de dados', en: 'Databases' } },
  { id: 'ferramentas', nome: { pt: 'Ferramentas', en: 'Tools' } },
  { id: 'tambem', nome: { pt: 'Também já usei', en: 'Also used' } },
]

// nome de projeto que também é chave (acende as teclas); na tela vira 'This portfolio' em inglês
export const PORTFOLIO = 'Este portfólio'

export const TECNOLOGIAS: Tecnologia[] = [
  // Back-end
  {
    id: 'csharp',
    nome: 'C#',
    icone: csharp,
    grupo: 'back',
    uso: { pt: 'Minha linguagem principal. É nela que escrevo as APIs e as regras de negócio dos projetos.', en: 'My main language. It is where I write the APIs and the business rules of my projects.' },
    projetos: ['Grupo Zero 14', 'Guerra Arquitetura', 'Vortex', 'Tarefa360', 'TaskFlow'],
  },
  {
    id: 'dotnet',
    nome: '.NET',
    icone: dotnet,
    grupo: 'back',
    uso: { pt: 'APIs REST em .NET 9, organizadas em camadas, com autenticação e painel administrativo.', en: 'Layered REST APIs in .NET 9, with authentication and an admin panel.' },
    projetos: ['Grupo Zero 14', 'Guerra Arquitetura', 'Vortex', 'Tarefa360', 'TaskFlow'],
  },
  {
    id: 'efcore',
    nome: 'EF Core',
    icone: efcore,
    grupo: 'back',
    uso: { pt: 'Acesso ao banco com migrations e consultas em LINQ. No Tarefa360, junto com o Dapper.', en: 'Database access with migrations and LINQ queries. In Tarefa360, alongside Dapper.' },
    projetos: ['Grupo Zero 14', 'Tarefa360', 'TaskFlow'],
  },
  {
    id: 'jwt',
    nome: 'JWT',
    icone: jwt,
    grupo: 'back',
    uso: { pt: 'Login e perfis de acesso nas APIs. No Tarefa360, com verificação em duas etapas por e-mail.', en: 'Login and access roles in the APIs. In Tarefa360, with two-step verification by e-mail.' },
    projetos: ['Grupo Zero 14', 'Tarefa360', 'TaskFlow'],
  },
  // Front-end
  {
    id: 'react',
    nome: 'React',
    icone: react,
    grupo: 'front',
    uso: { pt: 'As telas de todos os meus sistemas, do site do cliente ao painel administrativo.', en: 'The screens of all my systems, from the client website to the admin panel.' },
    projetos: ['Grupo Zero 14', 'Guerra Arquitetura', 'Vortex', 'TaskFlow', 'MyTcc', PORTFOLIO],
  },
  {
    id: 'typescript',
    nome: 'TypeScript',
    icone: typescript,
    grupo: 'front',
    uso: { pt: 'Tipos no front-end para pegar erro antes de chegar no navegador.', en: 'Types on the front-end to catch errors before they reach the browser.' },
    projetos: ['Grupo Zero 14', PORTFOLIO],
  },
  {
    id: 'javascript',
    nome: 'JavaScript',
    icone: javascript,
    grupo: 'front',
    uso: { pt: 'Onde tudo começou no front: interações e comportamento das páginas.', en: 'Where it all started on the front-end: page interactions and behavior.' },
    projetos: ['Trevo Veículos', 'BikeGuard'],
  },
  {
    id: 'vite',
    nome: 'Vite',
    icone: vite,
    grupo: 'front',
    uso: { pt: 'Ambiente de desenvolvimento e build do front-end, rápido e sem configuração pesada.', en: 'Front-end dev server and build, fast and without heavy configuration.' },
    projetos: [PORTFOLIO],
  },
  {
    id: 'html',
    nome: 'HTML',
    icone: html5,
    grupo: 'front',
    uso: { pt: 'Estrutura semântica e acessível, a base de qualquer página.', en: 'Semantic, accessible structure, the foundation of any page.' },
    projetos: ['Trevo Veículos', 'BikeGuard', PORTFOLIO],
  },
  {
    id: 'css',
    nome: 'CSS',
    icone: css3,
    grupo: 'front',
    uso: { pt: 'Layout responsivo e animações, como todas as deste site.', en: 'Responsive layouts and animations, like every one on this site.' },
    projetos: ['Trevo Veículos', 'BikeGuard', 'Grupo Zero 14', PORTFOLIO],
  },
  // Banco de dados
  {
    id: 'postgresql',
    nome: 'PostgreSQL',
    icone: postgresql,
    grupo: 'banco',
    uso: { pt: 'O banco dos sites que entreguei para clientes, rodando em produção.', en: 'The database behind the websites I delivered to clients, running in production.' },
    projetos: ['Grupo Zero 14', 'Guerra Arquitetura'],
  },
  {
    id: 'sqlserver',
    nome: 'SQL Server',
    icone: sqlserver,
    grupo: 'banco',
    uso: { pt: 'Modelagem com views, procedures e functions no Vortex.', en: 'Modeling with views, procedures and functions in Vortex.' },
    projetos: ['Vortex'],
  },
  {
    id: 'sqlite',
    nome: 'SQLite',
    icone: sqlite,
    grupo: 'banco',
    uso: { pt: 'Banco leve para a API do TaskFlow, sem precisar de servidor.', en: 'A lightweight database for the TaskFlow API, with no server needed.' },
    projetos: ['TaskFlow'],
  },
  // Ferramentas
  {
    id: 'docker',
    nome: 'Docker',
    icone: docker,
    grupo: 'ferramentas',
    uso: { pt: 'O back-end do Grupo Zero 14 roda em contêiner, igual em qualquer máquina.', en: 'The Grupo Zero 14 back-end runs in a container, the same on any machine.' },
    projetos: ['Grupo Zero 14'],
  },
  {
    id: 'git',
    nome: 'Git',
    icone: git,
    grupo: 'ferramentas',
    uso: { pt: 'Versionamento de todos os projetos, do primeiro commit ao deploy.', en: 'Version control for every project, from the first commit to deploy.' },
    projetos: ['Grupo Zero 14', 'Vortex', 'Tarefa360', 'TaskFlow', PORTFOLIO],
  },
  {
    id: 'github',
    nome: 'GitHub',
    icone: github,
    grupo: 'ferramentas',
    uso: { pt: 'Código no ar e deploy automático: este site sobe sozinho com GitHub Actions.', en: 'Code hosting and automatic deploys: this site ships itself with GitHub Actions.' },
    projetos: ['Vortex', 'Tarefa360', 'TaskFlow', 'BikeGuard', PORTFOLIO],
  },
  {
    id: 'vercel',
    nome: 'Vercel',
    icone: vercel,
    grupo: 'ferramentas',
    uso: { pt: 'Deploy do front-end dos sites de clientes.', en: 'Front-end deploys for client websites.' },
    projetos: ['Grupo Zero 14', 'EletroFranca'],
  },
  // Também já usei
  {
    id: 'python',
    nome: 'Python',
    icone: python,
    grupo: 'tambem',
    uso: { pt: 'API com FastAPI no Virtuau Inteligent e estruturas de dados na faculdade.', en: 'A FastAPI API in Virtuau Inteligent and data structures at university.' },
    projetos: ['Virtuau Inteligent'],
  },
  {
    id: 'java',
    nome: 'Java',
    icone: java,
    grupo: 'tambem',
    uso: { pt: 'Orientação a objetos na faculdade e o back-end do meu TCC da ETEC.', en: 'Object-oriented programming at university and the back-end of my ETEC final project.' },
    projetos: ['MyTcc'],
  },
  {
    id: 'spring',
    nome: 'Spring Boot',
    icone: spring,
    grupo: 'tambem',
    uso: { pt: 'A API do MyTcc, o sistema de adoção de animais do técnico.', en: 'The MyTcc API, the pet adoption system from my technical course.' },
    projetos: ['MyTcc'],
  },
  {
    id: 'firebase',
    nome: 'Firebase',
    icone: firebase,
    grupo: 'tambem',
    uso: { pt: 'Banco em tempo real do UscRide, o app de transporte dos alunos.', en: 'Real-time database for UscRide, the student ride app.' },
    projetos: ['UscRide'],
  },
  {
    id: 'arduino',
    nome: 'Arduino',
    icone: arduino,
    grupo: 'tambem',
    uso: { pt: 'Protótipo de irrigação automatizada para estufas, na faculdade.', en: 'An automated greenhouse irrigation prototype, at university.' },
    projetos: ['Irrigação automatizada'],
  },
]
