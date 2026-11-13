
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],

  server: {
    watch: {
      usePolling: true,
      interval: 1000,
    },
    proxy: {
      "/api": {
        target: "http://localhost:3000"
      },
      "/images": {
        target: "http://localhost:3000"
      }
    }
  },

  test: {
    environment: 'jsdom',
  },
  build: {
    outDir: '../ecommerce-backend/dist'
  }
});
