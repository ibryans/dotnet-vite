import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import { glob } from "glob";
import { fileURLToPath } from 'url';
import { createSvgIconsPlugin } from "vite-plugin-svg-icons";

const styles = Object.fromEntries(
  glob.sync('src/sass/**/*.scss').map(file => [
    path.relative('src', file.slice(0, file.length - path.extname(file).length)),
    fileURLToPath(new URL(file, import.meta.url))
  ])
);

const scripts = Object.fromEntries(
    glob.sync('src/scripts/**/*.ts').map(file => [
        path.relative('src', file.slice(0, file.length - path.extname(file).length)),
        fileURLToPath(new URL(file, import.meta.url))
    ])
);

export default defineConfig({
  plugins: [
    vue(),
    createSvgIconsPlugin({
      iconDirs: [path.resolve(__dirname, "src/assets/icons")],
      symbolId: "icon-[dir]-[name]"
    })
  ],

  root: "src",

  build: {
    outDir: path.resolve(__dirname, "../wwwroot/client"),
    emptyOutDir: true,
    manifest: true,
    rollupOptions: {
      input: {
        ...styles,
        ...scripts
      }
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
      'vue': 'vue/dist/vue.esm-bundler.js',
    }
  },

  css: {
     preprocessorOptions: {
        scss: {
          silenceDeprecations: [
            'import',
            'color-functions',
            'global-builtin',
          ],
        },
     },
  },
})
