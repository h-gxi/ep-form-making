import RenderForm from '@/components/render-form/index.vue'
import DetailForm from '@/components/detail-form/index.vue'

const install = function(app) {
  app.component(RenderForm.name, RenderForm)
  app.component(DetailForm.name, DetailForm)
}

export default {
  install
}

export { RenderForm, DetailForm }
