// frontend/vite.config.js

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // --------------------------------------------------
  // Add the proxy configuration here:
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000', // Your Express backend URL
        changeOrigin: true,
        // rewrite: (path) => path.replace(/^\/api/, '') // Optional, if you want to drop /api prefix
      },
    },
  },
  // --------------------------------------------------
})