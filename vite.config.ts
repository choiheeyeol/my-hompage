import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        closure: resolve(__dirname, 'closure/index.html'),
        faq: resolve(__dirname, 'faq/index.html'),
        property: resolve(__dirname, 'property/index.html'),
      },
    },
  },
  server: {
    host: true
  }
})