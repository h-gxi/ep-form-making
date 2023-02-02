# ep-form-making

#### 介绍

基于element-plus、vant3封装的可拖拽表单设计器，低代码框架，组件同时支持PC端和移动端适配展示。

#### 使用说明

```html
npm install ep-form-making --save

// Export EpFormMaking and RenderFrom components by default
import epFormMaking from 'ep-form-making'
import 'ep-form-making/lib/style.css'

// If you do not need FormMaking in the current project, you can use the RenderFrom component
// import renderFrom from 'ep-form-making/lib/render/index.umd.js'
// import 'ep-form-making/lib/render/style.css'

const app = createApp(App)
// ...
app.use(epFormMaking) // use 第二个参数注册组件name，默认值'EpFormMaking' 第三个参数注册全局message
// app.use(renderFrom)
app.mount('#app')
```

表单设计器组件:

```html
<ep-form-making />

/** 选项参数 */
options: {
  customShow: true, // 显示表单模板
  nameReadonly: false, // 禁止修改组件名称
  clearButtonShow: true, // 显示清空按钮
  previewButtonShow: true, // 显示预览按钮
  exportJsonButtonShow: true // 显示导出JSON按钮
}

/** 隐藏组件 */
hideFields: ['fileupload', 'imgupload']

/** 配置双向绑定 */
modelValue: {}

/** 容器高度，可由外部指定维护 */
height: {
  type: Number,
  default: null
}

/** 是否显示容器 */
show: {
  type: Boolean,
  default: true
}

/** 已使用流程条件项ids
  * 配合流程设计器使用，已作为流程判断条件不能删除 */
usedConditionIds: {
  type: Array,
  default: null
}

/** 多语言 */
language: {
  type: String,
  default: 'zh-cn'
}

/** 表单模板数据 */
formTemplates: {
  type: Array,
  default: () => [{
    title: '请假表单',
    img: new URL('../../assets/leave.jpg', import.meta.url).href,
    json: new URL('../../assets/leave.json', import.meta.url).href
  }]
}

```

render-form组件:

```html
<render-form ref="previewRef" :json-object="state" :h5="true" />

/** Json表单配置 */
jsonObject: {
  widgetList: [],
  formConfig: {}
}

/** 表单数据 */
formData: {}

/** 是否渲染H5 UI组件 */
h5: 默认false

const previewRef = ref(null)

/** 表单提交 */
const onSubmit = () => {
  previewRef.value.getFormModel().then(formData => {
    const formDataJson = JSON.stringify(formData)
    console.log('formDataJson :>> ', formDataJson)
  }).catch(error => {
    console.log('error :>> ', error)
  })
}

/** 表单重置 */
const onReset = () => {
  previewRef.value.clearFormModel()
}
```

### Customize configuration
See [Configuration Reference](https://cli.vuejs.org/config/).
