import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => {
          // Solo /api/users (colección) necesita trailing slash.
          // Flask define esa ruta como @post('/') — todas las demás NO tienen slash.
          const [pathname, query] = path.split('?');
          if (pathname === '/api/users') {
            return '/api/users/' + (query ? '?' + query : '');
          }
          return path;
        },
      },
    },
  },
})
