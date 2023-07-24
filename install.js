import Designer from '@/components/designer/index.vue'
import RenderForm from '@/components/render-form/index.vue'
import DetailForm from '@/components/detail-form/index.vue'
import ImageViewer from '@/components/image-viewer/index.vue'
import useMessage from '@/composables/message'
import axios from '@/http'
// element plus
// import ElementPlus from 'element-plus'
// import 'element-plus/dist/index.css'
// vant3
import { ConfigProvider, Button, Form, Field, CellGroup,
  Radio, RadioGroup, Checkbox, CheckboxGroup,
  Stepper, Cascader, NavBar,
  Popup, Picker, DatetimePicker, Uploader
} from 'vant'
import 'vant/lib/index.css'

import '@/styles/index.scss'
// import 'virtual:svg-icons-register'

/**
 * 注册表单生成器
 * @author 一如既往 <h_gxi@foxmail.com>
 * @param {App<Element>} app Vue3实例
 * @param {Axios} request axios实例
 */
const install = function(app, request = axios) {
  // app.use(ElementPlus)
  app.use(ConfigProvider)
  app.use(Button)
  app.use(Form)
  app.use(Field)
  app.use(CellGroup)
  app.use(Radio)
  app.use(RadioGroup)
  app.use(Checkbox)
  app.use(CheckboxGroup)
  app.use(Stepper)
  app.use(Cascader)
  app.use(NavBar)
  app.use(Popup)
  app.use(Picker)
  app.use(DatetimePicker)
  app.use(Uploader)

  app.component('EpFormMaking', Designer)
  app.component(RenderForm.name, RenderForm)
  app.component(DetailForm.name, DetailForm)
  app.component('ImageViewer', ImageViewer)
  app.config.globalProperties.$message = useMessage()
  app.config.globalProperties.$axios = request
}

export default {
  install
}

export { Designer, RenderForm, DetailForm }
