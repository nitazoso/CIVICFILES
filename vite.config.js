import { defineConfig } from 'vite';

export default defineConfig({
  base: '/civic-files/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
