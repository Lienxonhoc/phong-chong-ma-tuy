import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative base ensures assets load reliably on GitHub Pages subpaths and root domains
  base: './',
  plugins: [react(), tailwindcss()],
})
