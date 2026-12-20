import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// base './' makes the built site work at any GitHub Pages path,
// e.g. https://<username>.github.io/portfolio/
export default defineConfig({
  plugins: [react()],
  base: './',
})
