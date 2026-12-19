import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Duas páginas, a inicial e /projetos/ (todos os projetos), cada uma com seu index.html,
// e o 404.html, que o GitHub Pages mostra quando o endereço não existe.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        inicio: fileURLToPath(new URL('./index.html', import.meta.url)),
        projetos: fileURLToPath(new URL('./projetos/index.html', import.meta.url)),
        erro: fileURLToPath(new URL('./404.html', import.meta.url)),
      },
    },
  },
})
