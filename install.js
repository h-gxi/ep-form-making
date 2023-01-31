
import '@/styles/index.scss'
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
