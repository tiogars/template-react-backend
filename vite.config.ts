import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  resolve: {
    // The API client sources resolve their own React copy from the sibling repository; force a single instance.
    dedupe: ['react', 'react-dom'],
    alias: {
      '@organization_template/react-client': fileURLToPath(new URL('../template-react-api-client/src/index.ts', import.meta.url)),
    },
  },
  server: {
    port: 5173,
  },
});