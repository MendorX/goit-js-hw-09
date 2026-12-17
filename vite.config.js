import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  root: 'src',
  base: './',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rolldownOptions: {
      input: {
        home: resolve('src/index.html'),
        gallery: resolve('src/1-gallery.html'),
        form: resolve('src/2-form.html'),
      },
    },
  },
});
