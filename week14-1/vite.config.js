import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()], base: './',
  build: { outDir: 'site', rollupOptions: { input: ['index.html', 'portfolio/index.html', 'challenge/index.html', 'exercises/index.html'] } },
})
