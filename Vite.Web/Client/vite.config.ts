import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],

  root: "src/scripts",

  build: {
    outDir: path.resolve(__dirname, "../wwwroot/client"),
    emptyOutDir: true,
    manifest: true,
    rollupOptions: {
      input: {
        home: path.resolve(__dirname, "src/scripts/home.ts"),
      },
    }
  },

  server: {
    port: 5173,
    strictPort: true,
    hmr: {
      clientPort: 5173
    }
  },

  resolve: {
    alias: {
      'vue': 'vue/dist/vue.esm-bundler.js'
    }
  }
})
