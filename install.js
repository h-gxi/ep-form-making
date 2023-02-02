
import '@/styles/index.scss'
import 'virtual:svg-icons-register'

import Designer from '@/components/designer/index.vue'
import RenderFrom from '@/components/render-form/index.vue'
import useMessage from '@/composables/message'

const install = function(app, tag = 'EpFormMaking', message = useMessage) {
  app.component(tag, Designer)
  app.component(RenderFrom.name, RenderFrom)
  app.config.globalProperties.$message = message()
}

export default {
  install
}
