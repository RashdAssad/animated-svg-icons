import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

/**
 * Vite Configuration
 * Enhanced setup with multi-page support, optimized builds, and performance settings
 */
export default defineConfig({
  plugins: [react()],
  
  // Development server configuration
  server: {
    port: 3000,
    open: true,
    host: true, // Listen on all addresses
    cors: true,
    hmr: {
      overlay: true, // Show errors as overlay
    },
  },
  
  // Build configuration
  build: {
    outDir: 'dist',
    sourcemap: true,
    
    // Optimize chunk splitting
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        // Add more entry points as needed for multi-page setup
        // demo: resolve(__dirname, 'src/demos/index.html'),
      },
      output: {
        // Code splitting strategy
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'gsap-vendor': ['gsap'],
        },
      },
    },
    
    // Performance optimizations
    minify: 'esbuild',
    target: 'es2015',
    cssCodeSplit: true,
    
    // Asset handling
    assetsInlineLimit: 4096, // Inline assets < 4kb
    chunkSizeWarningLimit: 1000, // Warn on chunks > 1mb
  },
  
  // Path resolution
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@components': resolve(__dirname, 'src/components'),
      '@animations': resolve(__dirname, 'src/animations'),
      '@utils': resolve(__dirname, 'src/utils'),
      '@styles': resolve(__dirname, 'src/styles'),
      '@demos': resolve(__dirname, 'src/demos'),
    },
  },
  
  // CSS configuration
  css: {
    devSourcemap: true,
    modules: {
      localsConvention: 'camelCase',
    },
  },
  
  // Preview server (for production builds)
  preview: {
    port: 4173,
    open: true,
  },
  
  // Optimization
  optimizeDeps: {
    include: ['react', 'react-dom', 'gsap'],
    exclude: [],
  },
});
