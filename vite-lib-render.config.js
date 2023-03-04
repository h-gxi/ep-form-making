import path from 'path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import Components from 'unplugin-vue-components/vite'
import commonjs from '@rollup/plugin-commonjs'

// https://vitejs.dev/config/
export default defineConfig({
  base: '',
  publicDir: false,
  resolve: {
    alias: {
      '~': path.resolve(__dirname, './'),
      '@': path.resolve(__dirname, 'src')
    }
  },
  build: {
    outDir: 'publish/lib/render',
    emptyOutDir: false,
    lib: { // 不知道为什么es构建模式导出不成功？
      entry: path.resolve(__dirname, 'install-render.js'),
      name: 'RenderFrom',
      fileName: 'index'
    },
    rollupOptions: {
      external: ['vue', 'element-plus', 'vant', 'axios', 'lodash', 'moment'],
      output: {
        globals: {
          vue: 'Vue',
          moment: 'moment',
          axios: 'axios',
          lodash: '_',
          'element-plus': 'ElementPlus'
        },
        assetFileNames: `style.css`
      }
    }
  },
  plugins: [
    vue(),
    // 添加jsx/tsx支持
    vueJsx({}),
    // 将CommonJS模块转换为ES6
    commonjs({ requireReturnsDefault: true }),
    Components({
      // allow auto load markdown components under `./src/components/`
      extensions: ['vue', 'md'],
      // allow auto import and register components used in markdown
      include: [/\.vue$/, /\.vue\?vue/, /\.md$/],
      resolvers: []
    })
  ]
})
