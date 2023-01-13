
import '@/styles/index.scss'

// If you want to use ElMessage, import it.
import 'element-plus/theme-chalk/src/message.scss'
import 'element-plus/theme-chalk/src/message-box.scss'

import 'virtual:svg-icons-register'

import Designer from '@/components/designer/index.vue'
import RenderFrom from '@/components/render-form/index.vue'

const install = function(app, tag = 'EpFormMaking') {
  app.component(tag, Designer)
  app.component(RenderFrom.name, RenderFrom)
}

export default {
  install
}
