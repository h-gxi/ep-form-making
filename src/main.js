import { createApp } from 'vue'
import App from './App.vue'
import { request } from './http'
import useMessage from './composables/message'
// element plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
// vant3
import { Form, Field, CellGroup,
  Radio, RadioGroup, Checkbox, CheckboxGroup,
  Stepper, Cascader,
  Popup, Picker, DatetimePicker
} from 'vant'
import 'vant/lib/index.css'

import '@/styles/index.scss'
import 'virtual:svg-icons-register'

const app = createApp(App)
app.use(ElementPlus)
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
app.config.globalProperties.$message = useMessage()
app.config.globalProperties.$axios = request
app.mount('#app')
