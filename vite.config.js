import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.js'],
    passWithNoTests: true
  },
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        work: resolve(import.meta.dirname, 'work/index.html'),
        about: resolve(import.meta.dirname, 'about/index.html'),
        contact: resolve(import.meta.dirname, 'contact/index.html'),
        lumiere: resolve(import.meta.dirname, 'projects/lumiere/index.html'),
        burberry: resolve(import.meta.dirname, 'projects/burberry-redesign/index.html'),
        tokenPlatform: resolve(import.meta.dirname, 'projects/token-platform/index.html'),
        youtubeShorts: resolve(import.meta.dirname, 'projects/youtube-shorts/index.html')
      }
    }
  }
});
