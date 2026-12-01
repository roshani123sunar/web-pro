import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/web-pro/week13/site/',
  build: {
    outDir: 'site',
    emptyOutDir: true,
  },
})