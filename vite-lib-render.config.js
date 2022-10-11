import path from 'path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
// import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'
// import Icons from 'unplugin-icons/vite'
// import IconsResolver from 'unplugin-icons/resolver'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver, VantResolver } from 'unplugin-vue-components/resolvers'
import commonjs from '@rollup/plugin-commonjs'
// import visualizer from 'rollup-plugin-visualizer'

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
  // optimizeDeps: {
  //   include: ['@/../lib/vuedraggable/dist/vuedraggable.umd.js']
  // },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/styles/element/index.scss" as *;`
      }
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
    // 可视化Bundle
    // visualizer(),
    Components({
      // allow auto load markdown components under `./src/components/`
      extensions: ['vue', 'md'],
      // allow auto import and register components used in markdown
      include: [/\.vue$/, /\.vue\?vue/, /\.md$/],
      resolvers: [
        // IconsResolver(),
        ElementPlusResolver({
          importStyle: 'sass'
        }),
        VantResolver()
      ]
    })

    // createSvgIconsPlugin({
    //   // 指定需要缓存的图标文件夹
    //   iconDirs: [path.resolve(process.cwd(), 'src/icons/svg')],
    //   symbolId: 'icon-[dir]-[name]',
    //   svgoOptions: true,
    //   inject: 'body-last',
    //   customDomId: '__svg__icons__dom__'
    // }),

    // Icons({
    //   autoInstall: true
    // })
  ]
})
