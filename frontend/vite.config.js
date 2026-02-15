import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    host: true,
    port: 5173,
    hmr: {
      clientPort: 8080,
    },
    watch: {
      usePolling: true,
    },
    proxy: {
      '/api': 'http://backend:3000',
      '/files': 'http://backend:3000',
      '/img': 'http://backend:3000',
    },
  },
})
