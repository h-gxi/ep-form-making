import path from 'path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
import Icons from 'unplugin-icons/vite'
import IconsResolver from 'unplugin-icons/resolver'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver, VantResolver } from 'unplugin-vue-components/resolvers'

// https://vitejs.dev/config/
export default defineConfig({
  base: '',
  resolve: {
    alias: {
      // '~': path.resolve(__dirname, './'),
      // '@': path.resolve(__dirname, 'src')
      '@': path.resolve(__dirname, 'src'),
      '~/': `${path.resolve(__dirname, 'src')}/`
    }
  },
  optimizeDeps: {
    include: ['@/../lib/vuedraggable/dist/vuedraggable.umd.js']
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "~/styles/element/index.scss" as *;`
      }
    }
  },
  build: {
    commonjsOptions: {
      exclude: [
        'lib/vuedraggable/dist/vuedraggable.umd.js,' // 引号前的逗号不能删，不知何故？？
      ],
      include: []
      // requireReturnsDefault: true
    },
    outDir: 'app',
    assetsDir: 'assets',
    assetsInlineLimit: 4096,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: { // 代码拆分
          'element-plus': ['element-plus'],
          vant: ['vant']
        }
      }
    },
    brotliSize: false,
    chunkSizeWarningLimit: 600
  },
  plugins: [
    vue(),
    // 添加jsx/tsx支持
    vueJsx({}),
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
