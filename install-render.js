import RenderForm from '@/components/render-form/index.vue'
import DetailForm from '@/components/detail-form/index.vue'

// element plus
// import ElementPlus from 'element-plus'
// import 'element-plus/dist/index.css'
// vant3
import { Form, Field, CellGroup,
  Radio, RadioGroup, Checkbox, CheckboxGroup,
  Stepper, Cascader,
  Popup, Picker, DatetimePicker
} from 'vant'
import 'vant/lib/index.css'

import '@/styles/index.scss'

const install = function(app) {
  // app.use(ElementPlus)
  app.use(Form)
  app.use(Field)
  app.use(CellGroup)
  app.use(Radio)
  app.use(RadioGroup)
  app.use(Checkbox)
  app.use(CheckboxGroup)
  app.use(Stepper)
  app.use(Cascader)
  app.use(Popup)
  app.use(Picker)
  app.use(DatetimePicker)
  app.component(RenderForm.name, RenderForm)
  app.component(DetailForm.name, DetailForm)
}

export default {
  install
}

export { RenderForm, DetailForm }
