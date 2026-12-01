import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  root: 'src',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/index.html'),
        tutorial: resolve(__dirname, 'src/tutorial.html'),
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
  },
})
