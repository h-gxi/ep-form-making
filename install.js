import Designer from '@/components/designer/index.vue'
import RenderForm from '@/components/render-form/index.vue'
import DetailForm from '@/components/detail-form/index.vue'
import ImageViewer from '@/components/image-viewer/index.vue'
import useMessage from '@/composables/message'
import axios from '@/http'

import '@/styles/index.scss'
import 'virtual:svg-icons-register'

/**
 * 注册表单生成器
 * @author 一如既往 <h_gxi@foxmail.com>
 * @param {App<Element>} app Vue3实例
 * @param {Axios} request axios实例
 */
const install = function(app, request = axios, message = useMessage) {
  app.component('EpFormMaking', Designer)
  app.component(RenderForm.name, RenderForm)
  app.component(DetailForm.name, DetailForm)
  app.component('ImageViewer', ImageViewer)
  app.config.globalProperties.$message = message()
  app.config.globalProperties.$axios = request
}

export default {
  install
}

export { Designer, RenderForm, DetailForm, ImageViewer }
