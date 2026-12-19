import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Duas páginas: a inicial e /projetos/ (todos os projetos). Cada uma tem seu index.html.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        inicio: fileURLToPath(new URL('./index.html', import.meta.url)),
        projetos: fileURLToPath(new URL('./projetos/index.html', import.meta.url)),
      },
    },
  },
})
