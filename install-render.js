
import '@/styles/index.scss'
import RenderFrom from '@/components/render-form/index.vue'

const install = function(app) {
  app.component(RenderFrom.name, RenderFrom)
}

export default {
  install
}
