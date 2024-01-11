import path from 'path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import Components from 'unplugin-vue-components/vite'
import pluginLib from './plugins/plugin-lib'
import { visualizer } from 'rollup-plugin-visualizer'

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
    outDir: 'lib',
    lib: {
      entry: path.resolve(__dirname, 'install.js'),
      formats: ['es'],
      fileName: 'index'
    },
    /** 排除无需打包进去的依赖库 */
    rollupOptions: {
      external: [
        'vue',
        'element-plus',
        'vant',
        'axios',
        'lodash',
        'moment',
        'sortablejs',
        '@element-plus/icons-vue',
        '@marshallswain/vuedraggable',
        'ace-builds',
        'ace-builds/src-min-noconflict/ext-language_tools'
      ]
      // output: {
      //   entryFileNames: 'index.js'
      // }
    },
    minify: false
  },
  plugins: [
    pluginLib(),
    vue(),
    // 可视化Bundle
    visualizer({
      emitFile: true,
      filename: 'stats.html'
    }),
    Components({
      // allow auto load markdown components under `./src/components/`
      extensions: ['vue', 'md'],
      // allow auto import and register components used in markdown
      include: [/\.vue$/, /\.vue\?vue/, /\.md$/]
    }),

    createSvgIconsPlugin({
      // 指定需要缓存的图标文件夹
      iconDirs: [path.resolve(process.cwd(), 'src/icons/svg')],
      symbolId: 'icon-[dir]-[name]',
      svgoOptions: true,
      inject: 'body-last',
      customDomId: '__svg__icons__dom__'
    })
  ]
})
