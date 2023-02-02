import { createApp } from 'vue'
import App from './App.vue'
import useMessage from './composables/message'

import '@/styles/index.scss'
import 'virtual:svg-icons-register'

const app = createApp(App)
app.config.globalProperties.$message = useMessage()
app.mount('#app')
