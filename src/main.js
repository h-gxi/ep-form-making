import { createApp } from 'vue'
import App from './App.vue'
import axios from './http'
import useMessage from './composables/message'
import components from './components'
import router from './router'

// element plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

// 导入所有图标并进行全局注册
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

// vant3
import { ConfigProvider, Button, Form, Field, CellGroup,
  Radio, RadioGroup, Checkbox, CheckboxGroup,
  Stepper, Cascader, NavBar,
  Popup, Picker, DatetimePicker, Uploader, Icon, ActionSheet
} from 'vant'
import 'vant/lib/index.css'

import '@/styles/index.scss'
import './assets/iconfont'
import './assets/iconfont.css'

const app = createApp(App)
app.use(ElementPlus)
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
app.use(Icon)
app.use(ActionSheet)
app.config.globalProperties.$message = useMessage()
app.config.globalProperties.$axios = axios
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
app.use(components)
app.use(router)
app.mount('#app')
