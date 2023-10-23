import path from 'path'
import fs from 'fs'
import fse from 'fs-extra'

export default function() {
  return {
    name: 'vite-load-assets',
    enforce: 'post',
    buildStart() {

    },
    writeBundle(bundle) {
      // 需要在打包结束后复制资源目录到输出目录
      const output = path.resolve('lib/assets')
      const assetsPath = path.resolve('src/assets')
      fse.pathExists(assetsPath, (_err, exists) => {
        if (exists) {
          fse.copy(assetsPath, output)
        }
      })
      // 在生成的入口文件中添加导入样式文件的代码
      if (bundle.format === 'es') {
        const styleFilePath = path.resolve(bundle.dir, 'style.css')
        fse.pathExists(styleFilePath, (_err, exists) => {
          if (exists) {
            const entryFilePath = path.resolve(bundle.dir, bundle.entryFileNames)
            fs.appendFile(entryFilePath, "import './style.css';", () => {})
          }
        })
      }
    }
  }
}
