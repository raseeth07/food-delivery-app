import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    {
      name: 'rewrite-admin',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url.startsWith('/admin') && !req.url.includes('.')) {
            req.url = '/index.html'
          }
          next()
        })
      }
    }
  ],
  server: {
    watch: {
      ignored: ['**/admin/**', 'admin/**']
    }
  },
  optimizeDeps: {
    entries: ['index.html', 'src/**/*.{js,jsx,ts,tsx}']
  }
})
