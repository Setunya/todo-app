import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // GitHub Pages serves this repo from /todo-app/, not the domain root.
  base: '/todo-app/',
  plugins: [
    react(),
    tailwindcss(),
  ],
})
