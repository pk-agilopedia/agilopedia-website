import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  build: {
    // Production build optimizations
    outDir: 'dist',
    sourcemap: false, // Disable source maps in production for security
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          router: ['react-router-dom'],
          analytics: ['react-ga4'],
        },
      },
    },
  },
  server: {
    // Development server configuration
    port: 3000,
    host: '0.0.0.0',
    proxy: {
      '/api': {
        target: process.env.DOCKER_ENV ? 'http://api:5000' : 'http://localhost:5000',
        changeOrigin: true,
        // Preserve /api prefix for backend endpoints
        rewrite: (path) => path
      }
    }
  },
  preview: {
    // Preview server configuration (for testing production builds locally)
    port: 4173,
  },
  define: {
    // Global constants
    __APP_VERSION__: JSON.stringify(process.env.npm_package_version),
  },
});
