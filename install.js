
import '@/styles/index.scss'
import 'virtual:svg-icons-register'

import Designer from '@/components/designer/index.vue'
import RenderForm from '@/components/render-form/index.vue'
import DetailForm from '@/components/detail-form/index.vue'
import useMessage from '@/composables/message'

const install = function(app, message = useMessage, tag = 'EpFormMaking') {
  app.component(tag, Designer)
  app.component(RenderForm.name, RenderForm)
  app.component(DetailForm.name, DetailForm)
  app.config.globalProperties.$message = message()
}

export default {
  install
}
