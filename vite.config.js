import { defineConfig } from 'vite';

export default defineConfig({
  // Relative paths, so the build runs from any folder or a GitHub Pages subpath.
  base: './',
  server: {
    port: 5173,
    // This machine only; `npm run dev:lan` opens it to the network on purpose.
    host: '127.0.0.1',
  },
  build: {
    target: 'es2022',
    sourcemap: true,
  },
});
