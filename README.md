# Nickolas-WebSite

Portfólio pessoal de Nickolas Mello, desenvolvedor full-stack (C#/.NET e React).

## Stack

React 19, Vite e TypeScript, sem back-end.

## Rodar localmente

```bash
npm install
npm run dev
```

O site abre em `http://localhost:5173`.

## Estrutura

```
src/
├── assets/images/hero/   # fotos do hero: desktop (fundo + recorte do parallax), tablet, mobile e small
├── components/
│   ├── Hero/             # primeira tela: menu, nome, botões e foto
│   └── Loader/           # tela de carregamento
├── hooks/useParallax.ts  # movimento das camadas acompanhando o mouse
├── App.tsx               # página principal
├── index.css             # cores, fontes e estilos globais
└── main.tsx              # ponto de entrada
```
