import path from 'path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import Icons from 'unplugin-icons/vite'
import IconsResolver from 'unplugin-icons/resolver'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver, VantResolver } from 'unplugin-vue-components/resolvers'
import commonjs from '@rollup/plugin-commonjs'
import visualizer from 'rollup-plugin-visualizer'

// https://vitejs.dev/config/
export default defineConfig({
  base: '',
  resolve: {
    alias: {
      '~': path.resolve(__dirname, './'),
      '@': path.resolve(__dirname, 'src')
    }
  },
  optimizeDeps: {
    include: ['@/../lib/vuedraggable/dist/vuedraggable.umd.js']
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/styles/element/index.scss" as *;`
      }
    }
  },
  build: {
    outDir: 'publish/dist',
    lib: {
      entry: path.resolve(__dirname, 'install.js'),
      formats: ['es'],
      fileName: 'index'
    },
    rollupOptions: {
      external: [
        'axios',
        'vue',
        'element-plus',
        'vant',
        'lodash',
        'moment',
        'sortablejs'
      ]
    }
  },
  plugins: [
    vue(),
    // 添加jsx/tsx支持
    vueJsx({}),
    // 将CommonJS模块转换为ES6
    commonjs({ requireReturnsDefault: true }),
    // 可视化Bundle
    visualizer(),
    Components({
      // allow auto load markdown components under `./src/components/`
      extensions: ['vue', 'md'],
      // allow auto import and register components used in markdown
      include: [/\.vue$/, /\.vue\?vue/, /\.md$/],
      resolvers: [
        IconsResolver(),
        ElementPlusResolver({
          importStyle: 'sass'
        }),
        VantResolver()
      ],
      dts: 'src/components.d.ts',
      types: [{
        from: '@/../lib/vuedraggable/dist/vuedraggable.umd.js',
        names: ['draggable']
      }]
    }),

    createSvgIconsPlugin({
      // 指定需要缓存的图标文件夹
      iconDirs: [path.resolve(process.cwd(), 'src/icons/svg')],
      symbolId: 'icon-[dir]-[name]',
      svgoOptions: true,
      inject: 'body-last',
      customDomId: '__svg__icons__dom__'
    }),

    Icons({
      autoInstall: true
    })
  ]
})
