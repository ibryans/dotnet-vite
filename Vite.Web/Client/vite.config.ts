import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import { glob } from "glob";
import { fileURLToPath } from 'url';

const entryPoints = Object.fromEntries(
    glob.sync('src/scripts/**/*.ts').map(file => [
        path.relative('src', file.slice(0, file.length - path.extname(file).length)),
        fileURLToPath(new URL(file, import.meta.url))
    ])
);

export default defineConfig({
  plugins: [vue()],

  root: "src/scripts",

  build: {
    outDir: path.resolve(__dirname, "../wwwroot/client"),
    emptyOutDir: true,
    manifest: true,
    rollupOptions: {
      input: entryPoints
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
