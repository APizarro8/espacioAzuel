
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/espacioAzuel/',

  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: true
  }
})

