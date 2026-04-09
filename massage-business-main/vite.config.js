import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  css: {
    preprocessorOptions: {
      scss: { api: 'modern' },
      sass: { api: 'modern' }
    }
  },
  root: './',
  build: {
    outDir: 'dist'
  },
  server: {
    host: true,
    port: 3000,
    open: true
  }
})
